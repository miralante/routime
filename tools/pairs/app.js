/* ============================================================
   Routime — Pairs (memory and executive functions)
   Match identical cards. No time limit or attempt limit.
   If they do not match: an encouraging message and they are covered again after 1.5 s.
   Automatic progression: starts with 3 pairs and increases according to
   the saved progress, without showing a level choice to the user.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'pairs';
  var $ = App.utils.$;

  var gameScreen = $('#gameScreen');
  var startScreen = $('#startScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, $('#btnPlay'));
  var endScreen = $('#endScreen');
  var boardEl = $('#board');
  var counterEl = $('#counter');
  var levelEl = $('#difficulty');
  var feedbackEl = $('#feedback');
  var starsEl = $('#stars');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;

  /* Game state */
  var currentLevel = null;
  var encontradas = 0;
  var primera = null;      /* primera carta destapada */
  var bloqueado = false;   /* while 2 cards are shown */

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    levels: function () { return bank().levels; }
  });
  var save = glue.save, renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;


  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  function renderCounter() {
    counterEl.textContent = '';
  }

  /* Determines the level from the progress: each completed game,
     moves up one level (0→easy with 3, 1→medium with 4, 2→hard with 6) */

  /* Shows the current difficulty (number of pairs) */
  function renderLevel() {
    if (levelEl) {
      levelEl.textContent = currentLevel.pairs + ' ' + App.i18n.t('pairs');
    }
  }

  function startGame() {
    currentLevel = levelBasedOnProgress();
    encontradas = 0;
    primera = null;
    bloqueado = false;
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';

    /* Pick random symbols and duplicate them (pictograms, language-agnostic) */
    var simbolos = App.utils.shuffle(bank().simbolos).slice(0, currentLevel.pairs);
    var cards = App.utils.shuffle(simbolos.concat(simbolos));

    boardEl.style.gridTemplateColumns = 'repeat(' + currentLevel.columnas + ', 1fr)';
    boardEl.innerHTML = '';
    cards.forEach(function (simbolo) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'carta';
      btn.setAttribute('aria-label', App.i18n.t('cardTapada'));
      btn.dataset.simbolo = simbolo;
      btn.textContent = '❓';
      btn.addEventListener('click', function () { reveal(btn); });
      boardEl.appendChild(btn);
    });
    renderCounter();
    renderLevel();
    renderStars();
  }

  function reveal(card) {
    if (bloqueado) return;
    if (card.classList.contains('discovered') || card === primera) return;

    card.textContent = card.dataset.simbolo;
    card.classList.add('view');
    card.setAttribute('aria-label', App.i18n.t('cardWithSimbolo').replace('{picto}', card.dataset.simbolo));

    if (!primera) {
      primera = card;
      return;
    }

    /* Segunda carta */
    if (primera.dataset.simbolo === card.dataset.simbolo) {
      primera.classList.add('discovered');
      card.classList.add('discovered');
      primera.disabled = true;
      card.disabled = true;
      primera = null;
      encontradas += 1;
      renderCounter();
      App.feedback.success(feedbackEl);
      if (encontradas === currentLevel.pairs) finish();
    } else {
      bloqueado = true;
      App.feedback.encourage(feedbackEl);
      var p = primera;
      setTimeout(function () {
        p.textContent = '❓';
        card.textContent = '❓';
        p.classList.remove('view');
        card.classList.remove('view');
        p.setAttribute('aria-label', App.i18n.t('cardTapada'));
        card.setAttribute('aria-label', App.i18n.t('cardTapada'));
        primera = null;
        bloqueado = false;
      }, 1500);
    }
  }

  function finish() {
    progress.stars += currentLevel.stars;
    progress.roundsCompleted += 1;
    save();
    renderStars();
    pair.leave(false);
    gameScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    $('#summaryFinal').textContent = '';
    $('#summaryFinal').textContent += '\n' + App.i18n.t('proximoLevel', { n: Math.min(progress.roundsCompleted + 1, bank().levels.length) });
    $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('celebrarText'));
  }

  /* Events */
  $('#btnRepeat').addEventListener('click', function () { startGame(); });

  renderStars();
  // Start the activity directly
  startScreen.classList.remove('hidden');
  $('#btnPlay').addEventListener('click', function () { startGame(); });
})();

