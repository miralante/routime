/* ============================================================
   Routime — Shared strings for the stars goal line.
   Used by stars-engine.js (through activity-glue.js and
   activity-play.js) on every activity page. Loaded after i18n.js.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "starsReached": "Ya tienes {n} estrellas",
    "starsGoal": "A por las {n} estrellas"
  }, 'es');

  App.i18n.register({
    "starsReached": "You already have {n} stars",
    "starsGoal": "Go for {n} stars"
  }, 'en');

  /* The achievement screen (App.feedback.celebrate) shows the progress line under the
     congratulation: "Ya tienes X estrellas · A por las Y estrellas". The line is built for the
     counter the person sees in the header (the stars-engine rule: the total of the goal line is
     the one on screen). A screen that passes its own goal line keeps it. */
  var feedback = window.App && App.feedback;
  if (feedback && typeof feedback.celebrate === 'function' && !feedback.celebrate.routimeGoal) {
    var celebrate = feedback.celebrate;
    var shownStars = function () {
      var el = document.querySelector('[data-suite-stars] .stars-count');
      var n = el ? parseInt(el.textContent, 10) : NaN;
      return isNaN(n) ? null : n;
    };
    var goalLine = function () {
      var total = shownStars();
      if (total === null || !window.ApptonomiaStars) return '';
      return window.ApptonomiaStars.line(total, {
        reached: App.i18n.t('starsReached'),
        goal: App.i18n.t('starsGoal')
      });
    };
    var withGoal = function (message, after, goal) {
      return celebrate(message, after, goal || goalLine());
    };
    withGoal.routimeGoal = true;
    feedback.celebrate = withGoal;
  }
})();
