/* ============================================================
   Routime — Circle of Trust (friend/classmate/acquaintance and
   recognising manipulation, including money requests).
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Mechanic: read a situation and choose the correct answer among
   3 options. Levels 1-2 classify the relationship; levels 3-4
   pick the healthy response to a manipulation attempt. Each item
   carries pistas, one hint per option (Socratic: the hint for the
   option chosen on the first mistake), and its own explicacion,
   shown on the second mistake, same as social-safety.
   Round of 8. No punishment for a wrong answer.
   A single pass through all the situations: levels 1 to 5, each
   in its order. The rounds continue where the previous one ended.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page draws each situation and saves where the pass has got to.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var gameScreen = $('#gameScreen');
  var endScreen = $('#endScreen');
  var situationPictoEl = $('#situationPicto');
  var situationTextEl = $('#situationText');
  var optionsEl = $('#options');
  var levelEl = $('#level');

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
    if (levelEl) levelEl.textContent = level.name + ' · ' + level.description;
  }

  App.activityPlay({ collect: true,
    toolId: 'trust-circle',
    roundsKey: 'roundsCompleted',
    autoStart: false,
    pairedStart: true,
    ui: {
      start: '#screenIntro',
      play: '#btnContinueIntro',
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
        return { texto: opt, isCorrect: i === item.correct, index: i };
      })).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.textContent = op.texto;
        btn.addEventListener('click', function () {
          /* The hint is specific to the option chosen; the explanation is the item's own. */
          play.attempt(op.isCorrect, {
            control: btn,
            hint: '🤔 ' + item.hints[op.index],
            explanation: item.explanation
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
      /* This tool no longer has a "transfer" block. It is written
         only if the element exists, like the rest of the guards in this file. */
      var transferEl = $('#transfer');
      if (transferEl) transferEl.textContent = '';
    }
  });

})();
