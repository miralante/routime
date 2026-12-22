/* ============================================================
   Routime — Play loop: the round that the activities of play share.

   An activity of play gives the person a mechanic and a round of items. This
   file runs the round: the items in order, the progress bar, the feedback after
   each try, the replay of the misses (App.reinforce), the stars, the saved
   progress and the closing screen. The activity draws each item and reports
   each try. It never counts stars or saves progress itself.

   Use it with App.activityPlay(config). config:
     toolId        storage key (the progress is kept there)
     roundsKey     progress field that counts the rounds (default 'roundsCompleted')
     items(progress)  the items of a round, already shuffled and cut to the round size; the progress lets the activity pick its level
     mount(item, play, info)
                   draws one item and returns the controls to lock while a hint
                   is read (an array of elements). info: { replay, index, total }.
                   Each try calls play.attempt(...), see below.
     reinforce     true: the items missed in a round come back in a mini-round
     secondMissAt  the try number from which the explanation is shown (default 2)
     summary(n, stars)  closing text (optional; default ui.roundDone)     onEnd(play)   hook after the closing screen is shown (optional)
     autoStart     false: the page's start screen (ui.start) shows first and
                   ui.play begins the round (default true: the round starts now)
     pairedStart   true (with autoStart false): the start screen stays on the left
                   while the round is played on the right, from 768px (design.md-style pair)
     ui            selectors (ids with #) of the page elements:
                   game, end, feedback, explanationWrap, explanation, btnNext,
                   progressFill, progressText, stars, summary, btnRepeat

   play.attempt(correct, info):
     info.control      the element that was pressed (marked right or wrong)
     info.hint         the hint for a wrong try (shown at once)
     info.explanation  the explanation of the item (shown on a right try, or
                       after the second wrong one, once the hint is acknowledged)

   Rules that the loop keeps (SPEC, no punishment): a wrong try is never
   punished; the hint comes first; a right try counts a star; the round ends
   with one button.

   Requires feedback.js (App.feedback, App.reinforce) and storage.js.
   ============================================================ */
