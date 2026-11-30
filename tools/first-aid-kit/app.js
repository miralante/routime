/* ============================================================
   Routime — My First-Aid Kit (My day to day: health autonomy)
   Data in data.js (DATA.niveles). Shared modules in assets/js/.
   Mechanic: read an everyday scene (a graze, a burn, a fever,
   strong pain…) and choose, among 3 options, what to do.
   Level 1: care the person can apply on their own following what
   they have learned (wash, cold, plaster, rest).
   Level 2: the situation is urgent — the correct option is always
   to ask a trusted person for help or call 112, never self-medicate
   or put up with it. Round of 8. A mistake is never punished; first
   mistake = hint, second = explanation (Socratic method).
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page picks the level, draws the scene and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var textQuestionEl = $('#situationText');
  var optionsEl = $('#options');
  var backpackEl = $('#backpack');
  var levelEl = $('#level');
  var currentLevel = null;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The level follows the rounds completed: each completed round moves up one level. */
  function levelFor(progress) {
    var levelsValue = bank().levels;
    return levelsValue[Math.min(progress.roundsCompleted || 0, levelsValue.length - 1)];
  }

  App.activityPlay({
    toolId: 'mi-botiquin',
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
      textQuestionEl.textContent = item.text;
      optionsEl.innerHTML = '';
      /* The kit of the round: the right things to do, as a list. */
      backpackEl.innerHTML = '';
      var title = document.createElement('p');
      title.className = 'backpack-title';
      title.textContent = App.i18n.t('backpackTitle');
      backpackEl.appendChild(title);
      var empty = document.createElement('p');
      empty.className = 'backpack-empty';
      empty.textContent = App.i18n.t('backpackEmpty');
      backpackEl.appendChild(empty);
      var buttons = [];
      App.utils.shuffle(item.options.map(function (opt, i) {
        return { text: opt, isCorrect: i === item.correct };
      })).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.textContent = op.text;
        btn.addEventListener('click', function () {
          /* The hint points back to the scene already on screen; the explanation names what was needed. */
          if (op.isCorrect) {
            empty.remove();
            var chip = document.createElement('span');
            chip.className = 'backpack-item';
            chip.textContent = op.text;
            backpackEl.appendChild(chip);
          }
          play.attempt(op.isCorrect, {
            control: btn,
            hint: App.i18n.t('hint') + '"' + item.text + '"',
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
    onEnd: function (play) {
      play.progress.completed[currentLevel.id] = (play.progress.completed[currentLevel.id] || 0) + 1;
      play.save();
      var transferEl = $('#transfer');
      if (transferEl) transferEl.textContent = '';
    }
  });

})();
