/* ============================================================
   Routime — Riddles (logic)
   Data in data.js (const DATA). Shared modules in assets/js/.
   Mechanic: a round of 7 riddles with multiple choice. The hint for the
   first mistake is that of the chosen option (item.pistas[index]); the
   explanation (item.explicacion) only appears when correct or after the
   second mistake. A mistake is never punished: the person is encouraged
   to try again, and the questions answered wrongly return to the end of
   the round (App.reinforce).
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page draws each riddle and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var textEl = $('#textQuestion');
  var optionsEl = $('#options');

  App.activityPlay({ collect: true,
    toolId: 'riddles',
    roundsKey: 'rounds',
    reinforce: true,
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
      summary: '#summaryFinal',
      btnRepeat: '#btnRepeat'
    },
    items: function () {
      var bank = DATA[App.i18n.locale()] || DATA.es;
      return App.utils.shuffle(bank).slice(0, 7);
    },
    mount: function (item, play) {
      textEl.textContent = item.text;
      optionsEl.innerHTML = '';
      var buttons = [];
      App.utils.shuffle(item.options.map(function (opt, i) {
        return { text: opt, isCorrect: i === item.correct, index: i };
      })).forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.textContent = op.text;
        btn.addEventListener('click', function () {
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
    summary: function (hits, stars) {
      return App.i18n.t('summaryFinal').replace('{n}', hits).replace('{total}', stars);
    },
    onEnd: function () {
      $('#transfer').textContent = App.i18n.t('transfer');
    }
  });
})();