(function () {
  'use strict';

  window.App = window.App || {};

  App.activityPlay = function (config) {
    var $ = App.utils.$;
    var toolId = config.toolId;
    var roundsKey = config.roundsKey || 'roundsCompleted';
    var secondMissAt = config.secondMissAt || 2;
    var ui = config.ui || {};
    var el = {};
    Object.keys(ui).forEach(function (name) { el[name] = $(ui[name]); });

    var progress = App.storage.get(toolId);
    if (typeof progress.stars !== 'number') progress.stars = 0;
    if (typeof progress[roundsKey] !== 'number') progress[roundsKey] = 0;

    var items = [];
    var idx = 0;
    var roundHits = 0;
    var replaying = false;
    var solved = false;
    var attempts = 0;
    var controls = [];
    /* config.collect: the right choices of the round are listed in a box above the options. */
    var collect = config.collect === true;
    var collectId = 'pl-collect';
    var current = null;

    /* config.pairedStart: the start screen (the instruction) stays on the left while the round is played
       on the right (see .flow-pair in components.css). Below 768px they stack. */
    var pair = null;
    if (config.pairedStart && el.start && el.game) {
      pair = document.createElement('div');
      pair.className = 'flow-pair';
      el.start.parentNode.insertBefore(pair, el.start);
      pair.appendChild(el.start);
      pair.appendChild(el.game);
    }

    function save() { App.storage.set(toolId, progress); }

    function paintStars() {
      if (!el.stars) return;
      App.chrome.paintStars(progress.stars, el.stars);
    }

    /* "Ya tienes X estrellas · A por las Y estrellas" (stars-engine.js), added once to the
       closing summary at the end of the round, not after each answer. */
    function paintStarLine(zone) {
      var old = zone.querySelector('.stars-goal');
      if (old) old.remove();
      var span = document.createElement('span');
      span.className = 'stars-goal';
      span.textContent = window.ApptonomiaStars.line(progress.stars, {
        reached: App.i18n.t('starsReached'),
        goal: App.i18n.t('starsGoal')
      });
      zone.appendChild(span);
    }

    function paintProgress() {
      var total = items.length;
      /* The bar says the same as the text next to it: the item on screen out of
         the items of the round. With the count of the items already answered the
         bar was one step behind its own text and it never reached the end.
         At the end of the round idx is already the number of items answered,
         so the count is held at the last one. */
      var done = Math.min(idx + 1, total);
      if (el.progressFill) el.progressFill.style.width = ((done / total) * 100) + '%';
      if (el.progressText) el.progressText.textContent = done + ' / ' + total;
    }

    function showGame() {
      if (el.end) el.end.classList.add('hidden');
      if (el.game) el.game.classList.remove('hidden');
      if (pair) {
        el.start.classList.remove('hidden');
        if (el.play) el.play.classList.add('hidden');
        pair.classList.add('paired');
      }
    }

    function showEnd() {
      if (el.game) el.game.classList.add('hidden');
      if (el.end) el.end.classList.remove('hidden');
      if (pair) {
        el.start.classList.add('hidden');
        if (el.play) el.play.classList.remove('hidden');
        pair.classList.remove('paired');
      }
    }

    /* The list of the right choices: each right answer's text goes in a box above the options. */
    function collectChoice(control) {
      if (!collect || !control) return;
      var box = document.getElementById(collectId);
      if (!box) {
        box = document.createElement('div');
        box.id = collectId;
        box.className = 'backpack';
        box.setAttribute('aria-live', 'polite');
        var title = document.createElement('p');
        title.className = 'backpack-title';
        title.textContent = App.i18n.t('core.collectTitle');
        box.appendChild(title);
        var host = control.parentNode;
        if (host && host.parentNode) host.parentNode.insertBefore(box, host);
      }
      var chip = document.createElement('span');
      chip.className = 'backpack-item';
      chip.textContent = control.textContent;
      box.appendChild(chip);
    }

    function clearCollect() {
      var box = document.getElementById(collectId);
      if (!box) return;
      var chips = box.querySelectorAll('.backpack-item');
      for (var i = 0; i < chips.length; i += 1) chips[i].remove();
    }

    /* A new round: the items, the replay list emptied, the first item drawn. */
    function start() {
      items = config.items(progress);
      clearCollect();
      idx = 0;
      roundHits = 0;
      replaying = false;
      App.reinforce.start();
      showGame();
      render();
    }

    /* Draws the item at idx and resets the try state. */
    function render() {
      current = items[idx];
      solved = false;
      attempts = 0;
      if (el.feedback) { el.feedback.textContent = ''; el.feedback.className = 'feedback'; }
      if (el.explanationWrap) el.explanationWrap.classList.add('hidden');
      if (el.explanation) el.explanation.textContent = '';
      if (el.btnNext) el.btnNext.classList.add('hidden');
      controls = config.mount(current, api, { replay: replaying, index: idx, total: items.length }) || [];
      paintProgress();
      paintStars();
    }

    function showExplanation(text) {
      if (!el.explanation) return;
      el.explanation.textContent = text;
      if (el.explanationWrap) el.explanationWrap.classList.remove('hidden');
    }

    /* «Next» of a solved item; it is focused so the keyboard can carry on. */
    function showNext() {
      if (!el.btnNext) return;
      el.btnNext.classList.remove('hidden');
      el.btnNext.focus();
    }

    function attempt(correct, info) {
      info = info || {};
      if (solved) return;
      if (correct) {
        solved = true;
        if (info.control) info.control.classList.add('correct');
        if (info.control) App.feedback.markCorrect(info.control, controls);
        if (info.control) collectChoice(info.control);
        else controls.forEach(function (c) { c.disabled = true; });
        if (el.feedback) App.feedback.success(el.feedback);
        if (App.feedback.star) App.feedback.star();
        progress.stars += 1;
        roundHits += 1;
        save();
        paintStars();
        /* The explanation of a right try stays on screen until «Understood» (no timer), so it can be read.
           «Next» appears once it is acknowledged. Without an explanation «Next» shows at once. */
        if (info.explanation && el.explanationWrap) {
          showExplanation(info.explanation);
          App.feedback.waitAck(el.explanationWrap, function () {
            el.explanationWrap.classList.add('hidden');
            showNext();
          });
        } else {
          showNext();
        }
        return;
      }
      /* A wrong try: encouragement, the hint, and the other answers wait for «Understood». */
      attempts += 1;
      if (!replaying) App.reinforce.add('q' + idx, current);
      if (info.control) {
        info.control.classList.add('encourage');
        info.control.disabled = true;
      }
      if (el.feedback) App.feedback.encourage(el.feedback);
      var explainAfterHint = attempts >= secondMissAt;
      if (info.hint) showExplanation(info.hint);
      App.feedback.lockUntilAck(controls, el.explanationWrap || null, function () {
        if (explainAfterHint && info.explanation) showExplanation(info.explanation);
      });
    }

    function next() {
      idx += 1;
      if (idx < items.length) { render(); return; }
      finish();
    }

    /* The closing text and the stars of the round, in the current language. */
    function paintSummary() {
      if (!el.summary) return;
      var summaryText = config.summary
        ? config.summary(roundHits, progress.stars)
        : App.i18n.t('ui.roundDone').replace('{n}', roundHits).replace('{stars}', progress.stars);
      App.feedback.paintReward(el.summary, progress.stars, summaryText);
      paintStarLine(el.summary);
    }

    /* The end of the round: the misses come back first, then the closing screen. */
    function finish() {
      if (config.reinforce && !replaying) {
        var misses = App.reinforce.consume();
        if (misses.length) {
          items = misses.map(function (entry) { return entry.payload; });
          idx = 0;
          replaying = true;
          render();
          return;
        }
      }
      App.reinforce.clear();
      replaying = false;
      progress[roundsKey] += 1;
      save();
      paintProgress();
      showEnd();
      paintSummary();
      App.feedback.celebrate(App.i18n.t('core.roundComplete'));
      if (App.achievements) App.achievements.onActivityFinished();
      if (config.onEnd) config.onEnd(api);
    }

    var api = { attempt: attempt, showExplanation: showExplanation, save: save, progress: progress };

    /* Language change without a reload: the picker has saved the new language. Repaint the page
       text, the stars and the progress; the closing screen is rebuilt when it is showing. An item
       not yet answered is drawn again in the new language. An answered item keeps its drawing, so
       a star can never be counted twice. */
    window.LocalePicker = window.LocalePicker || {};
    window.LocalePicker.onChange = function (locale) {
      document.documentElement.lang = locale;
      App.i18n.apply();
      paintStars();
      paintProgress();
      if (el.end && !el.end.classList.contains('hidden')) paintSummary();
      else if (!solved && attempts === 0 && current && el.game && !el.game.classList.contains('hidden')) render();
    };

    if (el.btnNext) el.btnNext.addEventListener('click', next);
    if (el.btnRepeat) el.btnRepeat.addEventListener('click', start);
    /* With autoStart false the page shows its own start screen first; «play» begins the round. */
    if (config.autoStart === false) {
      if (el.start) el.start.classList.remove('hidden');
      if (el.play) el.play.addEventListener('click', function () {
        if (el.start && !pair) el.start.classList.add('hidden');
        start();
      });
    } else {
      /* After DOMContentLoaded, so App.i18n has already translated the page (its own listener runs first). */
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
      else start();
    }
    return api;
  };
})();
