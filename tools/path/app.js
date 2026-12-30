/* ============================================================
   Routime — The Path (spatial orientation and routes)
   Data in data.js (DATA.levels with obstacle count). Paths are
   generated on the fly: start and goal with minimum distance,
   random trees, and a BFS guarantees a solvable board. The turtle
   moves with 4 arrow buttons (and physical keyboard arrows).
   Hitting a tree or border only gives a calm notice (rule 5).
   Rounds of 3 paths; one star when the round ends.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'el-camino';
  var $ = App.utils.$;
  var MOVES = {
    up: { dr: -1, dc: 0 },
    down: { dr: 1, dc: 0 },
    left: { dr: 0, dc: -1 },
    right: { dr: 0, dc: 1 }
  };
  var KEYS = {
    ArrowUp: 'up', ArrowDown: 'down',
    ArrowLeft: 'left', ArrowRight: 'right'
  };

  var gameScreen = $('#gameScreen');
  var startScreen = $('#startScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, $('#btnPlay'));
  var endScreen = $('#endScreen');
  var boardEl = $('#pathGrid');
  var statusEl = $('#promptText');
  var feedbackEl = $('#feedback');
  var btnNext = $('#btnNext');
  var progressFill = $('#progressFill');
  var progressText = $('#progressText');
  var starsEl = $('#stars');
  var levelEl = $('#level');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;

  /* Round state */
  var currentLevel = null;
  var pathIdx = 0;
  var roundHits = 0;
  var trees = [];       /* row*columns+col indexes */
  var goal = -1;
  var turtle = -1;
  var inGame = false;

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }
  function rowsValue() { return bank().rows; }
  function cols() { return bank().columnas; }
  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    levels: function () { return bank().levels; }
  });
  var save = glue.save, renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;

  /* Determines the level based on progress: each completed round raises one level. */

  /* Shows the current difficulty (level label). */
  function renderLevel() {
    if (levelEl && currentLevel) {
      levelEl.textContent = currentLevel.name;
    }
  }

  function renderProgress() {
    var perRound = bank().porRound;
    /* The bar says the same as the text next to it: the item on screen out of
       the items of the round. At the end of the round the index is already the
       number of paths done, so the count is held at the last one. */
    var done = Math.min(pathIdx + 1, perRound);
    progressFill.style.width = ((done / perRound) * 100) + '%';
    progressText.textContent = done + ' / ' + perRound;
  }

  /* Renders the level selection buttons. */

  function selectLevel(level) {
    currentLevel = level;
    pathIdx = 0;
    roundHits = 0;
    gameScreen.classList.remove('hidden');
    pair.enter();
    newPath();
  }

  /* ---- Generation with a guaranteed solution (BFS) ---- */
  function hasPath(from, to, blocked) {
    var total = rowsValue() * cols();
    var visited = {};
    var queue = [from];
    visited[from] = true;
    while (queue.length) {
      var current = queue.shift();
      if (current === to) return true;
      var r = Math.floor(current / cols());
      var c = current % cols();
      [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(function (v) {
        if (v[0] < 0 || v[0] >= rowsValue() || v[1] < 0 || v[1] >= cols()) return;
        var i = v[0] * cols() + v[1];
        if (visited[i] || blocked.indexOf(i) !== -1) return;
        visited[i] = true;
        queue.push(i);
      });
    }
    return false;
  }

  function distance(a, b) {
    var ra = Math.floor(a / cols()), ca = a % cols();
    var rb = Math.floor(b / cols()), cb = b % cols();
    return Math.abs(ra - rb) + Math.abs(ca - cb);
  }

  function newPath() {
    var total = rowsValue() * cols();
    var all = [];
    for (var i = 0; i < total; i++) all.push(i);
    /* Retry until we get a solvable board */
    for (var attempt = 0; attempt < 50; attempt++) {
      var shuffled = App.utils.shuffle(all);
      var t = shuffled[0];
      var m = shuffled[1];
      if (distance(t, m) < 3) continue;
      var treeBlocks = shuffled.slice(2, 2 + currentLevel.obstaculos);
      if (hasPath(t, m, treeBlocks)) {
        turtle = t;
        goal = m;
        trees = treeBlocks;
        break;
      }
    }
    inGame = true;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    btnNext.classList.add('hidden');
    statusEl.textContent = App.i18n.t('enMarcha');
    renderBoard();
    renderProgress();
    renderLevel();
    renderStars();
  }

  function renderBoard() {
    boardEl.style.gridTemplateColumns = 'repeat(' + cols() + ', 1fr)';
    boardEl.innerHTML = '';
    var total = rowsValue() * cols();
    for (var i = 0; i < total; i++) {
      var div = document.createElement('div');
      div.className = 'cell';
      if (i === turtle) { div.textContent = '🐢'; div.classList.add('turtle'); }
      else if (i === goal) { div.textContent = '⭐'; }
      else if (trees.indexOf(i) !== -1) { div.textContent = '🌳'; }
      boardEl.appendChild(div);
    }
  }

  function move(direction) {
    if (!inGame) return;
    var mv = MOVES[direction];
    var r = Math.floor(turtle / cols()) + mv.dr;
    var c = (turtle % cols()) + mv.dc;
    if (r < 0 || r >= rowsValue() || c < 0 || c >= cols()) {
      statusEl.textContent = App.i18n.t('choqueBorde');
      App.feedback.encourage(feedbackEl);
      return;
    }
    var dest = r * cols() + c;
    if (trees.indexOf(dest) !== -1) {
      statusEl.textContent = App.i18n.t('choqueArbol');
      App.feedback.encourage(feedbackEl);
      return;
    }
    turtle = dest;
    statusEl.textContent = App.i18n.t('enMarcha');
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    renderBoard();
    if (turtle === goal) reachGoal();
  }

  function reachGoal() {
    inGame = false;
    pathIdx += 1;
    roundHits += 1;
    save();
    renderStars();
    renderProgress();
    statusEl.textContent = App.i18n.t('llegada');
    App.feedback.success(feedbackEl);
    btnNext.classList.remove('hidden');
    btnNext.focus();
  }

  function next() {
    if (pathIdx >= bank().porRound) {
      endRound();
    } else {
      newPath();
    }
  }

  function endRound() {
    /* One star for the finished round. */
    progress.stars += 1;
    save();
    renderStars();
    progress.roundsCompleted += 1;
    progress.completed[currentLevel.id] = (progress.completed[currentLevel.id] || 0) + 1;
    save();
    pair.leave(false);
    App.utils.showEnd(gameScreen, endScreen);
    $('#endSummary').textContent = App.i18n.t('summaryFinal', {
      n: roundHits,
      total: progress.stars
    });
    App.i18n.applyTo('#transfer');
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  function startGame() {
    currentLevel = levelBasedOnProgress();
    pathIdx = 0;
    roundHits = 0;
    gameScreen.classList.remove('hidden');
    pair.enter();
    newPath();
  }

  /* Events */
  ['up', 'down', 'left', 'right'].forEach(function (dir) {
    var directionButton = $('#btn' + dir.charAt(0).toUpperCase() + dir.slice(1));
    if (directionButton) directionButton.addEventListener('click', function () { move(dir); });
  });
  document.addEventListener('keydown', function (ev) {
    if (!inGame || gameScreen.classList.contains('hidden')) return;
    var dir = KEYS[ev.key];
    if (dir) { ev.preventDefault(); move(dir); }
  });
  btnNext.addEventListener('click', next);
  if ($('#repeatBtn')) $('#repeatBtn').addEventListener('click', function () { startGame(); });

  /* Init */
  renderStars();
  // Start the activity directly
  startScreen.classList.remove('hidden');
  $('#btnPlay').addEventListener('click', function () { startGame(); });
})();
