/* ============================================================
   Routime — Phishing Alert (autonomy: digital safety)
   Simulator of emails and messages to practise how to
   detect phishing, suspicious links and dangerous
   attachments.
   A mistake is never punished: the danger is explained with advice
   and you select again. Each case ends with a safe action.
   Data in data.js. Shared modules in assets/js/.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'phishing-alert';
  var $ = App.utils.$;
  var $$ = App.utils.$$;
  var SCREENS = ['menuScreen', 'screenRules', 'screenChat'];
  var DELAY = App.utils.reducedMotion() ? 0 : 700;
  var DATOS = DATA[App.i18n.locale()] || DATA.es;
  /* Icon and label for each conversation type (the label lives in the strings). */
  var types = {
    correo: { icono: '📧', etiqueta: 'typeCorreo' },
    message: { icono: '💬', etiqueta: 'typeMessage' }
  };

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};

  /* Chat in progress */
  var scenario = null;
  var idx = 0;
  var attempts = 0;
  var afterAnswer = false; /* the next message follows a chosen answer */
  var lastSender = null;     /* who sent the last bubble (group chats show names) */
  var currentEmail = null;        /* email card being read; null when none is open */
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

  /* ---------- Normas ---------- */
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

  /* Text with web addresses: each address looks like a link (blue, underlined).
     It opens nothing: the whole activity is a simulation. */
  function writeText(el, text) {
    /* Not inside an email address (name@domain): those are not links. */
    var re = /(?<![@\w.-])(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:com|net|org|online|ly|gl|io|es|uk)\b(?:\/[^\s.,;:!?)]*)?/gi;
    var last = 0;
    var m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var link = document.createElement('span');
      link.className = 'link';
      link.textContent = m[0];
      el.appendChild(link);
      last = m.index + m[0].length;
    }
    if (last < text.length) el.appendChild(document.createTextNode(text.slice(last)));
  }

  /* ---------- Chat: burbujas ---------- */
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
    writeText(b, text);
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
      if (before) out.push({ type: 'contexto', text: before });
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
    if (step.type === 'contexto') {
      context(step.text);
      return;
    }
    messageParts(step.text).forEach(function (p) {
      if (p.type === 'contexto') context(p.text);
      else if (scenario.type === 'correo') emailMessage(p.text);
      else bubble('ellos', p.text, nextRemitente());
    });
  }

  /* Context note: labelled and boxed, so it never reads as a message. */
  function context(text) {
    lastSender = null;
    currentEmail = null;
    var row = document.createElement('div');
    row.className = 'note-context';
    var etiqueta = document.createElement('span');
    etiqueta.className = 'note-tag';
    etiqueta.textContent = App.i18n.t('labelContext');
    var body = document.createElement('span');
    writeText(body, text);
    row.appendChild(etiqueta);
    row.appendChild(body);
    $('#chatMessages').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- Email: one card per email ---------- */
  /* In an email, each message is part of one card: the sender and the subject
     fill its header; any other text is a paragraph of the body. */
  var RE_FROM = /^(De|From):\s*/i;
  var RE_SUBJECT = /^(Asunto|Subject):\s*/i;

  function emailPut(fila, value) {
    fila.lastChild.textContent = '';
    writeText(fila.lastChild, value);
    fila.hidden = false;
  }

  function emailRow(clase, etiqueta, value) {
    var f = document.createElement('p');
    f.className = 'mail-row ' + clase;
    var e = document.createElement('span');
    e.className = 'mail-tag';
    e.textContent = etiqueta;
    f.appendChild(e);
    f.appendChild(document.createElement('span'));
    f.hidden = true;
    if (value) emailPut(f, value);
    return f;
  }

  /* Opens the card of the email being read, or returns the one already open. */
  function emailOpen() {
    if (currentEmail) return currentEmail;
    var card = document.createElement('article');
    card.className = 'mail';
    var header = document.createElement('div');
    header.className = 'mail-header';
    var de = emailRow('from', App.i18n.t('correoDe'), scenario.contact);
    var subject = emailRow('subject', App.i18n.t('correoAsunto'), '');
    var body = document.createElement('div');
    body.className = 'mail-body';
    header.appendChild(de);
    header.appendChild(subject);
    card.appendChild(header);
    card.appendChild(body);
    $('#chatMessages').appendChild(card);
    currentEmail = { card: card, de: de, subject: subject, body: body };
    return currentEmail;
  }

  function emailMessage(text) {
    var c = emailOpen();
    if (RE_FROM.test(text)) {
      emailPut(c.de, text.replace(RE_FROM, ''));
    } else if (RE_SUBJECT.test(text)) {
      emailPut(c.subject, text.replace(RE_SUBJECT, ''));
    } else {
      var p = document.createElement('p');
      writeText(p, text);
      c.body.appendChild(p);
    }
    c.card.scrollIntoView({ block: 'nearest' });
  }

  /* Context separator: a dashed rule with a label, not a bubble. */
  function separator(text) {
    lastSender = null;
    currentEmail = null;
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

  /* ---------- Chat: steps engine ---------- */
  function openChat(esc) {
    /* Each menu card is a topic group with several variants
       (cases); ONE is played at random so the script is not memorized.
       The star (progress.completed) is still tracked per group. */
    var v = esc.variants[Math.floor(Math.random() * esc.variants.length)];
    scenario = { id: esc.id, contact: v.contact, type: v.type, steps: v.steps, rule: v.rule };
    idx = 0;
    afterAnswer = false;
    scenario.group = isGroup(v.contact);
    scenario.names = App.utils.shuffle(GROUP_NAMES).slice(0, 3);
    scenario.emisor = 0;
    currentEmail = null;
    lastSender = null;
    $('#chatAlias').textContent = v.contact;
    var type = types[v.type] || types.message;
    $('#chatAvatar').textContent = type.icono;
    $('#chatType').textContent = type.icono + ' ' + App.i18n.t(type.etiqueta);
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
    if (step.type === 'msg' || step.type === 'contexto') {
      /* An email arrives whole: no typing indicator, which is a chat thing. */
      var write = step.type === 'msg' && scenario.type !== 'correo' ? typingIndicator() : null;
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
      if (scenario.type === 'correo') {
        /* An email has no reply bubble: the chosen answer goes in a rule. */
        separator(App.i18n.t('separadorElegiste') + ': ' + op.text);
      } else {
        separator(App.i18n.t('separadorElegiste'));
        bubble('yo', op.text);
      }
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
      /* Socratic: the first mistake gets a hint; the second explains the danger. */
      $('#consejoText').textContent = attempts > 1
        ? (op.notice || op.hint || App.i18n.t('hint'))
        : (op.hint || op.notice || App.i18n.t('hint'));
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
    $('#notaSafe').textContent = App.i18n.t('safetyNote');
    $('#reglaFinal').classList.remove('hidden');
    App.feedback.celebrate(App.i18n.t('chatSuperado'));
  }

  /* ---------- Eventos ---------- */
  var btnBackOfRules = $('#btnBackDeRules');
  if (btnBackOfRules) btnBackOfRules.addEventListener('click', goMenu);
  var btnExitChat = $('#btnExitChat');
  if (btnExitChat) btnExitChat.addEventListener('click', goMenu);
  var btnBackToMenu = $('#btnBackToMenu');
  if (btnBackToMenu) btnBackToMenu.addEventListener('click', goMenu);

  /* ---------- Arranque ---------- */
  renderMenu();
})();
