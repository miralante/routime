/* ============================================================
   Routime — The Theatre (building scenes with depth)
   Data in data.js (DATA.referencias, DATA.personajes, DATA.levels).
   Mechanic: a stage of 2 rows × 4 columns — at the top the BACKGROUND
   (it looks smaller), at the bottom the FRONT (larger, closer).
   Each column has a reference from the scenery; the instructions come
   one at a time ("Put the dog in front of the tree") and the
   correct spot is the other row of the column of the named reference.
   First mistake → a hint that shows which row is in front/behind
   (rule 12); second mistake → the spot is marked (rule 11).
   Round of 3 scenes; 1 star per completed scene.
   Automatic progression: starts with 2 characters and goes up according to
   the saved progress, without showing a level choice to the user.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'el-teatro';
  var $ = App.utils.$;
  var COLS = 4;

  var gameScreen = $('#gameScreen');
  var startScreen = $('#startScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, $('#btnPlay'));
  var endScreen = $('#endScreen');
  var consignaEl = $('#consigna');
  var personajeEl = $('#personajeActual');
  var scenarioEl = $('#escenario');
  var feedbackEl = $('#feedback');
  var explanationWrap = $('#explanationWrap');
  var explanationEl = $('#explanation');
  var btnNext = $('#btnNext');
  var progressFill = $('#progressFill');
  var progressText = $('#progressText');
  var starsEl = $('#stars');
  var levelEl = $('#difficulty');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;

  /* Round state */
  var currentLevel = null;  /* level selected according to progress */
  var idxScene = 0;
  var roundHits = 0;
  var slots = [];           /* 8 posiciones (row*COLS+col): {pictogram, name} | null */
  var ordenes = [];         /* [{ personaje, ref, refCol, rel }] */
  var idxOrder = 0;
  var attempts = 0;
  var insideScene = false;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    levels: function () { return bank().levels; }
  });
  var save = glue.save, renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* Determines the level from the progress: every 3 completed rounds,
     moves up one level (0=level 1 with 2, 1=level 2 with 3, 2=level 3 with 4) */

  /* Shows the current difficulty (number of characters) */
  function renderLevel() {
    if (levelEl) {
      levelEl.textContent = currentLevel.ordenes + ' ' +
        (currentLevel.ordenes === 1 ? App.i18n.t('personaje') : App.i18n.t('personajes'));
    }
  }

  function startGame() {
    currentLevel = levelBasedOnProgress();
    idxScene = 0;
    roundHits = 0;
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();
    renderLevel();
    newerScene();
  }

  function renderProgress() {
    var perRound = bank().porRound;
    progressFill.style.width = ((idxScene / perRound) * 100) + '%';
    progressText.textContent = '';
  }

  /* ---- Set up the scene: 1 reference per column, row at random;
     the instructions use different columns ---- */
  function newerScene() {
    var refs = App.utils.shuffle(bank().referencias).slice(0, COLS);
    var personajes = App.utils.shuffle(bank().personajes).slice(0, currentLevel.ordenes);
    var columnsOrder = App.utils.shuffle([0, 1, 2, 3]).slice(0, currentLevel.ordenes);

    slots = new Array(2 * COLS).fill(null);
    ordenes = [];
    refs.forEach(function (ref, col) {
      var row = Math.random() < 0.5 ? 0 : 1;
      slots[row * COLS + col] = { pictogram: ref.pictogram, name: ref.el, ref: ref, row: row };
    });
    columnsOrder.forEach(function (col, i) {
      var refSlot = slots[col] ? slots[col] : slots[COLS + col];
      /* If the reference is in the back (row 0), the character goes
         in front; if it's in front (row 1), it goes behind. */
      var rel = refSlot.row === 0 ? 'delante' : 'detras';
      ordenes.push({ personaje: personajes[i], ref: refSlot.ref, refCol: col, rel: rel });
    });

    idxOrder = 0;
    attempts = 0;
    insideScene = true;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    explanationWrap.classList.add('hidden');
    explanationEl.textContent = '';
    btnNext.classList.add('hidden');
    paintScenario();
    paintOrder();
    renderProgress();
    renderStars();
  }

  function slotGoal() {
    var o = ordenes[idxOrder];
    var rowGoal = o.rel === 'delante' ? 1 : 0;
    return rowGoal * COLS + o.refCol;
  }

  function ariaSlot(i) {
    var row = Math.floor(i / COLS);
    var col = (i % COLS) + 1;
    if (slots[i]) {
      return App.i18n.t('ariaOcupado').replace('{name}', slots[i].name).replace('{c}', col);
    }
    return App.i18n.t(row === 0 ? 'ariaPlaceFondo' : 'ariaPlaceDelante').replace('{c}', col);
  }

  function paintScenario(markGoal) {
    scenarioEl.innerHTML = '';
    for (var row = 0; row < 2; row++) {
      var banda = document.createElement('div');
      banda.className = row === 0 ? 'band back' : 'band front';
      for (var col = 0; col < COLS; col++) {
        var i = row * COLS + col;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'place' + (slots[i] ? ' occupied' : '');
        btn.textContent = slots[i] ? slots[i].pictogram : '';
        btn.disabled = !insideScene || slots[i] !== null;
        btn.setAttribute('aria-label', ariaSlot(i));
        if (markGoal && i === slotGoal()) btn.classList.add('suggested');
        (function (idx, b) {
          b.addEventListener('click', function () { tapPlace(idx); });
        })(i, btn);
        banda.appendChild(btn);
      }
      scenarioEl.appendChild(banda);
    }
  }

  function textConsigna() {
    var o = ordenes[idxOrder];
    return App.i18n.t('consigna')
      .replace('{pers}', o.personaje.el)
      .replace('{rel}', App.i18n.t('rel_' + o.rel))
      .replace('{ref}', o.ref.del);
  }

  function paintOrder() {
    attempts = 0;
    var o = ordenes[idxOrder];
    personajeEl.textContent = o.personaje.pictogram;
    consignaEl.textContent = textConsigna();
  }

  function tapPlace(i) {
    if (!insideScene || slots[i] !== null) return;
    var o = ordenes[idxOrder];
    if (i === slotGoal()) {
      slots[i] = { pictogram: o.personaje.pictogram, name: o.personaje.el };
      App.feedback.success(feedbackEl);
      explanationEl.textContent = App.i18n.t('okPlace')
        .replace('{pers}', cap(o.personaje.el))
        .replace('{rel}', App.i18n.t('rel_' + o.rel))
        .replace('{ref}', o.ref.del);
      explanationWrap.classList.remove('hidden');
      idxOrder += 1;
      if (idxOrder >= ordenes.length) {
        completarScene();
      } else {
        paintScenario();
        paintOrder();
      }
    } else {
      attempts += 1;
      App.feedback.encourage(feedbackEl);
      if (attempts === 1) {
        /* Rule 12: first failure → shows which row is front/back */
        explanationEl.textContent = App.i18n
          .t(o.rel === 'delante' ? 'hintDelante' : 'hintDetras')
          .replace('{ref}', o.ref.el);
        paintScenario();
      } else {
        /* Second mistake → the correct spot is marked */
        explanationEl.textContent = App.i18n.t('wrongPlace')
          .replace('{rel}', App.i18n.t('rel_' + o.rel))
          .replace('{ref}', o.ref.del);
        paintScenario(true);
      }
      explanationWrap.classList.remove('hidden');
    }
  }

  function completarScene() {
    insideScene = false;
    idxScene += 1;
    roundHits += 1;
    progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
    save();
    renderStars();
    renderProgress();
    paintScenario();
    personajeEl.textContent = '';
    consignaEl.textContent = App.i18n.t('sceneCompletada');
    App.feedback.celebrate(App.i18n.t('sceneCompletada'));
    btnNext.classList.remove('hidden');
    btnNext.focus();
  }

  function next() {
    if (idxScene >= bank().porRound) {
      endRound();
    } else {
      newerScene();
    }
  }

  function endRound() {
    progress.roundsCompleted += 1;
    save();
    pair.leave(false);
    App.utils.showEnd(gameScreen, endScreen);
    $('#summaryFinal').textContent = '';
    $('#summaryFinal').textContent += '\n' + App.i18n.t('proximoLevel', { n: Math.min(progress.roundsCompleted + 1, bank().levels.length) });
    $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* Events */
  btnNext.addEventListener('click', next);
  $('#btnRepeat').addEventListener('click', function () { startGame(); });

  renderStars();
  // Start the activity directly
  startScreen.classList.remove('hidden');
  $('#btnPlay').addEventListener('click', function () { startGame(); });
})();

