/* ============================================================
   Routime — Double Meaning (language: detecting whether a word
   in the sentence can mean one thing or two)
   Data in data.js (DATA.es/DATA.en, groups of 8 sentences each,
   deliberately mixing sentences with a double meaning and sentences
   with a single meaning). Binary question (Yes / No) per sentence:
   a mistake is never punished; a hint at the first mistake, and when
   correct the real meanings are always explained, even if the person
   got it wrong before.
   Automatic progression: starts with the easy group and goes up according to
   the saved progress, without showing a level choice.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page picks the group, draws the sentence and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var levelEl = $('#difficulty');
  var sentenceText = $('#sentenceText');
  var optionsEl = $('#options');
  var currentLevel = null;

  function t(key) { return App.i18n.t(key); }
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The group follows the rounds completed: each completed round moves up one group. */
  function levelFor(progress) {
    var levels = bank();
    return levels[Math.min(progress.roundsCompleted || 0, levels.length - 1)];
  }

  function explanationFor(item) {
    if (item.hasDouble) {
      return t('doubleExplanation').replace('{m1}', item.meanings[0]).replace('{m2}', item.meanings[1]);
    }
    return t('singleExplanation').replace('{m1}', item.meanings[0]);
  }

  App.activityPlay({ collect: true,
    toolId: 'double-meaning',
    roundsKey: 'roundsCompleted',
    ui: {
      game: '#quizScreen',
      end: '#endScreen',
      feedback: '#feedback',
      explanationWrap: '#explanationWrap',
      explanation: '#explanation',
      btnNext: '#nextBtn',
      progressFill: '#progressFill',
      progressText: '#progressText',
      stars: '#stars',
      btnRepeat: '#btnRepeat'
    },
    items: function (progress) {
      currentLevel = levelFor(progress);
      var count = currentLevel.items.length;
      levelEl.textContent = count + ' ' + App.i18n.t('sentenceCount', { count: count });
      return App.utils.shuffle(currentLevel.items);
    },
    mount: function (item, play) {
      sentenceText.textContent = item.sentence;
      optionsEl.innerHTML = '';
      var buttons = [];
      [
        { label: t('optionYes'), value: true, index: 0 },
        { label: t('optionNo'), value: false, index: 1 }
      ].forEach(function (op) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-option';
        btn.textContent = op.label;
        btn.addEventListener('click', function () {
          play.attempt(op.value === item.hasDouble, {
            control: btn,
            hint: '🤔 ' + item.hints[op.index],
            explanation: explanationFor(item)
          });
        });
        optionsEl.appendChild(btn);
        buttons.push(btn);
      });
      return buttons;
    },
    onEnd: function (play) {
      $('#summaryFinal').textContent = t('proximoLevel')
        .replace('{n}', Math.min(play.progress.roundsCompleted + 1, bank().length));
      var transferEl = $('#transfer');
      if (transferEl) transferEl.textContent = t('transfer');
    }
  });
})();
