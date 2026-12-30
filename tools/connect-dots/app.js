/* ============================================================
   Routime — Connect the Dots (eye-hand coordination)
   Data in data.js (SHAPES, dots as {x, y} percentages of the
   play area). Each round picks a random dot count between 5 and
   10, then a random shape with that count — no level selection.
   Numbered dots are always visible; tapping them in order draws
   a line to the previous one and, after the last dot, closes the
   outline back to the first. A mistake is never punished: every
   wrong tap gets a hint and the correct dot is not marked: the person finds it.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'connect-dots';
  var MIN_DOTS = 5;
  var MAX_DOTS = 10;
  var $ = App.utils.$;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var playScreen = $('#playScreen');
  var finishScreen = $('#finishScreen');
  var starsEl = $('#stars');

  var progressFill = $('#progressFill');
  var progressText = $('#progressText');
  var playArea = $('#playArea');
  var linesSvg = $('#linesSvg');
  var feedbackEl = $('#feedback');
  var finishText = $('#finishText');
  var finishEmoji = $('#finishEmoji');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (typeof progress.rounds !== 'number') progress.rounds = 0;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save;
  var paintStars = glue.paintStars;
  function t(key, params) { return App.i18n.t(key, params); }

  function show(screen) {
    [playScreen, finishScreen].forEach(function (s) {
      s.classList.toggle('hidden', s !== screen);
    });
  }

  /* ---------- Round state ---------- */
  var currentShape = null;
  var dots = [];
  var nextNumber = 1;

  function pickShape() {
    var count = MIN_DOTS + Math.floor(Math.random() * (MAX_DOTS - MIN_DOTS + 1));
    var candidates = SHAPES.filter(function (s) { return s.dots.length === count; });
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function startRound() {
    currentShape = pickShape();
    nextNumber = 1;
    show(playScreen);
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    render();
  }

  function paintProgress() {
    var total = currentShape.dots.length;
    progressFill.style.width = (((nextNumber - 1) / total) * 100) + '%';
    progressText.textContent = '';
  }

  function svgPoint(dot) { return dot.x + ',' + dot.y; }

  function drawSegment(fromDot, toDot) {
    var line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', fromDot.x);
    line.setAttribute('y1', fromDot.y);
    line.setAttribute('x2', toDot.x);
    line.setAttribute('y2', toDot.y);
    line.setAttribute('class', 'dot-line');
    linesSvg.appendChild(line);
  }

  function fillShape() {
    var poly = document.createElementNS(SVG_NS, 'polygon');
    poly.setAttribute('points', currentShape.dots.map(svgPoint).join(' '));
    poly.setAttribute('class', 'dot-fill');
    linesSvg.insertBefore(poly, linesSvg.firstChild);
  }

  function render() {
    playArea.querySelectorAll('.dot').forEach(function (el) { el.remove(); });
    linesSvg.innerHTML = '';
    dots = currentShape.dots.map(function (point, i) {
      return { x: point.x, y: point.y, number: i + 1, done: false, el: null };
    });

    dots.forEach(function (dot) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dot';
      btn.style.left = dot.x + '%';
      btn.style.top = dot.y + '%';
      btn.textContent = dot.number;
      btn.setAttribute('aria-label', t('dotAria', { n: dot.number }));
      btn.addEventListener('click', function () { onTap(dot); });
      playArea.appendChild(btn);
      dot.el = btn;
    });

    paintProgress();
    paintStars();
  }

  function onTap(dot) {
    if (dot.done) return;
    if (dot.number === nextNumber) onCorrectTap(dot);
    else onWrongTap();
  }

  function onCorrectTap(dot) {
    dot.done = true;
    dot.el.disabled = true;
    dot.el.classList.add('dot-done');
    if (nextNumber > 1) drawSegment(dots[nextNumber - 2], dot);
    App.feedback.success(feedbackEl);
    save();
    paintStars();
    nextNumber += 1;
    paintProgress();
    if (nextNumber > currentShape.dots.length) {
      drawSegment(dots[dots.length - 1], dots[0]);
      fillShape();
      finish();
    }
  }

  function onWrongTap() {
    /* The phrase of encouragement and the hint of the activity are two lines; the next dot is never marked. */
    App.feedback.encourage(feedbackEl, t('hint', { n: nextNumber }));
  }

  function finish() {
    /* One star for the finished round. */
    progress.stars += 1;
    save();
    paintStars();
    progress.rounds += 1;
    save();
    show(finishScreen);
    finishEmoji.textContent = currentShape.emoji;
    finishText.textContent = t('finishText', { shape: t('shape_' + currentShape.id) });
    $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ---------- Events ---------- */

  $('#playAgainBtn').addEventListener('click', startRound);

  function init() {
    App.i18n.apply();
    paintStars();
    startRound();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
