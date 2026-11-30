/* ============================================================
   Routime — Builders (logic)
   Spatial-visual sandbox inspired by block-building games.
   Two modes:
   - Free: the person picks the size of the world (small/medium/
     large, DATA.tamanos) and builds whatever they want. No right or
     wrong answer; a star when pressing "Ready!" with at least 1 block.
   - Model (template): the canvas adapts to the chosen model and
     each cell of the model shows a "ghost" of the block that goes
     there (real color, dimmed, with a dotted border), so the person
     knows WHICH block to place and WHERE. When all cells of the model
     have their correct block, it celebrates by itself (nothing to
     press). Placing a "wrong" block never punishes: it stays as a
     decoration and can be removed. If they press "Ready!" before
     finishing: 1st, a spoken/written hint; 2nd, the missing cells are
     also marked in yellow (rule 12 adapted: the ghost already shows
     the answer, so there is no "getting stuck" here).
   The palette always has the 8 blocks (it is not a quiz question but
   a toolbox, like the colors in Coloring).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'constructores';
  var $ = App.utils.$;

  var startScreen = $('#startScreen');
  var gameScreen = $('#gameScreen');
  var endScreen = $('#endScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, [$('#btnModeFree'), $('#btnModePlantilla'), $('#selectorTamano'), $('#selectorPlantilla')]);
  var grid = $('#cuadricula');
  var blocksEl = $('#blocks');
  var feedbackEl = $('#feedback');
  var starsEl = $('#stars');
  var counterBlocks = $('#counterBlocks');
  var buildTitle = $('#construccionTitle');
  var selectorTemplate = $('#selectorPlantilla');
  var selectorSize = $('#selectorTamano');
  var viewThumb = $('#viewMiniatura');
  var btnLimpiarAll = $('#btnLimpiarAll');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (typeof progress.construcciones !== 'number') progress.construcciones = 0;

  /* Game state */
  var modeCurrent = 'libre';        /* 'libre' o 'plantilla' */
  var templateCurrent = null;
  var sizeCurrent = DATA.tamanos[0];
  var blockSelected = null;
  var modeErase = false;
  var cells = [];                 /* .cell elements in row*cols+col order */
  var gridState = [];              /* matrix of null | block id */
  var enPartida = false;
  var hintsListo = 0;             /* presses of "Ready!" with an incomplete model */
  var timeoutLimpiar = null;
  var confirmandoLimpiar = false;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;
  function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }
  function nameBlock(id) { return App.i18n.t('bloque' + capitalize(id)); }

  function cols() { return templateCurrent ? templateCurrent.gridSize.cols : sizeCurrent.cols; }
  function rows() { return templateCurrent ? templateCurrent.gridSize.rows : sizeCurrent.rows; }

  /* ------------------------------------------------------------
     START SCREEN: mode → size (free) or model (template)
     ------------------------------------------------------------ */
  function showSelectorSize() {
    selectorTemplate.classList.add('hidden');
    selectorSize.classList.remove('hidden');
    var cont = $('#tamanos');
    cont.innerHTML = '';
    DATA.tamanos.forEach(function (t) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-mode';
      btn.textContent = App.i18n.t('tam' + capitalize(t.id)) + ' · ' + t.cols + '×' + t.rows;
      btn.addEventListener('click', function () {
        sizeCurrent = t;
        startGameFree();
      });
      cont.appendChild(btn);
    });
  }

  function showSelectorTemplate() {
    selectorSize.classList.add('hidden');
    selectorTemplate.classList.remove('hidden');
    var cont = $('#plantillas');
    cont.innerHTML = '';

    DATA.plantillas.forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-tile-template';
      btn.setAttribute('aria-label', App.i18n.t(p.name));

      /* Preview: ALWAYS the full matrix (it used to be truncated to
         6×4, and the large templates came out misplaced) */
      var preview = document.createElement('div');
      preview.className = 'preview-template';
      preview.style.gridTemplateColumns = 'repeat(' + p.gridSize.cols + ', 1fr)';
      preview.style.width = '96px';
      preview.style.height = Math.round(96 * p.gridSize.rows / p.gridSize.cols) + 'px';
      for (var i = 0; i < p.gridSize.rows; i++) {
        for (var j = 0; j < p.gridSize.cols; j++) {
          var cell = document.createElement('div');
          cell.className = 'cell';
          if (p.matriz[i] && p.matriz[i][j]) cell.classList.add('block-' + p.matriz[i][j]);
          preview.appendChild(cell);
        }
      }

      var name = document.createElement('span');
      name.className = 'name-template';
      name.textContent = App.i18n.t(p.name);

      btn.appendChild(preview);
      btn.appendChild(name);
      btn.addEventListener('click', function () { startGameAlongTemplate(p); });
      cont.appendChild(btn);
    });
  }

  $('#btnModeFree').addEventListener('click', showSelectorSize);
  $('#btnModePlantilla').addEventListener('click', showSelectorTemplate);

  /* ------------------------------------------------------------
     GRID
     ------------------------------------------------------------ */
  function createGrid() {
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = 'repeat(' + cols() + ', 1fr)';

    cells = [];
    gridState = [];

    for (var i = 0; i < rows(); i++) {
      gridState[i] = [];
      for (var j = 0; j < cols(); j++) {
        var cell = document.createElement('div');
        cell.className = 'cell sin-block';
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('tabindex', '0');
        cell.dataset.row = i;
        cell.dataset.col = j;

        if (templateCurrent && templateCurrent.matriz[i] && templateCurrent.matriz[i][j]) {
          cell.dataset.blockPlantilla = templateCurrent.matriz[i][j];
        }

        cell.addEventListener('click', makeClickCell);
        cell.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            makeClickCell.call(this, e);
          }
        });

        cells.push(cell);
        gridState[i][j] = null;
        grid.appendChild(cell);
        updateCellVisual(cell, null);
      }
    }
  }

  function makeClickCell(e) {
    var cell = e.currentTarget || e.target;
    var row = parseInt(cell.dataset.row, 10);
    var col = parseInt(cell.dataset.col, 10);

    if (modeErase) {
      if (gridState[row][col]) {
        gridState[row][col] = null;
        updateCellVisual(cell, null);
        despuesDeCambiar();
      }
    } else if (blockSelected) {
      gridState[row][col] = blockSelected.id;
      updateCellVisual(cell, blockSelected.id);
      cell.style.transform = 'scale(1.15)';
      setTimeout(function () { cell.style.transform = ''; }, 100);
      despuesDeCambiar();
    }
  }

  function updateCellVisual(cell, blockId) {
    cell.className = 'cell';
    if (blockId) {
      cell.classList.add('with-block', 'block-' + blockId);
      cell.setAttribute('aria-label',
        App.i18n.t('cellWithBlock').replace('{bloque}', nameBlock(blockId)));
    } else if (cell.dataset.blockPlantilla) {
      /* Ghost: the target block dimmed, to show which one goes here */
      cell.classList.add('ghost', 'block-' + cell.dataset.blockPlantilla);
      cell.setAttribute('aria-label',
        App.i18n.t('cellFantasma').replace('{bloque}', nameBlock(cell.dataset.blockPlantilla)));
    } else {
      cell.classList.add('sin-block');
      cell.setAttribute('aria-label', App.i18n.t('cellEmpty'));
    }
  }

  function despuesDeCambiar() {
    updateCounter();
    if (modeCurrent === 'plantilla') checkTemplate();
  }

  function updateCounter() {
    var count = 0;
    for (var i = 0; i < gridState.length; i++) {
      for (var j = 0; j < gridState[i].length; j++) {
        if (gridState[i][j]) count++;
      }
    }
    counterBlocks.textContent = count;
  }

  /* ------------------------------------------------------------
     TEMPLATE MODE: ghosts and automatic completion
     ------------------------------------------------------------ */
  function squaresQueFaltan() {
    var faltan = [];
    for (var i = 0; i < rows(); i++) {
      for (var j = 0; j < cols(); j++) {
        var goal = templateCurrent.matriz[i] && templateCurrent.matriz[i][j];
        if (goal && gridState[i][j] !== goal) {
          faltan.push(cells[i * cols() + j]);
        }
      }
    }
    return faltan;
  }

  function checkTemplate() {
    if (!enPartida) return;
    if (squaresQueFaltan().length === 0) {
      enPartida = false;
      /* Short pause so the last placed block can be seen */
      setTimeout(function () { finishBuild(); }, 600);
    }
  }

  /* ------------------------------------------------------------
     BLOCK PALETTE (always the 8)
     ------------------------------------------------------------ */
  function createPaletteBlocks() {
    blocksEl.innerHTML = '';
    DATA.blocks.forEach(function (block) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'block-btn block-' + block.id;
      btn.dataset.bloqueId = block.id;
      btn.setAttribute('aria-label', nameBlock(block.id));
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      btn.addEventListener('click', function () { selectBlock(block, btn); });
      blocksEl.appendChild(btn);
    });
    selectBlock(DATA.blocks[0], blocksEl.querySelector('.block-btn'));
  }

  function selectBlock(block, btn) {
    blockSelected = block;
    modeErase = false;
    $('#btnErase').classList.remove('mode-delete-active');
    var buttons = blocksEl.querySelectorAll('.block-btn');
    buttons.forEach(function (b) {
      b.classList.remove('selected');
      b.setAttribute('aria-checked', 'false');
    });
    btn.classList.add('selected');
    btn.setAttribute('aria-checked', 'true');
  }

  /* ------------------------------------------------------------
     HERRAMIENTAS
     ------------------------------------------------------------ */
  $('#btnErase').addEventListener('click', function () {
    modeErase = !modeErase;
    if (modeErase) {
      blockSelected = null;
      $('#btnErase').classList.add('mode-delete-active');
      var buttons = blocksEl.querySelectorAll('.block-btn');
      buttons.forEach(function (b) {
        b.classList.remove('selected');
        b.setAttribute('aria-checked', 'false');
      });
    } else {
      $('#btnErase').classList.remove('mode-delete-active');
    }
  });

  /* Two-step confirmation on the button itself (same pattern as
     /settings/), instead of the browser's native confirm() (not
     translated and outside the app's style). */
  btnLimpiarAll.addEventListener('click', function () {
    if (!confirmandoLimpiar) {
      confirmandoLimpiar = true;
      btnLimpiarAll.textContent = App.i18n.t('confirmLimpiar');
      timeoutLimpiar = setTimeout(function () {
        confirmandoLimpiar = false;
        btnLimpiarAll.textContent = App.i18n.t('btnLimpiarAll');
      }, 5000);
      return;
    }
    clearTimeout(timeoutLimpiar);
    confirmandoLimpiar = false;
    btnLimpiarAll.textContent = App.i18n.t('btnLimpiarAll');
    clearGrid();
  });

  function clearGrid() {
    for (var i = 0; i < rows(); i++) {
      for (var j = 0; j < cols(); j++) {
        gridState[i][j] = null;
        updateCellVisual(cells[i * cols() + j], null);
      }
    }
    updateCounter();
  }

  /* ------------------------------------------------------------
     GAME START
     ------------------------------------------------------------ */
  function startGameFree() {
    modeCurrent = 'libre';
    templateCurrent = null;
    buildTitle.textContent = App.i18n.t('construccionFree');
    startGame();
  }

  function startGameAlongTemplate(template) {
    modeCurrent = 'plantilla';
    templateCurrent = template;
    buildTitle.textContent =
      App.i18n.t('plantillaActive').replace('{name}', App.i18n.t(template.name));
    startGame();
  }

  function startGame() {
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    hintsListo = 0;
    enPartida = true;
    startScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();
    selectorTemplate.classList.add('hidden');
    selectorSize.classList.add('hidden');

    createGrid();
    createPaletteBlocks();
    updateCounter();
  }

  /* ------------------------------------------------------------
     FINISH AND CELEBRATE
     ------------------------------------------------------------ */
  $('#btnTerminado').addEventListener('click', function () {
    var numBlocks = parseInt(counterBlocks.textContent, 10);

    /* The "nothing placed" branch is only for free mode: in model mode
       the template hint (below) is more useful than the generic
       instruction, even when there are 0 blocks. */
    if (numBlocks === 0 && modeCurrent !== 'plantilla') {
      App.feedback.encourage(feedbackEl);
      return;
    }

    if (modeCurrent === 'plantilla') {
      var faltan = squaresQueFaltan();
      if (faltan.length > 0) {
        /* Model without finish: hint, never blame. 1st time text;
           2nd time the missing cells are also marked. */
        hintsListo += 1;
        App.feedback.encourage(feedbackEl);
        var key = hintsListo === 1 ? 'hintPlantilla1' : 'hintPlantilla2';
        feedbackEl.textContent = App.i18n.t(key);
        if (hintsListo >= 2) {
          faltan.forEach(function (c) { c.classList.add('attention'); });
        }
        return;
      }
      /* Complete: comprobarPlantilla() should have already caught this,
         but just in case (e.g. they tap Done during the 600 ms pause) */
      if (!enPartida) return;
      enPartida = false;
    }

    finishBuild();
  });

  function finishBuild() {
    var numBlocks = parseInt(counterBlocks.textContent, 10);

    progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
    progress.construcciones += 1;
    save();
    renderStars();

    createViewThumb();

    var summary = modeCurrent === 'plantilla'
      ? App.i18n.t('summaryPlantilla').replace('{n}', numBlocks)
      : App.i18n.t('summaryFree').replace('{n}', numBlocks);
    $('#summaryFinal').textContent = '';
$('#transfer').textContent = '';

    pair.leave(false);

    gameScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');

    App.feedback.success(feedbackEl);
    App.feedback.celebrate(App.i18n.t('finalTitle'));
  }

  function createViewThumb() {
    viewThumb.innerHTML = '';
    viewThumb.style.gridTemplateColumns = 'repeat(' + cols() + ', 1fr)';
    viewThumb.style.width = '160px';
    viewThumb.style.height = Math.round(160 * rows() / cols()) + 'px';
    for (var i = 0; i < rows(); i++) {
      for (var j = 0; j < cols(); j++) {
        var miniCell = document.createElement('div');
        miniCell.className = 'cell';
        if (gridState[i][j]) {
          miniCell.classList.add('block-' + gridState[i][j]);
        } else {
          miniCell.classList.add('sin-block');
        }
        viewThumb.appendChild(miniCell);
      }
    }
  }

  /* ------------------------------------------------------------
     NAVIGATION FROM THE END SCREEN
     ------------------------------------------------------------ */
  $('#btnSeguirCreando').addEventListener('click', function () {
    if (modeCurrent === 'plantilla' && templateCurrent) {
      startGameAlongTemplate(templateCurrent);
    } else {
      startGameFree();
    }
  });

  $('#btnCambiarPlantilla').addEventListener('click', function () {
    endScreen.classList.add('hidden');
    pair.leave(true);
    startScreen.classList.remove('hidden');
    showSelectorTemplate();
  });

  /* ------------------------------------------------------------
     AUDIO INSTRUCTIONS
     ------------------------------------------------------------ */

  /* ------------------------------------------------------------
     INITIALIZATION
     ------------------------------------------------------------ */
  renderStars();
  App.i18n.apply();
})();

