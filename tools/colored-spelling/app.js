/* ============================================================
   Routime — Coloured Spelling (language: spelling)
   Data in data.js (DATA.es/DATA.en, each level with 6
   complete sentences).
   Flow per sentence:
     1. The pictogram is painted, the hint (1st letter of each
        visible word), and the correct sentence is read aloud.
     2. The person types in the input.
     3. On Check, the input is compared character by character
        against the correct sentence:
        · green  → letter typed the same as the correct one.
        · pink   → letter typed that does NOT match the correct
                   one (a mistake).
        · underlined (grey) → letter of the correct sentence that
                   the person did not get to type (missing letter).
     4. If everything is green, it celebrates (success, +1 star) and
        shows "Next". If there are mistakes, it encourages the person
        to fix them and shows the legend with the meaning of each
        colour; the input is free to type again. The same sentence can
        be tried several times without penalty (spec.md §2.1).
     5. After {sentences of the level} correct in a row (or when
        pressing Next with everything green) it moves on to the
        next sentence.
   UPPERCASE letters and spaces in the input are normalised when
   comparing, to avoid mechanical frustration.
   Automatic progression: starts with the easy level and goes up
   according to the saved progress, without showing a level choice.
   ============================================================ */
(function () {
  'use strict';
  var pair = App.utils.pairStart(document.getElementById('startScreen'), document.getElementById('quizScreen'), document.getElementById('btnPlay'));

  var TOOL_ID = 'colored-spelling';
  var $ = App.utils.$;

  var quizScreen = $('#quizScreen');
  var endScreen = $('#endScreen');
  var starsEl = $('#stars');
  var levelEl = $('#difficulty');

  var sentencePicto = $('#sentencePicto');
  var hintLine = $('#hintLine');
  var inputEl = $('#sentenceInput');
  var feedbackEl = $('#feedback');
  var legendWrap = $('#legendWrap');
  var legendText = $('#legendText');
  var clearBtn = $('#clearBtn');
  var checkBtn = $('#checkBtn');
  var nextBtn = $('#nextBtn');
  var finalSummaryEl = $('#finalSummary');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    levels: function () { return bank(); },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, levelBasedOnProgress = glue.levelFromProgress;
  var paintStars = glue.paintStars;
  function t(key, params) { return App.i18n.t(key, params); }
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  function show(screen) {
    [quizScreen, endScreen].forEach(function (s) {
      s.classList.toggle('hidden', s !== screen);
    });
  }

  /* ---------- Normalization ---------- */
  function normalize(str) {
    // UPPERCASE. Remove common accents so it matches
    // what is written on screen (we do not show accents in
    // UPPERCASE because that is how standard Spanish is written; the
    // TTS hint still pronounces them). Collapse multiple spaces into one.
    var s = String(str).toUpperCase();
    s = s.replace(/[ÁÀÂÄ]/g, 'A')
         .replace(/[ÉÈÊË]/g, 'E')
         .replace(/[ÍÌÎÏ]/g, 'I')
         .replace(/[ÓÒÔÖ]/g, 'O')
         .replace(/[ÚÙÛÜ]/g, 'U')
         .replace(/Ñ/g, 'N')
         .replace(/\s+/g, ' ');
    return s;
  }

  /* The sentence shown as the hint: first letter of each
     visible word, keeping the spaces. It gives a guide without
     revealing the whole word. */
  function buildHint(correct) {
    return correct.split(' ').map(function (w) {
      if (!w) return '';
      return w.charAt(0) + '_'.repeat(Math.max(1, w.length - 1));
    }).join(' ');
  }

  /* ---------- Paints the colored tiles after Check ----------
     Returns { allOk: boolean, htmlString }. Each character of the
     correct sentence is compared with the character of the input at
     the same position; the other states cover the gaps. */
  function paintDiff(correct, written) {
    var a = normalize(correct);
    var b = normalize(written);
    var html = '';
    var allOk = true;
    var max = Math.max(a.length, b.length);
    for (var i = 0; i < max; i++) {
      var ca = a.charAt(i) || '';
      var cb = b.charAt(i) || '';
      if (ca === '' && cb === '') continue;
      if (ca === cb && ca !== '') {
        html += '<span class="diff-tile diff-ok">' + escapeHtml(ca) + '</span>';
      } else if (ca !== '' && cb === '') {
        // missing letter
        html += '<span class="diff-tile diff-missing">' + escapeHtml(ca) + '</span>';
        allOk = false;
      } else if (ca !== '' && cb !== '' && ca !== cb) {
        // wrong letter → show what was typed (what the person entered)
        html += '<span class="diff-tile diff-bad">' + escapeHtml(cb) + '</span>';
        allOk = false;
      } else if (ca === '' && cb !== '') {
        // extra letter
        html += '<span class="diff-tile diff-bad">' + escapeHtml(cb) + '</span>';
        allOk = false;
      }
    }
    return { allOk: allOk, html: html };
  }

  function escapeHtml(ch) {
    return String(ch)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/ /g, '&nbsp;');
  }

  /* ---------- Level based on progress ---------- */

  function renderLevel() {
    if (levelEl) {
      var count = currentLevel.sentences.length;
      levelEl.textContent = count + ' ' + App.i18n.t('oracionCount', { count: count });
    }
  }

  /* ---------- Pantalla inicial ---------- */
  function startGame() {
    currentLevel = levelBasedOnProgress();
    items = App.utils.shuffle(currentLevel.sentences);
    idx = 0;
    show(quizScreen);
    pair.enter();
    renderLevel();
    render();
  }

  /* ---------- Round ---------- */
  var currentLevel = null;
  var items = [];
  var idx = 0;

  function render() {
    var item = items[idx];
    sentencePicto.textContent = item.pictogram;
    hintLine.innerHTML = '';
    // paints the hint letter by letter (may include spaces)
    var hint = buildHint(item.correct);
    hint.split('').forEach(function (ch) {
      var span = document.createElement('span');
      span.className = 'hint-char';
      span.textContent = ch;
      hintLine.appendChild(span);
    });

    inputEl.value = '';
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    legendWrap.classList.add('hidden');
    legendText.textContent = '';
    nextBtn.classList.add('hidden');
    checkBtn.classList.remove('hidden');
    clearBtn.classList.remove('hidden');

    paintStars();
    paintRoundProgress();
    // refocus the input for physical or mobile keyboards
    setTimeout(function () { inputEl.focus(); }, 50);
  }

  function check() {
    var written = inputEl.value;
    if (normalize(written) === '') {
      // an empty input is not an error, just an invitation
      feedbackEl.textContent = t('wrongVisual');
      feedbackEl.className = 'feedback encourage';
      return;
    }
    var item = items[idx];
    var res = paintDiff(item.correct, written);

    // paints the tiles, replacing the hint with the colored diff
    hintLine.innerHTML = res.html;

    if (res.allOk) {
      feedbackEl.textContent = t('correctFull');
      feedbackEl.className = 'feedback success';
      App.feedback.success(feedbackEl);
      save();
      paintStars();
      legendWrap.classList.add('hidden');
      checkBtn.classList.add('hidden');
      nextBtn.classList.remove('hidden');
      nextBtn.focus();
    } else {
      feedbackEl.textContent = t('wrongVisual');
      feedbackEl.className = 'feedback encourage';
      App.feedback.encourage(feedbackEl);
      legendText.textContent = t('wrongLegendPrefix') + ' ' + App.i18n.t('core.answerHint', { answer: item.correct });
      legendWrap.classList.remove('hidden');
      // allows retrying without pressure (spec.md §2.1)
      inputEl.value = '';
      inputEl.focus();
    }
  }

  function clearInput() {
    inputEl.value = '';
    inputEl.focus();
    // restores the original hint after a failed attempt
    var item = items[idx];
    hintLine.innerHTML = '';
    var hint = buildHint(item.correct);
    hint.split('').forEach(function (ch) {
      var span = document.createElement('span');
      span.className = 'hint-char';
      span.textContent = ch;
      hintLine.appendChild(span);
    });
  }

  /* The bar counts the sentences of this round already written, out of all of them. */
  function paintRoundProgress() {
    var total = items.length;
    var fill = $('#progressFill');
    var text = $('#progressText');
    if (fill) fill.style.width = (total ? (idx / total) * 100 : 0) + '%';
    if (text) text.textContent = idx + ' / ' + total;
  }

  function next() {
    idx += 1;
    if (idx >= items.length) {
      finish();
    } else {
      render();
    }
  }

  function finish() {
    /* One star for the finished round. */
    progress.stars += 1;
    save();
    paintStars();
    progress.roundsCompleted += 1;
    save();
    pair.leave(false);
    show(endScreen);
    finalSummaryEl.textContent = t('finalSummary', { total: progress.stars });
    $('#summaryFinal').textContent = '';
    $('#summaryFinal').textContent += '\n' + App.i18n.t('proximoLevel', { n: Math.min(progress.roundsCompleted + 1, bank().length) });
    $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ---------- Eventos ---------- */
  clearBtn.addEventListener('click', clearInput);
  checkBtn.addEventListener('click', check);
  // Enter in the input = Check
  inputEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!checkBtn.classList.contains('hidden')) check();
      else if (!nextBtn.classList.contains('hidden')) next();
    }
  });
  nextBtn.addEventListener('click', next);
  $('#btnRepeat').addEventListener('click', startGame);

  function init() {
    App.i18n.apply();
    paintStars();
    // The start screen (the explanation) first; «play» starts the round.
    $('#startScreen').classList.remove('hidden');
    $('#btnPlay').addEventListener('click', function () { startGame(); });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
