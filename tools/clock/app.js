/* ============================================================
   Routime — El Reloj (autonomía: leer la hora).
   Cuatro mecánicas elegidas en la pantalla de inicio:
     - leer        Ver el reloj analógico → select la hora escrita.
     - poner       Leer la hora escrita → ajustar las agujas.
     - convertir   Emparejar reloj analógico con su hora digital
                   (y la inversa en la misma ronda).
     - situaciones Ver un timeOfDay del día → select el reloj.

   Datos en data.js (DATA.modos, DATA.niveles, DATA.momentos).
   Módulos compartidos en assets/js/. Textos en strings.<locale>.js.
   El error nunca se castiga: 2 attempts, pista socrática,
   respuesta correcta al segundo fallo, y la pregunta se repite
   al final (App.reinforce). Las estrellas solo suman.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'clock';
  var $ = App.utils.$;

  var startScreen = $('#startScreen');
  var screenLevels = $('#levelsScreen');
  var gameScreen = $('#gameScreen');
  var endScreen = $('#endScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, $('#modes'));
  var zoneQuestionEl = $('#questionZone');
  var textQuestionEl = $('#questionText');
  var optionsEl = $('#options');
  var feedbackEl = $('#feedback');
  var explanationWrap = $('#explanationWrap');
  var explanationEl = $('#explanation');
  var btnNext = $('#btnNext');
  var progressFill = $('#progressFill');
  var progressText = $('#progressText');
  var starsEl = $('#stars');

  /* Progreso persistente */
  var progress = App.storage.getWithStars(TOOL_ID);

  /* Estado de la ronda */
  var mode = null;
  var lvl = null;
  var questions = [];
  var index = 0;
  var roundHits = 0;
  /* The misses of the round are kept by App.reinforce (assets/js/feedback.js). */
  var inReinforce = false;
  var solved = false;
  var attempts = 0;
  /* Estado de borrador (modo "poner"). */
  var draftHour = null;
  var draftMinute = null;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;


  /* ---- Helpers de hora ---- */
  function hour12(h24) {
    var h = h24 % 12;
    return h === 0 ? 12 : h;
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function textHour(h, minute) {
    if (minute === 0)  return App.i18n.t('onTheHour').replace('{h}', h);
    if (minute === 15) return App.i18n.t('quarterPast').replace('{h}', h);
    if (minute === 30) return App.i18n.t('halfPast').replace('{h}', h);
    var next = h === 12 ? 1 : h + 1;
    return App.i18n.t('quarterTo').replace('{h}', next);
  }

  function hourDigital(h, m) { return pad2(h) + ':' + pad2(m); }

  function svgClock(h, minute) {
    var angleHour = ((h % 12) + minute / 60) * 30;
    var angleMinute = minute * 6;
    var numbers = [
      { n: 12, x: 50, y: 20 },
      { n: 3,  x: 80, y: 52 },
      { n: 6,  x: 50, y: 84 },
      { n: 9,  x: 20, y: 52 }
    ].map(function (p) {
      return '<text x="' + p.x + '" y="' + p.y + '" text-anchor="middle" ' +
        'font-size="12" font-weight="700" fill="var(--color-text)" ' +
        'style="font-family:var(--fuente)">' + p.n + '</text>';
    }).join('');
    return '<svg viewBox="0 0 100 100" width="120" height="120" role="img" aria-hidden="true">' +
      '<circle cx="50" cy="50" r="45" fill="#FFFFFF" stroke="var(--color-text)" stroke-width="4"/>' +
      numbers +
      '<line x1="50" y1="50" x2="50" y2="28" stroke="var(--color-text)" stroke-width="5" ' +
      'stroke-linecap="round" transform="rotate(' + angleHour + ' 50 50)"/>' +
      '<line x1="50" y1="50" x2="50" y2="18" stroke="var(--color-text)" stroke-width="3.5" ' +
      'stroke-linecap="round" transform="rotate(' + angleMinute + ' 50 50)"/>' +
      '<circle cx="50" cy="50" r="3" fill="var(--color-text)"/>' +
      '</svg>';
  }

  function hourRandom() { return 1 + Math.floor(Math.random() * 12); }

  function minuteRandom() {
    var opts = lvl.minutes;
    return opts[Math.floor(Math.random() * opts.length)];
  }

  function differentCombo(exclude) {
    var h, m, attempts = 0;
    do {
      h = hourRandom();
      m = minuteRandom();
      attempts++;
    } while (exclude.some(function (e) { return e.h === h && e.m === m; }) && attempts < 30);
    return { h: h, m: m };
  }

  /* ---- Constructores de pregunta (uno por mecánica) ---- */
  function questionRead() {
    var h = hourRandom();
    var m = minuteRandom();
    var used = [{ h: h, m: m }];
    var options = [{ text: textHour(h, m), isCorrect: true }];
    while (options.length < 3) {
      var d = differentCombo(used);
      used.push(d);
      var text = textHour(d.h, d.m);
      if (options.some(function (o) { return o.text === text; })) continue;
      options.push({ text: text, isCorrect: false });
    }
    return { type: 'read', hour: h, minute: m, options: options };
  }

  function questionPut() {
    return {
      type: 'put',
      hour: hourRandom(),
      minute: minuteRandom()
    };
  }

  function questionConvert() {
    var h = hourRandom();
    var m = minuteRandom();
    var used = [{ h: h, m: m }];
    var options = [{ h: h, m: m, isCorrect: true }];
    while (options.length < 3) {
      var d = differentCombo(used);
      used.push(d);
      options.push({ h: d.h, m: d.m, isCorrect: false });
    }
    return { type: 'convert', hour: h, minute: m, options: options };
  }

  function questionSituation() {
    var moments = bank().moments;
    var timeOfDay = moments[Math.floor(Math.random() * moments.length)];
    var h = hour12(timeOfDay.hour);
    var m = minuteRandom();
    var used = [{ h: h, m: m }];
    var options = [{ h: h, m: m, isCorrect: true }];
    while (options.length < 3) {
      var d = differentCombo(used);
      used.push(d);
      options.push({ h: d.h, m: d.m, isCorrect: false });
    }
    return { type: 'situations', timeOfDay: timeOfDay, options: options };
  }

  /* ---- Pantallas de inicio (modo → nivel → juego) ---- */
  function paintModes() {
    var container = $('#modes');
    if (!container) return;
    container.innerHTML = '';
    bank().modes.forEach(function (m) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-mode';
      btn.innerHTML =
        '<strong data-i18n="mode.' + m.id + '.name">' +
          App.i18n.t('mode.' + m.id + '.name') +
        '</strong>' +
        '<span class="mode-description" data-i18n="mode.' + m.id + '.description">' +
          App.i18n.t('mode.' + m.id + '.description') +
        '</span>';
      btn.addEventListener('click', function () { chooseMode(m); });
      container.appendChild(btn);
    });
  }

  function chooseMode(m) {
    mode = m;
    if (startScreen) startScreen.classList.add('hidden');
    screenLevels.classList.remove('hidden');
    renderLevels();
  }

  function renderLevels() {
    var container = $('#levels');
    container.innerHTML = '';
    bank().levels.forEach(function (n) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-level';
      btn.innerHTML = n.name + ' — ' + n.description;
      btn.addEventListener('click', function () { startRound(n); });
      container.appendChild(btn);
    });
  }

  function startRound(n) {
    lvl = n;
    var builders = {
      read: questionRead,
      put: questionPut,
      convert: questionConvert,
      situations: questionSituation
    };
    questions = [];
    for (var i = 0; i < bank().perRound; i++) {
      var q = builders[mode.id]();
      if (mode.id === 'convert') {
        q.direction = (i % 2 === 0) ? 'a2d' : 'd2a';
      }
      questions.push(q);
    }
    index = 0;
    roundHits = 0;
    inReinforce = false;
    App.reinforce.start();
    screenLevels.classList.add('hidden');
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();
    render();
  }

  function renderProgress() {
    var total = bank().perRound;
    progressFill.style.width = ((index / total) * 100) + '%';
    progressText.textContent = '';
  }

  /* ---- Render ---- */
  function render() {
    var p = questions[index];
    solved = false;
    attempts = 0;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    explanationWrap.classList.add('hidden');
    explanationEl.textContent = '';
    btnNext.classList.add('hidden');
    optionsEl.innerHTML = '';
    optionsEl.className = 'stack-list';
    var live = zoneQuestionEl.querySelector('.digital-live');
    if (live) stopDigital(live);
    zoneQuestionEl.innerHTML = '';
    draftHour = null;
    draftMinute = null;
    textQuestionEl.textContent = '';

    if (!p) return;
    if (p.type === 'read')            renderRead(p);
    else if (p.type === 'put')      renderPut(p);
    else if (p.type === 'convert')  renderConvert(p);
    else if (p.type === 'situations') renderSituation(p);

    renderProgress();
    renderStars();
  }

  function renderRead(p) {
    zoneQuestionEl.innerHTML = svgClock(p.hour, p.minute);
    textQuestionEl.textContent = App.i18n.t('whatTime');
    App.utils.shuffle(p.options).forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.textContent = op.textContent;
      btn.addEventListener('click', function () { answer(btn, op.isCorrect, p); });
      optionsEl.appendChild(btn);
    });
  }

  function renderPut(p) {
    var startH = ((p.hour % 12) + 11) % 12 + 1;
    if (startH === p.hour) startH = ((p.hour % 12) + 6) % 12 + 1;
    var startM = lvl.minutes[0];
    draftHour = startH;
    draftMinute = startM;

    zoneQuestionEl.innerHTML =
      '<div class="objective-set">' +
        '<span class="objective-tag">' + App.i18n.t('putLabel') + '</span>' +
        '<span class="objective-time">' + textHour(p.hour, p.minute) + '</span>' +
      '</div>' +
      svgClock(draftHour, draftMinute);

    textQuestionEl.textContent = App.i18n.t('mode.put.question');

    optionsEl.className = 'stack-list options-steppers';
    optionsEl.innerHTML =
      htmlStepper('hour', App.i18n.t('putHour'), startH, 1, 12) +
      htmlStepper('minute', App.i18n.t('putMinute'), startM, 0, 59) +
      '<button type="button" class="btn btn-confirm" id="btnConfirmPut">' +
        App.i18n.t('putConfirm') + '</button>';

    bindStepper('hour', 1, 12);
    bindStepper('minute', 0, 59);

    $('#btnConfirmPut').addEventListener('click', function () {
      answer($('#btnConfirmPut'),
        draftHour === p.hour && draftMinute === p.minute,
        p);
    });
  }

  function htmlStepper(type, label, valueText, min, max) {
    return '<div class="stepper" data-tipo="' + type + '">' +
      '<span class="stepper-tag">' + label + '</span>' +
      '<button type="button" class="btn-step btn-step-down" aria-label="' +
        App.i18n.t('putDecrement') + '">−</button>' +
      '<span class="stepper-value" data-value="' + valueText + '">' + valueText + '</span>' +
      '<button type="button" class="btn-step btn-step-up" aria-label="' +
        App.i18n.t('putIncrement') + '">+</button>' +
      '</div>';
  }

  function bindStepper(type, min, max) {
    var root = optionsEl.querySelector('.stepper[data-tipo="' + type + '"]');
    if (!root) return;
    var valEl = root.querySelector('.stepper-value');
    function setVal(v) {
      if (v < min) v = max;
      if (v > max) v = min;
      valEl.setAttribute('data-value', String(v));
      valEl.textContent = String(v);
      if (type === 'hour') draftHour = v;
      else draftMinute = v;
      var svgHost = zoneQuestionEl.querySelector('svg');
      if (svgHost) {
        var tmp = document.createElement('div');
        tmp.innerHTML = svgClock(draftHour, draftMinute);
        svgHost.parentNode.replaceChild(tmp.firstChild, svgHost);
      }
    }
    root.querySelector('.btn-step-down').addEventListener('click', function () {
      setVal(parseInt(valEl.getAttribute('data-value'), 10) - 1);
    });
    root.querySelector('.btn-step-up').addEventListener('click', function () {
      setVal(parseInt(valEl.getAttribute('data-value'), 10) + 1);
    });
  }

  function stopDigital(host) {
    if (!host || !host.dataset.tickId) return;
    clearInterval(parseInt(host.dataset.tickId, 10));
    delete host.dataset.tickId;
  }

  function renderConvert(p) {
    if (p.direction === 'a2d') {
      zoneQuestionEl.innerHTML = svgClock(p.hour, p.minute);
      textQuestionEl.textContent = App.i18n.t('convertAnalogToDigital');
      App.utils.shuffle(p.options).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.innerHTML = '<span class="dig-pair">' + hourDigital(op.h, op.m) + '</span>';
        btn.setAttribute('aria-label', App.i18n.t('ariaClock').replace('{text}', hourDigital(op.h, op.m)));
        btn.addEventListener('click', function () { answer(btn, op.isCorrect, p); });
        optionsEl.appendChild(btn);
      });
    } else {
      zoneQuestionEl.innerHTML = '<div class="digital-face">' +
        '<span class="dig-pair">' + hourDigital(p.hour, p.minute) + '</span></div>';
      textQuestionEl.textContent = App.i18n.t('convertDigitalToAnalog');
      optionsEl.className = 'stack-list options-clock';
      App.utils.shuffle(p.options).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option option-clock';
        btn.innerHTML = svgClock(op.h, op.m);
        btn.setAttribute('aria-label', App.i18n.t('ariaClock').replace('{text}', textHour(op.h, op.m)));
        btn.addEventListener('click', function () { answer(btn, op.isCorrect, p); });
        optionsEl.appendChild(btn);
      });
    }
  }

  function renderSituation(p) {
    zoneQuestionEl.innerHTML = '<div class="timeOfDay-pictogram" aria-hidden="true">' +
      p.timeOfDay.picto + '</div>';
    textQuestionEl.textContent = App.i18n.t('timeOfDay.' + p.timeOfDay.id + '.question');
    optionsEl.className = 'stack-list options-clock';
    App.utils.shuffle(p.options).forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option option-clock';
      btn.innerHTML = svgClock(op.h, op.m);
      btn.setAttribute('aria-label', App.i18n.t('ariaClock').replace('{text}', textHour(op.h, op.m)));
      btn.addEventListener('click', function () { answer(btn, op.isCorrect, p); });
      optionsEl.appendChild(btn);
    });
  }

  /* ---- Evaluación (compartida por las 4 mecánicas) ---- */
  function correctText(p) {
    if (p.type === 'read') {
      var c0 = p.options.filter(function (o) { return o.isCorrect; })[0];
      return c0 ? c0.textContent : '';
    }
    if (p.type === 'put') return textHour(p.hour, p.minute);
    if (p.type === 'convert') {
      var c1 = p.options.filter(function (o) { return o.isCorrect; })[0];
      return p.direction === 'a2d'
        ? hourDigital(c1.h, c1.m)
        : textHour(c1.h, c1.m);
    }
    if (p.type === 'situations') {
      var c2 = p.options.filter(function (o) { return o.isCorrect; })[0];
      return textHour(c2.h, c2.m);
    }
    return '';
  }

  function showExplanation(isCorrect, p) {
    var prefix = isCorrect ? App.i18n.t('explanationCorrect')
                             : App.i18n.t('explanationIncorrectA');
    explanationEl.textContent = prefix + correctText(p) + '.';
    explanationWrap.classList.remove('hidden');
  }

  /* Método socrático: en el primer fallo no se da la respuesta —
     se anima a mirar de nuevo. Solo en el segundo fallo se explica
     la hora correcta (showExplanation). */
  function showHint(p) {
    var key;
    if (p.type === 'read') key = 'hintRead';
    else if (p.type === 'situations') key = 'hintMatch';
    else if (p.type === 'put') key = 'hintPut';
    else key = 'hintConvert';
    explanationEl.textContent = App.i18n.t(key);
    explanationWrap.classList.remove('hidden');
  }

  function answer(btn, isCorrect, p) {
    if (solved) return;
    if (isCorrect) {
      if (inReinforce) {
        explanationEl.textContent = '';
        explanationWrap.classList.add('hidden');
      } else {
        showExplanation(isCorrect, p);
      }
      solved = true;
      App.feedback.markCorrect(btn, App.utils.$$('#options .btn-option, #options .btn-step'));
      App.utils.$$('#btnConfirmPut').forEach(function (b) { b.disabled = true; });
      btn.classList.add('correct');
      App.feedback.success(feedbackEl);
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      roundHits += 1;
      save();
      renderStars();
      btnNext.classList.remove('hidden');
      btnNext.focus();
    } else {
      attempts += 1;
      if (attempts === 1 && !inReinforce) App.reinforce.add('q' + index, p);
      var answerAfterHint = attempts > 1;
      showHint(p);
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage(feedbackEl);
      App.feedback.lockUntilAck(
        App.utils.$$('#options .btn-option, #options .btn-step, #btnConfirmPut'),
        explanationWrap, function () { if (answerAfterHint) showExplanation(isCorrect, p); });
    }
  }

  function next() {
    index += 1;
    optionsEl.className = 'stack-list';
    if (index >= questions.length) {
      if (!inReinforce) {
        var replay = App.reinforce.consume();
        if (replay.length) {
          questions = replay.map(function (entry) { return entry.payload; });
          index = 0;
          inReinforce = true;
          render();
          return;
        }
      }
      inReinforce = false;
      App.reinforce.clear();
      endRound();
      return;
    }
    render();
  }

  function endRound() {
    save();
    pair.leave(false);
    App.utils.showEnd(gameScreen, endScreen);
    $('#endSummary').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ---- Eventos ---- */
  $('#btnNext').addEventListener('click', next);
  $('#repeatBtn').addEventListener('click', function () { startRound(lvl); });
  function backAModes() {
    endScreen.classList.add('hidden');
    if (screenLevels) screenLevels.classList.add('hidden');
    pair.leave(true);
    if (startScreen) startScreen.classList.remove('hidden');
  }
  var btnOtherMode = $('#btnOtherMode');
  var btnOtherModeFinal = $('#btnOtherModeFinal');
  if (btnOtherMode) btnOtherMode.addEventListener('click', backAModes);
  if (btnOtherModeFinal) btnOtherModeFinal.addEventListener('click', backAModes);

  paintModes();
  renderStars();
  if (startScreen) startScreen.classList.remove('hidden');
})();
