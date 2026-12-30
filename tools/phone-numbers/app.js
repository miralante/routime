/* ============================================================
   Routime — Important Phone Numbers (memory: remembering that 112
   serves the police, the fire brigade and medical emergencies)
   Data in data.js (DATA.cards, DATA.number, DATA.quiz). Linear flow
   in 3 steps, as the activity was requested:
   1) Cards: one card per service (police, fire brigade, medical
      emergency), always with the same number, 112.
   2) Summary: a single card that reviews the 3 cards together,
      to stress that the number does not change.
   3) Test: a 3-option quiz (Signals/Emergencies engine) on varied
      situations; the correct answer is always 112. A mistake is never
      punished (a hint on every mistake, the
      explanation with the right answer).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'phone-numbers';
  var $ = App.utils.$;

  var cardsScreen = $('#cardsScreen');
  var summaryScreen = $('#summaryScreen');
  var quizScreen = $('#quizScreen');
  var endScreen = $('#endScreen');
  var starsEl = $('#stars');

  var cardsProgressFill = $('#progressFill');
  var cardsProgressText = $('#progressFill');
  var cardPictogram = $('#cardPicto');
  var cardName = $('#cardName');
  var cardSituation = $('#cardSituation');
  var cardNumber = $('#cardNumber');
  var nextCardBtn = $('#nextCardBtn');

  var summaryCard = $('#summaryCard');
  var startQuizBtn = $('#startQuizBtn');

  var quizProgressFill = $('#progressFill');
  var quizProgressText = $('#progressFill');
  var quizPictogram = $('#quizPicto');
  var quizSituation = $('#quizSituation');
  var quizOptions = $('#quizOptions');
  var quizFeedback = $('#quizFeedback');
  var quizExplanationWrap = $('#quizExplanationWrap');
  var quizExplanation = $('#quizExplanation');
  var quizNextBtn = $('#quizNextBtn');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completedRounds) progress.completedRounds = 0;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save;
  var paintStars = glue.paintStars;
  function t(key) { return App.i18n.t(key); }
  function quizBank() { return DATA.quiz[App.i18n.locale()] || DATA.quiz.es; }

  function show(screen) {
    [cardsScreen, summaryScreen, quizScreen, endScreen].forEach(function (s) {
      s.classList.toggle('hidden', s !== screen);
    });
  }

  /* ---------- Paso 1: fichas ---------- */
  var cardIdx = 0;

  function paintCardProgress() {
    var total = DATA.cards.length;
    cardsProgressFill.style.width = (((cardIdx + 1) / total) * 100) + '%';
    cardsProgressText.textContent = '';
  }

  function cardSpeech(card) {
    return t('card.' + card.id + '.name') + '. ' +
      t('card.' + card.id + '.situation') + ' ' +
      t('numberLabel') + ' ' + DATA.number;
  }

  function renderCard() {
    var card = DATA.cards[cardIdx];
    cardPictogram.textContent = card.pictogram;
    cardName.textContent = t('card.' + card.id + '.name');
    cardSituation.textContent = t('card.' + card.id + '.situation');
    cardNumber.textContent = t('numberLabel') + ' ' + DATA.number;
    paintCardProgress();
    if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(cardSpeech(card));
  }

  function startCards() {
    cardIdx = 0;
    show(cardsScreen);
    renderCard();
  }

  function nextCard() {
    cardIdx += 1;
    if (cardIdx >= DATA.cards.length) {
      goSummary();
    } else {
      renderCard();
    }
  }

  /* ---------- Paso 2: summary ---------- */

  function summarySpeech() {
    return t('summaryTitle') + '. ' + t('summaryText');
  }

  function goSummary() {
    summaryCard.innerHTML = '';
    DATA.cards.forEach(function (card) {
      var row = document.createElement('p');
      row.className = 'summary-row';
      row.textContent = card.pictogram + ' ' + t('card.' + card.id + '.name') + ' → ' + DATA.number;
      summaryCard.appendChild(row);
    });
    var text = document.createElement('p');
    text.className = 'summary-text';
    text.textContent = t('summaryText');
    summaryCard.appendChild(text);
    show(summaryScreen);
  }

  /* ---------- Paso 3: test ---------- */
  var quizItems = [];
  var quizIdx = 0;
  var quizCorrectCount = 0;
  var quizResolved = false;

  function startQuiz() {
    quizItems = App.utils.shuffle(quizBank()).slice(0, DATA.perRound);
    quizIdx = 0;
    quizCorrectCount = 0;
    show(quizScreen);
    renderQuiz();
  }

  function paintQuizProgress() {
    var total = DATA.perRound;
    quizProgressFill.style.width = ((quizIdx / total) * 100) + '%';
    quizProgressText.textContent = '';
  }

  function renderQuiz() {
    var item = quizItems[quizIdx];
    quizResolved = false;
    quizPictogram.textContent = item.pictogram;
    quizSituation.textContent = item.situation;
    quizFeedback.textContent = '';
    quizFeedback.className = 'feedback';
    quizExplanationWrap.classList.add('hidden');
    quizExplanation.textContent = '';
    quizNextBtn.classList.add('hidden');
    quizOptions.innerHTML = '';

    /* The child writes the number with the keypad: the number is built, not picked. */
    quizTyped = '';
    quizFeedback.textContent = t('quizTypeNumber');
    buildKeypad();

    paintQuizProgress();
    paintStars();
  }

  /* ---------- Keypad: the digits typed, the keys 0–9, erase and check ---------- */

  var quizTyped = '';
  var quizDisplay = null;
  var quizKeys = [];
  var quizCheckKey = null;
  var KEYPAD_MAX_DIGITS = 3;

  function buildKeypad() {
    quizOptions.innerHTML = '';
    quizDisplay = document.createElement('p');
    quizDisplay.className = 'answer-display';
    quizDisplay.setAttribute('aria-live', 'polite');
    quizOptions.appendChild(quizDisplay);

    var pad = document.createElement('div');
    pad.className = 'answer-pad';
    quizKeys = [];
    function addKey(label, aria, action, extra) {
      var key = document.createElement('button');
      key.type = 'button';
      key.className = 'btn-option answer-key' + (extra ? ' ' + extra : '');
      key.textContent = label;
      if (aria) key.setAttribute('aria-label', aria);
      key.addEventListener('click', action);
      pad.appendChild(key);
      quizKeys.push(key);
      return key;
    }
    ['1', '2', '3', '4', '5', '6', '7', '8', '9'].forEach(function (d) {
      addKey(d, null, function () { press(d); });
    });
    addKey('⌫', t('eraseDigit'), erase, 'answer-key-erase');
    addKey('0', null, function () { press('0'); });
    quizCheckKey = addKey('✓', t('checkNumber'), checkTyped, 'answer-key-check');
    quizOptions.appendChild(pad);
    paintTyped();
  }

  function paintTyped() {
    if (quizDisplay) quizDisplay.textContent = quizTyped;
  }

  function press(digit) {
    if (quizResolved || quizTyped.length >= KEYPAD_MAX_DIGITS) return;
    quizTyped += digit;
    paintTyped();
  }

  function erase() {
    if (quizResolved) return;
    quizTyped = quizTyped.slice(0, -1);
    paintTyped();
  }

  /* Keyboard support: digits, Backspace to erase, Enter to check. */
  document.addEventListener('keydown', function (event) {
    if (quizResolved || quizScreen.classList.contains('hidden') || !quizDisplay) return;
    if (/^[0-9]$/.test(event.key)) { press(event.key); event.preventDefault(); }
    else if (event.key === 'Backspace') { erase(); event.preventDefault(); }
    else if (event.key === 'Enter') { checkTyped(); event.preventDefault(); }
  });

  function checkTyped() {
    if (quizResolved) return;
    if (quizTyped === '') {
      quizFeedback.className = 'feedback';
      quizFeedback.textContent = t('quizTypeNumber');
      return;
    }
    answerQuiz(quizTyped === CORRECT_NUMBER);
  }

  function showQuizExplanation() {
    quizExplanation.textContent = t('correctExplanation');
    quizExplanationWrap.classList.remove('hidden');
  }

  /* The emergency number in every country this app covers: always 112. */
  var CORRECT_NUMBER = '112';

  function answerQuiz(isCorrect) {
    var item = quizItems[quizIdx];
    if (isCorrect) {
      showQuizExplanation();
      quizResolved = true;
      quizDisplay.classList.add('correct');
      quizCheckKey.classList.add('correct');
      quizKeys.forEach(function (key) { key.disabled = true; });
      App.feedback.success(quizFeedback);
      showQuizExplanation();
      quizCorrectCount += 1;
      save();
      paintStars();
      quizNextBtn.classList.remove('hidden');
      quizNextBtn.focus();
    } else {
      quizExplanation.textContent = t('hint') + '"' + item.situation + '" ' +
        App.i18n.t('core.answerHint', { answer: CORRECT_NUMBER });
      quizExplanationWrap.classList.remove('hidden');
      quizTyped = '';
      paintTyped();
      App.feedback.encourage(quizFeedback);
      App.feedback.lockUntilAck(App.utils.$$('#quizOptions .btn-option'), quizExplanationWrap);
    }
  }

  function nextQuiz() {
    quizIdx += 1;
    if (quizIdx >= DATA.perRound) {
      finishQuiz();
    } else {
      renderQuiz();
    }
  }

  function finishQuiz() {
    /* One star for the finished round. */
    progress.stars += 1;
    save();
    paintStars();
    progress.completedRounds += 1;
    save();
    show(endScreen);
    $('#finalSummary').textContent = '';
$('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ---------- Eventos ---------- */
  nextCardBtn.addEventListener('click', nextCard);
  startQuizBtn.addEventListener('click', startQuiz);
  quizNextBtn.addEventListener('click', nextQuiz);

  $('#replayBtn').addEventListener('click', startCards);

  function init() {
    App.i18n.apply();
    paintStars();
    startCards();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
