/* ============================================================
   Routime — Emergencias (autonomía: reconocer una emergencia
   de verdad y practicar cómo pedir help)
   Datos en data.js (DATA.reconocer, DATA.llamadas, DATA.ascensor).
   Tres actividades elegibles desde un menú (regla 10: una acción
   principal por pantalla):
   - "¿Es una emergencia?": dos pasos. Primero, la persona pone la
     situación en una de tres cajas (emergencia, urgente, no es una
     emergencia). Después elige qué hace, entre tres acciones, como
     antes. Las situaciones mezclan emergencias reales con cosas que no
     lo son, para que el contraste enseñe a distinguir. Sin niveles: la
     mezcla de dificultad es a propósito (contraste didáctico), no
     progresión.
   - "Practica la llamada": ordenar 3 steps (motor de Lista de
     Tareas) siempre en el mismo orden — name, qué pasa, dónde
     estás — cambiando solo la emergencia descrita, para aprender la
     estructura y no un guion fijo.
   - "Atrapado en el ascensor": subactividad con escenario guiado de
     dos etapas (qué hacer y qué decir por el interfono). Es una
     emergencia con reglas propias, por eso vive aquí y no suelta
     en otra actividad.
   El error nunca se castiga (regla 5); pista socrática en el primer
   fallo (regla 12).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'emergencias';
  var $ = App.utils.$;

  var menuScreen = $('#menuScreen');
  var screenRecognize = $('#screenReconocer');
  var screenCall = $('#screenLlamada');
  var screenElevator = $('#screenAscensor');
  var endScreen = $('#endScreen');
  var starsEl = $('#stars');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completadoReconocer) progress.completadoReconocer = 0;
  if (!progress.completadoLlamada) progress.completadoLlamada = 0;
  if (!progress.completadoAscensor) progress.completadoAscensor = 0;

  var activityCurrent = null; /* 'reconocer' | 'llamada' | 'ascensor' */

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  function hideAll() {
    [menuScreen, screenRecognize, screenCall, screenElevator, endScreen].forEach(function (p) {
      p.classList.add('hidden');
    });
  }

  function goMenu() {
    hideAll();
    renderMenu();
    menuScreen.classList.remove('hidden');
  }

  function renderMenu() {
    $('#marcaReconocer').textContent = '';
    $('#marcaLlamada').textContent = '';
    $('#marcaAscensor').textContent = '';
    renderStars();
  }

  /* ================= Actividad 1: ¿Es una emergencia? ================= */
  var itemsRecognize = [];
  var idxR = 0;
  var hitsR = 0;
  var resueltoR = false;
  var attemptsR = 0;

  var situationPictoEl = $('#situationPicto');
  var situationTextEl = $('#situationText');
  var optionsREl = $('#optionsReconocer');
  var feedbackREl = $('#feedbackReconocer');
  var explanationRWrap = $('#explanationReconocerWrap');
  var explanationREl = $('#explanationReconocer');
  var progressRFill = $('#progressReconocerFill');
  var progressRText = $('#progressReconocerText');
  var btnNextRecognize = $('#btnNextReconocer');
  var faseReconocerEl = $('#faseReconocer');
  var boxesReconocerEl = $('#boxesReconocer');
  var boxOkR = false;
  var attemptsBoxR = 0;
  /* The first step asks what kind of situation it is; the three boxes are these kinds. */
  var BOX_KEYS = { emergency: 'boxEmergency', urgent: 'boxUrgent', none: 'boxNone' };
  var TYPE_KEYS = { emergency: 'typeEmergency', urgent: 'typeUrgent', none: 'typeNone' };

  function startRecognize() {
    activityCurrent = 'reconocer';
    itemsRecognize = App.utils.shuffle(bank().reconocer).slice(0, bank().porRound);
    idxR = 0;
    hitsR = 0;
    hideAll();
    screenRecognize.classList.remove('hidden');
    renderRecognize();
  }

  function paintProgressR() {
    var perRound = bank().porRound;
    progressRFill.style.width = ((idxR / perRound) * 100) + '%';
    progressRText.textContent = '';
  }

  function renderRecognize() {
    var item = itemsRecognize[idxR];
    resueltoR = false;
    boxOkR = false;
    attemptsR = 0;
    attemptsBoxR = 0;
    situationPictoEl.textContent = item.picto;
    situationTextEl.textContent = item.situation;
    feedbackREl.textContent = '';
    feedbackREl.className = 'feedback';
    explanationRWrap.classList.add('hidden');
    explanationREl.textContent = '';
    btnNextRecognize.classList.add('hidden');
    optionsREl.innerHTML = '';
    optionsREl.classList.add('hidden');
    paintBoxes(item);

    paintProgressR();
    renderStars();
  }

  /* Step 1: the person sorts the situation into one of three boxes. Each box is a game move: a right one
     opens the actions, a wrong one gets the hint and waits for «Entendido» (no punishment). */
  function paintBoxes(item) {
    faseReconocerEl.textContent = App.i18n.t('faseType');
    boxesReconocerEl.innerHTML = '';
    boxesReconocerEl.classList.remove('hidden');
    App.utils.shuffle(['emergency', 'urgent', 'none']).forEach(function (type) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.setAttribute('data-tipo', type);
      btn.textContent = App.i18n.t(BOX_KEYS[type]);
      btn.addEventListener('click', function () { answerBox(btn, type, item); });
      boxesReconocerEl.appendChild(btn);
    });
  }

  function answerBox(btn, type, item) {
    if (boxOkR || btn.disabled) return;
    if (type === item.type) {
      boxOkR = true;
      btn.classList.add('correct');
      App.feedback.markCorrect(btn, App.utils.$$('#boxesReconocer .btn-option'));
      App.feedback.success(feedbackREl);
      explanationREl.textContent = App.i18n.t('boxRight');
      explanationRWrap.classList.remove('hidden');
      showActions(item);
      return;
    }
    attemptsBoxR += 1;
    var explainAfterHint = attemptsBoxR > 1;
    explanationREl.textContent = App.i18n.t('hint') + '"' + item.situation + '"';
    explanationRWrap.classList.remove('hidden');
    btn.classList.add('encourage');
    btn.disabled = true;
    App.feedback.encourage(feedbackREl);
    App.feedback.lockUntilAck(App.utils.$$('#boxesReconocer .btn-option'), explanationRWrap, function () {
      if (!explainAfterHint) return;
      explanationREl.textContent = App.i18n.t('boxExplain').replace('{tipo}', App.i18n.t(TYPE_KEYS[item.type]));
      explanationRWrap.classList.remove('hidden');
    });
  }

  /* Step 2: the three actions of the situation, as before. */
  function showActions(item) {
    boxesReconocerEl.classList.add('hidden');
    faseReconocerEl.textContent = App.i18n.t('faseAction');
    optionsREl.innerHTML = '';
    optionsREl.classList.remove('hidden');
    var options = App.utils.shuffle(item.options.map(function (opt, i) {
      return { text: opt, isCorrect: i === item.correct };
    }));
    options.forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.textContent = op.text;
      btn.addEventListener('click', function () { answerRecognize(btn, op.isCorrect, item); });
      optionsREl.appendChild(btn);
    });
  }

  function showExplanationR(isCorrect, item) {
    var text = isCorrect
      ? App.i18n.t('explanationCorrect')
      : App.i18n.t('explanationIncorrectaA') + item.options[item.correct] + '.';
    explanationREl.textContent = text;
    explanationRWrap.classList.remove('hidden');
  }

  function answerRecognize(btn, isCorrect, item) {
    if (resueltoR) return;
    if (isCorrect) {
      showExplanationR(isCorrect, item);
      resueltoR = true;
      btn.classList.add('correct');
      App.feedback.markCorrect(btn, App.utils.$$('#optionsReconocer .btn-option'));
      App.feedback.success(feedbackREl);
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      hitsR += 1;
      save();
      renderStars();
      btnNextRecognize.classList.remove('hidden');
      btnNextRecognize.focus();
    } else {
      attemptsR += 1;
      var answerAfterHint = attemptsR > 1;
      explanationREl.textContent = App.i18n.t('hint') + '"' + item.situation + '"';
        explanationRWrap.classList.remove('hidden');
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage(feedbackREl);
      App.feedback.lockUntilAck(App.utils.$$('#optionsReconocer .btn-option'), explanationRWrap, function () { if (answerAfterHint) showExplanationR(isCorrect, item); });
    }
  }

  function nextRecognize() {
    idxR += 1;
    if (idxR >= bank().porRound) {
      finishRecognize();
    } else {
      renderRecognize();
    }
  }

  function finishRecognize() {
    progress.completadoReconocer += 1;
    save();
    hideAll();
    endScreen.classList.remove('hidden');
    $('#summaryFinal').textContent = '';
$('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ================= Actividad 2: practica la llamada ================= */
  var listsCall = [];
  var idxL = 0;
  var hitsL = 0;
  var nextExpectedL = 0;
  var slotsL = [];

  var listTitleEl = $('#listTitle');
  var sequenceEl = $('#sequence');
  var disponiblesEl = $('#disponibles');
  var feedbackLEl = $('#feedbackLlamada');
  var progressLFill = $('#progressLlamadaFill');
  var progressLText = $('#progressLlamadaText');

  function startCall() {
    activityCurrent = 'llamada';
    listsCall = App.utils.shuffle(bank().llamadas);
    idxL = 0;
    hitsL = 0;
    hideAll();
    screenCall.classList.remove('hidden');
    renderCall();
  }

  function paintProgressL() {
    var total = listsCall.length;
    progressLFill.style.width = ((idxL / total) * 100) + '%';
    progressLText.textContent = '';
  }

  function renderCall() {
    var list = listsCall[idxL];
    nextExpectedL = 0;
    slotsL = new Array(list.items.length).fill(null);
    feedbackLEl.textContent = '';
    feedbackLEl.className = 'feedback';
    listTitleEl.textContent = list.name;

    paintSlotsL();

    disponiblesEl.innerHTML = '';
    App.utils.shuffle(list.items.map(function (item, order) {
      return { item: item, orden: order };
    })).forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn task-btn';
      btn.innerHTML = '<span class="task-pictogram" aria-hidden="true">' + p.item.picto + '</span>' +
        '<span class="task-text">' + p.item.text + '</span>';
      btn.setAttribute('aria-label', App.i18n.t('ariaStep') + ': ' + p.item.text);
      btn.addEventListener('click', function () { tapL(p.orden, btn); });
      disponiblesEl.appendChild(btn);
    });

    paintProgressL();
    renderStars();
  }

  function paintSlotsL() {
    sequenceEl.innerHTML = '';
    slotsL.forEach(function (item, i) {
      var div = document.createElement('div');
      div.className = 'slot' + (item ? ' filled' : '');
      if (item) {
        div.innerHTML = '<span class="task-pictogram" aria-hidden="true">' + item.picto + '</span>' +
          '<span class="task-text">' + item.text + '</span>';
      } else {
        div.textContent = String(i + 1);
      }
      sequenceEl.appendChild(div);
    });
  }

  function tapL(order, btn) {
    var list = listsCall[idxL];
    if (order === nextExpectedL) {
      slotsL[order] = list.items[order];
      paintSlotsL();
      btn.disabled = true;
      btn.classList.add('placed');
      App.feedback.success(feedbackLEl);
      nextExpectedL += 1;
      if (nextExpectedL >= list.items.length) {
        finishTaskL();
      }
    } else {
      App.feedback.encourage(feedbackLEl);
    }
  }

  function finishTaskL() {
    progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
    hitsL += 1;
    save();
    renderStars();
    idxL += 1;
    /* The success message stays until «Entendido», then the next list (or the end). */
    App.feedback.waitAck(feedbackLEl, idxL >= listsCall.length ? finishCall : renderCall);
  }

  function finishCall() {
    progress.completadoLlamada += 1;
    save();
    hideAll();
    endScreen.classList.remove('hidden');
    $('#summaryFinal').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ============== Subactividad 3: Atrapado en el ascensor ==============
     Escenario guiado de dos etapas: "qué hago" (pedir ayuda, decir
     dónde, esperar sin forzar la puerta) y "qué digo" (la llamada por
     el interfono). Motor de pasos: narración y preguntas de 3
     opciones. La opción correcta muestra su explicación y un botón
     "Continuar"; la incorrecta se desactiva, muestra su pista y
     espera a "Entendido" (App.feedback.lockUntilAck) antes de
     dejar volver a intentar. */
  var stepsElevator = [];
  var idxA = 0;

  var elevatorTitleEl = $('#ascensorTitle');
  var ascHistoriaEl = $('#ascensorHistoria');
  var elevatorFeedbackEl = $('#ascensorFeedback');
  var elevatorTipEl = $('#ascensorConsejo');
  var elevatorTipTextEl = $('#ascensorConsejoText');
  var elevatorQuestionEl = $('#ascensorQuestion');
  var elevatorOptionsEl = $('#ascensorOptions');
  var elevatorExplanationWrap = $('#ascensorExplanationWrap');
  var elevatorExplanationEl = $('#ascensorExplanation');
  var btnNextElevator = $('#btnNextAscensor');
  var elevatorRuleEl = $('#ascensorRegla');
  var elevatorRuleTextEl = $('#ascensorReglaText');

  function startElevator() {
    activityCurrent = 'ascensor';
    var data = bank().ascensor;
    stepsElevator = data.escenario.steps.concat(data.llamada.steps);
    idxA = 0;
    elevatorTitleEl.textContent = data.titleEscenario;
    ascHistoriaEl.innerHTML = '';
    elevatorRuleEl.classList.add('hidden');
    elevatorRuleTextEl.textContent = data.escenario.regla + ' ' + data.llamada.regla;
    hideAll();
    screenElevator.classList.remove('hidden');
    nextStepA();
  }

  function clearZoneA() {
    elevatorOptionsEl.innerHTML = '';
    elevatorQuestionEl.classList.add('hidden');
    elevatorTipEl.classList.add('hidden');
    elevatorExplanationWrap.classList.add('hidden');
    btnNextElevator.classList.add('hidden');
    elevatorFeedbackEl.textContent = '';
    elevatorFeedbackEl.className = 'feedback';
  }

  function narracionA(step) {
    var row = document.createElement('div');
    row.className = 'asc-linea';
    var picto = document.createElement('span');
    picto.className = 'asc-pictogram';
    picto.setAttribute('aria-hidden', 'true');
    picto.textContent = step.picto || '';
    var texto = document.createElement('span');
    texto.className = 'asc-text';
    texto.textContent = step.text;
    row.appendChild(picto);
    row.appendChild(texto);
    ascHistoriaEl.appendChild(row);
    ascHistoriaEl.scrollTop = ascHistoriaEl.scrollHeight;
    return row;
  }

  function nextStepA() {
    if (!stepsElevator.length) return;
    if (idxA >= stepsElevator.length) {
      finishElevator();
      return;
    }
    var data = bank().ascensor;
    /* Al empezar la segunda etapa cambia el título de la pantalla. */
    if (idxA === data.escenario.steps.length) {
      elevatorTitleEl.textContent = data.titleLlamada;
    }
    var step = stepsElevator[idxA];
    idxA += 1;
    if (step.type === 'narracion') {
      var linea = narracionA(step);
      /* No timer: the story lines of a run appear at once in the history. The last line of a run
         waits for «Understood» before the next question. */
      if (stepsElevator[idxA] && stepsElevator[idxA].type === 'narracion') {
        nextStepA();
      } else {
        App.feedback.waitAck(linea, function () {
          if (activityCurrent === 'ascensor') nextStepA();
        });
      }
    } else {
      paintQuestionA(step);
    }
  }

  function paintQuestionA(step) {
    clearZoneA();
    elevatorQuestionEl.textContent = step.text;
    elevatorQuestionEl.classList.remove('hidden');
    App.utils.shuffle(step.opciones).forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.textContent = op.texto;
      btn.addEventListener('click', function () { answerA(btn, op); });
      elevatorOptionsEl.appendChild(btn);
    });
  }

  function answerA(btn, op) {
    if (op.correct) {
      App.feedback.markCorrect(btn, elevatorOptionsEl.querySelectorAll('.btn-option'));
      btn.classList.add('correct');
      App.feedback.success(elevatorFeedbackEl);
      elevatorExplanationEl.textContent = op.explanation;
      elevatorExplanationWrap.classList.remove('hidden');
      btnNextElevator.classList.remove('hidden');
      btnNextElevator.focus();
    } else {
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage(elevatorFeedbackEl);
      elevatorTipTextEl.textContent = op.hint || App.i18n.t('ascensorHint');
      elevatorTipEl.classList.remove('hidden');
      App.feedback.lockUntilAck(elevatorOptionsEl.querySelectorAll('.btn-option'), elevatorTipEl);
    }
  }

  function finishElevator() {
    progress.stars += 1;
    progress.completadoAscensor += 1;
    save();
    renderStars();
    if (App.feedback && App.feedback.star) App.feedback.star();
    elevatorRuleEl.classList.remove('hidden');
    App.feedback.celebrate(App.i18n.t('ascensorSuperado'));
  }

  /* ---- Eventos ---- */
  $('#cardReconocer').addEventListener('click', startRecognize);
  $('#cardLlamada').addEventListener('click', startCall);
  $('#cardAscensor').addEventListener('click', startElevator);
  $('#btnBackReconocer').addEventListener('click', goMenu);
  $('#btnBackLlamada').addEventListener('click', goMenu);
  $('#btnBackAscensor').addEventListener('click', goMenu);
  var btnRepeatElevator = $('#btnRepeatAscensor');
  if (btnRepeatElevator) btnRepeatElevator.addEventListener('click', startElevator);
  var btnMenuElevator = $('#btnMenuAscensor');
  if (btnMenuElevator) btnMenuElevator.addEventListener('click', goMenu);
  btnNextRecognize.addEventListener('click', nextRecognize);
  btnNextElevator.addEventListener('click', function () {
    clearZoneA();
    nextStepA();
  });
  $('#btnRepeat').addEventListener('click', function () {
    if (activityCurrent === 'reconocer') startRecognize();
    else if (activityCurrent === 'ascensor') startElevator();
    else startCall();
  });
  $('#btnBackMenuFinal').addEventListener('click', goMenu);


  goMenu();
})();

