/* ============================================================
   Routime — Alerta Phishing (autonomía: seguridad digital)
   Simulador de correos y mensajes para practicar cómo
   detectar phishing, enlaces sospechosos y archivos adjuntos
   peligrosos.
   El error nunca se castiga: se explica el peligro con un consejo
   y se vuelve a seleccionar. Cada caso termina con una acción
   segura.
   Datos en data.js. Módulos compartidos en assets/js/.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'phishing-alert';
  var $ = App.utils.$;
  var $$ = App.utils.$$;
  var SCREENS = ['menuScreen', 'screenRules', 'screenChat'];
  var DELAY = App.utils.reducedMotion() ? 0 : 700;
  var DATOS = DATA[App.i18n.locale()] || DATA.es;
  /* Icono y etiqueta de cada tipo de conversación (la etiqueta va en strings). */
  var types = {
    correo: { icono: '📧', etiqueta: 'typeCorreo' },
    message: { icono: '💬', etiqueta: 'typeMessage' }
  };

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};

  /* Chat en curso */
  var scenario = null;
  var idx = 0;
  var attempts = 0;
  var despuesDeAnswer = false; /* the next message follows a chosen answer */
  var ultimoRemitente = null;     /* who sent the last bubble (group chats show names) */
  var correoActual = null;        /* email card being read; null when none is open */
  var NOMBRES_GRUPO = ['Lucas', 'Marta', 'Dani', 'Sara', 'Hugo', 'Julia'];
  /* A group has several people writing; a chat with one person does not. */
  function esGroup(contacto) { return /(^|\s)(group|compañeros|chat de|friends|equipo)\b/i.test(contacto); }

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
    var rules = document.createElement('button');
    rules.type = 'button';
    rules.className = 'chat-card';
    rules.innerHTML =
      '<span class="pictogram" aria-hidden="true">📜</span>' +
      '<span class="name">' + App.i18n.t('rulesTitle') + '</span>' +
      '<span class="done"></span>';
    rules.addEventListener('click', function () {
      paintRules();
      showScreen('screenRules');
    });
    cont.appendChild(rules);
    DATOS.escenarios.forEach(function (esc) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chat-card';
      var done = progress.completed[esc.id] ? '⭐' : '';
      b.innerHTML =
        '<span class="pictogram" aria-hidden="true">' + esc.picto + '</span>' +
        '<span class="name">' + esc.title + '</span>' +
        '<span class="done">' + done + '</span>';
      b.addEventListener('click', function () { abrirChat(esc); });
      cont.appendChild(b);
    });
    renderStars();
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
    DATOS.normas.forEach(function (n) {
      var row = document.createElement('div');
      row.className = 'rule';
      var text = document.createElement('p');
      text.textContent = n.picto + ' ' + n.text;
      row.appendChild(text);
      cont.appendChild(row);
    });
  }

  /* Text with web addresses: each address looks like a link (blue, underlined).
     It opens nothing: the whole activity is a simulation. */
  function escribirText(el, text) {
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
  function burbuja(quien, text, remitente) {
    var row = document.createElement('div');
    row.className = 'bubble-row ' + (quien === 'ellos' ? 'them' : 'me');
    var columna = document.createElement('div');
    columna.className = 'bubble-column';
    if (quien === 'ellos' && scenario && scenario.group) {
      var inicio = remitente !== ultimoRemitente;
      var avatar = document.createElement('span');
      avatar.className = 'avatar-sender' + (inicio ? '' : ' empty');
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = inicio ? remitente.charAt(0) : '';
      row.appendChild(avatar);
      if (inicio) {
        var name = document.createElement('span');
        name.className = 'sender';
        name.textContent = remitente;
        columna.appendChild(name);
      }
    }
    var b = document.createElement('div');
    b.className = 'bubble ' + (quien === 'ellos' ? 'them' : 'me');
    escribirText(b, text);
    columna.appendChild(b);
    row.appendChild(columna);
    if (quien === 'yo') {
      var state = document.createElement('span');
      state.className = 'status-line';
      state.setAttribute('aria-hidden', 'true');
      state.textContent = '✓✓';
      columna.appendChild(state);
    }
    $('#chatMessages').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
    ultimoRemitente = quien === 'ellos' ? (remitente || null) : null;
  }

  /* Typing indicator: the other person is writing (a bubble with no text yet). */
  function indicadorEscribiendo() {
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
  function partesMessage(text) {
    var out = [];
    var re = /["“]([^"”]+)["”]/g;
    var last = 0;
    var m;
    while ((m = re.exec(text)) !== null) {
      var antes = text.slice(last, m.index).replace(/[\s:]+$/, '');
      if (antes) out.push({ type: 'contexto', text: antes });
      out.push({ type: 'ellos', text: m[1] });
      last = re.lastIndex;
    }
    if (last === 0) return [{ type: 'ellos', text: text }];
    var despues = text.slice(last).trim();
    if (despues) out.push({ type: 'ellos', text: despues });
    return out;
  }

  /* In a group, each message comes from the next member; never the same one twice in a row. */
  function nextRemitente() {
    if (!scenario.group) return scenario.contacto;
    var n = scenario.names.length;
    var name = scenario.names[scenario.emisor % n];
    scenario.emisor += 1;
    if (name === ultimoRemitente) {
      name = scenario.names[scenario.emisor % n];
      scenario.emisor += 1;
    }
    return name;
  }

  function mostrarMessage(step) {
    if (step.type === 'contexto') {
      context(step.text);
      return;
    }
    partesMessage(step.text).forEach(function (p) {
      if (p.type === 'contexto') context(p.text);
      else if (scenario.type === 'correo') correoMessage(p.text);
      else burbuja('ellos', p.text, nextRemitente());
    });
  }

  /* Context note: labelled and boxed, so it never reads as a message. */
  function context(text) {
    ultimoRemitente = null;
    correoActual = null;
    var row = document.createElement('div');
    row.className = 'note-context';
    var etiqueta = document.createElement('span');
    etiqueta.className = 'note-tag';
    etiqueta.textContent = App.i18n.t('labelContext');
    var body = document.createElement('span');
    escribirText(body, text);
    row.appendChild(etiqueta);
    row.appendChild(body);
    $('#chatMessages').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- Correo: una tarjeta por correo ---------- */
  /* In an email, each message is part of one card: the sender and the subject
     fill its header; any other text is a paragraph of the body. */
  var RE_DE = /^(De|From):\s*/i;
  var RE_ASUNTO = /^(Asunto|Subject):\s*/i;

  function correoPon(fila, value) {
    fila.lastChild.textContent = '';
    escribirText(fila.lastChild, value);
    fila.hidden = false;
  }

  function correoRow(clase, etiqueta, value) {
    var f = document.createElement('p');
    f.className = 'mail-row ' + clase;
    var e = document.createElement('span');
    e.className = 'mail-tag';
    e.textContent = etiqueta;
    f.appendChild(e);
    f.appendChild(document.createElement('span'));
    f.hidden = true;
    if (value) correoPon(f, value);
    return f;
  }

  /* Opens the card of the email being read, or returns the one already open. */
  function correoAbrir() {
    if (correoActual) return correoActual;
    var card = document.createElement('article');
    card.className = 'mail';
    var cabecera = document.createElement('div');
    cabecera.className = 'mail-header';
    var de = correoRow('from', App.i18n.t('correoDe'), scenario.contacto);
    var asunto = correoRow('subject', App.i18n.t('correoAsunto'), '');
    var body = document.createElement('div');
    body.className = 'mail-body';
    cabecera.appendChild(de);
    cabecera.appendChild(asunto);
    card.appendChild(cabecera);
    card.appendChild(body);
    $('#chatMessages').appendChild(card);
    correoActual = { card: card, de: de, asunto: asunto, body: body };
    return correoActual;
  }

  function correoMessage(text) {
    var c = correoAbrir();
    if (RE_DE.test(text)) {
      correoPon(c.de, text.replace(RE_DE, ''));
    } else if (RE_ASUNTO.test(text)) {
      correoPon(c.asunto, text.replace(RE_ASUNTO, ''));
    } else {
      var p = document.createElement('p');
      escribirText(p, text);
      c.body.appendChild(p);
    }
    c.card.scrollIntoView({ block: 'nearest' });
  }

  /* Context separator: a dashed rule with a label, not a bubble. */
  function separador(text) {
    ultimoRemitente = null;
    correoActual = null;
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

  /* ---------- Chat: motor de steps ---------- */
  function abrirChat(esc) {
    /* Each menu card is a topic group with several variants
       (cases); ONE is played at random so the script is not memorized.
       The star (progress.completed) is still tracked per group. */
    var v = esc.variantes[Math.floor(Math.random() * esc.variantes.length)];
    scenario = { id: esc.id, contacto: v.contacto, type: v.type, steps: v.steps, regla: v.regla };
    idx = 0;
    despuesDeAnswer = false;
    scenario.group = esGroup(v.contacto);
    scenario.names = App.utils.shuffle(NOMBRES_GRUPO).slice(0, 3);
    scenario.emisor = 0;
    correoActual = null;
    ultimoRemitente = null;
    $('#chatAlias').textContent = v.contacto;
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
  function esperarEntendido() {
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
      var write = step.type === 'msg' && scenario.type !== 'correo' ? indicadorEscribiendo() : null;
      setTimeout(function () {
        if (write) write.remove();
        if (!scenario) return;
        if (despuesDeAnswer) {
          separador(App.i18n.t('separadorDespues'));
          despuesDeAnswer = false;
        }
        mostrarMessage(step);
        esperarEntendido();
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
        separador(App.i18n.t('separadorElegiste') + ': ' + op.text);
      } else {
        separador(App.i18n.t('separadorElegiste'));
        burbuja('yo', op.text);
      }
      despuesDeAnswer = true;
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
      separador(step.confirmacion);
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
    $('#reglaText').textContent = esc.regla;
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
