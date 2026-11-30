/* Sexual Health — preventive simulations about body, consent, relationships
   and sexual/reproductive health. Real-life counterpart to social-safety
   (which covers digital/online risks).
   Automatic progression: starts with the easy level and goes up according to
   the saved progress, without showing a level choice. */
(function () {
  'use strict';
  var pair = App.utils.pairStart(document.getElementById('startScreen'), document.getElementById('caseScreen'), document.getElementById('btnPlay'));

  var TOOL_ID = 'cuerpo-relaciones';
  var $ = App.utils.$;
  var bank = DATA[App.i18n.locale()] || DATA.es;
  var progress = App.storage.getWithStars(TOOL_ID);
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;
  if (!progress.completed) progress.completed = {};

  var level = null;
  var cases = [];
  var index = 0;
  var solved = false;
  var attempts = 0;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    levels: function () { return bank.levels; }
  });
  var save = glue.save, levelBasedOnProgress = glue.levelFromProgress;
  function paintStars() { $('#stars').textContent = ''; }

  function showScreen(id) {
    App.utils.showOnly(['caseScreen', 'endScreen'], id);
  }

  /* ---------- Level based on progress ---------- */

  function renderLevel() {
    var el = $('#difficulty');
    if (el) {
      el.textContent = bank.perRound + ' ' + (bank.perRound === 1 ? App.i18n.t('caso') : App.i18n.t('casos'));
    }
  }

  /* ---------- Pantalla inicial ---------- */
  function startGame() {
    level = levelBasedOnProgress();
    cases = App.utils.shuffle(level.casos).slice(0, bank.perRound);
    index = 0;
    showScreen('caseScreen');
    pair.enter();
    renderLevel();
    renderCase();
  }

  function renderCase() {
    var item = cases[index];
    solved = false;
    attempts = 0;
    $('#caseIcon').textContent = '';
    $('#caseText').textContent = '';
    $('#feedback').textContent = '';
    $('#feedback').className = 'feedback';
    $('#explanationWrap').classList.add('hidden');
    $('#nextButton').classList.add('hidden');
    $('#options').innerHTML = '';
    $('#progressFill').style.width = ((index / bank.perRound) * 100) + '%';
    $('#progressText').textContent = '';

    App.utils.shuffle(item.options.map(function (text, optionIndex) {
      return { text: text, correct: optionIndex === item.correct };
    })).forEach(function (option) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn-option';
      button.textContent = option.text;
      button.addEventListener('click', function () { answer(button, option.correct, item); });
      $('#options').appendChild(button);
    });
  }

  function showExplanation(text) {
    $('#explanation').textContent = '';
    $('#explanationWrap').classList.remove('hidden');
  }

  function answer(button, correctValue, item) {
    if (solved) return;
    if (!correctValue) {
      attempts += 1;
      var answerAfterHint = attempts > 1;
      button.classList.add('encourage');
      button.disabled = true;
      App.feedback.encourage($('#feedback'));
      showExplanation(item.hint);
      App.feedback.lockUntilAck(App.utils.$$('#options .btn-option'), $('#explanationWrap'), function () {
        if (answerAfterHint) showExplanation(item.explanation);
      });
      return;
    }

    solved = true;
    button.classList.add('correct');
    App.feedback.markCorrect(button, App.utils.$$('#options .btn-option'));
    App.feedback.success($('#feedback'));
    showExplanation(item.explanation);
    $('#nextButton').classList.remove('hidden');
    $('#nextButton').focus();
  }

  function next() {
    index += 1;
    if (index < cases.length) {
      renderCase();
      return;
    }
    if (!progress.completed[level.id]) {
      progress.completed[level.id] = true;
      progress.stars += level.stars;
      save();
    }
    progress.roundsCompleted += 1;
    save();
    paintStars();
    $('#endText').textContent = '';
    $('#summaryFinal').textContent = '';
    $('#summaryFinal').textContent = App.i18n.t('proximoLevel', { n: Math.min(progress.roundsCompleted + 1, bank.levels.length) });
    $('#transfer').textContent = '';
    pair.leave(false);
    showScreen('endScreen');
    App.feedback.celebrate(App.i18n.t('roundComplete'));
  }

  $('#nextButton').addEventListener('click', next);
  $('#btnRepeat').addEventListener('click', function () { startGame(); });

  paintStars();
  // Start the activity directly
  $('#startScreen').classList.remove('hidden');
  $('#btnPlay').addEventListener('click', function () { startGame(); });
})();
