/* ============================================================
   Routime — Coloring (creativity and fine motor skills)
   Data in data.js (DATA.drawings, DATA.colors). Shared modules
   in assets/js/. Mechanic: choose a color and touch a zone of
   the drawing to paint it. Free activity, no right or wrong:
   each finished drawing earns a star.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'colorear';
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var $ = App.utils.$;

  var startScreen = $('#startScreen');
  var gameScreen = $('#gameScreen');
  var endScreen = $('#endScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, [$('#drawings')]);
  var drawingTitleEl = $('#drawingTitle');
  var canvas = $('#canvas');
  var colorsEl = $('#colors');
  var feedbackEl = $('#feedback');
  var btnDone = $('#btnDone');
  var starsEl = $('#stars');
  var drawings = DATA.drawings || DATA.dibujos || [];
  var colorsValue = DATA.colors || DATA.colors || [];

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (typeof progress.drawingsPainted !== 'number') progress.drawingsPainted = 0;

  var currentDrawing = null;
  var currentColor = colorsValue[0];

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;


  function renderDrawingCards() {
    var container = $('#drawings');
    container.innerHTML = '';
    drawings.forEach(function (d) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-tile card-tile-drawing';
      btn.innerHTML =
        '<span class="pictogram" aria-hidden="true">' + d.pictogram + '</span>' +
        '<span class="name">' + App.i18n.t('drawing.' + d.id) + '</span>';
      btn.addEventListener('click', function () { start(d); });
      container.appendChild(btn);
    });
  }

  function renderColors() {
    colorsEl.innerHTML = '';
    colorsValue.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'color-btn' + (c.id === currentColor.id ? ' selected' : '');
      btn.style.background = c.value || c.value;
      btn.setAttribute('aria-label', App.i18n.t('color.' + c.id));
      btn.setAttribute('aria-pressed', c.id === currentColor.id ? 'true' : 'false');
      btn.addEventListener('click', function () {
        currentColor = c;
        renderColors();
      });
      colorsEl.appendChild(btn);
    });
  }

  function start(drawing) {
    currentDrawing = drawing;
    drawingTitleEl.textContent = App.i18n.t('drawing.' + drawing.id);
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    startScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();

    canvas.innerHTML = '';
    (drawing.zones || drawing.zones || []).forEach(function (zone) {
      var el = document.createElementNS(SVG_NS, zone.tag);
      Object.keys(zone.attrs).forEach(function (attr) {
        el.setAttribute(attr, zone.attrs[attr]);
      });
      el.setAttribute('class', 'zone');
      el.setAttribute('fill', '#FFFFFF');
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', App.i18n.t('zoneAria').replace('{name}', App.i18n.t('zone.' + zone.id)));
      el.addEventListener('click', function () { paintZone(el); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); paintZone(el); }
      });
      canvas.appendChild(el);
    });

    renderColors();
    renderStars();
  }

  function paintZone(el) {
    el.setAttribute('fill', currentColor.value || currentColor.value);
  }

  function finish() {
    progress.stars += 1;
    if (App.feedback && App.feedback.star) App.feedback.star();
    progress.drawingsPainted += 1;
    save();
    renderStars();
    pair.leave(false);
    gameScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    var paintedPart = progress.drawingsPainted === 1
      ? App.i18n.t('dibujosPintadosUno')
      : App.i18n.t('dibujosPintadosVarios').replace('{n}', progress.drawingsPainted);
    $('#summary').textContent = paintedPart;
    App.i18n.applyTo('#transfer');
    App.feedback.celebrate(App.i18n.t('finalTitle'));
  }

  /* Events */
  btnDone.addEventListener('click', finish);
  $('#btnAnotherDrawing').addEventListener('click', function () {
    endScreen.classList.add('hidden');
    pair.leave(true);
    startScreen.classList.remove('hidden');
  });

  renderDrawingCards();
  renderStars();
})();
