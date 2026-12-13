/* ============================================================
   Routime — Vocabulary by topic (language: complex words
   with a simple meaning, meaningful learning)
   Data in data.js (DATA.blocks with rounds of 8 words). For
   each round, a flow in 3 steps:
   1) Selection: block (A-D) + tier (1-4) + round.
   2) Cards: one card per word (word + meaning + real example) +
      visible category to place the learning (Ausubel's meaningful
      learning, not loose memorisation).
   3) Test: a 3-option quiz engine. The word is seen and its meaning
      is chosen between the correct one and those of two other
      words of the same block. A mistake is never punished: a hint
      with the example at the first mistake, the full explanation at
      the second (same pattern as tools/dictionary and tools/idioms).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'vocabulary';
  var $ = App.utils.$;

  var startScreen = $('#startScreen');
  var cardsScreen = $('#cardsScreen');
  var quizScreen = $('#quizScreen');
  var pair = App.utils.pairStart(cardsScreen, quizScreen, [$('#nextCardBtn'), $('#backLevelsBtnCards')]);
  var endScreen = $('#endScreen');
  var blocksEl = $('#blocks');
  var tiersEl = $('#tiers');
  var roundsTitle = $('#roundsTitle');
  var roundsEl = $('#rounds');
  var starsEl = $('#stars');
  var finalSummary = $('#finalSummary');

  var cardsProgressFill = $('#progressFill');
  var cardsProgressText = $('#progressFill');
  var wordDisplay = $('#wordDisplay');
  var definitionText = $('#definitionText');
  var exampleText = $('#exampleText');
  var categoryDisplay = $('#categoryDisplay');
  var tierDisplay = $('#tierDisplay');
  var nextCardBtn = $('#nextCardBtn');

  var quizProgressFill = $('#progressFill');
  var quizProgressText = $('#progressFill');
  var quizWordDisplay = $('#quizWordDisplay');
  var quizOptions = $('#quizOptions');
  var quizFeedback = $('#quizFeedback');
  var quizExplanationWrap = $('#quizExplanationWrap');
  var quizExplanation = $('#quizExplanation');
  var quizNextBtn = $('#quizNextBtn');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save;
  var paintStars = glue.paintStars;
  function t(key) { return App.i18n.t(key); }
  function bank() { return DATA; }
  function locale() { return App.i18n.locale() || 'es'; }
  function roundsOf(block) { return block.rounds || block.rondas || []; }

  function show(screen) {
    [startScreen, cardsScreen, quizScreen, endScreen].forEach(function (s) {
      s.classList.toggle('hidden', s !== screen);
    });
  }

  function showScreen(name) {
    var map = {
      start: startScreen, cards: cardsScreen, quiz: quizScreen, end: endScreen
    };
    show(map[name]);
  }

  function nameInLocale(o) {
    return (o && o[locale()]) || (o && o.es) || '';
  }

  /* ---------- Initial screen: block + tier + round ---------- */

  var selectedBlockId = null;
  var selectedTier = null;

  function tierLabel(tier) {
    var labels = { 1: 'Tier 1', 2: 'Tier 2', 3: 'Tier 3', 4: 'Tier 4' };
    return labels[tier] || ('Tier ' + tier);
  }

  function roundTier(round) {
    if (typeof round.tier === 'number') return round.tier;
    var max = 0;
    round.words.forEach(function (w) { if (w.tier > max) max = w.tier; });
    return max;
  }

  function paintBlocks() {
    blocksEl.innerHTML = '';
    bank().blocks.forEach(function (blockName) {
      var countRounds = roundsOf(blockName).length;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-block' + (selectedBlockId === blockName.id ? ' selected' : '');
      btn.setAttribute('aria-pressed', selectedBlockId === blockName.id ? 'true' : 'false');
      btn.innerHTML =
        '<span class="block-id">' + blockName.id + '</span> ' +
        '<span class="block-name">' + nameInLocale(blockName.nombre) + '</span>' +
        '<span class="block-meta">' + countRounds + ' ' + t('roundsCount') + '</span>';
      btn.addEventListener('click', function () {
        selectedBlockId = blockName.id;
        selectedTier = null;
        paintBlocks();
        paintTiers();
        paintRounds();
      });
      blocksEl.appendChild(btn);
    });
  }

  function tiersInBlock(blockId) {
    var blockName = bank().blocks.filter(function (b) { return b.id === blockId; })[0];
    if (!blockName) return [];
    var set = {};
     roundsOf(blockName).forEach(function (r) { set[roundTier(r)] = true; });
    return Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
  }

  function paintTiers() {
    tiersEl.innerHTML = '';
    if (!selectedBlockId) return;
    tiersInBlock(selectedBlockId).forEach(function (tier) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-tier' + (selectedTier === tier ? ' selected' : '');
      btn.setAttribute('aria-pressed', selectedTier === tier ? 'true' : 'false');
      btn.textContent = tierLabel(tier);
      btn.addEventListener('click', function () {
        selectedTier = tier;
        paintTiers();
        paintRounds();
      });
      tiersEl.appendChild(btn);
    });
  }

  function roundsFiltered() {
    if (!selectedBlockId) return [];
    var blockName = bank().blocks.filter(function (b) { return b.id === selectedBlockId; })[0];
    if (!blockName) return [];
    if (selectedTier == null) return roundsOf(blockName);
    return roundsOf(blockName).filter(function (r) { return roundTier(r) === selectedTier; });
  }

  function paintRounds() {
    roundsEl.innerHTML = '';
    var rounds = roundsFiltered();
    if (selectedBlockId && rounds.length === 0) {
      var msg = document.createElement('p');
      msg.className = 'instruction';
      msg.textContent = t('noRoundsForTier');
      roundsEl.appendChild(msg);
      roundsTitle.classList.add('hidden');
      return;
    }
    if (!selectedBlockId || selectedTier == null) {
      roundsTitle.classList.add('hidden');
      return;
    }
    roundsTitle.classList.remove('hidden');
    rounds.forEach(function (round) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-level';
      var done = progress.completed[round.id] ? ' ' + t('done') : '';
      btn.innerHTML =
        (round.chunkCount > 1
          ? t('part') + ' ' + (round.chunkIndex + 1) + ' / ' + round.chunkCount + ' · '
          : '') +
        round.category +
        ' (' + round.words.length + ' ' + t('wordsCount') + ')' +
        done +
        '<span class="level-info">' + tierLabel(roundTier(round)) + '</span>';
      btn.addEventListener('click', function () { startRound(round); });
      roundsEl.appendChild(btn);
    });
  }

  /* ---------- Round: cards + test ---------- */

  var currentRound = null;
  var poolRound = null;
  var items = [];
  var idx = 0;
  var roundHits = 0;
  var attempts = 0;
  var solved = false;

  function startRound(ronda) {
    currentRound = ronda;
    /* The distractor pool for the test is the whole block
       (all the words of the block, in the active language). This always gives
       3 plausible options that are "never invented", as in
       tools/dictionary. */
    var blockName = bank().blocks.filter(function (b) { return b.id === selectedBlockId; })[0];
    var pool = [];
    roundsOf(blockName).forEach(function (r) {
      r.words.forEach(function (w) { pool.push(w); });
    });
    poolRound = pool;
    items = App.utils.shuffle(ronda.words).slice(0, bank().perRound);
    idx = 0;
    roundHits = 0;
    showScreen('cards');
    renderCard();
  }

  function paintCardProgress() {
    var total = items.length;
    cardsProgressFill.style.width = ((idx / total) * 100) + '%';
    cardsProgressText.textContent = '';
  }

  function renderCard() {
    var w = items[idx];
    solved = false;
    attempts = 0;
    wordDisplay.textContent = w.word;
    definitionText.textContent = w.definition;
    exampleText.textContent = w.example;
    categoryDisplay.textContent = currentRound.category;
    tierDisplay.textContent = tierLabel(w.tier || currentRound.tier || 2);
    quizFeedback.textContent = '';
    quizFeedback.className = 'feedback';
    quizExplanationWrap.classList.add('hidden');
    quizExplanation.textContent = '';
    nextCardBtn.classList.remove('hidden');
    paintCardProgress();
    paintStars();
  }

  function nextCard() {
    idx += 1;
    if (idx >= items.length) {
      startQuiz();
    } else {
      renderCard();
    }
  }

  /* ---------- Test ---------- */

  /* ---------- Test: a board of four pairs, word and meaning ----------
     The child taps a word and then its meaning. A right pair stays marked;
     a wrong one only asks to read again (hint, then the meaning). */
  var BOARD_SIZE = 4;
  var quizBoards = [];
  var boardIdx = 0;
  var quizSelectedWord = null;
  var quizMatched = 0;
  var quizMissed = {};
  var quizAttempts = 0;

  function paintQuizProgress() {
    var total = quizBoards.length;
    quizProgressFill.style.width = ((boardIdx / total) * 100) + '%';
    quizProgressText.textContent = '';
  }

  function renderQuiz() {
    var board = quizBoards[boardIdx];
    quizSelectedWord = null;
    quizMatched = 0;
    quizMissed = {};
    quizAttempts = 0;
    quizWordDisplay.textContent = t('matchInstruction');
    quizFeedback.textContent = '';
    quizFeedback.className = 'feedback';
    quizExplanationWrap.classList.add('hidden');
    quizExplanation.textContent = '';
    quizNextBtn.classList.add('hidden');
    quizOptions.innerHTML = '';

    var wordsCol = document.createElement('div');
    wordsCol.className = 'pair-column pair-words';
    var meaningsCol = document.createElement('div');
    meaningsCol.className = 'pair-column pair-meanings';

    board.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option pair-word';
      btn.textContent = item.word;
      btn.addEventListener('click', function () { pickWord(item, btn); });
      wordsCol.appendChild(btn);
    });
    App.utils.shuffle(board.slice()).forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option pair-meaning';
      btn.textContent = item.definition;
      btn.addEventListener('click', function () { pickMeaning(item, btn); });
      meaningsCol.appendChild(btn);
    });
    quizOptions.appendChild(wordsCol);
    quizOptions.appendChild(meaningsCol);

    paintQuizProgress();
    paintStars();
  }

  /* Step 1: a word. */
  function pickWord(item, btn) {
    if (btn.disabled) return;
    if (quizSelectedWord) quizSelectedWord.button.classList.remove('is-selected');
    quizSelectedWord = { item: item, button: btn };
    btn.classList.add('is-selected');
    quizFeedback.className = 'feedback';
    quizFeedback.textContent = t('matchPickMeaning');
  }

  /* Step 2: its meaning. */
  function pickMeaning(item, btn) {
    if (btn.disabled) return;
    if (!quizSelectedWord) {
      quizFeedback.className = 'feedback';
      quizFeedback.textContent = t('matchPickWordFirst');
      return;
    }
    var chosen = quizSelectedWord;
    var wordBtn = chosen.button;
    wordBtn.classList.remove('is-selected');
    quizSelectedWord = null;
    if (chosen.item.word === item.word) {
      wordBtn.classList.add('correct');
      btn.classList.add('correct');
      wordBtn.disabled = true;
      btn.disabled = true;
      quizMatched += 1;
      if (!quizMissed[item.word]) {
        progress.stars += 1;
        roundHits += 1;
        save();
        paintStars();
      }
      App.feedback.success(quizFeedback);
      quizFeedback.textContent = t('matchRight');
      if (quizMatched === BOARD_SIZE) finishBoard();
      return;
    }
    answerWrong(wordBtn, btn, chosen.item);
  }

  function answerWrong(wordBtn, meaningBtn, item) {
    quizAttempts += 1;
    quizMissed[item.word] = true;
    wordBtn.classList.add('encourage');
    meaningBtn.classList.add('encourage');
    App.feedback.encourage(quizFeedback);
    quizExplanation.textContent = quizAttempts === 1
      ? t('hint') + ' ' + item.example
      : t('wrongExplanationPrefix') + ' ' + item.word + ': ' + item.definition + '.';
    quizExplanationWrap.classList.remove('hidden');
    setTimeout(function () {
      wordBtn.classList.remove('encourage');
      meaningBtn.classList.remove('encourage');
    }, 900);
  }

  function finishBoard() {
    quizNextBtn.classList.remove('hidden');
    quizNextBtn.focus();
  }

  function nextQuiz() {
    boardIdx += 1;
    if (boardIdx >= quizBoards.length) {
      finishRound();
    } else {
      renderQuiz();
    }
  }

  function startQuiz() {
    quizBoards = [];
    for (var i = 0; i < items.length; i += BOARD_SIZE) quizBoards.push(items.slice(i, i + BOARD_SIZE));
    boardIdx = 0;
    showScreen('quiz');
    pair.enter();
    renderQuiz();
  }

  function finishRound() {
    progress.completed[currentRound.id] = (progress.completed[currentRound.id] || 0) + 1;
    save();
    pair.leave(false);
    showScreen('end');
    finalSummary.textContent = t('finalSummary')
      .replace('{n}', roundHits)
      .replace('{total}', progress.stars);
    $('#transfer').textContent = '';
    App.feedback.celebrate(t('core.roundComplete'), null, window.ApptonomiaStars.line(progress.stars, {
      reached: t('core.starsReached'),
      goal: t('core.starsGoal')
    }));
  }

  function goStart() {
    showScreen('start');
    selectedBlockId = null;
    selectedTier = null;
    paintBlocks();
    paintTiers();
    paintRounds();
    paintStars();
  }

  /* ---------- Wire events ---------- */

  nextCardBtn.addEventListener('click', nextCard);
  quizNextBtn.addEventListener('click', nextQuiz);
  $('#replayBtn').addEventListener('click', function () {
    if (currentRound) startRound(currentRound);
  });
  $('#otherBlockBtn').addEventListener('click', goStart);
  $('#backLevelsBtnCards').addEventListener('click', goStart);
  $('#backLevelsBtnQuiz').addEventListener('click', goStart);


  /* Inicial */
  paintStars();
  paintBlocks();
  paintTiers();
  paintRounds();
})();
