(function () {
  'use strict';

  var state = {
    currentLevel: 0,
    completedRounds: 0,
    accumulatedStars: 0,
    attempts: 0,
    currentSituation: null,
    selectedAnswer: null,
    showingFeedback: false
  };

  function init() {
    loadProgress();
    showLevelSelector();
  }

  function loadProgress() {
    var saved = App.storage.get('good-manners');
    if (saved) {
      /* Same keys that saveProgress writes. */
      state.accumulatedStars = saved.stars || 0;
      state.completedRounds = saved.completados || 0;
    }
  }

  function showLevelSelector() {
    var app = App.utils.$('#app');
    app.innerHTML = '';

    var heading = document.createElement('h2');
    heading.textContent = App.i18n.t('title');
    app.appendChild(heading);

    var instruction = document.createElement('p');
    instruction.className = 'instruction';
    instruction.textContent = App.i18n.t('instruction');
    instruction.setAttribute('data-i18n', 'instruction');
    app.insertBefore(instruction, heading);

    var levelsContainer = document.createElement('div');
    levelsContainer.className = 'stack-list centered';

    DATA.levels.forEach(function (lvl, idx) {
      var btnEl = document.createElement('button');
      btnEl.className = 'btn btn-level';
      btnEl.setAttribute('data-i18n', lvl.name);
      btnEl.textContent = App.i18n.t(lvl.name);
      btnEl.onclick = function () {
        state.currentLevel = idx;
        startRound();
      };
      levelsContainer.appendChild(btnEl);
    });

    app.appendChild(levelsContainer);

    // Show accumulated stars
    if (state.accumulatedStars > 0) {
      var starsEl = document.createElement('div');
      starsEl.className = 'stars-block centered';
      starsEl.innerHTML = state.accumulatedStars + ' ⭐';
      app.appendChild(starsEl);
    }

    paintRoundProgress(false);
    App.i18n.apply(app);
  }

  function startRound() {
    state.attempts = 0;
    state.selectedAnswer = null;
    state.showingFeedback = false;

    // Get scenarios for this level
    var lvl = DATA.levels[state.currentLevel];
    var levelSituations = DATA.situations.filter(function (s) {
      return s.level === (state.currentLevel + 1);
    });

    // Shuffle and pick one
    levelSituations = App.utils.shuffle(levelSituations);
    state.currentSituation = levelSituations[0];

    showSituation();
  }

  /* The round progress bar lives in the page (index.html), under the header. It shows
     while a round is on screen and counts the situations done in this level. */
  function paintRoundProgress(visible) {
    var bar = document.getElementById('roundProgress');
    bar.classList.toggle('hidden', !visible);
    if (!visible) return;
    var total = DATA.levels[state.currentLevel].maxSituations;
    document.getElementById('roundProgressFill').style.width = (state.completedRounds / total * 100) + '%';
    document.getElementById('roundProgressText').textContent = state.completedRounds + ' / ' + total;
  }

  function showSituation() {
    var app = App.utils.$('#app');
    app.innerHTML = '';

    var backLink = document.createElement('a');
    backLink.href = '../../';
    backLink.className = 'back-link';
    backLink.setAttribute('data-i18n', 'core.back');
    backLink.textContent = App.i18n.t('core.back');
    app.appendChild(backLink);

    var heading = document.createElement('h2');
    heading.className = 'tool-header';
    heading.setAttribute('data-i18n', 'title');
    heading.textContent = App.i18n.t('title');
    app.appendChild(heading);

    // Progress, kept in the page under the header
    paintRoundProgress(true);

    // Context and situation
    var ctx = document.createElement('div');
    ctx.className = 'stage';

    var headingContext = document.createElement('h3');
    headingContext.className = 'context-title';
    headingContext.setAttribute('data-i18n', 'situation.' + state.currentSituation.context.split('.')[1]);
    headingContext.textContent = App.i18n.t(state.currentSituation.context);
    ctx.appendChild(headingContext);

    var messageValue = document.createElement('div');
    messageValue.className = 'message-dialogs';
    var messageText = document.createElement('p');
    messageText.setAttribute('data-i18n', state.currentSituation.message);
    messageText.textContent = App.i18n.t(state.currentSituation.message);
    messageValue.appendChild(messageText);

    ctx.appendChild(messageValue);
    app.appendChild(ctx);

    // Question
    var questionEl = document.createElement('div');
    questionEl.className = 'question-prompt';
    var p = document.createElement('p');
    p.textContent = App.i18n.t('queDices');
    p.setAttribute('data-i18n', 'queDices');
    questionEl.appendChild(p);
    app.appendChild(questionEl);

    // Options
    var options = document.createElement('div');
    options.className = 'stack-list options-container';

    var optionsText = state.currentSituation.options;
    optionsText.forEach(function (optionKey) {
      var btnEl = document.createElement('button');
      btnEl.className = 'btn btn-option';
      btnEl.setAttribute('data-i18n', optionKey);
      btnEl.textContent = App.i18n.t(optionKey);
      btnEl.onclick = function () {
        selectOption(optionKey, btnEl);
      };
      options.appendChild(btnEl);
    });

    app.appendChild(options);

    // Feedback zone
    var feedback = document.createElement('div');
    feedback.id = 'feedback';
    feedback.className = 'feedback';
    feedback.setAttribute('aria-live', 'polite');
    feedback.setAttribute('aria-atomic', 'true');
    app.appendChild(feedback);

    App.i18n.apply(app);
  }

  function selectOption(optionKey, btnEl) {
    if (state.showingFeedback) return;

    state.attempts++;
    state.selectedAnswer = optionKey;
    state.showingFeedback = true;

    /* The acknowledgement hides the feedback zone, so each new answer shows it again. */
    var feedbackZone = App.utils.$('#feedback');
    feedbackZone.classList.remove('hidden');
    var optionBtns = App.utils.$$('.btn-option', App.utils.$('#app'));
    var isCorrect = optionKey === state.currentSituation.correct;

    if (isCorrect) {
      // Correct answer
      btnEl.classList.add('correct');
      App.feedback.success(feedbackZone);
      App.feedback.markCorrect(btnEl, optionBtns);

      /* The praise stays until «Entendido», so it can be read before the next situation. */
      App.feedback.waitAck(feedbackZone, function () {
        state.completedRounds++;
        saveProgress();

        var lvl = DATA.levels[state.currentLevel];
        if (state.completedRounds >= lvl.maxSituations) {
          showCompletion();
        } else {
          state.showingFeedback = false;
          startRound();
        }
      });
    } else if (state.attempts === 1) {
      // First attempt: show hint (Socratic rule 12)
      btnEl.classList.add('encourage');
      btnEl.disabled = true;
      App.feedback.encourage(feedbackZone);
      feedbackZone.textContent = App.i18n.t('hint');
      App.feedback.lockUntilAck(optionBtns, feedbackZone, function () {
        state.showingFeedback = false;
      });
    } else {
      // Second attempt: show explanation and correct answer
      btnEl.classList.add('encourage');
      App.feedback.encourage(feedbackZone);
      feedbackZone.textContent = App.i18n.t('hint');
      App.feedback.lockUntilAck(optionBtns, feedbackZone, function () {
        var explanation = App.i18n.t('answerCorrect') + ' ' + App.i18n.t(state.currentSituation.correct);
        feedbackZone.textContent = explanation;
        feedbackZone.classList.remove('hidden');
        App.feedback.lockUntilAck(optionBtns, feedbackZone, function () {
          state.completedRounds++;
          saveProgress();

          var lvl = DATA.levels[state.currentLevel];
          if (state.completedRounds >= lvl.maxSituations) {
            showCompletion();
          } else {
            state.attempts = 0;
            state.selectedAnswer = null;
            state.showingFeedback = false;
            startRound();
          }
        });
      });
    }
  }

  function showCompletion() {
    paintRoundProgress(false);
    var app = App.utils.$('#app');
    app.innerHTML = '';

    var heading = document.createElement('h1');
    heading.className = 'title-celebration';
    heading.textContent = App.i18n.t('roundTerminada');
    app.appendChild(heading);

    var starsEl = document.createElement('div');
    starsEl.className = 'stars-celebration';
    var lvl = DATA.levels[state.currentLevel];
    var starsEarned = 1 + state.currentLevel; // Level 1 = 1 star, Level 2 = 2 stars, Level 3 = 3 stars
    state.accumulatedStars += starsEarned;

    for (var i = 0; i < starsEarned; i++) {
      starsEl.innerHTML += '⭐ ';
    }
    app.appendChild(starsEl);

    var text = document.createElement('p');
    var wordStars = App.i18n.t(state.accumulatedStars === 1 ? 'star' : 'stars');
    text.textContent = App.i18n.t('total') + ' ' + state.accumulatedStars + ' ' + wordStars;
    app.appendChild(text);

    var btns = document.createElement('div');
    btns.className = 'stack-list centered';

    var btnRepeat = document.createElement('button');
    btnRepeat.className = 'btn';
    btnRepeat.textContent = App.i18n.t('core.playAgain');
    btnRepeat.onclick = function () {
      state.completedRounds = 0;
      showLevelSelector();
    };
    btns.appendChild(btnRepeat);


    app.appendChild(btns);

    saveProgress();
    App.feedback.celebrate(App.i18n.t('excelente'));
  }

  function saveProgress() {
    var saved = {
      stars: state.accumulatedStars,
      completados: state.completedRounds
    };
    App.storage.set('good-manners', saved);
  }

  // Start when DOM ready
  document.addEventListener('DOMContentLoaded', init);
})();
