/* ============================================================
   Routime — Healthy Food (autonomy/home)
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Mechanic: a food with a pictogram appears and you touch the box
   "Every day" or "Now and then". A round of 10 foods per level.
   Moderation approach (never "bad food"): the explanation of each
   correct answer adds a short, positive sentence about how that food
   makes you feel in the body (item.consequence).
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page picks the level, draws the food and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var levelEl = $('#level');
  var itemPictoEl = $('#itemPicto');
  var itemWordEl = $('#itemWord');
  var boxesEl = $('#boxes');
  var currentLevel = null;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The level follows the rounds completed: each completed round moves up one level. */
  function levelFor(progress) {
    var levelsValue = bank().levels;
    return levelsValue[Math.min(progress.roundsCompleted || 0, levelsValue.length - 1)];
  }

  App.activityPlay({ collect: true,
    toolId: 'comida-sana',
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
      return App.utils.shuffle(currentLevel.items).slice(0, bank().perRound);
    },
    mount: function (item, play) {
      itemPictoEl.textContent = item.pictogram;
      itemWordEl.textContent = item.word;
      boxesEl.innerHTML = '';
      var boxes = [];
      App.utils.shuffle(currentLevel.categories).forEach(function (category) {
        var row = document.createElement('div');
        row.className = 'row-box';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn box';
        /* A pictogram before the text helps a reader who is still learning words.
           It is decorative (aria-hidden): the screen reader reads only the category. */
        var icon = (currentLevel.icons || {})[category];
        if (icon) {
          var picto = document.createElement('span');
          picto.className = 'box-picto';
          picto.setAttribute('aria-hidden', 'true');
          picto.textContent = icon;
          btn.appendChild(picto);
        }
        btn.appendChild(document.createTextNode(category));
        btn.addEventListener('click', function () {
          /* The explanation of a right try adds the food's effect on the body. */
          var isCorrect = category === item.category;
          play.attempt(isCorrect, {
            control: btn,
            hint: App.i18n.t('hint'),
            explanation: isCorrect
              ? App.i18n.t('acierto') + ' ' + item.consequence
              : App.i18n.t('incorrectoA') + item.category + '. ' + item.consequence
          });
        });

        row.appendChild(btn);
        boxesEl.appendChild(row);
        boxes.push(btn);
      });
      return boxes;
    },
    onEnd: function (play) {
      play.progress.completed[currentLevel.id] = (play.progress.completed[currentLevel.id] || 0) + 1;
      play.save();
    }
  });

})();
