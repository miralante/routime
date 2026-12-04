/* ============================================================
   Routime — Bullying Chat (autonomy: recognizing peer bullying
   and knowing how to react)
   Chat simulator to practice how to respond to bullying from people
   you know (insults, exclusion, rumors, photos, threats, pressure to
   join in on bothering someone else). A mistake is never punished:
   it's explained with advice and the person chooses again. Every
   chat ends by telling a trusted person.
   Data in data.js. Shared modules in assets/js/.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'chat-acoso';
  var $ = App.utils.$;
  var $$ = App.utils.$$;
  var SCREENS = ['menuScreen', 'screenRules', 'screenChat'];
  var DELAY = App.utils.reducedMotion() ? 0 : 700;
  var DATOS = DATA[App.i18n.locale()] || DATA.es;

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};

  /* Chat in progress */
  var scenario = null;
  var idx = 0;
  var attempts = 0;   /* Socratic counter per option (rule 12) */
  var afterAnswer = false; /* the next message follows a chosen answer */
  var lastSender = null;     /* who sent the last bubble (group chats show names) */
  var GROUP_NAMES = ['Lucas', 'Marta', 'Dani', 'Sara', 'Hugo', 'Julia'];
  /* A group has several people writing; a chat with one person does not. */
  function isGroup(contact) { return /(^|\s)(group|compañeros|chat de|friends|equipo)\b/i.test(contact); }

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return $('#stars'); }
  });
  var save = glue.save, renderStars = glue.paintStars;

  function showScreen(id) {
    App.utils.showOnly(SCREENS, id);
  }

  /* ---------- Menu ---------- */
  function renderMenu() {
    var cont = $('#listChats');
    cont.innerHTML = '';
    /* "My rules" is the first card, in place of a button below the list */
    var rulesValue = document.createElement('button');
    rulesValue.type = 'button';
    rulesValue.className = 'chat-card';
    rulesValue.innerHTML =
      '<span class="pictogram" aria-hidden="true">📜</span>' +
      '<span class="name">' + App.i18n.t('rulesTitle') + '</span>' +
      '<span class="done"></span>';
    rulesValue.addEventListener('click', function () {
      paintRules();
      showScreen('screenRules');
    });
    cont.appendChild(rulesValue);
    DATOS.scenarios.forEach(function (esc) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chat-card';
      var done = progress.completed[esc.id] ? '⭐' : '';
      b.innerHTML =
        '<span class="pictogram" aria-hidden="true">' + esc.pictogram + '</span>' +
        '<span class="name">' + esc.title + '</span>' +
        '<span class="done">' + done + '</span>';
      b.addEventListener('click', function () { openChat(esc); });
      cont.appendChild(b);
    });
    renderStars();
    paintChatProgress();
  }

  /* The bar counts the chats done, out of all the chats of the menu. */
  function paintChatProgress() {
    var total = DATOS.scenarios.length;
    var done = DATOS.scenarios.filter(function (esc) { return progress.completed[esc.id]; }).length;
    var fill = $('#progressFill');
    var text = $('#progressText');
    if (fill) fill.style.width = (total ? (done / total) * 100 : 0) + '%';
    if (text) text.textContent = done + ' / ' + total;
  }

  function goMenu() {
    scenario = null;
    renderMenu();
    showScreen('menuScreen');
  }

  /* ---------- Rules ---------- */
  function paintRules() {
    var cont = $('#listRules');
    cont.innerHTML = '';
    DATOS.rules.forEach(function (n) {
      var row = document.createElement('div');
      row.className = 'rule';
      var text = document.createElement('p');
      text.textContent = n.pictogram + ' ' + n.text;
      row.appendChild(text);
      cont.appendChild(row);
    });
  }

  /* ---------- Chat: bubbles ---------- */
  /* Chat bubble. In a group, the name and avatar show at the start of each run of messages from one person. */
  function bubble(who, text, sender) {
    var row = document.createElement('div');
    row.className = 'bubble-row ' + (who === 'ellos' ? 'them' : 'me');
    var columna = document.createElement('div');
    columna.className = 'bubble-column';
    if (who === 'ellos' && scenario && scenario.group) {
      var inicio = sender !== lastSender;
      var avatar = document.createElement('span');
      avatar.className = 'avatar-sender' + (inicio ? '' : ' empty');
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = inicio ? sender.charAt(0) : '';
      row.appendChild(avatar);
      if (inicio) {
        var name = document.createElement('span');
        name.className = 'sender';
        name.textContent = sender;
        columna.appendChild(name);
      }
    }
    var b = document.createElement('div');
    b.className = 'bubble ' + (who === 'ellos' ? 'them' : 'me');
    b.textContent = text;
    columna.appendChild(b);
    row.appendChild(columna);
    if (who === 'yo') {
      var state = document.createElement('span');
      state.className = 'status-line';
      state.setAttribute('aria-hidden', 'true');
      state.textContent = '✓✓';
      columna.appendChild(state);
    }
    $('#chatMessages').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
    lastSender = who === 'ellos' ? (sender || null) : null;
  }

  /* Typing indicator: the other person is writing (a bubble with no text yet). */
  function typingIndicator() {
    var row = document.createElement('div');
    row.className = 'bubble-row them';
    var b = document.createElement('div');
    b.className = 'bubble them typing';
    b.setAttribute('role', 'status');
    b.setAttribute('aria-label', App.i18n.t('escribiendo'));
    b.textContent = '…';
    row.appendChild(b);
    $('#chatMessages').appendChild(row);
    return row;
  }

  /* Quoted text is what the other person wrote (a bubble). Anything around the
     quotes is narration: it goes to a labelled context note, not to the chat. */
  function messageParts(text) {
    var out = [];
    var re = /["“]([^"”]+)["”]/g;
    var last = 0;
    var m;
    while ((m = re.exec(text)) !== null) {
      var before = text.slice(last, m.index).replace(/[\s:]+$/, '');
      if (before) out.push({ type: 'context', text: before });
      out.push({ type: 'ellos', text: m[1] });
      last = re.lastIndex;
    }
    if (last === 0) return [{ type: 'ellos', text: text }];
    var after = text.slice(last).trim();
    if (after) out.push({ type: 'ellos', text: after });
    return out;
  }

  /* In a group, each message comes from the next member; never the same one twice in a row. */
  function nextRemitente() {
    if (!scenario.group) return scenario.contact;
    var n = scenario.names.length;
    var name = scenario.names[scenario.emisor % n];
    scenario.emisor += 1;
    if (name === lastSender) {
      name = scenario.names[scenario.emisor % n];
      scenario.emisor += 1;
    }
    return name;
  }

  function showMessage(step) {
    if (step.type === 'context') {
      context(step.text);
      return;
    }
    messageParts(step.text).forEach(function (p) {
      if (p.type === 'context') context(p.text);
      else bubble('ellos', p.text, nextRemitente());
    });
  }

  /* Context note: labelled and boxed, so it never reads as a message. */
  function context(text) {
    lastSender = null;
    var row = document.createElement('div');
    row.className = 'note-context';
    var etiqueta = document.createElement('span');
    etiqueta.className = 'note-tag';
    etiqueta.textContent = App.i18n.t('labelContext');
    var body = document.createElement('span');
    body.textContent = text;
    row.appendChild(etiqueta);
    row.appendChild(body);
    $('#chatMessages').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
  }

  /* Context separator: a dashed rule with a label, not a bubble. */
  function separator(text) {
    lastSender = null;
    var row = document.createElement('div');
    row.className = 'separator-context';
    var label = document.createElement('span');
    label.className = 'separator-text';
    label.textContent = text;
    row.appendChild(label);
    $('#chatMessages').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
  }

  function clearZoneAnswer() {
    $('#chatOptions').innerHTML = '';
    $('#chatQuestion').classList.add('hidden');
    $('#consejo').classList.add('hidden');
    $('#consejoSafe').classList.add('hidden');
    var f = $('#feedback');
    f.textContent = '';
    f.className = 'feedback';
  }

  /* ---------- Chat: step engine ---------- */
  function openChat(esc) {
    /* Each menu card is a thematic group with several variants
       (cases); ONE is played at random so the script can't be
       memorized. The star (progress.completed) is still per group. */
    var v = esc.variants[Math.floor(Math.random() * esc.variants.length)];
    scenario = { id: esc.id, contact: v.contact, relacion: v.relacion, steps: v.steps, rule: v.rule };
    idx = 0;
    afterAnswer = false;
    scenario.group = isGroup(v.contact);
    scenario.names = App.utils.shuffle(GROUP_NAMES).slice(0, 3);
    scenario.emisor = 0;
    lastSender = null;
    $('#chatAlias').textContent = v.contact;
    $('#chatBadge').textContent = v.relacion;
    $('#chatMessages').innerHTML = '';
    $('#reglaFinal').classList.add('hidden');
    clearZoneAnswer();
    showScreen('screenChat');
    nextStep();
  }

  /* A message or context note stays on screen until «Entendido», so the person can read
     it before the next one arrives. The button sits in its own zone at the end of the log. */
  function waitGotIt() {
    var zone = document.createElement('div');
    zone.className = 'chat-got-it';
    $('#chatMessages').appendChild(zone);
    App.feedback.waitAck(zone, function () {
      zone.remove();
      nextStep();
    });
  }

  function nextStep() {
    if (!scenario) return;
    if (idx >= scenario.steps.length) {
      finishChat();
      return;
    }
    var step = scenario.steps[idx];
    idx += 1;
    if (step.type === 'msg' || step.type === 'context') {
      var write = step.type === 'msg' ? typingIndicator() : null;
      setTimeout(function () {
        if (write) write.remove();
        if (!scenario) return;
        if (afterAnswer) {
          separator(App.i18n.t('separadorDespues'));
          afterAnswer = false;
        }
        showMessage(step);
        waitGotIt();
      }, DELAY);
    } else if (step.type === 'eleccion') {
      paintChoice(step);
    } else if (step.type === 'accion') {
      paintAction(step);
    }
  }

  function paintChoice(step) {
    clearZoneAnswer();
    attempts = 0;
    $('#chatQuestion').classList.remove('hidden');
    var cont = $('#chatOptions');
    App.utils.shuffle(step.options).forEach(function (op) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-option';
      btn.textContent = op.text;
      btn.addEventListener('click', function () { answer(btn, op); });
      cont.appendChild(btn);
    });
  }

  function answer(btn, op) {
    if (op.safe) {
      App.feedback.markCorrect(btn, $$('#chatOptions .btn-option'));
      btn.classList.add('correct');
      App.feedback.success($('#feedback'));
      separator(App.i18n.t('separadorElegiste'));
      bubble('yo', op.text);
      afterAnswer = true;
      if (op.noticeSafe) {
        $('#consejoSafeText').textContent = op.noticeSafe;
        $('#consejoSafe').classList.remove('hidden');
      }
      /* The praise and the safety advice stay until «Entendido», so they can be read. */
      App.feedback.waitAck(op.noticeSafe ? $('#consejoSafe') : $('#feedback'), function () {
        clearZoneAnswer();
        nextStep();
      });
    } else {
      attempts += 1;
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage($('#feedback'));
      $('#consejoText').textContent = op.hint || op.notice || App.i18n.t('hint');
      $('#consejo').classList.remove('hidden');
      App.feedback.lockUntilAck($$('#chatOptions .btn-option'), $('#consejo'));
    }
  }

  function paintAction(step) {
    clearZoneAnswer();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-block';
    btn.textContent = step.text;
    btn.addEventListener('click', function () {
      btn.disabled = true;
      separator(step.confirmation);
      App.feedback.success($('#feedback'));
      App.feedback.waitAck($('#feedback'), function () {
        clearZoneAnswer();
        nextStep();
      });
    });
    $('#chatOptions').appendChild(btn);
    btn.focus();
  }

  function finishChat() {
    var esc = scenario;
    if (!progress.completed[esc.id]) {
      progress.completed[esc.id] = true;
      progress.stars += 1;
      if (App.feedback && App.feedback.star) App.feedback.star();
      save();
      renderStars();
    }
    $('#reglaText').textContent = esc.rule;
    $('#transfer').textContent = App.i18n.t('transfer');
    $('#reglaFinal').classList.remove('hidden');
    App.feedback.celebrate(App.i18n.t('chatSuperado'));
  }

  /* ---------- Events ---------- */
  $('#btnBackDeRules').addEventListener('click', goMenu);
  $('#btnExitChat').addEventListener('click', goMenu);
  $('#btnBackToMenu').addEventListener('click', goMenu);
  /* ---------- Startup ---------- */
  renderMenu();
})();

