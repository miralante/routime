/* ============================================================
   Routime — Turns and Mirrors (visual-spatial perception)
   Data in data.js (DATA.levels, with type turn/mirror/letters).
   Mechanic: a model and 3 options are shown (rule 11); you have to
   touch the correct option according to the type of the level:
   - turn: the same drawing turned (the others are different drawings).
   - mirror: the horizontal reflection (the others: not reflected and
     reflected vertically).
   - letters: the letter identical among its mirror letters (b/d/p/q…).
   First mistake → Socratic hint (rule 12); second mistake → the
   correct one is marked and explained (rule 11). Round of 8.
   The transformations are applied with CSS (t-* classes) on an
   inner span, never on the button (so the borders and focus do not rotate).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'giros-espejos';
  var $ = App.utils.$;
  var GIROS = ['t-rot90', 't-rot180', 't-rot270'];

  var gameScreen = $('#gameScreen');
  var startScreen = $('#startScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, $('#btnPlay'));
  var endScreen = $('#endScreen');
  var modeloEl = $('#modeloShape');
  var questionEl = $('#question');
  var optionsEl = $('#options');
  var feedbackEl = $('#feedback');
  var explanationWrap = $('#explanationWrap');
  var explanationEl = $('#explanation');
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
  var items = [];
  var idx = 0;
  var roundHits = 0;
  var solved = false;
  var attempts = 0;
  var buttonCorrect = null;
  var itemCurrent = null;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    levels: function () { return bank().levels; }
  });
  var save = glue.save;
  var renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  /* Determines the level from the progress: each completed round moves up one level. */

  /* Shows the current difficulty (level label). */
  function renderLevel() {
    if (levelEl) {
      levelEl.textContent = currentLevel.name;
    }
  }

  function startGame() {
    currentLevel = levelBasedOnProgress();
    items = App.utils.shuffle(currentLevel.items).slice(0, bank().porRound);
    idx = 0;
    roundHits = 0;
    endScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    pair.enter();
    renderLevel();
    render();
  }

  function renderProgress() {
    var perRound = bank().porRound;
    progressFill.style.width = ((idx / perRound) * 100) + '%';
    progressText.textContent = '';
  }

  /* Builds the item's 3 options based on the level's type.
     Each option: { contenido, clase, isCorrect, esLetra } */
  function construirOptions(item) {
    if (currentLevel.type === 'giro') {
      return App.utils.shuffle([
        { content: item.pictogram, clase: App.utils.shuffle(GIROS)[0], isCorrect: true },
        { content: item.distractores[0], clase: App.utils.shuffle(GIROS)[0], isCorrect: false },
        { content: item.distractores[1], clase: App.utils.shuffle(GIROS)[0], isCorrect: false }
      ]);
    }
    if (currentLevel.type === 'espejo') {
      return App.utils.shuffle([
        { content: item.pictogram, clase: 't-espejoH', isCorrect: true },
        { content: item.pictogram, clase: '', isCorrect: false },
        { content: item.pictogram, clase: 't-espejoV', isCorrect: false }
      ]);
    }
    /* letras */
    return App.utils.shuffle(item.options.map(function (letter, i) {
      return { content: letter, clase: '', isCorrect: i === item.correct, esLetter: true };
    }));
  }

  function render() {
    var item = items[idx];
    itemCurrent = item;
    solved = false;
    attempts = 0;
    buttonCorrect = null;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    explanationWrap.classList.add('hidden');
    explanationEl.textContent = '';
    btnNext.classList.add('hidden');

    var esLetters = currentLevel.type === 'letras';
    modeloEl.textContent = esLetters ? item.modelo : item.pictogram;
    modeloEl.classList.toggle('letter', esLetters);
    var typeCap = currentLevel.type.charAt(0).toUpperCase() + currentLevel.type.slice(1);
    questionEl.textContent = App.i18n.t('pregunta' + typeCap);

    optionsEl.innerHTML = '';
    construirOptions(item).forEach(function (op, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-figure';
      btn.setAttribute('aria-label', App.i18n.t('ariaOption').replace('{n}', i + 1));
      var span = document.createElement('span');
      span.className = 'figure ' + op.clase + (op.esLetter ? ' letter' : '');
      span.textContent = op.content;
      btn.appendChild(span);
      if (op.isCorrect) buttonCorrect = btn;
      btn.addEventListener('click', function () { answer(btn, op.isCorrect); });
      optionsEl.appendChild(btn);
    });

    renderProgress();
    renderStars();
  }

  function keyType(prefijo) {
    var typeCap = currentLevel.type.charAt(0).toUpperCase() + currentLevel.type.slice(1);
    return prefijo + typeCap;
  }

  function answer(btn, isCorrect) {
    if (solved) return;
    if (isCorrect) {
      solved = true;
      btn.classList.add('correct');
      App.feedback.markCorrect(btn, App.utils.$$('#options .option-figure'));
      App.feedback.success(feedbackEl);
      explanationEl.textContent = App.i18n.t(keyType('ok'));
      explanationWrap.classList.remove('hidden');
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      roundHits += 1;
      save();
      renderStars();
      btnNext.classList.remove('hidden');
      btnNext.focus();
    } else {
      attempts += 1;
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage(feedbackEl);
      if (attempts === 1) {
        /* Rule 12: first mistake → hint, never the answer */
        explanationEl.textContent = App.i18n.t(keyType('pista'));
      } else {
        /* Second mistake → the correct one is marked and explained */
        var text = App.i18n.t(keyType('mal'));
        if (currentLevel.type === 'letras') text = text.replace('{letra}', itemCurrent.options[itemCurrent.correct]);
        explanationEl.textContent = text;
        if (buttonCorrect) buttonCorrect.classList.add('suggested');
      }
      explanationWrap.classList.remove('hidden');
      App.feedback.lockUntilAck(App.utils.$$('#options .option-figure'), explanationWrap);
    }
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
    progress.roundsCompleted += 1;
    save();
    pair.leave(false);
    App.utils.showEnd(gameScreen, endScreen);
    $('#endSummary').textContent = '';
    $('#endSummary').textContent += '\n' + App.i18n.t('proximoLevel', { n: Math.min(progress.roundsCompleted + 1, bank().levels.length) });
if ($('#transfer')) $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* Events */
  btnNext.addEventListener('click', next);
  $('#repeatBtn').addEventListener('click', function () { startGame(); });
  $('#btnQuestion').addEventListener('click', function () {
    if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(questionEl.textContent);
  });

  renderStars();
  // Start the activity directly
  startScreen.classList.remove('hidden');
  $('#btnPlay').addEventListener('click', function () { startGame(); });
})();

