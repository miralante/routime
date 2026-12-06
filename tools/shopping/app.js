/* ============================================================
   Routime — The Shopping (instrumental daily living: supermarket and
   shopping list).
   Two activities: supermarket sections and the shopping list.
   Each one has its own internal levels, selected automatically from
   the saved progress, without showing a level picker.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'la-compra';
  var $ = App.utils.$;

  var startScreen = $('#startScreen');
  var gameScreen = $('#gameScreen');
  var screenGameSections = $('#screenGameSections');
  var screenGameList = $('#screenGameList');
  var endScreen = $('#endScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, [$('#cardSections'), $('#cardList')]);
  var starsEl = $('#stars');

  /* Persistent progress (one shared star counter) */
  var progress = App.storage.getWithStars(TOOL_ID);
  /* Keys were renamed to English: carry over progress saved under the
     old names, then drop them so the stored object uses the new ones. */
  if (progress.roundsCompletedSections === undefined && progress.roundsCompletedSecciones !== undefined) progress.roundsCompletedSections = progress.roundsCompletedSecciones;
  if (progress.roundsCompletedList === undefined && progress.roundsCompletedLista !== undefined) progress.roundsCompletedList = progress.roundsCompletedLista;
  delete progress.roundsCompletedSecciones;
  delete progress.roundsCompletedLista;
  if (!progress.roundsCompletedSections) progress.roundsCompletedSections = 0;
  if (!progress.roundsCompletedList) progress.roundsCompletedList = 0;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  function hideAll() {
    [startScreen, gameScreen, screenGameSections, screenGameList, endScreen].forEach(function (p) {
      if (p) p.classList.add('hidden');
    });
  }

  /* ================= Activity 1: Which section? ================= */
  var levelS = null;
  var itemsS = [];
  var indexS = 0;
  var solvedS = false;
  var attemptsS = 0;

  var itemPictoSEl = $('#itemPictoSections');
  var itemWordSEl = $('#itemWordSections');
  var boxesSEl = $('#boxesSections');
  var feedbackSEl = $('#feedbackSections');
  var explanationSWrap = $('#explanationSectionsWrap');
  var explanationSEl = $('#explanationSections');
  var progressSFill = $('#progressSectionsFill');
  var progressSText = $('#progressSectionsText');
  var btnNextSections = $('#btnNextSections');

  function levelForSectionsProgress() {
    var levels = bank().sections.levels;
    var idx = Math.min(progress.roundsCompletedSections, levels.length - 1);
    return levels[idx];
  }

  function startSections() {
    /* The name of the activity, above the screen: the header only says the tool. */
    App.activityName.show($('#cardSections'));
    levelS = levelForSectionsProgress();
    itemsS = App.utils.shuffle(levelS.items).slice(0, bank().sections.perRound);
    indexS = 0;
    solvedS = false;
    hideAll();
    gameScreen.classList.remove('hidden'); screenGameSections.classList.remove('hidden');
    pair.enter();
    renderSections();
  }

  function paintProgressS() {
    var perRound = bank().sections.perRound;
    progressSFill.style.width = ((indexS / perRound) * 100) + '%';
    progressSText.textContent = '';
  }

  function renderSections() {
    var item = itemsS[indexS];
    solvedS = false;
    attemptsS = 0;
    feedbackSEl.textContent = '';
    feedbackSEl.className = 'feedback';
    explanationSWrap.classList.add('hidden');
    explanationSEl.textContent = '';
    if (btnNextSections) btnNextSections.classList.add('hidden');

    itemPictoSEl.textContent = item.pictogram;
    itemWordSEl.textContent = item.word;

    boxesSEl.innerHTML = '';
    App.utils.shuffle(levelS.categories).forEach(function (category) {
      var row = document.createElement('div');
      row.className = 'row-box';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn box';
      btn.textContent = category;
      btn.addEventListener('click', function () { answerSections(btn, category === item.category, item); });

      row.appendChild(btn);
      boxesSEl.appendChild(row);
    });

    paintProgressS();
    renderStars();
  }

  function showExplanationS(isCorrect, item) {
    var text = isCorrect
      ? App.i18n.t('explanationCorrect')
      : App.i18n.t('explanationIncorrectA') + item.category + '.';
    explanationSEl.textContent = text;
    explanationSWrap.classList.remove('hidden');
  }

  function answerSections(btn, isCorrect, item) {
    if (solvedS) return;
    if (isCorrect) {
      showExplanationS(isCorrect, item);
      solvedS = true;
      btn.classList.add('correct');
      App.feedback.markCorrect(btn, App.utils.$$('.box', boxesSEl));
      App.feedback.success(feedbackSEl);
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      save();
      renderStars();
      if (btnNextSections) {
        btnNextSections.classList.remove('hidden');
        btnNextSections.focus();
      }
    } else {
      attemptsS += 1;
      var answerAfterHint = attemptsS > 1;
      explanationSEl.textContent = App.i18n.t('hint');
        explanationSWrap.classList.remove('hidden');
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage(feedbackSEl);
      App.feedback.lockUntilAck(App.utils.$$('.box', boxesSEl), explanationSWrap, function () { if (answerAfterHint) showExplanationS(isCorrect, item); });
    }
  }

  function nextSections() {
    indexS += 1;
    if (indexS >= bank().sections.perRound) {
      finishSections();
    } else {
      renderSections();
    }
  }

  function finishSections() {
    progress.roundsCompletedSections += 1;
    save();
    hideAll();
    pair.leave(false);
    endScreen.classList.remove('hidden');
    $('#finalSummary').textContent = '';
    $('#finalSummary').textContent = App.i18n.t('nextLevel', { n: Math.min(progress.roundsCompletedSections + 1, bank().sections.levels.length) });
    $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ================= Activity 2: my shopping list ================= */
  var levelL = null;
  var itemsL = [];
  var indexL = 0;
  var solvedL = false;
  var attemptsL = 0;
  var listsEl = {};

  var itemPictoLEl = $('#itemPictoList');
  var itemWordLEl = $('#itemWordList');
  var listsDayEl = $('#listsDay');
  var feedbackLEl = $('#feedbackList');
  var explanationLWrap = $('#explanationListWrap');
  var explanationLEl = $('#explanationList');
  var progressLFill = $('#progressListFill');
  var progressLText = $('#progressListText');
  var btnNextList = $('#btnNextList');

  function levelForListProgress() {
    var levels = bank().list.levels;
    var idx = Math.min(progress.roundsCompletedList, levels.length - 1);
    return levels[idx];
  }

  function paintColumnsEmpty() {
    listsDayEl.innerHTML = '';
    listsEl = {};
    bank().list.moments.forEach(function (timeOfDay) {
      var column = document.createElement('div');
      column.className = 'column-day';

      var btnBox = document.createElement('button');
      btnBox.type = 'button';
      btnBox.className = 'btn box';
      btnBox.textContent = timeOfDay;
      btnBox.addEventListener('click', function () {
        answerList(btnBox, timeOfDay === itemsL[indexL].timeOfDay, itemsL[indexL]);
      });

      var row = document.createElement('div');
      row.className = 'row-box';
      row.appendChild(btnBox);

      var list = document.createElement('ul');
      list.className = 'tasks-list';

      column.appendChild(row);
      column.appendChild(list);
      listsDayEl.appendChild(column);
      listsEl[timeOfDay] = { list: list, button: btnBox };
    });
  }

  function startList() {
    /* The name of the activity, above the screen: the header only says the tool. */
    App.activityName.show($('#cardList'));
    levelL = levelForListProgress();
    itemsL = App.utils.shuffle(levelL.items).slice(0, bank().list.perRound);
    indexL = 0;
    solvedL = false;
    hideAll();
    gameScreen.classList.remove('hidden'); screenGameList.classList.remove('hidden');
    pair.enter();
    paintColumnsEmpty();
    renderList();
  }

  function paintProgressL() {
    var perRound = bank().list.perRound;
    progressLFill.style.width = ((indexL / perRound) * 100) + '%';
    progressLText.textContent = '';
  }

  function renderList() {
    var item = itemsL[indexL];
    solvedL = false;
    attemptsL = 0;
    feedbackLEl.textContent = '';
    feedbackLEl.className = 'feedback';
    explanationLWrap.classList.add('hidden');
    explanationLEl.textContent = '';
    if (btnNextList) btnNextList.classList.add('hidden');

    itemPictoLEl.textContent = item.pictogram;
    itemWordLEl.textContent = item.word;
    App.utils.$$('.btn.box', listsDayEl).forEach(function (b) {
      b.disabled = false;
      b.classList.remove('encourage', 'correct');
    });

    if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(item.word);
    paintProgressL();
    renderStars();
  }

  function showExplanationL(isCorrect, item) {
    var text = isCorrect
      ? App.i18n.t('explanationCorrect')
      : App.i18n.t('explanationIncorrectA') + item.timeOfDay + '.';
    explanationLEl.textContent = text;
    explanationLWrap.classList.remove('hidden');
  }

  function addAList(item) {
    var target = listsEl[item.timeOfDay];
    var li = document.createElement('li');
    li.textContent = item.pictogram + ' ' + item.word;
    target.list.appendChild(li);
  }

  function answerList(btn, isCorrect, item) {
    if (solvedL) return;
    if (isCorrect) {
      showExplanationL(isCorrect, item);
      solvedL = true;
      addAList(item);
      App.utils.$$('.btn.box', listsDayEl).forEach(function (b) { b.disabled = true; });
      App.feedback.success(feedbackLEl);
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      save();
      renderStars();
      if (btnNextList) {
        btnNextList.classList.remove('hidden');
        btnNextList.focus();
      }
    } else {
      attemptsL += 1;
      var answerAfterHint = attemptsL > 1;
      explanationLEl.textContent = App.i18n.t('hint');
        explanationLWrap.classList.remove('hidden');
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage(feedbackLEl);
      App.feedback.lockUntilAck(App.utils.$$('.btn.box', listsDayEl), explanationLWrap, function () { if (answerAfterHint) showExplanationL(isCorrect, item); });
    }
  }

  function nextList() {
    indexL += 1;
    if (indexL >= bank().list.perRound) {
      finishList();
    } else {
      renderList();
    }
  }

  function finishList() {
    progress.roundsCompletedList += 1;
    save();
    hideAll();
    pair.leave(false);
    endScreen.classList.remove('hidden');
    $('#finalSummary').textContent = '';
    $('#finalSummary').textContent = App.i18n.t('nextLevel', { n: Math.min(progress.roundsCompletedList + 1, bank().list.levels.length) });
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ---- Events ---- */
  // Start screen: two sub-activity cards
  $('#cardSections').addEventListener('click', startSections);
  $('#cardList').addEventListener('click', startList);

  if (btnNextSections) btnNextSections.addEventListener('click', nextSections);
  if (btnNextList) btnNextList.addEventListener('click', nextList);

  $('#btnRepeat').addEventListener('click', function () {
    // repeats the last activity
    if (activityCurrent === 'sections') startSections();
    else startList();
  });


  var activityCurrent = null;

  renderStars();
  startScreen.classList.remove('hidden');
})();
