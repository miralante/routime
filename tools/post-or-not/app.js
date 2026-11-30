/* ============================================================
   Routime — Should I Post It? (autonomy: privacy on social networks)
   Mechanic: read a social-network situation and choose among 3 options
   what has to be done. A round of 8 per level; a mistake is never punished.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page picks the level, draws the situation and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var levelEl = $('#level');
  var situationPictoEl = $('#situationPicto');
  var situationTextEl = $('#situationText');
  var optionsEl = $('#options');
  var currentLevel = null;
  var roundSize = 0;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The level follows the rounds completed: each completed round moves up one level. */
  function levelFor(progress) {
    var levelsValue = bank().levels;
    return levelsValue[Math.min(progress.roundsCompleted || 0, levelsValue.length - 1)];
  }

  App.activityPlay({ collect: true,
    toolId: 'lo-publico',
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
      summary: '#endSummary',
      btnRepeat: '#repeatBtn'
    },
    items: function (progress) {
      if (!progress.completed) progress.completed = {};
      currentLevel = levelFor(progress);
      levelEl.textContent = currentLevel.name + ' · ' + currentLevel.description;
      var entries = App.utils.shuffle(currentLevel.items).slice(0, bank().perRound);
      roundSize = entries.length;
      return entries;
    },
    mount: function (item, play) {
      situationPictoEl.textContent = item.pictogram;
      situationTextEl.textContent = item.situation;
      optionsEl.innerHTML = '';
      var buttons = [];
      App.utils.shuffle(item.options.map(function (text, i) {
        return { text: text, isCorrect: i === item.correct, index: i };
      })).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.textContent = op.text;
        btn.addEventListener('click', function () {
          /* Socratic hint for the option chosen: why it is not right and a clue toward the right one. */
          var hint = item.hints[op.index];
          play.attempt(op.isCorrect, {
            control: btn,
            hint: hint ? '🤔 ' + hint : App.i18n.t('hint'),
            explanation: op.isCorrect
              ? App.i18n.t('explanationCorrect')
              : App.i18n.t('explanationIncorrectaA') + item.options[item.correct] + '.'
          });
        });
        optionsEl.appendChild(btn);
        buttons.push(btn);
      });
      return buttons;
    },
    summary: function (hits) {
      return App.i18n.t('roundSummary').replace('{hits}', hits).replace('{total}', roundSize);
    },
    onEnd: function (play) {
      play.progress.completed[currentLevel.id] = (play.progress.completed[currentLevel.id] || 0) + 1;
      play.save();
    }
  });

})();
