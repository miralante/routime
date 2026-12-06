/* ============================================================
   Routime — Activity glue: the progress helpers that the activities repeat.

   An activity asks for them with App.activityGlue(host) and keeps its own
   variables. The host gives getters, not values, because an activity may
   reassign its progress object. Provides:
     save()                  stores the activity's progress
     paintStars()            paints the star count
     levelFromProgress()     the level of the rounds completed so far

   host: {
     toolId:      the storage key (TOOL_ID),
     progress():  the activity's progress object,
     starsEl():   the element that shows the star count,
     levels():    the list of levels (only for levelFromProgress),
     roundsKey:   the progress field that counts the rounds (default 'roundsCompleted')
   }
   Requires storage.js (App.storage).
   ============================================================ */
(function () {
  'use strict';

  window.App = window.App || {};

  /* The name of the activity you are in.
     A tool with a menu of activities shows the tool's name in the header, so
     the screen must say WHICH activity of the menu it is: the name comes from
     the tile of the menu (already translated), with its pictogram. It is the
     same line as the one of the flow of Calculia.
     The line is hidden while the menu is on screen (the menu lists them all);
     that is the rule of the shared stylesheet, so a tool does not have to
     hide it when it goes back to the menu. */
  window.App.activityName = {
    show: function (tile) {
      var el = document.querySelector('#activityTitle');
      if (!el) return;
      if (!tile) { el.classList.add('hidden'); return; }
      var picto = tile.querySelector('.pictogram');
      var name = tile.querySelector('.name');
      var label = (name ? (name.textContent || '').trim() : '');
      var icon = (picto ? (picto.textContent || '').trim() : '');
      /* Some tools write the pictogram inside the name of the tile ("🚨 ¿Es una
         emergencia?"). Then the line takes the name as it is: the pictogram
         would appear twice. */
      if (icon && label.indexOf(icon) !== 0) label = icon + ' ' + label;
      if (!label) { el.classList.add('hidden'); return; }
      el.textContent = label;
      el.classList.remove('hidden');
    }
  };

  window.App.activityGlue = function (host) {
    var roundsKey = host.roundsKey || 'roundsCompleted';

    function save() {
      App.storage.set(host.toolId, host.progress());
    }

    function paintStars() {
      App.chrome.paintStars(host.progress().stars, host.starsEl());
    }

    /* The level of the rounds completed so far, the last one once they run out. */
    function levelFromProgress() {
      var levels = host.levels();
      return levels[Math.min(host.progress()[roundsKey] || 0, levels.length - 1)];
    }

    return {
      save: save,
      paintStars: paintStars,
      levelFromProgress: levelFromProgress
    };
  };
})();
