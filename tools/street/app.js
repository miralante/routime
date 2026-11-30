/* ============================================================
   Routime — The Street (autonomy: community mobility)
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Mechanic: read a street or transport situation and choose the
   safest option among 3. Round of 8. A mistake is never punished.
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
  var backpackEl = $('#backpack');
  var currentLevel = null;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The level follows the rounds completed: each completed round moves up one level. */
  function levelFor(progress) {
    var levelsValue = bank().levels;
    return levelsValue[Math.min(progress.roundsCompleted || 0, levelsValue.length - 1)];
  }

  App.activityPlay({
    toolId: 'la-calle',
    roundsKey: 'roundsCompleted',
    autoStart: false,
    pairedStart: true,
    ui: {
      start: '#startScreen',
      play: '#btnPlay',
      game: '#gameScreen',
      end: '#endScreen',
      feedback: '#feedback',
      explanationWrap: '#explanationWrap',
      explanation: '#explanation',
      btnNext: '#btnNext',
      progressFill: '#progressFill',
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
      situationPictoEl.textContent = item.pictogram;
      situationTextEl.textContent = item.situation;
      optionsEl.innerHTML = '';
      /* The safe choices of the round, as a list: what the person would do to stay safe. */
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
          /* The hint points back to the situation; the explanation names the safe option. */
          if (op.isCorrect) {
            empty.remove();
            var chip = document.createElement('span');
            chip.className = 'backpack-item';
            chip.textContent = op.text;
            backpackEl.appendChild(chip);
          }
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
    summary: function () { return ''; },
    onEnd: function (play) {
      var progress = play.progress;
      progress.completed[currentLevel.id] = (progress.completed[currentLevel.id] || 0) + 1;
      play.save();
      $('#transfer') && ($('#transfer').textContent = '');
    }
  });

})();
