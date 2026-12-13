/* ============================================================
   Routime — At School (grades, homework, timetable, asking for help, working with others)
   Data in data.js (DATA.es / DATA.en, each with a list of subactivities).
   One engine, several subactivities, chosen from a menu (rule 10: one main action per screen):
   - A subactivity with `explicacion` opens with a short teaching screen (the scale of marks
     and what happens with each one), then goes to the practice.
   - The practice is a quiz: a situation, three options (rule 11). A mistake is never punished
     (rule 5): the first one shows the hint of the option chosen (rule 12, Socratic) and hides
     the options until «Entendido»; the second one shows the explanation and the right answer.
   - A round takes `porRonda` questions of the chosen subactivity, shuffled.
   Stars only add up (App.activityGlue). The closing screen carries the transfer line.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'school';
  var $ = App.utils.$;

  var menuScreen = $('#menuScreen');
  var explainScreen = $('#explainScreen');
  var playScreen = $('#playScreen');
  var endScreen = $('#endScreen');
  var starsEl = $('#stars');

  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completados) progress.completados = {};

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  var current = null;      /* the subactivity being played */
  var currentTile = null;  /* its card in the menu */
  var items = [];
  var idx = 0;
  var attempts = 0;
  var resolved = false;

  function hideAll() {
    [menuScreen, explainScreen, playScreen, endScreen].forEach(function (p) {
      p.classList.add('hidden');
    });
  }

  /* ================= Menu ================= */
  function goMenu() {
    hideAll();
    renderMenu();
    menuScreen.classList.remove('hidden');
    renderStars();
  }

  function renderMenu() {
    var box = $('#menuCards');
    box.innerHTML = '';
    bank().subactividades.forEach(function (sub) {
      var btn = App.buttons.create('card-tile-activity');
      var picto = document.createElement('span');
      picto.className = 'pictogram';
      picto.setAttribute('aria-hidden', 'true');
      picto.textContent = sub.pictogram;
      var name = document.createElement('span');
      name.className = 'name';
      name.textContent = sub.nombre;
      var detail = document.createElement('span');
      detail.className = 'detail';
      detail.textContent = sub.detalle;
      btn.appendChild(picto);
      btn.appendChild(name);
      btn.appendChild(detail);
      btn.addEventListener('click', function () { open(sub, btn); });
      box.appendChild(btn);
    });
  }

  function open(sub, tile) {
    current = sub;
    currentTile = tile;
    /* The header says the tool; the screen says which subactivity it is. */
    App.activityName.show(tile);
    if (sub.explicacion) showExplain(sub);
    else startRound();
  }

  /* ================= Teaching screen ================= */
  function showExplain(sub) {
    var ex = sub.explicacion;
    hideAll();
    $('#explainTitle').textContent = ex.titulo;
    $('#explainIntro').textContent = ex.intro;

    var rows = $('#explainRows');
    rows.innerHTML = '';
    ex.filas.forEach(function (fila) {
      var row = document.createElement('div');
      row.className = 'scale-row';

      var head = document.createElement('p');
      head.className = 'scale-head';
      var picto = document.createElement('span');
      picto.className = 'scale-pictogram';
      picto.setAttribute('aria-hidden', 'true');
      picto.textContent = fila.pictogram;
      var name = document.createElement('span');
      name.className = 'scale-name';
      name.textContent = fila.nombre;
      var range = document.createElement('span');
      range.className = 'scale-range';
      range.textContent = fila.rango;
      head.appendChild(picto);
      head.appendChild(name);
      head.appendChild(range);
      row.appendChild(head);

      var means = document.createElement('p');
      means.className = 'scale-line';
      var meansLabel = document.createElement('span');
      meansLabel.className = 'scale-label';
      meansLabel.textContent = App.i18n.t('labelMeans') + ': ';
      means.appendChild(meansLabel);
      means.appendChild(document.createTextNode(fila.significa));
      row.appendChild(means);

      var happens = document.createElement('p');
      happens.className = 'scale-line';
      var happensLabel = document.createElement('span');
      happensLabel.className = 'scale-label';
      happensLabel.textContent = App.i18n.t('labelHappens') + ': ';
      happens.appendChild(happensLabel);
      happens.appendChild(document.createTextNode(fila.pasa));
      row.appendChild(happens);

      rows.appendChild(row);
    });

    var remember = $('#explainRemember');
    remember.innerHTML = '';
    ex.recordar.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      remember.appendChild(li);
    });

    explainScreen.classList.remove('hidden');
    $('#btnStart').focus();
  }

  /* ================= Practice (quiz) ================= */
  function startRound() {
    items = App.utils.shuffle(current.preguntas).slice(0, bank().porRonda);
    idx = 0;
    hideAll();
    playScreen.classList.remove('hidden');
    renderQuestion();
  }

  function paintProgress() {
    var total = items.length;
    $('#progressFill').style.width = ((idx / total) * 100) + '%';
    $('#progressText').textContent = idx + ' / ' + total;
  }

  var situationPictoEl = $('#situationPicto');
  var situationTextEl = $('#situationText');
  var optionsEl = $('#options');
  var feedbackEl = $('#feedback');
  var explanationWrap = $('#explanationWrap');
  var explanationEl = $('#explanation');
  var btnNext = $('#btnNext');

  function renderQuestion() {
    var q = items[idx];
    attempts = 0;
    resolved = false;
    situationPictoEl.textContent = q.pictogram;
    situationTextEl.textContent = q.texto;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    feedbackEl.classList.remove('hidden');
    explanationWrap.classList.add('hidden');
    explanationEl.textContent = '';
    btnNext.classList.add('hidden');

    optionsEl.innerHTML = '';
    App.utils.shuffle(q.opciones.map(function (op, i) {
      return { texto: op.texto, pista: op.pista, esCorrecta: i === q.correcta };
    })).forEach(function (op) {
      var btn = App.buttons.create('btn btn-option');
      btn.textContent = op.texto;
      btn.addEventListener('click', function () { answer(btn, op, q); });
      optionsEl.appendChild(btn);
    });

    paintProgress();
    renderStars();
  }

  function optionButtons() {
    return App.utils.$$('#options .btn-option');
  }

  function answer(btn, op, q) {
    if (resolved || btn.disabled) return;
    var buttons = optionButtons();

    if (op.esCorrecta) {
      resolved = true;
      btn.classList.add('correct');
      App.feedback.markCorrect(btn, buttons);
      App.feedback.success(feedbackEl);
      explanationEl.textContent = q.explicacion;
      explanationWrap.classList.remove('hidden');
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      save();
      renderStars();
      btnNext.classList.remove('hidden');
      btnNext.focus();
      return;
    }

    attempts += 1;
    btn.classList.add('encourage');
    btn.disabled = true;

    if (attempts === 1) {
      /* First mistake: the encouragement and the hint of the option chosen, in the feedback
         zone. The options stay hidden until «Entendido» (no punishment, unlimited retries). */
      App.feedback.encourage(feedbackEl, op.pista || App.i18n.t('hintDefault'));
      App.feedback.lockUntilAck(buttons, feedbackEl);
      return;
    }

    /* Second mistake: the explanation and the right answer, and the round moves on. */
    var right = q.opciones[q.correcta].texto;
    App.feedback.encourage(feedbackEl);
    explanationEl.textContent = q.explicacion + ' ' + App.i18n.t('labelRight') + ': ' + right + '.';
    explanationWrap.classList.remove('hidden');
    buttons.forEach(function (b) { b.disabled = true; });
    resolved = true;
    App.feedback.lockUntilAck(buttons, explanationWrap, function () {
      next();
    });
  }

  function next() {
    idx += 1;
    if (idx >= items.length) finishRound();
    else renderQuestion();
  }

  function finishRound() {
    progress.completados[current.id] = (progress.completados[current.id] || 0) + 1;
    save();
    hideAll();
    $('#transfer').textContent = current.transferencia;
    endScreen.classList.remove('hidden');
    renderStars();
    /* The shared achievement screen covers the page's own content while it shows, so the way
       back is given to it: «A por más» leaves the celebration and the round's own closing
       screen (with the transfer line) appears again. */
    App.feedback.celebrate(App.i18n.t('core.roundComplete'), function () {
      endScreen.classList.remove('hidden');
      renderStars();
    });
  }

  /* ---- Events ---- */
  $('#btnBackExplain').addEventListener('click', goMenu);
  $('#btnBackPlay').addEventListener('click', goMenu);
  $('#btnStart').addEventListener('click', startRound);
  btnNext.addEventListener('click', next);
  $('#btnRepeat').addEventListener('click', startRound);
  $('#btnBackMenuFinal').addEventListener('click', goMenu);

  goMenu();
})();
