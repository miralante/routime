/* ============================================================
   Routime — Where Do I Store It? (autonomy: home organisation)
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Mechanic: an object with a pictogram appears and you touch the box
   of the place in the house where it is stored. Round of 10 objects per level.
   A single pass: level 1 and level 2, each grouped by place.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page draws each object and saves where the pass has got to.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var gameScreen = $('#gameScreen');
  var endScreen = $('#endScreen');
  var itemPictoEl = $('#itemPicto');
  var itemWordEl = $('#itemWord');
  var boxesEl = $('#boxes');
  var levelEl = $('#level');

  /* The round in play: where it starts in the run, how many items it has, its level. */
  var roundStart = 0;
  var roundSize = 0;
  var roundLevelId = null;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* Shows the current difficulty (number of boxes / places). */
  function renderLevel(level) {
    if (levelEl) {
      var n = level.categories.length;
      levelEl.textContent = n + ' ' + App.i18n.t(n === 1 ? 'place' : 'places');
    }
  }

  /* A single pass: level 1 and level 2, each grouped by place. */
  function catalog() {
    var out = [];
    bank().levels.forEach(function (level) {
      level.items.forEach(function (item) { out.push({ level: level, item: item }); });
    });
    return out;
  }

  /* Each round continues where the previous one ended and wraps around at the end. */
  function roundEntries(all, start) {
    var out = [];
    for (var i = 0; i < bank().perRound; i++) {
      out.push(all[(start + i) % all.length]);
    }
    return out;
  }

  App.activityPlay({
    toolId: 'donde-lo-guardo',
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
      var all = catalog();
      roundStart = (progress.position || 0) % all.length;
      var entries = roundEntries(all, roundStart);
      roundSize = entries.length;
      roundLevelId = entries[0].level.id;
      return entries;
    },
    mount: function (entry, play) {
      var item = entry.item;
      renderLevel(entry.level);
      itemPictoEl.textContent = item.pictogram;
      itemWordEl.textContent = item.word;
      boxesEl.innerHTML = '';
      var boxes = [];
      App.utils.shuffle(entry.level.categories).forEach(function (category) {
        var row = document.createElement('div');
        row.className = 'row-box';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn box';
        btn.textContent = category;
        btn.addEventListener('click', function () {
          /* The hint is the same for every place; the explanation names the right one. */
          play.attempt(category === item.category, {
            control: btn,
            hint: App.i18n.t('hint'),
            explanation: category === item.category
              ? App.i18n.t('explanationCorrect')
              : App.i18n.t('explanationIncorrectaA') + item.category + '.'
          });
        });

        row.appendChild(btn);
        boxesEl.appendChild(row);
        boxes.push(btn);
      });
      return boxes;
    },
    summary: function (hits) {
      return App.i18n.t('roundSummary').replace('{hits}', hits).replace('{total}', roundSize);
    },
    onEnd: function (play) {
      play.progress.position = (roundStart + roundSize) % catalog().length;
      play.progress.completed[roundLevelId] = (play.progress.completed[roundLevelId] || 0) + 1;
      play.save();
    }
  });

})();
