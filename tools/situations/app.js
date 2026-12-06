/* Routime — Situations: choose a safe answer.
   Menu of sub-activities (a group of situations of one level); each one
   is played in order, not shuffled, and its progress is saved separately. */
(function () {
  'use strict';

  var TOOL_ID = 'situaciones';
  var $ = App.utils.$;
  var menuScreen = $('#menuScreen');
  var menuLevels = $('#menuLevels');
  var gameScreen = $('#gameScreen');
  var endScreen = $('#endScreen');
  var levelEl = $('#level');
  var situationIcon = $('#situationPicto');
  var situationText = $('#situationText');
  var optionsEl = $('#options');
  var feedbackEl = $('#feedback');
  var explanationWrap = $('#explanationWrap');
  var explanationEl = $('#explanation');
  var btnNext = $('#btnNext');
  var progressFill = $('#progressFill');
  var progressText = $('#progressText');
  var starsEl = $('#stars');

  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;

  var current = null;
  var items = [];
  var index = 0;
  var hits = 0;
  var solved = false;
  var attempts = 0;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }
  function keyOf(level, groupValue) { return level.id + ':' + groupValue; }

  // Situations of a sub-activity, in their teaching order. Each entry
  // stores its level to show it in the game header.
  function itemsOf(level, groupValue) {
    var out = [];
    level.items.forEach(function (item) {
      if (item.group === groupValue) out.push({ level: level, item: item });
    });
    return out;
  }

  function showScreen(screen) {
    [menuScreen, gameScreen, endScreen].forEach(function (s) {
      s.classList.toggle('hidden', s !== screen);
    });
  }

  // Menu: one section per level, with one card per sub-activity.
  function renderMenu() {
    menuLevels.innerHTML = '';
    bank().levels.forEach(function (level) {
      var block = document.createElement('div');
      block.className = 'level-block';

      var heading = document.createElement('h2');
      heading.textContent = level.name + ' · ' + level.description;
      block.appendChild(heading);

      var grid = document.createElement('div');
      grid.className = 'cards-grid';
      Object.keys(level.groups).forEach(function (groupValue) {
        var entries = itemsOf(level, groupValue);
        var done = progress.completed[keyOf(level, groupValue)] || 0;

        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'card-tile-activity';

        var pictogram = document.createElement('span');
        pictogram.className = 'pictogram';
        pictogram.setAttribute('aria-hidden', 'true');
        pictogram.textContent = entries[0].item.pictogram;

        var name = document.createElement('span');
        name.className = 'name';
        name.textContent = level.groups[groupValue];

        var detail = document.createElement('span');
        detail.className = 'detail';
        detail.textContent = App.i18n.t('numSituations').replace('{n}', entries.length);

        var brand = document.createElement('span');
        brand.className = 'brand';
        brand.textContent = done ? '✅ ' + done : '';

        card.appendChild(pictogram);
        card.appendChild(name);
        card.appendChild(detail);
        card.appendChild(brand);
        card.addEventListener('click', function () {
          /* The name of the activity, above the screen: the header only says the tool. */
          App.activityName.show(card);
          startGame(level, groupValue);
        });
        grid.appendChild(card);
      });
      block.appendChild(grid);
      menuLevels.appendChild(block);
    });
  }

  function showMenu() {
    renderMenu();
    showScreen(menuScreen);
    renderStars();
    window.scrollTo(0, 0);
  }

  function startGame(level, groupValue) {
    current = { level: level, group: groupValue, key: keyOf(level, groupValue) };
    items = itemsOf(level, groupValue);
    index = 0;
    hits = 0;
    showScreen(gameScreen);
    render();
  }

  function renderProgress() {
    var total = items.length;
    /* The bar says the same as the text next to it: the item on screen out of
       the items of the round. */
    progressFill.style.width = (((index + 1) / total) * 100) + '%';
    progressText.textContent = (index + 1) + ' / ' + total;
  }

  function render() {
    var entry = items[index];
    if (!entry) return endRound();
    var item = entry.item;
    solved = false;
    attempts = 0;
    levelEl.textContent = entry.level.name + ' · ' + entry.level.description + ' · ' + entry.level.groups[item.group];
    situationIcon.textContent = item.pictogram;
    situationText.textContent = item.situation;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    explanationWrap.classList.add('hidden');
    explanationEl.textContent = '';
    btnNext.classList.add('hidden');
    optionsEl.innerHTML = '';

    App.utils.shuffle(item.options.map(function (text, i) {
      return { text: text, correct: i === item.correct };
    })).forEach(function (option) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn-option';
      button.textContent = option.text;
      button.addEventListener('click', function () { answer(button, option.correct, item); });
      optionsEl.appendChild(button);
    });
    renderProgress();
    renderStars();
  }

  function showExplanation(correctValue, item) {
    explanationEl.textContent = correctValue
      ? App.i18n.t('explanationCorrect')
      : App.i18n.t('explanationIncorrectaA') + item.options[item.correct] + '.';
    explanationWrap.classList.remove('hidden');
  }

  function answer(button, correctValue, item) {
    if (solved) return;
    if (!correctValue) {
      attempts += 1;
      var answerAfterHint = attempts > 1;
      button.classList.add('encourage');
      button.disabled = true;
      App.feedback.encourage(feedbackEl);
      explanationEl.textContent = App.i18n.t('hint') + ' "' + item.situation + '"';
      explanationWrap.classList.remove('hidden');
      App.feedback.lockUntilAck(optionsEl.querySelectorAll('.btn-option'), explanationWrap, function () {
        if (answerAfterHint) {
          explanationEl.textContent = App.i18n.t('explanationIncorrectaA') + item.options[item.correct] + '.';
          explanationWrap.classList.remove('hidden');
        }
      });
      return;
    }

    solved = true;
    button.classList.add('correct');
    App.feedback.markCorrect(button, optionsEl.querySelectorAll('.btn-option'));
    App.feedback.success(feedbackEl);
    showExplanation(true, item);
    progress.stars += 1;
    hits += 1;
    if (App.feedback && App.feedback.star) App.feedback.star();
    save();
    renderStars();
    btnNext.classList.remove('hidden');
    btnNext.focus();
  }

  function next() {
    index += 1;
    if (index >= items.length) endRound();
    else render();
  }

  function endRound() {
    progress.roundsCompleted += 1;
    progress.completed[current.key] = (progress.completed[current.key] || 0) + 1;
    save();
    showScreen(endScreen);
    $('#endSummary').textContent = App.i18n.t('roundSummary')
      .replace('{hits}', hits).replace('{total}', items.length);
    App.feedback.celebrate(App.i18n.t('roundComplete'));
    renderStars();
  }

  btnNext.addEventListener('click', next);
  $('#btnMenuGame').addEventListener('click', showMenu);
  $('#btnMenuFin').addEventListener('click', showMenu);
  $('#repeatBtn').addEventListener('click', function () { startGame(current.level, current.group); });

  renderStars();
  showMenu();
})();
