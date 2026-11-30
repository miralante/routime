/* ============================================================
   Routime — Parts of the Day (autonomy: organising daily tasks)
   Data in data.js (DATA.levels, DATA.moments). Shared modules in
   assets/js/. Mechanic: a task appears with a pictogram and you touch
   the box of the part of the day it belongs to (Morning, Afternoon,
   Night). Each correct answer is added to the visual list of that box,
   which is built up throughout the round.
   Round of 9 tasks per level. A mistake is never punished.
   The round is run by App.activityPlay (assets/js/activity-play.js): this
   page draws the three columns, the task and reports each attempt.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var levelEl = $('#level');
  var itemPictoEl = $('#itemPicto');
  var itemTaskEl = $('#itemTask');
  var listsDayEl = $('#listsDay');
  var currentLevel = null;
  var currentItem = null;
  var playApi = null;
  var listsEl = {}; /* timeOfDay -> <ul> where the correct answers accumulate */

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* The level follows the rounds completed: each completed round moves up one level. */
  function levelFor(progress) {
    var levelsValue = bank().levels;
    return levelsValue[Math.min(progress.roundsCompleted || 0, levelsValue.length - 1)];
  }

  /* Builds the 3 empty columns (header + list) once per round; they fill in with
     each correct answer, without resetting between tasks. */
  function paintColumnsEmpty() {
    listsDayEl.innerHTML = '';
    listsEl = {};
    bank().moments.forEach(function (timeOfDay) {
      var column = document.createElement('div');
      column.className = 'column-day';

      var btnBox = document.createElement('button');
      btnBox.type = 'button';
      btnBox.className = 'btn box';
      btnBox.textContent = timeOfDay;
      btnBox.addEventListener('click', function () { answer(btnBox, timeOfDay); });

      var list = document.createElement('ul');
      list.className = 'tasks-list';

      column.appendChild(btnBox);
      column.appendChild(list);
      listsDayEl.appendChild(column);
      listsEl[timeOfDay] = { lista: list, button: btnBox };
    });
  }

  function answer(btn, momentElegido) {
    var item = currentItem;
    var isCorrect = momentElegido === item.timeOfDay;
    if (isCorrect) addAList(item);
    playApi.attempt(isCorrect, {
      control: btn,
      hint: App.i18n.t('hint'),
      explanation: isCorrect
        ? App.i18n.t('explanationCorrect')
        : App.i18n.t('explanationIncorrectaA') + item.timeOfDay + '.'
    });
  }

  function addAList(item) {
    var destino = listsEl[item.timeOfDay];
    var li = document.createElement('li');
    li.textContent = item.pictogram + ' ' + item.task;
    destino.lista.appendChild(li);
  }

  App.activityPlay({
    toolId: 'partes-del-dia',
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
      paintColumnsEmpty();
      return App.utils.shuffle(currentLevel.items).slice(0, bank().porRound);
    },
    mount: function (item, play) {
      playApi = play;
      currentItem = item;
      itemPictoEl.textContent = item.pictogram;
      itemTaskEl.textContent = item.task;
      var boxes = App.utils.$$('.btn.box', listsDayEl);
      /* The boxes persist for the whole round. A correct answer on the previous
         task hides the other boxes and marks the right one aria-disabled
         (App.feedback.markCorrect), so reset all of that here, or the next
         task can be left with no answer the learner can press. */
      boxes.forEach(function (b) {
        b.disabled = false;
        b.removeAttribute('aria-disabled');
        b.classList.remove('encourage', 'correct', 'hidden');
      });
      return boxes;
    },
    onEnd: function (play) {
      play.progress.completed[currentLevel.id] = (play.progress.completed[currentLevel.id] || 0) + 1;
      play.save();
      var transferEl = $('#transfer');
      if (transferEl) transferEl.textContent = '';
    }
  });

})();
