/* ============================================================
   Routime — Echoes (auditory memory and rhythm)
   Data in data.js (DATA.colores, DATA.niveles). Shared modules
   in assets/js/. "Simon"-style mechanic: a sequence of colours is played
   with sound and you have to repeat it by touching the panels in the
   same order. A mistake is not penalised: the sequence is repeated
   from the beginning and you can try again.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'ecos';
  var $ = App.utils.$;
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  var gameScreen = $('#gameScreen');
  var startScreen = $('#startScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, $('#btnPlay'));
  var endScreen = $('#endScreen');
  var stageTextEl = $('#promptText');
  var padsEl = $('#options');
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
  var idx = 0;
  var roundHits = 0;
  var sequence = [];
  var positionEsperada = 0;
  var reproduciendo = false;

  /* Sound: one tone per color, Web Audio. Fails silently. */
  var audioCtx = null;
  function tone(frecuencia, duracion) {
    try {
      if (!audioCtx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = frecuencia;
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duracion);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duracion);
    } catch (e) { /* silencio */ }
  }

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    levels: function () { return bank().levels; }
  });
  var save = glue.save, renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;



    /* Determines the level from the progress: each completed round moves up one level. */

  /* Shows the current difficulty (level label). */
  function renderLevel() {
    if (levelEl) {
      levelEl.textContent = currentLevel.name;
    }
  }

  function startGame() {
    currentLevel = levelBasedOnProgress();
    idx = 0;
    roundHits = 0;
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();
    paintPads();
    renderLevel();
    render();
  }

  function renderProgress() {
    progressFill.style.width = ((idx / bank().porRound) * 100) + '%';
    progressText.textContent = '';
  }

  function paintPads() {
    padsEl.innerHTML = '';
    padsEl.className = 'options stack grid-pads';
    bank().colors.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pad pad-' + c.id;
      btn.textContent = App.i18n.t(c.nameKey);
      btn.dataset.id = c.id;
      btn.addEventListener('click', function () { tapPad(c.id, btn); });
      padsEl.appendChild(btn);
    });
  }

  function newerSequence() {
    sequence = [];
    for (var i = 0; i < currentLevel.longitud; i++) {
      sequence.push(bank().colors[Math.floor(Math.random() * bank().colors.length)].id);
    }
  }

  function render() {
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    btnNext.classList.add('hidden');
    newerSequence();
    positionEsperada = 0;
    renderProgress();
    renderStars();
    playSequence();
  }

    function playSequence() {
      if (reproduciendo) return;
      reproduciendo = true;
      stageTextEl.textContent = App.i18n.t('etapaMiraEscucha');
      App.utils.$$('.pad').forEach(function (p) { p.disabled = true; });

      var i = 0;
      function step() {
        if (i >= sequence.length) {
          reproduciendo = false;
          stageTextEl.textContent = App.i18n.t('etapaYourTurn');
          App.utils.$$('.pad').forEach(function (p) { p.disabled = false; });
          return;
        }
        var color = sequence[i];
        var pad = padsEl.querySelector('[data-id="' + color + '"]');
        var frecuencia = bank().colors.filter(function (c) { return c.id === color; })[0].frecuencia;
        pad.classList.add('active');
        tone(frecuencia, 0.35);
        setTimeout(function () {
          pad.classList.remove('active');
          i += 1;
          setTimeout(step, 200);
        }, 450);
      }
      step();
    }

  function tapPad(color, btn) {
    if (reproduciendo) return;
    var frecuencia = bank().colors.filter(function (c) { return c.id === color; })[0].frecuencia;
    tone(frecuencia, 0.2);
    btn.classList.add('active');
    setTimeout(function () { btn.classList.remove('active'); }, 200);

    if (color === sequence[positionEsperada]) {
      positionEsperada += 1;
      if (positionEsperada >= sequence.length) {
        finishSequence();
      }
    } else {
      App.feedback.encourage(feedbackEl);
      positionEsperada = 0;
      stageTextEl.textContent = App.i18n.t('etapaAlmost');
      /* The pads stay locked until «Entendido»; then the sequence plays again. */
      reproduciendo = true;
      App.feedback.waitAck(feedbackEl, function () {
        reproduciendo = false;
        playSequence();
      });
    }
  }

  function finishSequence() {
    App.feedback.success(feedbackEl);
    progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
    roundHits += 1;
    save();
    renderStars();
    stageTextEl.textContent = App.i18n.t('etapaCompleta');
    btnNext.classList.remove('hidden');
    btnNext.focus();
  }

  function next() {
    idx += 1;
    if (idx >= bank().porRound) {
      endRound();
    } else {
      render();
    }
  }

  function endRound() {
    progress.completed[currentLevel.id] = (progress.completed[currentLevel.id] || 0) + 1;
    save();
    pair.leave(false);
    App.utils.showEnd(gameScreen, endScreen);
    $('#endSummary').textContent = '';
    App.feedback.celebrate(App.i18n.t('roundCompletadaTitle'));
  }

  /* Events */
  if (btnNext) btnNext.addEventListener('click', next);
  if ($('#repeatBtn')) $('#repeatBtn').addEventListener('click', function () { startGame(); });
  if ($('#btnOtherLevel')) $('#btnOtherLevel').addEventListener('click', function () {
    App.utils.goMenu();
  });

  renderStars();
  // Start the activity directly
  startScreen.classList.remove('hidden');
  $('#btnPlay').addEventListener('click', function () { startGame(); });
})();
