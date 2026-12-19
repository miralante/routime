/* ============================================================
   Routime — Tracing (fine motor skills)
   Data in data.js (DATA.levels + FORMAS_COMUNES). Shared
   modules in assets/js/. Mechanic: trace over a dotted guide with
   the finger or the mouse. How much of the guide has been covered is
   checked (without demanding perfection). No limit on attempts:
   "Erase" allows going back to the start.

   Each shape is composed by reference ('ref') to the FORMAS_COMUNES
   catalogue. This avoids duplicating geometry between ES and EN and
   keeps a single source of truth for each letter.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'trazos';
  var $ = App.utils.$;

  var gameScreen = $('#gameScreen');
  var startScreen = $('#startScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, $('#btnPlay'));
  var endScreen = $('#endScreen');
  var selectionScreen = $('#selectionScreen');
  var shapeTitleEl = $('#formaTitle');
  var canvas = $('#canvas');
  var guiaPath = $('#guia');
  var strokePath = $('#trazoUsuario');
  var feedbackEl = $('#feedback');
  var btnErase = $('#btnErase');
  var btnCheck = $('#btnCheck');
  var btnNext = $('#btnNext');
  var progressFill = $('#progressFill');
  var progressText = $('#progressText');
  var starsEl = $('#stars');
  var gridUpper = $('#gridMayus');
  var gridMinus = $('#gridMinus');
  var selectionSummary = $('#selectionSummary');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;

  /* Round state */
  var currentLevel = null;
  var mode = 'guiado';      /* 'guided' (levels 1-5) o 'free' (abecedario) */
  var shapes = [];
  var idx = 0;
  var roundHits = 0;
  var totalRound = 0;       /* dynamic: porRonda or porRondaLibre */
  var solved = false;
  var trazos = [];       /* array of strokes; each one, an array of [x,y] */
  var drawing = false;
  var ITEMS = DATA[App.i18n.locale()] || DATA.es;

  /* Letters chosen in free mode. Each entry is { id, ref }. */
  var selectedLetters = [];

  /* Resolves the geometry (points) of a shape: accepts both the new
     { ref } format and the old direct { puntos } one, so that earlier
     scripts or extensions do not break. */
  function pointsOfShape(shape) {
    if (Array.isArray(shape.puntos)) return shape.puntos;
    if (shape.ref && COMMON_SHAPES && COMMON_SHAPES[shape.ref]) {
      return COMMON_SHAPES[shape.ref].puntos;
    }
    return [];
  }

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    levels: function () { return ITEMS.levels; }
  });
  var save = glue.save, renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;


  /* ---- Free mode: letter selection ---- */

  /* Paints the two grids (uppercase and lowercase). Each letter
     is a button with a pressed/not-pressed state. The accessible label
     announces the name of the letter and whether it is chosen. */
  function paintGridLetters() {
    gridUpper.innerHTML = '';
    gridMinus.innerHTML = '';
    paintGroupLetters(gridUpper, ITEMS.alfabeto.mayusculas, 'Mayúscula');
    paintGroupLetters(gridMinus, ITEMS.alfabeto.minusculas, 'Minúscula');
    /* Restores the visual selection when the screen is opened again. */
    markSelectionCurrent();
  }

  function paintGroupLetters(container, group, labelGroup) {
    group.forEach(function (letter) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-letter';
      btn.textContent = letter.id;
      btn.dataset.id = letter.id;
      btn.dataset.ref = letter.ref;
      btn.dataset.grupo = labelGroup;
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label',
        labelGroup + ' ' + letter.id +
        '. ' + (App.i18n.has('ariaNoSeleccionada') ? App.i18n.t('ariaNoSeleccionada') : ''));
      btn.addEventListener('click', function () { toggleLetter(letter, btn); });
      container.appendChild(btn);
    });
  }

  function toggleLetter(letter, btn) {
    var i = selectedLetters.findIndex(function (l) {
      return l.id === letter.id && l.ref === letter.ref;
    });
    if (i === -1) {
      selectedLetters.push(letter);
      btn.classList.add('selected');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      selectedLetters.splice(i, 1);
      btn.classList.remove('selected');
      btn.setAttribute('aria-pressed', 'false');
    }
    paintSummarySelection();
  }

  function selectGroup(group, value) {
    var cont = group === 'mayusculas' ? gridUpper : gridMinus;
    var items = group === 'mayusculas'
      ? ITEMS.alfabeto.mayusculas
      : ITEMS.alfabeto.minusculas;
    items.forEach(function (letter) {
      var idx2 = selectedLetters.findIndex(function (l) {
        return l.id === letter.id && l.ref === letter.ref;
      });
      if (value && idx2 === -1) selectedLetters.push(letter);
      if (!value && idx2 !== -1) selectedLetters.splice(idx2, 1);
    });
    /* Refresca marcas visuales */
    Array.prototype.forEach.call(cont.children, function (btn) {
      var on = selectedLetters.some(function (l) {
        return l.id === btn.dataset.id && l.ref === btn.dataset.ref;
      });
      btn.classList.toggle('selected', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function markSelectionCurrent() {
    [['mayusculas', gridUpper], ['minusculas', gridMinus]].forEach(
      function (par) {
        Array.prototype.forEach.call(par[1].children, function (btn) {
          var on = selectedLetters.some(function (l) {
            return l.id === btn.dataset.id && l.ref === btn.dataset.ref;
          });
          btn.classList.toggle('selected', on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
    );
  }

  function paintSummarySelection() {
    var n = selectedLetters.length;
    var template = App.i18n.has('selectionSummary') ? App.i18n.t('selectionSummary') : '{n} letters';
    selectionSummary.textContent = template.replace('{n}', n);
  }

  /* Determines the level from the progress and prepares a guided round. */

  function renderLevel() {
    var levelEl = $('#level');
    if (levelEl && currentLevel) levelEl.textContent = currentLevel.name;
  }

  function startGame() {
    currentLevel = levelBasedOnProgress();
    mode = 'guiado';
    shapes = App.utils.shuffle(currentLevel.formas).slice(0, ITEMS.perRound);
    totalRound = shapes.length;
    idx = 0;
    roundHits = 0;
    selectionScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();
    renderLevel();
    render();
  }

  function startPracticeFree(selection) {
    if (!selection || !selection.length) return;
    currentLevel = null;
    mode = 'libre';
    /* We build shapes from the chosen letters. As they can repeat from
       round to round, we shuffle them and keep porRondaLibre (or fewer if
       there are few letters). */
    var size = Math.min(ITEMS.perRoundFree, selection.length);
    shapes = App.utils.shuffle(selection).slice(0, size).map(function (it) {
      return { name: it.id, ref: it.ref };
    });
    totalRound = shapes.length;
    idx = 0;
    roundHits = 0;
    selectionScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();
    render();
  }

  function renderProgress() {
    progressFill.style.width = ((idx / totalRound) * 100) + '%';
    progressText.textContent = '';
  }

  function stringFromPoints(points) {
    return 'M ' + points.map(function (p) { return p[0] + ',' + p[1]; }).join(' L ');
  }

  function render() {
    var shape = shapes[idx];
    solved = false;
    trazos = [];
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    btnNext.classList.add('hidden');
    shapeTitleEl.textContent = shape.name;
    guiaPath.setAttribute('d', stringFromPoints(pointsOfShape(shape)));
    strokePath.setAttribute('d', '');

    renderProgress();
    renderStars();
  }

  /* ---- Drawing with pointer (mouse, finger, or pen) ---- */
  function coordinates(evt) {
    var rect = canvas.getBoundingClientRect();
    var x = ((evt.clientX - rect.left) / rect.width) * 100;
    var y = ((evt.clientY - rect.top) / rect.height) * 100;
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
  }

  function paintUserStroke() {
    var d = trazos
      .filter(function (t) { return t.length > 0; })
      .map(stringFromPoints)
      .join(' ');
    strokePath.setAttribute('d', d);
  }

  function startStroke(evt) {
    if (solved) return;
    evt.preventDefault();
    drawing = true;
    try { canvas.setPointerCapture(evt.pointerId); } catch (e) { /* ignorar */ }
    trazos.push([coordinates(evt)]);
  }

  function continueStroke(evt) {
    if (!drawing || solved) return;
    evt.preventDefault();
    trazos[trazos.length - 1].push(coordinates(evt));
    paintUserStroke();
  }

  function finishStroke() {
    drawing = false;
  }

  /* ---- Coverage check ---- */
  function finePoints(points, steps) {
    var fine = [];
    for (var i = 0; i < points.length - 1; i++) {
      var a = points[i], b = points[i + 1];
      for (var j = 0; j <= steps; j++) {
        fine.push([
          a[0] + ((b[0] - a[0]) * j) / steps,
          a[1] + ((b[1] - a[1]) * j) / steps
        ]);
      }
    }
    return fine;
  }

  function distance(p1, p2) {
    return Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
  }

  function check() {
    if (solved) return;
    var shape = shapes[idx];
    var goal = finePoints(pointsOfShape(shape), 6);
    var drawn = trazos.reduce(function (acc, t) { return acc.concat(t); }, []);

    if (!drawn.length) {
      App.feedback.encourage(feedbackEl);
      return;
    }

    var covered = goal.filter(function (obj) {
      return drawn.some(function (d) { return distance(obj, d) <= ITEMS.tolerance; });
    }).length;
    var percentage = covered / goal.length;

    if (percentage >= 0.75) {
      solved = true;
      App.feedback.success(feedbackEl);
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      roundHits += 1;
      save();
      renderStars();
      btnNext.classList.remove('hidden');
      btnNext.focus();
    } else {
      App.feedback.encourage(feedbackEl);
    }
  }

  function erase() {
    if (solved) return;
    trazos = [];
    strokePath.setAttribute('d', '');
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
  }

  function next() {
    idx += 1;
    if (idx >= totalRound) {
      endRound();
    } else {
      render();
    }
  }

  function endRound() {
    if (currentLevel && currentLevel.id) {
      progress.completed[currentLevel.id] = (progress.completed[currentLevel.id] || 0) + 1;
    }
    save();
    pair.leave(false);
    App.utils.showEnd(gameScreen, endScreen);
    var template = App.i18n.t('summaryFinal');
    $('#endSummary').textContent = '';
    App.feedback.celebrate(App.i18n.t('finalTitle'));
  }

  /* Events */
  canvas.addEventListener('pointerdown', startStroke);
  canvas.addEventListener('pointermove', continueStroke);
  canvas.addEventListener('pointerup', finishStroke);
  canvas.addEventListener('pointercancel', finishStroke);
  btnErase.addEventListener('click', erase);
  btnCheck.addEventListener('click', check);
  if (btnNext) btnNext.addEventListener('click', next);
  $('#repeatBtn').addEventListener('click', function () {
    if (mode === 'libre') {
      startPracticeFree(selectedLetters);
    } else if (currentLevel) {
      startGame();
    }
  });
  $('#btnModeFree').addEventListener('click', function () {
    paintGridLetters();
    paintSummarySelection();
    selectionScreen.classList.remove('hidden');
  });
  $('#btnSelectMayus').addEventListener('click', function () {
    selectGroup('mayusculas', true);
    paintSummarySelection();
  });
  $('#btnSelectMinus').addEventListener('click', function () {
    selectGroup('minusculas', true);
    paintSummarySelection();
  });
  $('#btnSelectAll').addEventListener('click', function () {
    selectGroup('mayusculas', true);
    selectGroup('minusculas', true);
    paintSummarySelection();
  });
  $('#btnSelectNothing').addEventListener('click', function () {
    selectGroup('mayusculas', false);
    selectGroup('minusculas', false);
    paintSummarySelection();
  });
  $('#btnIniciarPractica').addEventListener('click', function () {
    var selection = selectedLetters.filter(function (l) {
      return COMMON_SHAPES && COMMON_SHAPES[l.ref];
    });
    if (!selection.length) {
      App.feedback.encourage(feedbackEl);
      return;
    }
    startPracticeFree(selection);
  });

  renderStars();
  // Start the activity directly
  startScreen.classList.remove('hidden');
  $('#btnPlay').addEventListener('click', function () { startGame(); });
})();
