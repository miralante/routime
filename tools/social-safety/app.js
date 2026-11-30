/* Social Safety — preventive simulations about intimacy, manipulation and law.
   Each topic (level) is a sub-activity with its own path: it is chosen
   from the topic menu and its rounds continue where the previous one of
   that same topic ended, wrapping around at the end. */
(function () {
  'use strict';

  var TOOL_ID = 'social-safety';
  var $ = App.utils.$;
  var bank = DATA[App.i18n.locale()] || DATA.es;
  var progress = App.storage.getWithStars(TOOL_ID);
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;
  if (!progress.completed) progress.completed = {};
  if (!progress.positions) progress.positions = {};

  var topic = null;
  var roundStart = 0;
  var cases = [];
  var index = 0;
  var solved = false;
  var attempts = 0;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return $('#stars'); }
  });
  var save = glue.save;
  var paintStars = glue.paintStars;

  function showScreen(id) {
    App.utils.showOnly(['menuScreen', 'caseScreen', 'endScreen'], id);
  }

  function topicCatalog(level) {
    return level.cases.map(function (item) { return { level: level, item: item }; });
  }

  // Each round takes the cases in order, from where the previous one left off in the topic.
  function roundEntries(all, start) {
    var out = [];
    for (var i = 0; i < bank.perRound; i++) {
      out.push(all[(start + i) % all.length]);
    }
    return out;
  }

  /* ---------- Topic menu ---------- */
  function renderMenu() {
    var cont = $('#topicList');
    cont.innerHTML = '';
    bank.levels.forEach(function (level) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-level';
      var done = progress.completed[level.id] ? ' ⭐' : '';
      b.textContent = level.name + ' · ' + level.description + done;
      b.addEventListener('click', function () { startTopic(level); });
      cont.appendChild(b);
    });
    paintStars();
  }

  function goToMenu() {
    renderMenu();
    showScreen('menuScreen');
  }

  function startTopic(level) {
    topic = level;
    var all = topicCatalog(level);
    roundStart = (progress.positions[level.id] || 0) % all.length;
    cases = roundEntries(all, roundStart);
    index = 0;
    showScreen('caseScreen');
    renderCase();
  }

  function renderCase() {
    var entry = cases[index];
    var item = entry.item;
    solved = false;
    attempts = 0;
    $('#caseGroup').textContent = entry.level.name + ' · ' + entry.level.groups[item.group];
    $('#caseIcon').textContent = item.pictogram;
    $('#caseText').textContent = item.situation;
    $('#feedback').textContent = '';
    $('#feedback').className = 'feedback';
    $('#explanationWrap').classList.add('hidden');
    $('#nextButton').classList.add('hidden');
    $('#options').innerHTML = '';
    $('#progressFill').style.width = ((index / cases.length) * 100) + '%';
    $('#progressText').textContent = (index + 1) + ' / ' + cases.length;

    App.utils.shuffle(item.options.map(function (text, optionIndex) {
      return { text: text, correct: optionIndex === item.correct, index: optionIndex };
    })).forEach(function (option) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn-option';
      button.textContent = option.text;
      button.addEventListener('click', function () { answer(button, option.correct, item, option.index); });
      $('#options').appendChild(button);
    });
  }

  function showExplanation(text) {
    $('#explanation').textContent = text;
    $('#explanationWrap').classList.remove('hidden');
  }

  // Socratic hint for the option chosen (item.hints[index]): why it does
  // not fit this case, with a clue toward the right one.
  function answer(button, correct, item, index) {
    if (solved) return;
    if (!correct) {
      attempts += 1;
      var answerAfterHint = attempts > 1;
      button.classList.add('encourage');
      button.disabled = true;
      App.feedback.encourage($('#feedback'));
      showExplanation('🤔 ' + item.hints[index]);
      App.feedback.lockUntilAck(App.utils.$$('#options .btn-option'), $('#explanationWrap'), function () {
        if (answerAfterHint) showExplanation(item.explanation);
      });
      return;
    }

    solved = true;
    button.classList.add('correct');
    App.feedback.markCorrect(button, App.utils.$$('#options .btn-option'));
    App.feedback.success($('#feedback'));
    /* The explanation stays until «Understood» (no timer); «Next» appears after it. */
    showExplanation(item.explanation);
    App.feedback.waitAck($('#explanationWrap'), function () {
      $('#explanationWrap').classList.add('hidden');
      $('#nextButton').classList.remove('hidden');
      $('#nextButton').focus();
    });
  }

  function next() {
    index += 1;
    if (index < cases.length) {
      renderCase();
      return;
    }
    endRound();
  }

  function endRound() {
    // The topic gives stars the first time it is practised.
    if (!progress.completed[topic.id]) {
      progress.completed[topic.id] = true;
      progress.stars += topic.stars || 1;
    }
    var total = topic.cases.length;
    var position = (roundStart + cases.length) % total;
    progress.positions[topic.id] = position;
    progress.roundsCompleted += 1;
    save();
    paintStars();
    $('#endText').textContent = App.i18n.t('endText');
    $('#finalSummary').textContent = App.i18n.t('nextRound')
      .replace('{desde}', position + 1)
      .replace('{hasta}', Math.min(position + cases.length, total))
      .replace('{total}', total);
    $('#transfer').textContent = App.i18n.t('transfer');
    showScreen('endScreen');
    App.feedback.celebrate(App.i18n.t('roundComplete'));
  }

  $('#nextButton').addEventListener('click', next);
  $('#btnRepeat').addEventListener('click', function () { startTopic(topic); });
  $('#btnOtherTopicCase').addEventListener('click', goToMenu);
  $('#btnOtherTopicEnd').addEventListener('click', goToMenu);
  goToMenu();
})();
