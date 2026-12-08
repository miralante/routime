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
  /* The tools show and hide their own screens, so the menu of activities is watched rather
     than called: when it comes back on screen, no activity is on, and the header names none. */
  function watchMenu() {
    var menu = document.getElementById('menuScreen');
    if (!menu || !window.MutationObserver) return;
    new MutationObserver(function () {
      if (!menu.classList.contains('hidden') && window.App.suiteChrome) App.suiteChrome.setSubtitle('');
    }).observe(menu, { attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchMenu);
  else watchMenu();

  window.App.activityName = {
    /* The name goes to the SUBTITLE of the header (App.suiteChrome), under the title row. */
    show: function (tile) {
      if (!window.App.suiteChrome) return;
      if (!tile) { App.suiteChrome.setSubtitle(''); return; }
      var picto = tile.querySelector('.pictogram');
      var name = tile.querySelector('.name');
      var label = (name ? (name.textContent || '').trim() : '');
      var icon = (picto ? (picto.textContent || '').trim() : '');
      /* Some tools write the pictogram inside the name of the tile ("🚨 ¿Es una
         emergencia?"). Then the line takes the name as it is: the pictogram
         would appear twice. */
      if (icon && label.indexOf(icon) !== 0) label = icon + ' ' + label;
      App.suiteChrome.setSubtitle(label);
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
