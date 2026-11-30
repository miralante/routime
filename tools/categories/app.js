/* ============================================================
   Routime — Categories (language)
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Mechanic: a word with a pictogram appears and you touch the box
   of the group it belongs to. A round of 10 words per level.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page picks the level, draws the word and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var levelEl = $('#level');
  var itemEl = $('#categoryPrompt');
  var boxesEl = $('#options');
  var currentLevel = null;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The level follows the rounds completed: each completed round moves up one level. */
  function levelFor(progress) {
    var levelsValue = bank().levels;
    return levelsValue[Math.min(progress.roundsCompleted || 0, levelsValue.length - 1)];
  }

  App.activityPlay({ collect: true,
    toolId: 'categorias',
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
      itemEl.textContent = item.pictogram + ' ' + item.word;
      boxesEl.innerHTML = '';
      var boxes = [];
      App.utils.shuffle(currentLevel.categories).forEach(function (category) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-option box';
        btn.textContent = category;
        btn.addEventListener('click', function () {
          play.attempt(category === item.category, {
            control: btn,
            hint: App.i18n.t('hint'),
            explanation: category === item.category
              ? App.i18n.t('explanationCorrect')
              : App.i18n.t('explanationIncorrectaA') + item.category + '.'
          });
        });
        boxesEl.appendChild(btn);
        boxes.push(btn);
      });
      return boxes;
    },
    onEnd: function (play) {
      play.progress.completed[currentLevel.id] = (play.progress.completed[currentLevel.id] || 0) + 1;
      play.save();
      if ($('#transfer')) $('#transfer').textContent = '';
    }
  });

})();
