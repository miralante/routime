/* ============================================================
   Routime — What Do I Do First? (autonomy: prioritising)
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Mechanic: read a situation with three possible things to do and
   put them in order by touching them: first the most urgent, then
   what follows, and last what is left. Each touch that goes in its
   place enters a numbered queue (1., 2., 3.). A touch that is not right
   at that step is answered with the hint, and the options are free
   again after confirming. Round of 8. A mistake is never punished.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page picks the level, draws the situation and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var situationPictoEl = $('#situationPicto');
  var situationTextEl = $('#situationText');
  var optionsEl = $('#options');
  var queueEl = $('#cola');
  var phaseEl = $('#fase');
  var levelEl = $('#level');
  var currentLevel = null;

  /* The line above the cards for each step of the order. */
  var PHASES = ['faseFirst', 'faseDespues', 'faseUltimo'];

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The line above the cards: what the person has to do now. */
  function setPhase(key) {
    phaseEl.textContent = key ? App.i18n.t(key) : '';
  }

  /* One more task in the queue, numbered, so the order is not only shown by position. */
  function addToQueue(text) {
    var li = document.createElement('li');
    var n = queueEl.querySelectorAll('li').length + 1;
    li.textContent = App.i18n.t('colaItem').replace('{n}', n).replace('{texto}', text);
    queueEl.appendChild(li);
  }

  /* The whole order of the situation, numbered, for the explanation at the end. */
  function orderText(item) {
    return item.order.map(function (k, n) { return (n + 1) + '. ' + item.options[k]; }).join('  ·  ');
  }

  /* The level follows the rounds completed: each completed round moves up one level. */
  function levelFor(progress) {
    var levelsValue = bank().levels;
    return levelsValue[Math.min(progress.roundsCompleted || 0, levelsValue.length - 1)];
  }

  App.activityPlay({
    toolId: 'que-primero',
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
      situationPictoEl.textContent = item.pictogram;
      situationTextEl.textContent = item.situation;
      optionsEl.innerHTML = '';
      queueEl.innerHTML = '';
      /* The round of this situation: the step the person is on, and the tasks placed so far. */
      var step = 0;
      var placed = [];
      var buttons = [];
      setPhase(PHASES[0]);
      App.utils.shuffle(item.options.map(function (opt, i) {
        return { texto: opt, index: i };
      })).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.textContent = op.texto;
        btn.addEventListener('click', function () {
          if (btn.disabled || step >= item.order.length) return;
          /* A task that is not the one for this step: the hint, as before, and the others wait for «Entendido». */
          if (op.index !== item.order[step]) {
            play.attempt(false, {
              control: btn,
              hint: App.i18n.t('hint') + '"' + item.situation + '"',
              explanation: App.i18n.t(step === 0 ? 'explanationIncorrectaA' : 'explanationIncorrectaStep') +
                item.options[item.order[step]] + '.'
            });
            return;
          }
          /* The right task for this step goes to the queue. */
          btn.disabled = true;
          placed.push(btn);
          addToQueue(op.texto);
          step += 1;
          /* The tasks missed before are free again: each step needs the ones still missing. */
          buttons.forEach(function (other) {
            if (placed.indexOf(other) === -1) { other.disabled = false; other.classList.remove('encourage'); }
          });
          if (step < item.order.length) {
            setPhase(PHASES[step]);
            return;
          }
          /* The order is complete: the round counts, and the explanation shows the whole order. */
          setPhase('');
          play.attempt(true, { control: placed[0], explanation: App.i18n.t('explanationOrder').replace('{orden}', orderText(item)) });
        });
        optionsEl.appendChild(btn);
        buttons.push(btn);
      });
      return buttons;
    },
    onEnd: function (play) {
      play.progress.completed[currentLevel.id] = (play.progress.completed[currentLevel.id] || 0) + 1;
      play.save();
      $('#endSummary').textContent = '\n' + App.i18n.t('proximoLevel', { n: Math.min(play.progress.roundsCompleted + 1, bank().levels.length) });
      var transferEl = $('#transfer');
      if (transferEl) transferEl.textContent = '';
    }
  });

})();
