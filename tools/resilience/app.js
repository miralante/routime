/* ============================================================
   Routime — When It's Hard (frustration tolerance and
   vulnerability: asking for help, showing real feelings)
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Mechanic: read a situation about frustration or vulnerability
   and choose the response that reflects a healthy reaction, among
   3 options. Round of 6. No punishment for a wrong answer.
   A single pass through all the situations: levels 1, 2, 3 and 4,
   each in its order. The rounds continue where the previous one ended.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page draws each situation and saves where the pass has got to.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var gameScreen = $('#gameScreen');
  var endScreen = $('#endScreen');
  var levelEl = $('#level');
  var situationPictoEl = $('#situationPicto');
  var situationTextEl = $('#situationText');
  var optionsEl = $('#options');

  /* The round in play: where it starts in the run, how many items it has, its level. */
  var roundStart = 0;
  var roundSize = 0;
  var roundLevelId = null;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* A single pass: all levels in order, each with its
     list exactly as written in data.js. */
  function catalog() {
    var out = [];
    bank().levels.forEach(function (level) {
      level.items.forEach(function (item) { out.push({ level: level, item: item }); });
    });
    return out;
  }

  /* Each round takes the next items from where the previous one left off. */
  function roundEntries(all, start) {
    var out = [];
    for (var i = 0; i < bank().porRound; i++) {
      out.push(all[(start + i) % all.length]);
    }
    return out;
  }

  function renderLevel(level) {
    levelEl.textContent = level.name + ' · ' + level.description;
  }

  App.activityPlay({ collect: true,
    toolId: 'resilience',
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
      situationPictoEl.textContent = item.pictogram;
      situationTextEl.textContent = item.situation;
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
          /* The hint points back to the situation already on screen. */
          play.attempt(op.isCorrect, {
            control: btn,
            hint: App.i18n.t('hint') + '"' + item.situation + '"',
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
      play.progress.position = (roundStart + roundSize) % catalog().length;
      play.progress.completed[roundLevelId] = (play.progress.completed[roundLevelId] || 0) + 1;
      play.save();
      var transferEl = $('#transfer');
      if (transferEl) transferEl.textContent = '';
    }
  });

})();
