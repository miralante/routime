/* ============================================================
   Routime — Task List (autonomy: organising mixed tasks of
   home, work and personal care in the logical order of the day).
   Data in data.js (DATA.levels). Shared modules in assets/js/.
   Three levels:
     - Levels 1 and 2: sort predefined tasks (simulation).
       Touch the tasks in the correct order. A tap out of order
       is not penalised: it only encourages trying again.
     - Level 3: "Create your list" — simulation and training process.
       The person practises the real flow of a list: giving it a name,
       adding items, reordering them with ↑/↓, marking them as "Done",
       deleting items, saving the list and opening it again later. Lists
       are saved in the device's localStorage (they are not personal data,
       they are practice lists).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'tasks-list';
  var $ = App.utils.$;
  var DATOS = DATA[App.i18n.locale()] || DATA.es;

  var gameScreen = $('#gameScreen');
  var screenCreate = $('#createScreen');
  var endScreen = $('#endScreen');
  var startScreen = $('#startScreen');
  var pair = App.utils.pairStart(startScreen, gameScreen, $('#btnPlay'));
  var listTitleEl = $('#listTitle');
  var sequenceEl = $('#sequence');
  var disponiblesEl = $('#disponibles');
  var feedbackEl = $('#feedback');
  var feedbackCreateEl = $('#feedbackCrear');
  var btnNext = $('#btnNext');
  var progressFill = $('#progressFill');
  var progressText = $('#progressText');
  var starsEl = $('#stars');
  var levelEl = $('#level');

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};
  if (typeof progress.roundsCompleted !== 'number') progress.roundsCompleted = 0;
  /* Practice lists of the "Create your list" level. They are persisted in
     the device's localStorage. Empty by default. */
  if (!Array.isArray(progress.myLists)) progress.myLists = [];

  /* Round state */
  var currentLevel = null;
  var listsValue = [];
  var idx = 0;
  var roundHits = 0;
  var nextExpected = 0;
  var slots = [];

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    levels: function () { return DATOS.levels; }
  });
  var save = glue.save, renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;
  function itemText(item) { return item && (item.textContent || item.text) || ''; }


  function showScreen(id) {
    [gameScreen, screenCreate, endScreen].forEach(function (p) {
      if (p) p.classList.add('hidden');
    });
    var dest = $('#' + id);
    if (dest) dest.classList.remove('hidden');
  }

  /* Determines the level from the progress: each completed round moves up one level. */

  /* Shows the current difficulty (level label). */
  function renderLevel() {
    if (levelEl && currentLevel) levelEl.textContent = currentLevel.name;
  }

  function startGame() {
    currentLevel = levelBasedOnProgress();
    if (currentLevel.listsFree) {
      abrirScreenCrear();
      return;
    }
    listsValue = App.utils.shuffle(currentLevel.lists).slice(0, DATOS.porRound);
    idx = 0;
    roundHits = 0;
    showScreen('gameScreen');
    pair.enter();
    renderLevel();
    render();
  }

  function startLevel(n) {
    currentLevel = n;
    if (n.listsFree) {
      abrirScreenCrear();
      return;
    }
    listsValue = App.utils.shuffle(currentLevel.lists).slice(0, DATOS.porRound);
    idx = 0;
    roundHits = 0;
    showScreen('gameScreen');
    pair.enter();
    render();
  }

  function renderProgress() {
    progressFill.style.width = ((idx / DATOS.porRound) * 100) + '%';
    progressText.textContent = '';
  }

  function render() {
    var list = listsValue[idx];
    nextExpected = 0;
    slots = new Array(list.items.length).fill(null);
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    btnNext.classList.add('hidden');
    listTitleEl.textContent = list.name;

    paintSlots();

    disponiblesEl.innerHTML = '';
    App.utils.shuffle(list.items.map(function (item, order) {
      return { item: item, orden: order };
    })).forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn task-btn';
      btn.innerHTML = '<span class="task-pictogram" aria-hidden="true">' + p.item.pictogram + '</span>' +
        '<span class="task-text">' + itemText(p.item) + '</span>';
      btn.setAttribute('aria-label', App.i18n.t('ariaTask') + ': ' + itemText(p.item));
      btn.addEventListener('click', function () { tap(p.orden, btn); });
      disponiblesEl.appendChild(btn);
    });

    renderProgress();
    renderStars();
  }

  function paintSlots() {
    sequenceEl.innerHTML = '';
    var list = listsValue[idx];
    slots.forEach(function (item, i) {
      var div = document.createElement('div');
      div.className = 'slot' + (item ? ' filled' : '');
      if (item) {
        div.innerHTML = '<span class="task-pictogram" aria-hidden="true">' + item.pictogram + '</span>' +
            '<span class="task-text">' + itemText(item) + '</span>';
      } else {
        div.textContent = String(i + 1);
      }
      sequenceEl.appendChild(div);
    });
  }

  function tap(order, btn) {
    var list = listsValue[idx];
    if (order === nextExpected) {
      slots[order] = list.items[order];
      paintSlots();
      btn.disabled = true;
      btn.classList.add('placed');
      App.feedback.success(feedbackEl);
      nextExpected += 1;
      if (nextExpected >= list.items.length) {
        finishTask();
      }
    } else {
      App.feedback.encourage(feedbackEl);
    }
  }

  function finishTask() {
    progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
    roundHits += 1;
    save();
    renderStars();
    btnNext.classList.remove('hidden');
    btnNext.focus();
  }

  function next() {
    idx += 1;
    if (idx >= DATOS.porRound) {
      endRound();
    } else {
      render();
    }
  }

  function endRound() {
    progress.completed[currentLevel.id] = (progress.completed[currentLevel.id] || 0) + 1;
    save();
    pair.leave(false);
    showScreen('endScreen');
    $('#endSummary').textContent = '';
    if ($('#transfer')) $('#transfer').textContent = '';
    App.feedback.celebrate(App.i18n.t('core.roundComplete'));
  }

  /* ============================================================
     "Create your list" screen (Level 3).
     Simulation and training process of the real flow of a list:
       1. Name the list (no window.prompt: Easy Read).
       2. Add items one by one (Enter or button).
       3. Reorder with the ↑/↓ arrows (select + move).
       4. Mark / unmark as "Done" (toggle per item).
       5. Remove an item (✕ button) or empty the whole list.
       6. Save the list (earns 1⭐ the first time).
       7. Back to "My lists" (button inside the editor, without leaving
          the level) to create another list, open a saved one or
          delete it, and so practise handling several lists.
     Before starting, a brief tip is shown (think, note, sort, mark) to
     model the method before practising.
     There is no Socratic hint/explanation: the decisions are free
     (same reasoning as piano-keys in free mode or
     tools/builders). Earns 1⭐ only when a list is saved for the
     first time (rule: it only adds up, never subtracts).
     ============================================================ */
  var listCreate = { name: '', items: [], selected: -1 };

  function abrirScreenCrear() {
    listCreate = { name: '', items: [], selected: -1 };
    showScreen('pantallaCrear');
    $('#panelName').classList.remove('hidden');
    $('#panelEditor').classList.add('hidden');
    var inputName = $('#inputNameListCrear');
    inputName.value = '';
    inputName.placeholder = App.i18n.t('promptListNameDefault');
    feedbackCreateEl.textContent = '';
    feedbackCreateEl.className = 'feedback';
    renderSavedLists();
    renderStars();
    inputName.focus();
  }

  function confirmarNameList() {
    var inputName = $('#inputNameListCrear');
    var name = inputName.value.trim().slice(0, 30);
    if (!name) {
      feedbackCreateEl.textContent = App.i18n.t('nameRequerido');
      feedbackCreateEl.className = 'feedback encourage';
      App.feedback.encourage(feedbackCreateEl);
      inputName.focus();
      return;
    }
    listCreate.name = name;
    $('#panelName').classList.add('hidden');
    $('#panelEditor').classList.remove('hidden');
    if ($('#titleListCrear')) $('#titleListCrear').textContent = '';
    var inputItem = $('#inputNuevoItemCrear');
    inputItem.placeholder = App.i18n.t('placeholderInputItem');
    inputItem.setAttribute('aria-label', App.i18n.t('ariaInputItem'));
    paintItemsCreate();
    feedbackCreateEl.textContent = '';
    feedbackCreateEl.className = 'feedback';
    inputItem.focus();
  }

  function paintItemsCreate() {
    var el = $('#itemsListCrear');
    el.innerHTML = '';
    if (listCreate.items.length === 0) {
      var p = document.createElement('li');
      p.className = 'item-empty';
      p.textContent = App.i18n.t('currentListEmpty');
      el.appendChild(p);
    } else {
      listCreate.items.forEach(function (it, i) {
        var li = document.createElement('li');
        li.className = 'item-create' +
          (it.done ? ' done' : '') +
          (i === listCreate.selected ? ' selected' : '');

        var pos = document.createElement('span');
        pos.className = 'item-pos';
        pos.setAttribute('aria-hidden', 'true');
        pos.textContent = (i + 1);

        var check = document.createElement('button');
        check.type = 'button';
        check.className = 'item-check';
        check.setAttribute('aria-pressed', String(Boolean(it.done)));
        check.setAttribute(
          'aria-label',
          (it.done ? App.i18n.t('ariaItemDone') : App.i18n.t('ariaItemPendiente'))
            .replace('{text}', itemText(it))
        );
        check.textContent = it.done ? '✔' : '○';
        check.addEventListener('click', function (e) {
          e.stopPropagation();
          toggleDone(i);
        });

        var text = document.createElement('span');
        text.className = 'item-text';
        text.textContent = itemText(it);

        var sel = document.createElement('button');
        sel.type = 'button';
        sel.className = 'item-select';
        sel.setAttribute('aria-label',
          App.i18n.t('ariaSelectItem').replace('{n}', i + 1).replace('{text}', itemText(it)));
        sel.textContent = '↕';
        sel.addEventListener('click', function (e) {
          e.stopPropagation();
          selectItem(i);
        });

        var remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'item-remove';
        remove.textContent = '✕';
        remove.setAttribute('aria-label', App.i18n.t('ariaRemoveItem').replace('{text}', itemText(it)));
        remove.addEventListener('click', function (e) {
          e.stopPropagation();
          removeItemCreate(i);
        });

        li.appendChild(pos);
        li.appendChild(check);
        li.appendChild(text);
        li.appendChild(sel);
        li.appendChild(remove);

        li.addEventListener('click', function () { selectItem(i); });
        el.appendChild(li);
      });
    }

    var done = listCreate.items.filter(function (x) { return x.done; }).length;
    var total = listCreate.items.length;
    var progEl = $('#progressListCrear');
    if (total === 0) {
      progEl.textContent = '';
    } else if (done === total) {
      progEl.textContent = App.i18n.t('progressCrearCompleta');
    } else {
      progEl.textContent = '';
    }

    $('#btnSaveListCrear').disabled = listCreate.items.length === 0;

    var sel = listCreate.selected;
    var btnMoveUp = $('#btnUpItemCrear');
    var btnMoveDown = $('#btnDownItemCrear');
    btnMoveUp.disabled = !(sel > 0 && listCreate.items.length > 0);
    btnMoveDown.disabled = !(sel >= 0 && sel < listCreate.items.length - 1);
  }

  function selectItem(i) {
    listCreate.selected = (listCreate.selected === i) ? -1 : i;
    paintItemsCreate();
    if (listCreate.selected === -1) {
      feedbackCreateEl.textContent = App.i18n.t('selectorEmpty');
      feedbackCreateEl.className = 'feedback';
    } else {
      feedbackCreateEl.textContent = App.i18n.t('seleccionaParaMove');
      feedbackCreateEl.className = 'feedback';
    }
  }

  function moveItemCreate(dir) {
    var sel = listCreate.selected;
    if (sel < 0) {
      feedbackCreateEl.textContent = App.i18n.t('selectorEmpty');
      feedbackCreateEl.className = 'feedback';
      return;
    }
    var j = sel + dir;
    if (j < 0 || j >= listCreate.items.length) return;
    var tmp = listCreate.items[sel];
    listCreate.items[sel] = listCreate.items[j];
    listCreate.items[j] = tmp;
    listCreate.selected = j;
    App.feedback.success(feedbackCreateEl);
    feedbackCreateEl.textContent = '';
    paintItemsCreate();
  }

  function addItemCreate() {
    var input = $('#inputNuevoItemCrear');
    var text = input.value.trim();
    if (!text) return;
    listCreate.items.push({ text: text.slice(0, 60), done: false });
    input.value = '';
    App.feedback.success(feedbackCreateEl);
    feedbackCreateEl.textContent = '';
    input.focus();
    paintItemsCreate();
  }

  function removeItemCreate(i) {
    var text = listCreate.items[i].textContent;
    listCreate.items.splice(i, 1);
    if (listCreate.selected === i) listCreate.selected = -1;
    else if (listCreate.selected > i) listCreate.selected -= 1;
    feedbackCreateEl.className = 'feedback';
    App.feedback.encourage(feedbackCreateEl);
    feedbackCreateEl.textContent = '';
    paintItemsCreate();
  }

  function toggleDone(i) {
    var it = listCreate.items[i];
    it.done = !it.done;
    if (it.done) {
      App.feedback.success(feedbackCreateEl);
      feedbackCreateEl.textContent = '';
    } else {
      feedbackCreateEl.textContent = '';
    }
    paintItemsCreate();
  }

  function emptyListCreate() {
    listCreate.items = [];
    listCreate.selected = -1;
    feedbackCreateEl.textContent = App.i18n.t('listDeletedFeedback');
    feedbackCreateEl.className = 'feedback';
    paintItemsCreate();
  }

  function saveListCreate() {
    if (listCreate.items.length === 0) return;
    var entradas = listCreate.items.map(function (it) {
      return { text: itemText(it), done: Boolean(it.done) };
    });
    /* If the list already existed (same name), we update it instead of duplicating. */
    var idxExistente = -1;
    for (var i = 0; i < progress.myLists.length; i++) {
      if (progress.myLists[i].name === listCreate.name) { idxExistente = i; break; }
    }
    var esNueva = idxExistente === -1;
    if (esNueva) {
      progress.myLists.push({
        name: listCreate.name,
        items: entradas,
        saved: App.utils.hoy()
      });
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star(); /* Award a star only when a new list is saved. */
    } else {
      progress.myLists[idxExistente].items = entradas;
      progress.myLists[idxExistente].saved = App.utils.hoy();
    }
    save();
    renderStars();
    App.feedback.success(feedbackCreateEl);
    feedbackCreateEl.textContent = App.i18n.t('listSavedFeedback');
    renderSavedLists();
  }

  function renderSavedLists() {
    var el = $('#savedLists');
    if (!el) return;
    el.innerHTML = '';
    if (progress.myLists.length === 0) return;

    var h3 = document.createElement('h3');
    h3.textContent = App.i18n.t('yourLists');
    el.appendChild(h3);

    progress.myLists.forEach(function (list, i) {
      var wrap = document.createElement('div');
      wrap.className = 'saved-list';

      var row = document.createElement('div');
      row.className = 'saved-list-row';

      var info = document.createElement('button');
      info.type = 'button';
      info.className = 'saved-list-info';
      info.setAttribute('aria-expanded', 'false');
      info.setAttribute('aria-label', App.i18n.t('ariaViewList').replace('{name}', list.name));
      var name = document.createElement('span');
      name.className = 'name';
      name.textContent = list.name;
      var count = document.createElement('span');
      count.className = 'count';
      count.textContent = '';
      info.appendChild(name);
      info.appendChild(count);

      var actions = document.createElement('div');
      actions.className = 'saved-list-actions';

      var btnAbrir = document.createElement('button');
      btnAbrir.type = 'button';
      btnAbrir.textContent = '✏️';
      btnAbrir.setAttribute('aria-label', App.i18n.t('ariaAbrirList').replace('{name}', list.name));
      btnAbrir.addEventListener('click', function (e) {
        e.stopPropagation();
        abrirListSaved(i);
      });

      var btnErase = document.createElement('button');
      btnErase.type = 'button';
      btnErase.textContent = '🗑️';
      btnErase.setAttribute('aria-label', App.i18n.t('ariaDeleteList').replace('{name}', list.name));
      btnErase.addEventListener('click', function (e) {
        e.stopPropagation();
        progress.myLists.splice(i, 1);
        save();
        renderSavedLists();
        feedbackCreateEl.className = 'feedback';
        feedbackCreateEl.textContent = App.i18n.t('listDeletedFeedback');
      });

      actions.appendChild(btnAbrir);
      actions.appendChild(btnErase);

      row.appendChild(info);
      row.appendChild(actions);
      wrap.appendChild(row);

      var itemsEl = document.createElement('ul');
      itemsEl.className = 'saved-list-items hidden';
      list.items.forEach(function (it) {
        var li = document.createElement('li');
        li.className = it.done ? 'done' : '';
        li.textContent = (it.done ? '✔ ' : '○ ') + itemText(it);
        itemsEl.appendChild(li);
      });
      wrap.appendChild(itemsEl);

      info.addEventListener('click', function () {
        var visible = !itemsEl.classList.contains('hidden');
        itemsEl.classList.toggle('hidden', visible);
        info.setAttribute('aria-expanded', String(!visible));
      });

      el.appendChild(wrap);
    });
  }

  /* Returns to the "My lists" panel without leaving Level 3, so that
     another list can be created, another saved one opened or one deleted
     without losing the place (the unsaved changes of the current list are lost,
     just as when pressing "Back": saving the list here is explicit). */
  function backAmisLists() {
    $('#panelEditor').classList.add('hidden');
    $('#panelName').classList.remove('hidden');
    var inputName = $('#inputNameListCrear');
    inputName.value = '';
    inputName.placeholder = App.i18n.t('promptListNameDefault');
    feedbackCreateEl.textContent = '';
    feedbackCreateEl.className = 'feedback';
    renderSavedLists();
    renderStars();
    inputName.focus();
  }

  function abrirListSaved(i) {
    var list = progress.myLists[i];
    if (!list) return;
    listCreate = {
      name: list.name,
      items: list.items.map(function (x) { return { text: itemText(x), done: Boolean(x.done) }; }),
      selected: -1
    };
    $('#panelName').classList.add('hidden');
    $('#panelEditor').classList.remove('hidden');
    if ($('#titleListCrear')) $('#titleListCrear').textContent = '';
    var inputItem = $('#inputNuevoItemCrear');
    inputItem.value = '';
    inputItem.placeholder = App.i18n.t('placeholderInputItem');
    inputItem.setAttribute('aria-label', App.i18n.t('ariaInputItem'));
    feedbackCreateEl.textContent = '';
    feedbackCreateEl.className = 'feedback';
    paintItemsCreate();
    inputItem.focus();
  }

  /* Events */
  btnNext.addEventListener('click', next);
  if ($('#repeatBtn')) $('#repeatBtn').addEventListener('click', function () { startGame(); });

  /* Level 3 events — "Create your list". */
  var btnStartCreate = $('#btnStartCrear');
  if (btnStartCreate) btnStartCreate.addEventListener('click', confirmarNameList);
  var inputNameListCreate = $('#inputNameListCrear');
  if (inputNameListCreate) inputNameListCreate.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); confirmarNameList(); }
  });
  var btnAddItemCreate = $('#btnAddItemCrear');
  if (btnAddItemCreate) btnAddItemCreate.addEventListener('click', addItemCreate);
  var inputNuevoItemCrear = $('#inputNuevoItemCrear');
  if (inputNuevoItemCrear) inputNuevoItemCrear.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); addItemCreate(); }
  });
  var btnEmptyListCreate = $('#btnClearListCrear');
  if (btnEmptyListCreate) btnEmptyListCreate.addEventListener('click', emptyListCreate);
  if ($('#btnSaveListCrear')) $('#btnSaveListCrear').addEventListener('click', saveListCreate);
  if ($('#btnUpItemCrear')) $('#btnUpItemCrear').addEventListener('click', function () { moveItemCreate(-1); });
  if ($('#btnDownItemCrear')) $('#btnDownItemCrear').addEventListener('click', function () { moveItemCreate(1); });
  if ($('#btnMisLists')) $('#btnMisLists').addEventListener('click', backAmisLists);

  /* Contextual "Back": if the person is in the middle of "Create your
     list", the first press takes them to the level menu (not to the
     place), as in routines (btnBack). */
  if ($('#btnBack')) $('#btnBack').addEventListener('click', function (e) {
    if (!screenCreate.classList.contains('hidden')) {
      e.preventDefault();
      App.utils.goMenu();
    }
  });

  renderStars();
  // Start the activity directly
  startScreen.classList.remove('hidden');
  $('#btnPlay').addEventListener('click', function () { startGame(); });
})();
