/* ============================================================
   Routime — Before the Emergency (autonomy: what can be kept at home
   with the family, before anything happens).
   Data in data.js (DATA.es / DATA.en: knowledge, checklist). Two
   activities, chosen from a menu (rule 10: one main action per screen):
   - "Do I have it already?": a quiz of 3 options (Situations engine)
     covering prevention (112 written down, visible address, smoke
     detector, light and gas keys, medicines out of reach, a door that
     opens from inside). The correct option is the one taught in
     prevention; the others are real but less safe.
   - "My home list": a task-list style checklist of 8 things. There is
     no right or wrong answer: it is a family review, not an exam. At
     the end the ticked and missing items are listed, to do at home
     with the family.
   No levels (rule 13 does not apply: each round already mixes
   difficulty on purpose, as a teaching contrast, not as progression).
   Socratic hint on the first mistake (rule 12).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'be-prepared';
  var $ = App.utils.$;

  var menuScreen = $('#menuScreen');
  var screenKnowledge = $('#screenKnowledge');
  var screenChecklist = $('#screenChecklist');
  var endScreen = $('#endScreen');
  var starsEl = $('#stars');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  /* Keys were renamed to English: carry over progress saved under the
     old names, then drop them so the stored object uses the new ones. */
  if (progress.completedKnowledge === undefined && progress.completadoSaber !== undefined) progress.completedKnowledge = progress.completadoSaber;
  if (progress.completedChecklist === undefined && progress.completadoChecklist !== undefined) progress.completedChecklist = progress.completadoChecklist;
  if (progress.checklistMarked === undefined && progress.checklistMarcado !== undefined) progress.checklistMarked = progress.checklistMarcado;
  delete progress.completadoSaber;
  delete progress.completadoChecklist;
  delete progress.checklistMarcado;
  if (!progress.completedKnowledge) progress.completedKnowledge = 0;
  if (!progress.completedChecklist) progress.completedChecklist = 0;
  if (!progress.checklistMarked) progress.checklistMarked = {};

  var activityCurrent = null; /* 'knowledge' | 'checklist' */

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  function hideAll() {
    [menuScreen, screenKnowledge, screenChecklist, endScreen].forEach(function (p) {
      p.classList.add('hidden');
    });
  }

  function goMenu() {
    hideAll();
    renderMenu();
    menuScreen.classList.remove('hidden');
  }

  function renderMenu() {
    $('#markKnowledge').textContent = '';
    $('#markChecklist').textContent = '';
    renderStars();
  }

  /* ================= Activity 1: do I have it already? ================= */
  var itemsKnowledge = [];
  var indexS = 0;
  var hitsS = 0;
  var solvedS = false;
  var attemptsS = 0;

  var knowledgePictoEl = $('#knowledgePicto');
  var knowledgeTextEl = $('#knowledgeText');
  var optionsSEl = $('#optionsKnowledge');
  var feedbackSEl = $('#feedbackKnowledge');
  var explanationSWrap = $('#explanationKnowledgeWrap');
  var explanationSEl = $('#explanationKnowledge');
  var progressSFill = $('#progressKnowledgeFill');
  var progressSText = $('#progressKnowledgeText');
  var btnNextKnow = $('#btnNextKnowledge');

  function startKnowledge() {
    activityCurrent = 'knowledge';
    /* The name of the activity, above the screen: the header only says the tool. */
    App.activityName.show($('#cardKnowledge'));
    itemsKnowledge = App.utils.shuffle(bank().knowledge).slice(0, bank().perRound);
    indexS = 0;
    hitsS = 0;
    hideAll();
    screenKnowledge.classList.remove('hidden');
    renderKnowledge();
  }

  function paintProgressS() {
    var perRound = bank().perRound;
    progressSFill.style.width = ((indexS / perRound) * 100) + '%';
    progressSText.textContent = '';
  }

  function renderKnowledge() {
    var item = itemsKnowledge[indexS];
    solvedS = false;
    attemptsS = 0;
    knowledgePictoEl.textContent = item.pictogram;
    knowledgeTextEl.textContent = item.question;
    feedbackSEl.textContent = '';
    feedbackSEl.className = 'feedback';
    explanationSWrap.classList.add('hidden');
    explanationSEl.textContent = '';
    btnNextKnow.classList.add('hidden');
    optionsSEl.innerHTML = '';

    var options = App.utils.shuffle(item.options.map(function (opt, i) {
      return { text: opt, isCorrect: i === item.correct };
    }));
    options.forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.textContent = op.text;
      btn.addEventListener('click', function () { answerKnowledge(btn, op.isCorrect, item); });
      optionsSEl.appendChild(btn);
    });

    paintProgressS();
    renderStars();
  }

  function showExplanationS(isCorrect, item) {
    var text = isCorrect
      ? App.i18n.t('explanationCorrect')
      : App.i18n.t('explanationIncorrectA') + item.options[item.correct] + '.';
    explanationSEl.textContent = text;
    explanationSWrap.classList.remove('hidden');
  }

  function answerKnowledge(btn, isCorrect, item) {
    if (solvedS) return;
    if (isCorrect) {
      showExplanationS(isCorrect, item);
      solvedS = true;
      btn.classList.add('correct');
      App.feedback.markCorrect(btn, App.utils.$$('#optionsKnowledge .btn-option'));
      App.feedback.success(feedbackSEl);
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      hitsS += 1;
      save();
      renderStars();
      btnNextKnow.classList.remove('hidden');
      btnNextKnow.focus();
    } else {
      attemptsS += 1;
      var answerAfterHint = attemptsS > 1;
      explanationSEl.textContent = App.i18n.t('hint') + '"' + item.question + '"';
        explanationSWrap.classList.remove('hidden');
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage(feedbackSEl);
      App.feedback.lockUntilAck(App.utils.$$('#optionsKnowledge .btn-option'), explanationSWrap, function () { if (answerAfterHint) showExplanationS(isCorrect, item); });
    }
  }

  function nextKnow() {
    indexS += 1;
    if (indexS >= bank().perRound) {
      finishKnowledge();
    } else {
      renderKnowledge();
    }
  }

  function finishKnowledge() {
    progress.completedKnowledge += 1;
    save();
    hideAll();
    endScreen.classList.remove('hidden');
    $('#finalSummary').textContent = '';
    $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ================= Activity 2: my home list (checklist) ================= */
  var itemsChecklist = [];
  var indexC = 0;
  var hitsC = 0;
  var checklistEl = $('#checklist');
  var feedbackCEl = $('#feedbackChecklist');
  var progressCFill = $('#progressChecklistFill');
  var progressCText = $('#progressChecklistText');
  var checklistTitleEl = $('#checklistTitle');

  function startChecklist() {
    activityCurrent = 'checklist';
    /* The name of the activity, above the screen: the header only says the tool. */
    App.activityName.show($('#cardChecklist'));
    /* Deep-clone so we don't mutate the catalogue */
    itemsChecklist = bank().checklist.map(function (it) {
      return { id: it.id, pictogram: it.pictogram, name: it.name, marked: !!progress.checklistMarked[it.id] };
    });
    indexC = 0;
    hitsC = 0;
    hideAll();
    screenChecklist.classList.remove('hidden');
    renderChecklist();
  }

  function paintProgressC() {
    var total = itemsChecklist.length;
    progressCFill.style.width = ((indexC / total) * 100) + '%';
    progressCText.textContent = '';
  }

  function renderChecklist() {
    feedbackCEl.textContent = '';
    feedbackCEl.className = 'feedback';
    checklistTitleEl.textContent = App.i18n.t('checklistTitle');

    checklistEl.innerHTML = '';
    itemsChecklist.forEach(function (it) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'checklist-item' + (it.marked ? ' marked' : '');
      btn.innerHTML = '<span class="check-pictogram" aria-hidden="true">' +
        (it.marked ? '✅' : '⬜') + '</span>' +
        '<span class="check-name">' + it.name + '</span>';
      btn.setAttribute('aria-pressed', it.marked ? 'true' : 'false');
      btn.addEventListener('click', function () { toggleChecklist(it, btn); });
      checklistEl.appendChild(btn);
    });

    paintProgressC();
    renderStars();
  }

  function toggleChecklist(item, btn) {
    item.marked = !item.marked;
    progress.checklistMarked[item.id] = item.marked;
    if (item.marked) {
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      hitsC += 1;
      App.feedback.success(feedbackCEl);
    } else {
      /* Unchecking takes no stars away */
    }
    save();
    /* Re-paint the single item without resetting scroll */
    btn.classList.toggle('marked', item.marked);
    btn.innerHTML = '<span class="check-pictogram" aria-hidden="true">' +
      (item.marked ? '✅' : '⬜') + '</span>' +
      '<span class="check-name">' + item.name + '</span>';
    btn.setAttribute('aria-pressed', item.marked ? 'true' : 'false');
    /* Count "checked" items as completed rounds */
    var checkedCount = itemsChecklist.filter(function (x) { return x.marked; }).length;
    indexC = Math.min(checkedCount, itemsChecklist.length);
    paintProgressC();
    renderStars();
    if (checkedCount >= itemsChecklist.length) {
      /* The praise for the last item stays until it is acknowledged, then the closing screen. */
      App.feedback.waitAck(feedbackCEl, finishChecklist);
    }
  }

  function finishChecklist() {
    progress.completedChecklist += 1;
    save();
    hideAll();
    endScreen.classList.remove('hidden');
    $('#finalSummary').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ---- Events ---- */
  $('#cardKnowledge').addEventListener('click', startKnowledge);
  $('#cardChecklist').addEventListener('click', startChecklist);
  $('#btnBackKnowledge').addEventListener('click', goMenu);
  $('#btnBackChecklist').addEventListener('click', goMenu);
  btnNextKnow.addEventListener('click', nextKnow);
  $('#btnRepeat').addEventListener('click', function () {
    if (activityCurrent === 'knowledge') startKnowledge();
    else startChecklist();
  });
  $('#btnBackMenuFinal').addEventListener('click', goMenu);


  goMenu();
})();
