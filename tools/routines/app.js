/* ============================================================
   Routime — My Routines (sequencing and autonomy)
   Daily routines step by step. Each step is marked as "Done".
   The status resets automatically every day.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'rutinas';
  var $ = App.utils.$;
  var bank = DATA[App.i18n.locale()] || DATA.es;

  var menuScreen = $('#menuScreen');
  var routineScreen = $('#routineScreen');
  var endScreen = $('#endScreen');
  var orderScreen = $('#orderScreen');
  var freeListScreen = $('#freeListScreen');
  var screenInstruction = $('#screenInstruction');
  var routinesList = $('#routinesList');
  var stepsList = $('#stepsList');
  var routineTitle = $('#routineTitle');
  var orderTitle = $('#orderTitle');
  var progressFill = $('#progressFill');
  var feedbackEl = $('#feedback');
  var orderFeedback = $('#orderFeedback');
  var starsEl = $('#stars');
  var predefinedTab = $('#predefinedTab');
  var ownTab = $('#ownTab');
  var orderDrag = null;
  var suppressDragClick = false;

  /* Persistent progress. If the saved date is not today, it resets. */
  var progress = App.storage.getWithStars(TOOL_ID);
  /* Keys were renamed to English: carry over progress saved under the
     old names, then drop them so the stored object uses the new ones. */
  if (progress.date === undefined && progress.fecha !== undefined) progress.date = progress.fecha;
  if (!progress.order && progress.orden) progress.order = progress.orden;
  delete progress.fecha;
  delete progress.orden;
  if (progress.date !== App.utils.hoy() || !progress.done) {
    progress.date = App.utils.hoy();
    progress.done = {}; /* { idRutina: [true, false, ...] } */
  }
  /* State of the "Arrange the routine" screen. It is not reset every day:
     the arranging progress is long-term learning. */
  if (!progress.order || typeof progress.order !== 'object') progress.order = {};
  /* attempts: { idRutina: number } - Socratic counter (1st hint, 2nd solution). */

  /* Free lists created by the person. Their own content, not from the
     catalogue: they are not reset every day either (like "order"). */
  if (!Array.isArray(progress.myLists)) progress.myLists = [];

  var currentRoutine = null;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; }
  });
  var save = glue.save, renderStars = glue.paintStars;

  function escapeHtml(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }


  function doneOf(routine) {
    if (!progress.done[routine.id]) {
      progress.done[routine.id] = routine.steps.map(function () { return false; });
    }
    return progress.done[routine.id];
  }

  function countDone(routine) {
    return doneOf(routine).filter(Boolean).length;
  }

  /* ---- Routine menu ----
     Organised by time-of-day sections (morning, lunch, night, exit).
     Each routine is a single card with one primary action and a small
     "Order the routine" link underneath. Cards collapse into sections
     so the user sees the day at a glance instead of a flat list. */
  var SECTIONS = [
    { id: 'manana',   key: 'sectionMorning' },
    { id: 'comida',   key: 'sectionLunch' },
    { id: 'limpieza', key: 'sectionCleaning' },
    { id: 'personal', key: 'sectionPersonal' },
    { id: 'mascotas', key: 'sectionPets' },
    { id: 'tarde',    key: 'sectionAfternoon' },
    { id: 'salida',   key: 'sectionOuting' },
    { id: 'noche',    key: 'sectionNight' }
  ];

  function routinesOf(timeOfDayId) {
    return bank.filter(function (r) { return r.timeOfDay === timeOfDayId; });
  }

  /* One instruction line for the whole page, first in the body: it sits above
     the tabs and says what to do on the screen being shown. No key, no line. */
  function setInstruction(key) {
    screenInstruction.classList.toggle('hidden', !key);
    if (!key) return;
    screenInstruction.setAttribute('data-i18n', key);
    screenInstruction.textContent = App.i18n.t(key);
  }

  function renderMenu() {
    setInstruction('menuInstruction');
    routineScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    orderScreen.classList.add('hidden');
    freeListScreen.classList.add('hidden');
    menuScreen.classList.remove('hidden');
    routinesList.innerHTML = '';

    /* Subsections by timeOfDay: "Steps" (tick step by step) and "Arrange"
       (sequence the routine). Each timeOfDay has its own list of
       routines in each subsection; this way "do the task" and
       "order the task" are kept apart, not mixed on the same card. */
    function createCard(routine, mode) {
      var done = countDone(routine);
      var total = routine.steps.length;
      var completed = done === total;

      var card = document.createElement('article');
      card.className = 'card routine-card' +
        (completed ? ' card-completed' : '') +
        (mode === 'arrange' ? ' routine-card-arrange' : '');

      var media = document.createElement('div');
      media.className = 'routine-card-media';
      var pictogram = document.createElement('span');
      pictogram.className = 'pictogram';
      pictogram.setAttribute('aria-hidden', 'true');
      pictogram.textContent = routine.pictogram;
      media.appendChild(pictogram);

      var cardBody = document.createElement('div');
      cardBody.className = 'routine-card-body';

      var name = document.createElement('span');
      name.className = 'name';
      name.textContent = routine.name;
      cardBody.appendChild(name);

      /* In the "Steps" subsection we show a bar and a progress status.
         In "Arrange" the steps-done counter does not apply; we only keep
         the button to enter the sequencing puzzle. */
      if (mode === 'steps') {
        var progress = document.createElement('div');
        progress.className = 'routine-card-progress';
        var bar = document.createElement('div');
        bar.className = 'routine-card-bar';
        var barFill = document.createElement('span');
        barFill.className = 'routine-card-bar-fill';
        barFill.style.width = ((done / total) * 100) + '%';
        bar.appendChild(barFill);
        var status = document.createElement('span');
        status.className = 'status';
        /* No numeric counter "X of Y steps" on the menu cards:
           the visual bar already shows the progress and pressure is avoided. */
        status.textContent = completed ? App.i18n.t('completedToday') : '';
        if (status.textContent) progress.appendChild(status);
        cardBody.appendChild(progress);
      }

      var cardActions = document.createElement('div');
      cardActions.className = 'routine-card-actions';

      var btnAction = document.createElement('button');
      btnAction.type = 'button';
      if (mode === 'steps') {
        btnAction.className = 'btn btn-start';
        btnAction.textContent = App.i18n.t(completed ? 'btnRepeat' : 'btnStart');
        btnAction.setAttribute('aria-label',
          (completed ? App.i18n.t('btnRepeat') : App.i18n.t('btnStart'))
          + ': ' + routine.name);
        btnAction.addEventListener('click', function () { openRoutine(routine); });
      } else {
        btnAction.className = 'btn-sort-routine';
        btnAction.textContent = App.i18n.t('btnOrder');
        btnAction.setAttribute('aria-label', App.i18n.t('btnOrder') + ': ' + routine.name);
        btnAction.addEventListener('click', function () { openOrder(routine); });
      }
      cardActions.appendChild(btnAction);

      cardBody.appendChild(cardActions);
      card.appendChild(media);
      card.appendChild(cardBody);
      return card;
    }

    function createSubsection(headingKey, level) {
      var sub = document.createElement('div');
      sub.className = 'routines-subsection';
      var h = document.createElement('h3');
      h.className = 'routines-subsection-heading';
      h.textContent = App.i18n.t(headingKey);
      sub.appendChild(h);
      if (level === 1) {
        var grid = document.createElement('div');
        grid.className = 'cards-grid';
        sub.appendChild(grid);
        return { sub: sub, grid: grid };
      }
      return { sub: sub, grid: null };
    }

    SECTIONS.forEach(function (sec) {
      var routines = routinesOf(sec.id);
      if (routines.length === 0) return;

      var section = document.createElement('section');
      section.className = 'routines-section';
      section.setAttribute('aria-labelledby', 'sec-' + sec.id);

      var heading = document.createElement('h2');
      heading.id = 'sec-' + sec.id;
      heading.className = 'routines-section-heading';
      heading.textContent = App.i18n.t(sec.key);
      section.appendChild(heading);

      var subSteps = createSubsection('subsectionSteps', 1);
      var subArrange = createSubsection('subsectionOrder', 1);

      routines.forEach(function (routine) {
        subSteps.grid.appendChild(createCard(routine, 'steps'));
        subArrange.grid.appendChild(createCard(routine, 'arrange'));
      });

      section.appendChild(subSteps.sub);
      section.appendChild(subArrange.sub);
      routinesList.appendChild(section);
    });

    renderStars();
  }

  function showTab(tab) {
    var own = tab === 'propias';
    setInstruction(own ? 'freeListInstruction' : 'menuInstruction');
    routineScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    orderScreen.classList.add('hidden');
    menuScreen.classList.toggle('hidden', own);
    freeListScreen.classList.toggle('hidden', !own);
    predefinedTab.classList.toggle('active', !own);
    ownTab.classList.toggle('active', own);
    predefinedTab.setAttribute('aria-selected', String(!own));
    ownTab.setAttribute('aria-selected', String(own));
    if (own) {
      renderCurrentList();
      renderSavedLists();
    }
  }

  /* Entry card to "Create your list": it does not come from the DATA catalogue,
     so it is built separately, with the same visual card style. */
  function createFreeListsSection() {
    var section = document.createElement('section');
    section.className = 'routines-section';
    section.setAttribute('aria-labelledby', 'sec-listas-libres');

    var heading = document.createElement('h2');
    heading.id = 'sec-listas-libres';
    heading.className = 'routines-section-heading';
    heading.textContent = App.i18n.t('freeListsSection');
    section.appendChild(heading);

    var description = document.createElement('p');
    description.textContent = App.i18n.t('freeListsDescription');
    section.appendChild(description);

    var grid = document.createElement('div');
    grid.className = 'cards-grid';

    var card = document.createElement('article');
    card.className = 'card routine-card';

    var media = document.createElement('div');
    media.className = 'routine-card-media';
    var pictogram = document.createElement('span');
    pictogram.className = 'pictogram';
    pictogram.setAttribute('aria-hidden', 'true');
    pictogram.textContent = '📝';
    media.appendChild(pictogram);

    var cardBody = document.createElement('div');
    cardBody.className = 'routine-card-body';
    var name = document.createElement('span');
    name.className = 'name';
    name.textContent = App.i18n.t('freeListCardName');
    var cardDescription = document.createElement('span');
    cardDescription.className = 'status';
    cardDescription.textContent = App.i18n.t('freeListCardDescription');
    cardBody.appendChild(name);
    cardBody.appendChild(cardDescription);

    var cardActions = document.createElement('div');
    cardActions.className = 'routine-card-actions';
    var btnAction = document.createElement('button');
    btnAction.type = 'button';
    btnAction.className = 'btn btn-start';
    btnAction.textContent = App.i18n.t('btnStart');
    btnAction.setAttribute('aria-label', App.i18n.t('btnStart') + ': ' + App.i18n.t('freeListCardName'));
    btnAction.addEventListener('click', openFreeList);
    cardActions.appendChild(btnAction);
    cardBody.appendChild(cardActions);

    card.appendChild(media);
    card.appendChild(cardBody);
    grid.appendChild(card);
    section.appendChild(grid);
    return section;
  }

  /* ---- View of a routine ---- */
  function openRoutine(routine) {
    currentRoutine = routine;
    setInstruction(null);
    menuScreen.classList.add('hidden');
    freeListScreen.classList.add('hidden');
    routineScreen.classList.remove('hidden');
    routineTitle.textContent = routine.pictogram + ' ' + routine.name;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    renderSteps();
  }

  function renderSteps() {
    var done = doneOf(currentRoutine);
    var current = done.indexOf(false); /* primer step pendiente */
    stepsList.innerHTML = '';

    currentRoutine.steps.forEach(function (step, i) {
      var li = document.createElement('li');
      li.className = 'step' +
        (done[i] ? ' done' : '') +
        (i === current ? ' current' : '');

      var pictogram = (typeof step.pictogram === 'string' && /^\.{1,2}\//.test(step.pictogram))
        ? '<img class="pictogram" src="' + step.pictogram + '" alt="" aria-hidden="true" loading="lazy" decoding="async">'
        : '<span class="pictogram" aria-hidden="true">' + step.pictogram + '</span>';
      var text = '<span class="text">' + escapeHtml(step.text) + '</span>';
      var doneBtn = '<button type="button" class="btn btn-done"' +
        (i === current ? '' : ' disabled') + '>' +
        App.i18n.t('btnDone') + '</button>';

      li.innerHTML = pictogram + text + (done[i] ? '<span class="check" aria-label="' + App.i18n.t('ariaStepDone') + '">✔</span>' : doneBtn);

      var btnDone = li.querySelector('.btn-done');
      if (btnDone) {
        btnDone.addEventListener('click', function () { markDone(i); });
      }
      stepsList.appendChild(li);
    });

    var n = countDone(currentRoutine);
    var total = currentRoutine.steps.length;
    progressFill.style.width = ((n / total) * 100) + '%';
  }

  function markDone(i) {
    var done = doneOf(currentRoutine);
    done[i] = true;
    save();
    App.feedback.success(feedbackEl);

    if (countDone(currentRoutine) === currentRoutine.steps.length) {
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      save();
      endRoutine();
    } else {
      renderSteps();
    }
  }

  function endRoutine() {
    renderSteps();
    setInstruction(null);
    routineScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    $('#finalSummary').textContent = App.i18n.t('finalSummary').replace('{name}', currentRoutine.name);
    $('#transfer').textContent = App.i18n.t('transfer');
    App.feedback.celebrate(App.i18n.t('routineCompletedTitle'));
    renderStars();
  }

  /* ---- "Arrange the routine" screen ----
     "House" pattern: two columns. Left = "Your order" (numbered slots
     1..N that the person fills in). Right = available "Steps"
     (the shuffled pictograms that they tap to place).
     Tapping an occupied slot returns its step to the right column.
     A pair of ↑/↓ arrows moves the selected slot
     to an adjacent position without having to return and re-place it.
     Socratic pattern: 1st mistake → hint (first correct step);
                       2nd mistake → "see solution".
     Rules: never a punishment (App.feedback.encourage), +1⭐ when correct,
     persistent progress of order (not reset every day). */
  var currentOrder = null;
  /* {
       routine, attempts,
       slots: (number|null)[]   — step index, or null if empty
       available: number[]      — indexes not yet placed
       selectedSlot: number|null
     } */

  function shuffle(arr) {
    /* Fisher-Yates, without mutating the original. */
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }
    return copy;
  }

  function openOrder(routine) {
    var ids = routine.steps.map(function (_, i) { return i; });
    currentOrder = {
      routine: routine,
      attempts: 0,
      hintUsed: false,
      solved: false,
      hintSlot: -1,
      slots: new Array(routine.steps.length).fill(null),
      availableItems: shuffle(ids),
      selectedSlot: null
    };
    menuScreen.classList.add('hidden');
    routineScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    freeListScreen.classList.add('hidden');
    orderScreen.classList.remove('hidden');
    setInstruction('orderInstruction');
    orderTitle.textContent = App.i18n.t('orderTitle').replace('{name}', routine.pictogram + ' ' + routine.name);
    orderFeedback.textContent = '';
    orderFeedback.className = 'feedback';
    renderOrder();
  }

  function renderOrder() {
    var routine = currentOrder.routine;
    var sel = currentOrder.selectedSlot;
    var slotsEl = $('#slotsList');
    var availableEl = $('#availableStepsList');
    slotsEl.innerHTML = '';
    availableEl.innerHTML = '';

    currentOrder.slots.forEach(function (stepId, i) {
      var li = document.createElement('li');
      var filled = stepId !== null;
      li.className = 'slot-order' + (filled ? ' filled' : '') + (i === sel ? ' selected' : '') +
        (currentOrder.hintSlot === i ? ' pista' : '');
      li.dataset.slotIndex = i;
      li.setAttribute('role', 'button');
      li.setAttribute('tabindex', '0');

      var pos = document.createElement('span');
      pos.className = 'slot-position';
      pos.setAttribute('aria-hidden', 'true');
      pos.textContent = (i + 1);
      li.appendChild(pos);

      if (filled) {
        var step = routine.steps[stepId];
        li.setAttribute(
          'aria-label',
          App.i18n.t('ariaSlotFilled').replace('{n}', i + 1).replace('{text}', step.text)
        );
        var pictogram = document.createElement('span');
        pictogram.className = 'slot-pictogram';
        pictogram.setAttribute('aria-hidden', 'true');
        pictogram.textContent = step.pictogram;
        li.appendChild(pictogram);
        var text = document.createElement('span');
        text.className = 'slot-text';
        text.textContent = step.text;
        li.appendChild(text);
      } else {
        li.setAttribute(
          'aria-label', App.i18n.t('ariaSlotEmpty').replace('{n}', i + 1)
        );
        var hint = document.createElement('span');
        hint.className = 'slot-empty-hint';
        hint.setAttribute('aria-hidden', 'true');
        hint.textContent = '?';
        li.appendChild(hint);
      }

      li.addEventListener('click', function () {
        if (suppressDragClick) return;
        tapSlot(i);
      });
      makeOrderDraggable(li, { type: 'slot', index: i });
      li.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          tapSlot(i);
        }
      });
      slotsEl.appendChild(li);
    });

    currentOrder.availableItems.forEach(function (stepId) {
      var step = routine.steps[stepId];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'step-available';
      btn.dataset.stepRef = stepId;
      btn.setAttribute(
        'aria-label',
        App.i18n.t('ariaStepAvailable').replace('{text}', step.text)
      );
      var p = document.createElement('span');
      p.className = 'step-available-pictogram';
      p.setAttribute('aria-hidden', 'true');
      p.textContent = step.pictogram;
      btn.appendChild(p);
      var t = document.createElement('span');
      t.className = 'step-available-text';
      t.textContent = step.text;
      btn.appendChild(t);
      btn.addEventListener('click', function () {
        if (suppressDragClick) return;
        placeFromAvailable(stepId);
      });
      makeOrderDraggable(btn, { type: 'available', stepRef: stepId });
      availableEl.appendChild(btn);
    });

    updateMoveBar();
    updateSocraticButtons();
  }

  /* Unified drag for mouse, finger and pen. Click is still the
     alternative for the keyboard and for devices that do not support Pointer
     Events. */
  function makeOrderDraggable(el, origin) {
    if (!window.PointerEvent) return;
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      orderDrag = { origin: origin, startX: e.clientX, startY: e.clientY,
        active: false, element: el, pointerId: e.pointerId };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', function (e) {
      if (!orderDrag || orderDrag.pointerId !== e.pointerId) return;
      var dx = e.clientX - orderDrag.startX;
      var dy = e.clientY - orderDrag.startY;
      if (!orderDrag.active && Math.sqrt(dx * dx + dy * dy) < 8) return;
      orderDrag.active = true;
      el.classList.add('dragging');
      e.preventDefault();
    });
    el.addEventListener('pointerup', function (e) {
      if (!orderDrag || orderDrag.pointerId !== e.pointerId) return;
      var data = orderDrag;
      orderDrag = null;
      el.classList.remove('dragging');
      if (!data.active) return;
      suppressDragClick = true;
      var target = document.elementFromPoint(e.clientX, e.clientY);
      var slot = target && target.closest ? target.closest('.slot-order') : null;
      if (slot) dropStepInSlot(data.origin, Number(slot.dataset.slotIndex));
      setTimeout(function () { suppressDragClick = false; }, 0);
    });
    el.addEventListener('pointercancel', function () {
      orderDrag = null;
      el.classList.remove('dragging');
    });
  }

  function dropStepInSlot(origin, target) {
    if (!currentOrder || target < 0 || target >= currentOrder.slots.length) return;
    if (origin.type === 'available') {
      var prev = currentOrder.slots[target];
      currentOrder.slots[target] = origin.stepRef;
      currentOrder.availableItems = currentOrder.availableItems.filter(function (x) { return x !== origin.stepRef; });
      if (prev !== null) currentOrder.availableItems.push(prev);
    } else if (origin.index !== target) {
      var step = currentOrder.slots[origin.index];
      currentOrder.slots[origin.index] = currentOrder.slots[target];
      currentOrder.slots[target] = step;
    }
    currentOrder.selectedSlot = target;
    currentOrder.hintSlot = -1;
    renderOrder();
  }

  function updateSocraticButtons() {
    var btnHint = $('#btnHintOrder');
    var btnResolve = $('#btnResolveOrder');
    var btnCheck = $('#btnCheck');
    if (!btnHint || !btnResolve || !btnCheck) return;
    /* Socratic progression:
         0 errors → hint and solve disabled.
         1 error  → hint enabled (single use), solve disabled.
         2+ errors → hint used up, solve enabled. */
    btnHint.disabled = !(currentOrder.attempts >= 1 && !currentOrder.hintUsed);
    btnResolve.disabled = !(currentOrder.attempts >= 2);
    /* If "see solution" was used, checking does not award a star. */
    btnCheck.disabled = currentOrder.solved;
  }

  function placeFromAvailable(stepId) {
    /* Finds the first empty slot and places the step there. */
    var idx = currentOrder.slots.indexOf(null);
    if (idx === -1) return; /* Should not happen: if there are no free slots the step is placed. */
    currentOrder.slots[idx] = stepId;
    currentOrder.availableItems = currentOrder.availableItems.filter(function (x) { return x !== stepId; });
    currentOrder.selectedSlot = idx;
    currentOrder.hintSlot = -1;
    renderOrder();
  }

  function tapSlot(i) {
    var stepId = currentOrder.slots[i];
    if (stepId === null) return; /* Empty slot: does nothing (the steps go through the right column). */
    /* Slot taken: returns the step to the available column. */
    currentOrder.slots[i] = null;
    currentOrder.availableItems.push(stepId);
    currentOrder.selectedSlot = null;
    currentOrder.hintSlot = -1;
    renderOrder();
  }

  function updateMoveBar() {
    var sel = currentOrder.selectedSlot;
    var total = currentOrder.slots.length;
    var btnMoveUp = $('#btnMoveStepUp');
    var btnMoveDown = $('#btnMoveStepDown');
    btnMoveUp.disabled = !(sel !== null && sel > 0 && currentOrder.slots[sel] !== null);
    btnMoveDown.disabled = !(sel !== null && sel < total - 1 && currentOrder.slots[sel] !== null);
  }

  function moveSlot(dir) {
    var sel = currentOrder.selectedSlot;
    if (sel === null) return;
    var j = sel + dir;
    if (j < 0 || j >= currentOrder.slots.length) return;
    var a = currentOrder.slots[sel];
    var b = currentOrder.slots[j];
    currentOrder.slots[sel] = b;
    currentOrder.slots[j] = a;
    currentOrder.selectedSlot = j;
    currentOrder.hintSlot = -1;
    renderOrder();
  }

  function countCorrectlyPlaced() {
    var n = 0;
    currentOrder.slots.forEach(function (stepId, i) {
      if (stepId === i) n++;
    });
    return n;
  }

  function checkOrder() {
    /* If the user asked to see the solution, checking does not award a
       star (it is only a review, not an achievement of their own). */
    if (currentOrder.solved) {
      orderFeedback.textContent = App.i18n.t('resolveOrder');
      return;
    }
    /* Checking is only possible when all slots are filled. */
    var emptyOnes = currentOrder.slots.filter(function (s) { return s === null; }).length;
    if (emptyOnes > 0) {
      App.feedback.encourage(orderFeedback);
      orderFeedback.textContent = App.i18n.t('orderIncomplete');
      return;
    }
    var total = currentOrder.slots.length;
    var ok = countCorrectlyPlaced();
    var allOk = ok === total;
    if (allOk) {
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      save();
      App.feedback.success(orderFeedback);
      orderFeedback.textContent = App.i18n.t('orderCorrect');
      App.feedback.celebrate(App.i18n.t('core.roundComplete'));
      renderStars();
    } else {
      currentOrder.attempts++;
      /* If the hint was already used, it resets for the next help cycle. */
      currentOrder.hintUsed = false;
      save();
      App.feedback.encourage(orderFeedback);
      /* No "X of Y steps" counter: qualitative feedback. */
      orderFeedback.textContent = App.i18n.t('orderIncorrect');
      updateSocraticButtons();
    }
  }

  function hintOrder() {
    /* Finds the first wrongly placed slot and marks it visually.
       If slot 0 is already right, it looks for the first index whose
       correct step is NOT yet in its place. That gives a useful hint and
       avoids saying "put X first" when X is already in the right place. */
    var steps = currentOrder.routine.steps;
    var slotToMark = -1;
    for (var i = 0; i < currentOrder.slots.length; i++) {
      if (currentOrder.slots[i] !== i) { slotToMark = i; break; }
    }
    if (slotToMark === -1) {
      /* Everything is placed correctly: trivial hint, not shown. */
      orderFeedback.textContent = '';
      return;
    }
    currentOrder.hintSlot = slotToMark;
    currentOrder.hintUsed = true;
    orderFeedback.textContent = App.i18n.t('hintOrder')
      .replace('{position}', slotToMark + 1)
      .replace('{first}', steps[slotToMark].text);
    renderOrder();
    /* Removes the highlight after a few seconds so it does not influence the next attempt. */
    setTimeout(function () {
      if (currentOrder && currentOrder.hintSlot === slotToMark) {
        currentOrder.hintSlot = -1;
        renderOrder();
      }
    }, 3500);
  }

  function resolveOrder() {
    currentOrder.slots = currentOrder.routine.steps.map(function (_, i) { return i; });
    currentOrder.availableItems = [];
    currentOrder.selectedSlot = null;
    currentOrder.solved = true;
    renderOrder();
    orderFeedback.textContent = App.i18n.t('resolveOrder');
  }

  /* ---- "Create your list" screen ----
     "Compositor" pattern from piano-keys: the person types free items,
     builds a draft, gives it a name in its own panel (never window.prompt:
     it breaks Easy Read/TTS) and saves it.
     No Socratic (hint/explanation): there is no "correct answer" to explain,
     like the free mode of piano-keys or builders.
     Earns 1⭐ for each saved list (rule: it only adds up, never subtracts). */
  /* editing: direct reference to the object inside progress.myLists
     being modified (null = creating a new list). Keeping the reference, not the
     index, avoids getting out of sync if another list is deleted
     while this one is being edited. */
  var freeList = { items: [], editing: null, originalName: null };

  function openFreeList() {
    freeList.items = [];
    freeList.editing = null;
    freeList.originalName = null;
    setInstruction('freeListInstruction');
    menuScreen.classList.add('hidden');
    freeListScreen.classList.remove('hidden');
    $('#nameList').classList.add('hidden');
    $('#freeListFeedback').textContent = '';
    $('#inputNewItem').placeholder = App.i18n.t('placeholderInputItem');
    $('#inputNewItem').setAttribute('aria-label', App.i18n.t('ariaInputItem'));
    $('#inputNewItem').value = '';
    renderCurrentList();
    renderSavedLists();
  }

  function renderCurrentList() {
    var el = $('#currentListItems');
    el.innerHTML = '';
    if (freeList.items.length === 0) {
      var p = document.createElement('p');
      p.className = 'placeholder-text';
      p.textContent = App.i18n.t('currentListEmpty');
      el.appendChild(p);
    } else {
      freeList.items.forEach(function (text, i) {
        var li = document.createElement('li');
        li.className = 'current-list-item';

        var arrows = document.createElement('div');
        arrows.className = 'list-item-arrows';
        var btnMoveUp = document.createElement('button');
        btnMoveUp.type = 'button';
        btnMoveUp.className = 'btn-arrow-item';
        btnMoveUp.textContent = '↑';
        btnMoveUp.disabled = i === 0;
        btnMoveUp.setAttribute('aria-label', App.i18n.t('ariaMoveUpItem').replace('{text}', text));
        btnMoveUp.addEventListener('click', function () { moveItem(i, -1); });
        var btnMoveDown = document.createElement('button');
        btnMoveDown.type = 'button';
        btnMoveDown.className = 'btn-arrow-item';
        btnMoveDown.textContent = '↓';
        btnMoveDown.disabled = i === freeList.items.length - 1;
        btnMoveDown.setAttribute('aria-label', App.i18n.t('ariaMoveDownItem').replace('{text}', text));
        btnMoveDown.addEventListener('click', function () { moveItem(i, 1); });
        arrows.appendChild(btnMoveUp);
        arrows.appendChild(btnMoveDown);

        var span = document.createElement('span');
        span.className = 'text';
        span.textContent = text;
        var btnRemove = document.createElement('button');
        btnRemove.type = 'button';
        btnRemove.className = 'btn-remove-item';
        btnRemove.textContent = '✕';
        btnRemove.setAttribute('aria-label', App.i18n.t('ariaRemoveItem').replace('{text}', text));
        btnRemove.addEventListener('click', function () { removeItem(i); });
        li.appendChild(span);
        li.appendChild(arrows);
        li.appendChild(btnRemove);
        el.appendChild(li);
      });
    }
    $('#btnSaveList').disabled = freeList.items.length === 0;
    updateEditNotice();
  }

  function addItem() {
    var input = $('#inputNewItem');
    var text = input.value.trim();
    if (!text) return;
    freeList.items.push(text);
    input.value = '';
    input.focus();
    renderCurrentList();
  }

  function removeItem(i) {
    freeList.items.splice(i, 1);
    renderCurrentList();
  }

  function moveItem(i, dir) {
    var j = i + dir;
    if (j < 0 || j >= freeList.items.length) return;
    var tmp = freeList.items[i];
    freeList.items[i] = freeList.items[j];
    freeList.items[j] = tmp;
    renderCurrentList();
  }

  function clearCurrentList() {
    freeList.items = [];
    renderCurrentList();
  }

  /* ---- Edit a saved list ----
     It loads its items into the same editor as "Create your list": adding,
     removing and reordering work the same way. On save the list is updated
     instead of creating a new one, and no extra star is awarded (this avoids
     "farming" stars by editing again and again). */
  function editList(savedList) {
    freeList.items = savedList.items.slice();
    freeList.editing = savedList;
    freeList.originalName = savedList.name;
    $('#nameList').classList.add('hidden');
    renderCurrentList();
    renderSavedLists();
    $('#inputNewItem').focus();
  }

  function cancelEdit() {
    freeList.items = [];
    freeList.editing = null;
    freeList.originalName = null;
    $('#nameList').classList.add('hidden');
    renderCurrentList();
    renderSavedLists();
  }

  function updateEditNotice() {
    var editing = freeList.editing !== null;
    $('#editingNotice').classList.toggle('hidden', !editing);
    if (editing) {
      $('#editingNoticeText').textContent = App.i18n.t('editingListNotice').replace('{name}', freeList.originalName);
    }
    $('#btnSaveList').textContent = App.i18n.t(editing ? 'btnSaveChanges' : 'btnSaveList');
  }

  function showNameList() {
    if (freeList.items.length === 0) return;
    var input = $('#inputListName');
    input.value = freeList.editing !== null ? freeList.originalName : App.i18n.t('promptListNameDefault');
    $('#nameList').classList.remove('hidden');
    input.focus();
    input.select();
  }

  function confirmSaveList() {
    var name = $('#inputListName').value.trim().slice(0, 30) || App.i18n.t('promptListNameDefault');
    var editing = freeList.editing;
    if (editing) {
      editing.name = name;
      editing.items = freeList.items.slice();
    } else {
      progress.myLists.push({ name: name, items: freeList.items.slice() });
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
    }
    save();
    freeList.items = [];
    freeList.editing = null;
    freeList.originalName = null;
    $('#nameList').classList.add('hidden');
    renderCurrentList();
    renderSavedLists();
    renderStars();
    var feedbackEl = $('#freeListFeedback');
    App.feedback.success(feedbackEl);
    feedbackEl.textContent = App.i18n.t(editing ? 'listUpdatedFeedback' : 'listSavedFeedback');
  }

  function renderSavedLists() {
    var el = $('#savedLists');
    el.innerHTML = '';
    if (progress.myLists.length === 0) return;

    var h3 = document.createElement('h3');
    h3.textContent = App.i18n.t('yourLists');
    el.appendChild(h3);

    progress.myLists.forEach(function (savedList, i) {
      var editingNow = freeList.editing === savedList;

      var wrap = document.createElement('div');
      wrap.className = 'saved-list' + (editingNow ? ' saved-list-editing' : '');

      var row = document.createElement('div');
      row.className = 'saved-list-row';

      var info = document.createElement('button');
      info.type = 'button';
      info.className = 'saved-list-info';
      info.setAttribute('aria-expanded', 'false');
      info.setAttribute('aria-label', App.i18n.t('ariaViewList').replace('{name}', savedList.name));
      var name = document.createElement('span');
      name.className = 'name';
      name.textContent = savedList.name;
      var count = document.createElement('span');
      count.className = 'count';
      count.textContent = App.i18n.t('itemsCount').replace('{n}', savedList.items.length);
      info.appendChild(name);
      info.appendChild(count);

      var cardActions = document.createElement('div');
      cardActions.className = 'saved-list-actions';
      var btnPractice = document.createElement('button');
      btnPractice.type = 'button';
      btnPractice.className = 'btn btn-start';
      btnPractice.textContent = App.i18n.t('btnPracticeList');
      btnPractice.setAttribute('aria-label', App.i18n.t('btnPracticeList') + ': ' + savedList.name);
      btnPractice.addEventListener('click', function () {
        openRoutine({
          id: 'lista-' + i,
          name: savedList.name,
          pictogram: '📝',
          steps: savedList.items.map(function (text) {
            return { pictogram: '✅', text: text };
          })
        });
      });
      var btnEdit = document.createElement('button');
      btnEdit.type = 'button';
      btnEdit.textContent = '✏️';
      btnEdit.disabled = editingNow;
      btnEdit.setAttribute('aria-label', App.i18n.t('ariaEditList').replace('{name}', savedList.name));
      btnEdit.addEventListener('click', function () { editList(savedList); });
      var btnErase = document.createElement('button');
      btnErase.type = 'button';
      btnErase.textContent = '🗑️';
      btnErase.disabled = editingNow;
      btnErase.setAttribute('aria-label', App.i18n.t('ariaDeleteList').replace('{name}', savedList.name));
      btnErase.addEventListener('click', function () {
        progress.myLists.splice(i, 1);
        save();
        renderSavedLists();
        var feedbackEl = $('#freeListFeedback');
        feedbackEl.className = 'feedback';
        feedbackEl.textContent = App.i18n.t('listDeletedFeedback');
      });
      cardActions.appendChild(btnPractice);
      cardActions.appendChild(btnEdit);
      cardActions.appendChild(btnErase);

      row.appendChild(info);
      row.appendChild(cardActions);
      wrap.appendChild(row);

      var itemsEl = document.createElement('ul');
      itemsEl.className = 'saved-list-items hidden';
      savedList.items.forEach(function (text) {
        var li = document.createElement('li');
        li.textContent = text;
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

  /* Events */
  $('#btnAnotherRoutine').addEventListener('click', renderMenu);
  predefinedTab.addEventListener('click', function () { renderMenu(); });
  ownTab.addEventListener('click', function () { showTab('propias'); });
  $('#btnCheck').addEventListener('click', checkOrder);
  $('#btnHintOrder').addEventListener('click', hintOrder);
  $('#btnMoveStepUp').addEventListener('click', function () { moveSlot(-1); });
  $('#btnMoveStepDown').addEventListener('click', function () { moveSlot(1); });
  $('#btnResolveOrder').addEventListener('click', resolveOrder);

  $('#btnAddItem').addEventListener('click', addItem);
  $('#inputNewItem').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); addItem(); }
  });
  $('#btnClearList').addEventListener('click', clearCurrentList);
  $('#btnCancelEdit').addEventListener('click', cancelEdit);
  $('#btnSaveList').addEventListener('click', showNameList);
  $('#btnConfirmSaveList').addEventListener('click', confirmSaveList);
  $('#inputListName').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); confirmSaveList(); }
  });

  $('#btnBack').addEventListener('click', function (e) {
    /* If we're inside a routine, go back to the routine menu */
    if (!routineScreen.classList.contains('hidden') ||
        !orderScreen.classList.contains('hidden') ||
        !freeListScreen.classList.contains('hidden')) {
      e.preventDefault();
      renderMenu();
    }
  });

  $('#inputNewItem').placeholder = App.i18n.t('placeholderInputItem');
  $('#inputNewItem').setAttribute('aria-label', App.i18n.t('ariaInputItem'));

  renderMenu();
})();
