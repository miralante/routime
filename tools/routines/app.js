/* ============================================================
   Routime — Mis Rutinas (secuenciación y autonomía)
   Rutinas diarias paso a paso. Cada paso se marca como "Hecho".
   El status se reinicia automáticamente cada día.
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
  var routinesList = $('#routinesList');
  var stepsList = $('#stepsList');
  var orderList = $('#orderList');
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

  /* Progreso persistente. Si la fecha guardada no es hoy, se reinicia. */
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
  /* Estado de la pantalla "Ordena la rutina". No se reinicia cada día:
     el progress de ordenación es aprendizaje a largo plazo. */
  if (!progress.order || typeof progress.order !== 'object') progress.order = {};
  /* attempts: { idRutina: number } - contador Socrático (1ª pista, 2ª solución). */

  /* Listas libres creadas por la persona. Contenido propio, no del
     catálogo: tampoco se reinicia cada día (igual que "orden"). */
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
     Organised by time-of-day sections (manana, comida, noche, salida).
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

  function renderMenu() {
    routineScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    orderScreen.classList.add('hidden');
    freeListScreen.classList.add('hidden');
    menuScreen.classList.remove('hidden');
    routinesList.innerHTML = '';

    /* Subsecciones por timeOfDay: "Pasos" (marcar paso a paso) y "Ordenar"
       (secuenciar la rutina). Cada timeOfDay tiene su propia lista de
       rutinas en cada subsección; así separamos "make la task" de
       "ordenar la task" sin mezclarlas en la misma tarjeta. */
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
      var picto = document.createElement('span');
      picto.className = 'pictogram';
      picto.setAttribute('aria-hidden', 'true');
      picto.textContent = routine.picto;
      media.appendChild(picto);

      var cardBody = document.createElement('div');
      cardBody.className = 'routine-card-body';

      var name = document.createElement('span');
      name.className = 'name';
      name.textContent = routine.name;
      cardBody.appendChild(name);

      /* En la subsección "Pasos" mostramos barra + status de avance.
         En "Ordenar" no aplica el contador de steps done; dejamos
         solo el botón para entrar al puzzle de secuenciación. */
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
        /* Sin contador numérico "X de Y steps" en las tarjetas del menú:
           la barra visual ya muestra el avance y se evita la presión. */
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

  /* Tarjeta de entrada a "Crea tu list": no viene del catálogo DATA,
     así que se construye aparte, con el mismo estilo visual de tarjeta. */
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
    description.className = 'instruction-text';
    description.textContent = App.i18n.t('freeListsDescription');
    section.appendChild(description);

    var grid = document.createElement('div');
    grid.className = 'cards-grid';

    var card = document.createElement('article');
    card.className = 'card routine-card';

    var media = document.createElement('div');
    media.className = 'routine-card-media';
    var picto = document.createElement('span');
    picto.className = 'pictogram';
    picto.setAttribute('aria-hidden', 'true');
    picto.textContent = '📝';
    media.appendChild(picto);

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

  /* ---- Vista de una rutina ---- */
  function openRoutine(routine) {
    currentRoutine = routine;
    menuScreen.classList.add('hidden');
    freeListScreen.classList.add('hidden');
    routineScreen.classList.remove('hidden');
    routineTitle.textContent = routine.picto + ' ' + routine.name;
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    renderSteps();
  }

  function renderSteps() {
    var done = doneOf(currentRoutine);
    var current = done.indexOf(false); /* primer paso pendiente */
    stepsList.innerHTML = '';

    currentRoutine.steps.forEach(function (step, i) {
      var li = document.createElement('li');
      li.className = 'step' +
        (done[i] ? ' done' : '') +
        (i === current ? ' current' : '');

      var picto = (typeof step.picto === 'string' && /^\.{1,2}\//.test(step.picto))
        ? '<img class="pictogram" src="' + step.picto + '" alt="" aria-hidden="true" loading="lazy" decoding="async">'
        : '<span class="pictogram" aria-hidden="true">' + step.picto + '</span>';
      var text = '<span class="text">' + escapeHtml(step.text) + '</span>';
      var doneBtn = '<button type="button" class="btn btn-done"' +
        (i === current ? '' : ' disabled') + '>' +
        App.i18n.t('btnDone') + '</button>';

      li.innerHTML = picto + text + (done[i] ? '<span class="check" aria-label="' + App.i18n.t('ariaStepDone') + '">✔</span>' : doneBtn);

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
    routineScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    $('#finalSummary').textContent = App.i18n.t('finalSummary').replace('{name}', currentRoutine.name);
    $('#transfer').textContent = App.i18n.t('transfer');
    App.feedback.celebrate(App.i18n.t('routineCompletedTitle'));
    renderStars();
  }

  /* ---- Pantalla "Ordena la rutina" ----
     Patrón "La house": dos columnas. Izquierda = "Tu order" (slots
     numerados 1..N que la persona va rellenando). Derecha = "Pasos"
     disponibles (los pictogramas mezclados que toca para colocar).
     Tocar un slot ocupado devuelve su paso a la column derecha.
     Una pareja de flechas ↑/↓ permite mover el slot selected
     a una posición contigua sin tener que devolver y recolocar.
     Patrón Socrático: 1.er error → pista (primer paso correct);
                        2.º error → "see solución".
     Reglas: nunca castigo (App.feedback.encourage), +1⭐ al acertar,
     progress persistente de orden (no se reinicia cada día). */
  var currentOrder = null;
  /* {
       rutina, attempts,
       slots: (number|null)[]   — índice de paso o null si está vacío
       disponibles: number[]    — índices aún sin colocar
       seleccionadoSlot: number|null
     } */

  function shuffle(arr) {
    /* Fisher-Yates, sin mutar el original. */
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
    orderTitle.textContent = App.i18n.t('orderTitle').replace('{name}', routine.picto + ' ' + routine.name);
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
        var picto = document.createElement('span');
        picto.className = 'slot-pictogram';
        picto.setAttribute('aria-hidden', 'true');
        picto.textContent = step.picto;
        li.appendChild(picto);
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
      p.textContent = step.picto;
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

  /* Arrastre unificado para ratón, dedo y lápiz. El clic sigue siendo la
     alternativa para teclado y para dispositivos que no soporten Pointer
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
    /* Progresión Socrática:
         0 errores → pista y resolver deshabilitados.
         1 error  → pista habilitada (un solo uso), resolver deshabilitado.
         2+ error → pista agotada, resolver habilitado. */
    btnHint.disabled = !(currentOrder.attempts >= 1 && !currentOrder.hintUsed);
    btnResolve.disabled = !(currentOrder.attempts >= 2);
    /* Si se ha usado "see solución", el comprobar no concede estrella. */
    btnCheck.disabled = currentOrder.solved;
  }

  function placeFromAvailable(stepId) {
    /* Busca el primer slot vacío y coloca ahí el paso. */
    var idx = currentOrder.slots.indexOf(null);
    if (idx === -1) return; /* No debería pasar: si no hay slots libres el paso está colocado. */
    currentOrder.slots[idx] = stepId;
    currentOrder.availableItems = currentOrder.availableItems.filter(function (x) { return x !== stepId; });
    currentOrder.selectedSlot = idx;
    currentOrder.hintSlot = -1;
    renderOrder();
  }

  function tapSlot(i) {
    var stepId = currentOrder.slots[i];
    if (stepId === null) return; /* Slot vacío: no hace nada (los steps van por la column derecha). */
    /* Slot ocupado: devuelve el paso a la column de disponibles. */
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
    /* Si el usuario ha pedido ver la solución, comprobar no concede
       estrella (es solo una revisión, no un logro propio). */
    if (currentOrder.solved) {
      orderFeedback.textContent = App.i18n.t('resolveOrder');
      return;
    }
    /* Solo se puede comprobar cuando todos los slots están llenos. */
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
      App.feedback.celebrate(App.i18n.t('orderCorrect'));
      renderStars();
    } else {
      currentOrder.attempts++;
      /* Si ya consumió la pista, se resetea para el próximo ciclo de help. */
      currentOrder.hintUsed = false;
      save();
      App.feedback.encourage(orderFeedback);
      /* Sin contador "X de Y steps inside su place": feedback cualitativo. */
      orderFeedback.textContent = App.i18n.t('orderIncorrect');
      updateSocraticButtons();
    }
  }

  function hintOrder() {
    /* Busca el primer slot mal colocado y lo marca visualmente.
       Si el slot 0 ya está bien, busca el primer índice cuyo paso
       correct NO esté ya en su sitio. Eso da una pista útil y
       evita decir "pon first X" cuando X ya está bien colocado. */
    var steps = currentOrder.routine.steps;
    var slotToMark = -1;
    for (var i = 0; i < currentOrder.slots.length; i++) {
      if (currentOrder.slots[i] !== i) { slotToMark = i; break; }
    }
    if (slotToMark === -1) {
      /* Todo está bien colocado: pista trivial, no se muestra. */
      orderFeedback.textContent = '';
      return;
    }
    currentOrder.hintSlot = slotToMark;
    currentOrder.hintUsed = true;
    orderFeedback.textContent = App.i18n.t('hintOrder')
      .replace('{position}', slotToMark + 1)
      .replace('{first}', steps[slotToMark].text);
    renderOrder();
    /* Quita el resaltado tras unos segundos para no condicionar el siguiente intento. */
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

  /* ---- Pantalla "Crea tu list" ----
     Patrón "Compositor" de piano-keys: la persona escribe elementos
     libres, forma un borrador, le pone name en un panel propio
     (nunca window.prompt: rompe Lectura Fácil/TTS) y lo guarda.
     Sin Socrático (pista/explicación): no hay "answer correct"
     que explicar, igual que el modo libre de piano-keys o builders.
     Gana 1⭐ cada lista guardada (regla: solo se suma, nunca se resta). */
  /* editando: referencia directa al objeto dentro de progress.myLists
     que se está modificando (null = creando una lista nueva). Guardar la
     referencia, no el índice, evita desincronizarse si otra lista se
     borra mientras se edita esta. */
  var freeList = { items: [], editing: null, originalName: null };

  function openFreeList() {
    freeList.items = [];
    freeList.editing = null;
    freeList.originalName = null;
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

  /* ---- Editar una lista guardada ----
     Carga sus elementos en el mismo editor que "Crea tu list": añadir,
     quitar y reordenar funcionan igual. Al save se actualiza la lista
     en lugar de crear una nueva y no se concede estrella extra (evita
     "cultivar" estrellas editando una y otra vez). */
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
          picto: '📝',
          steps: savedList.items.map(function (text) {
            return { picto: '✅', text: text };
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
