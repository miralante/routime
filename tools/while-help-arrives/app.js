/* ============================================================
   Routime — While Help Is On Its Way (autonomy: what to do
   after calling 112, while the ambulance / fire brigade / police is coming).
   Data in data.js (DATA.queHago, DATA.steps). Two activities
   chosen from a menu (rule 10: one main action per screen):
   - "What do I do now?": a 3-option quiz (Situations engine)
     on safe actions while waiting — the correct one is always
     what is taught in basic first aid (get out, do not move,
     press, recovery position, do not give anything by mouth,
     do not induce vomiting). A mistake is NEVER punished.
   - "Order the steps": Task List engine with 3 immediate actions
     for a specific emergency. The structure changes with each
     emergency so that sequencing is LEARNED, not a fixed script.
   No levels (rule 13 does not apply: each round already mixes difficulty
   on purpose, as teaching contrast, not as progression).
   Socratic hint at the first mistake (rule 12).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'while-help-arrives';
  var $ = App.utils.$;

  var screenMenu = $('#menuScreen');
  var screenWhatToDo = $('#screenQueHago');
  var screenSort = $('#screenArrange');
  var endScreen = $('#endScreen');
  var starsEl = $('#stars');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  /* Keys renamed to English: carry over saved progress, then drop the old names. */
  if (progress.completadoArrange === undefined && progress.completadoOrdenar !== undefined) progress.completadoArrange = progress.completadoOrdenar;
  delete progress.completadoOrdenar;
  if (!progress.completadoQueHago) progress.completadoQueHago = 0;
  if (!progress.completadoArrange) progress.completadoArrange = 0;

  var activityCurrent = null; /* 'queHago' | 'arrange' */

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save;
  var renderStars = glue.paintStars;
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  function hideAll() {
    [screenMenu, screenWhatToDo, screenSort, endScreen].forEach(function (p) {
      p.classList.add('hidden');
    });
  }

  function goMenu() {
    hideAll();
    paintMenu();
    screenMenu.classList.remove('hidden');
  }

  function paintMenu() {
    $('#marcaQueHago').textContent = '';
    $('#marcaArrange').textContent = '';
    renderStars();
  }

  /* ================= Activity 1: What do I do now? ================= */
  var itemsWhatToDo = [];
  var idxQ = 0;
  var hitsQ = 0;
  var resueltoQ = false;
  var attemptsQ = 0;

  var situationPictoEl = $('#situationPicto');
  var situationTextEl = $('#situationText');
  var optionsQEl = $('#optionsQueHago');
  var feedbackQEl = $('#feedbackQueHago');
  var explanationQWrap = $('#explanationQueHagoWrap');
  var explanationQEl = $('#explanationQueHago');
  var progressQFill = $('#progressQueHagoFill');
  var progressQText = $('#progressQueHagoText');
  var btnNextWhatToDo = $('#btnNextQueHago');

  function startWhatToDo() {
    activityCurrent = 'queHago';
    /* The name of the activity, above the screen: the header only says the tool. */
    App.activityName.show($('#cardQueHago'));
    itemsWhatToDo = App.utils.shuffle(bank().queHago).slice(0, bank().porRound);
    idxQ = 0;
    hitsQ = 0;
    hideAll();
    screenWhatToDo.classList.remove('hidden');
    renderWhatToDo();
  }

  function paintProgressQ() {
    var perRound = bank().porRound;
    progressQFill.style.width = ((idxQ / perRound) * 100) + '%';
    progressQText.textContent = '';
  }

  function renderWhatToDo() {
    var item = itemsWhatToDo[idxQ];
    resueltoQ = false;
    attemptsQ = 0;
    situationPictoEl.textContent = item.pictogram;
    situationTextEl.textContent = item.situation;
    feedbackQEl.textContent = '';
    feedbackQEl.className = 'feedback';
    explanationQWrap.classList.add('hidden');
    explanationQEl.textContent = '';
    btnNextWhatToDo.classList.add('hidden');
    optionsQEl.innerHTML = '';

    var optionsValue = App.utils.shuffle(item.options.map(function (opt, i) {
      return { text: opt, isCorrect: i === item.correct };
    }));
    optionsValue.forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.textContent = op.text;
      btn.addEventListener('click', function () { answerWhatToDo(btn, op.isCorrect, item); });
      optionsQEl.appendChild(btn);
    });

    paintProgressQ();
    renderStars();
  }

  function showExplanationQ(isCorrect, item) {
    var textValue = isCorrect
      ? App.i18n.t('explanationCorrect')
      : App.i18n.t('explanationIncorrectaA') + item.options[item.correct] + '.';
    explanationQEl.textContent = textValue;
    explanationQWrap.classList.remove('hidden');
  }

  function answerWhatToDo(btn, isCorrect, item) {
    if (resueltoQ) return;
    if (isCorrect) {
      showExplanationQ(isCorrect, item);
      resueltoQ = true;
      btn.classList.add('correct');
      App.feedback.markCorrect(btn, App.utils.$$('#optionsQueHago .btn-option'));
      App.feedback.success(feedbackQEl);
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      hitsQ += 1;
      save();
      renderStars();
      btnNextWhatToDo.classList.remove('hidden');
      btnNextWhatToDo.focus();
    } else {
      attemptsQ += 1;
      var answerAfterHint = attemptsQ > 1;
      explanationQEl.textContent = App.i18n.t('hint') + '"' + item.situation + '"';
        explanationQWrap.classList.remove('hidden');
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage(feedbackQEl);
      App.feedback.lockUntilAck(App.utils.$$('#optionsQueHago .btn-option'), explanationQWrap, function () { if (answerAfterHint) showExplanationQ(isCorrect, item); });
    }
  }

  function nextWhatToDo() {
    idxQ += 1;
    if (idxQ >= bank().porRound) {
      finishWhatToDo();
    } else {
      renderWhatToDo();
    }
  }

  function finishWhatToDo() {
    progress.completadoQueHago += 1;
    save();
    hideAll();
    endScreen.classList.remove('hidden');
    $('#summaryFinal').textContent = '';
    $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ================= Activity 2: order the steps ================= */
  var listsSort = [];
  var idxO = 0;
  var hitsO = 0;
  var nextExpectedO = 0;
  var slotsO = [];

  var listTitleEl = $('#listTitle');
  var sequenceEl = $('#sequence');
  var disponiblesEl = $('#disponibles');
  var feedbackOEl = $('#feedbackArrange');
  var progressOFill = $('#progressArrangeFill');
  var progressOText = $('#progressArrangeText');

  function startSort() {
    activityCurrent = 'ordenar';
    /* The name of the activity, above the screen: the header only says the tool. */
    App.activityName.show($('#cardArrange'));
    listsSort = App.utils.shuffle(bank().steps);
    idxO = 0;
    hitsO = 0;
    hideAll();
    screenSort.classList.remove('hidden');
    renderSort();
  }

  function paintProgressO() {
    var total = listsSort.length;
    progressOFill.style.width = ((idxO / total) * 100) + '%';
    progressOText.textContent = '';
  }

  function renderSort() {
    var list = listsSort[idxO];
    nextExpectedO = 0;
    slotsO = new Array(list.items.length).fill(null);
    feedbackOEl.textContent = '';
    feedbackOEl.className = 'feedback';
    listTitleEl.textContent = list.name;

    paintSlotsO();

    disponiblesEl.innerHTML = '';
    App.utils.shuffle(list.items.map(function (item, order) {
      return { item: item, orden: order };
    })).forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn task-btn';
      btn.innerHTML = '<span class="task-pictogram" aria-hidden="true">' + p.item.pictogram + '</span>' +
        '<span class="task-text">' + p.item.text + '</span>';
      btn.setAttribute('aria-label', App.i18n.t('ariaStep') + ': ' + p.item.text);
      btn.addEventListener('click', function () { tapO(p.orden, btn); });
      disponiblesEl.appendChild(btn);
    });

    paintProgressO();
    renderStars();
  }

  function paintSlotsO() {
    sequenceEl.innerHTML = '';
    slotsO.forEach(function (item, i) {
      var div = document.createElement('div');
      div.className = 'slot' + (item ? ' full' : '');
      if (item) {
        div.innerHTML = '<span class="task-pictogram" aria-hidden="true">' + item.pictogram + '</span>' +
          '<span class="task-text">' + item.text + '</span>';
      } else {
        div.textContent = String(i + 1);
      }
      sequenceEl.appendChild(div);
    });
  }

  function tapO(order, btn) {
    var list = listsSort[idxO];
    if (order === nextExpectedO) {
      slotsO[order] = list.items[order];
      paintSlotsO();
      btn.disabled = true;
      btn.classList.add('placed');
      App.feedback.success(feedbackOEl);
      nextExpectedO += 1;
      if (nextExpectedO >= list.items.length) {
        finishTaskO();
      }
    } else {
      App.feedback.encourage(feedbackOEl);
    }
  }

  function finishTaskO() {
    progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
    hitsO += 1;
    save();
    renderStars();
    idxO += 1;
    /* The success message stays until «Entendido», then the next list (or the end). */
    App.feedback.waitAck(feedbackOEl, idxO >= listsSort.length ? finishSort : renderSort);
  }

  function finishSort() {
    progress.completadoArrange += 1;
    save();
    hideAll();
    endScreen.classList.remove('hidden');
    $('#summaryFinal').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ---- Eventos ---- */
  $('#cardQueHago').addEventListener('click', startWhatToDo);
  $('#cardArrange').addEventListener('click', startSort);
  $('#btnBackQueHago').addEventListener('click', goMenu);
  $('#btnBackArrange').addEventListener('click', goMenu);
  btnNextWhatToDo.addEventListener('click', nextWhatToDo);
  $('#btnRepeat').addEventListener('click', function () {
    if (activityCurrent === 'queHago') startWhatToDo();
    else startSort();
  });
  $('#btnBackMenuFinal').addEventListener('click', goMenu);


  goMenu();
})();
