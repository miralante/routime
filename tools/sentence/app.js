/* ============================================================
   Routime — The Sentence (language: reading comprehension)
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Mechanic: read a sentence and answer who/what/where/why with
   3 options. A round of 8 sentences. A mistake is never punished.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page picks the level, draws the sentence and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var levelEl = $('#level');
  var sentenceTextEl = $('#sentenceText');
  var questionTextEl = $('#questionText');
  var optionsEl = $('#options');
  var currentLevel = null;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The level follows the rounds completed: each completed round moves up one level. */
  function levelFor(progress) {
    var levelsValue = bank().levels;
    return levelsValue[Math.min(progress.roundsCompleted || 0, levelsValue.length - 1)];
  }

  App.activityPlay({ collect: true,
    toolId: 'la-frase',
    roundsKey: 'roundsCompleted',
    ui: {
      game: '#gameScreen',
      end: '#endScreen',
      feedback: '#feedback',
      explanationWrap: '#explanationWrap',
      explanation: '#explanation',
      btnNext: '#btnNext',
      progressFill: '#progressFill',
      progressText: '#progressText',
      stars: '#stars',
      btnRepeat: '#repeatBtn'
    },
    items: function (progress) {
      if (!progress.completed) progress.completed = {};
      currentLevel = levelFor(progress);
      levelEl.textContent = currentLevel.name;
      return App.utils.shuffle(currentLevel.items).slice(0, bank().porRound);
    },
    mount: function (item, play) {
      sentenceTextEl.textContent = item.sentence;
      questionTextEl.textContent = item.question;
      optionsEl.innerHTML = '';
      var buttons = [];
      App.utils.shuffle(item.options.map(function (opt, i) {
        return { text: opt, isCorrect: i === item.correct };
      })).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.textContent = op.text;
        btn.addEventListener('click', function () {
          /* The hint points back to the sentence already on screen. */
          play.attempt(op.isCorrect, {
            control: btn,
            hint: App.i18n.t('hint') + '"' + item.sentence + '"',
            explanation: op.isCorrect
              ? App.i18n.t('explanationCorrect') + '"' + item.sentence + '"'
              : App.i18n.t('explanationIncorrectaA') + item.options[item.correct] + '.'
          });
        });
        optionsEl.appendChild(btn);
        buttons.push(btn);
      });
      return buttons;
    },
    onEnd: function (play) {
      play.progress.completed[currentLevel.id] = (play.progress.completed[currentLevel.id] || 0) + 1;
      play.save();
      var transferEl = $('#transfer');
      if (transferEl) transferEl.textContent = '';
    }
  });

})();
