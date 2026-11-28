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
  var SCREENS = ['menuScreen', 'pantallaNormas', 'pantallaChat'];
  var DELAY = App.utils.reducedMotion() ? 0 : 700;
  var DATOS = DATA[App.i18n.locale()] || DATA.es;
  /* Icono y etiqueta de cada tipo de conversación (la etiqueta va en strings). */
  var types = {
    correo: { icono: '📧', etiqueta: 'tipoCorreo' },
    mensaje: { icono: '💬', etiqueta: 'tipoMensaje' }
  };

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};

  /* Chat en curso */
  var scenario = null;
  var idx = 0;
  var attempts = 0;
  var despuesDeRespuesta = false; /* the next message follows a chosen answer */
  var ultimoRemitente = null;     /* who sent the last bubble (group chats show names) */
  var correoActual = null;        /* email card being read; null when none is open */
  var NOMBRES_GRUPO = ['Lucas', 'Marta', 'Dani', 'Sara', 'Hugo', 'Julia'];
  /* A group has several people writing; a chat with one person does not. */
  function esGrupo(contacto) { return /(^|\s)(grupo|compañeros|chat de|amigos|equipo)\b/i.test(contacto); }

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
    var cont = $('#listaChats');
    cont.innerHTML = '';
    /* "My rules" is the first card, in place of a button below the list */
    var rules = document.createElement('button');
    rules.type = 'button';
    rules.className = 'chat-card';
    rules.innerHTML =
      '<span class="pictogram" aria-hidden="true">📜</span>' +
      '<span class="name">' + App.i18n.t('normasTitulo') + '</span>' +
      '<span class="done"></span>';
    rules.addEventListener('click', function () {
      paintRules();
      showScreen('pantallaNormas');
    });
    cont.appendChild(rules);
    DATOS.escenarios.forEach(function (esc) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chat-card';
      var done = progress.completed[esc.id] ? '⭐' : '';
      b.innerHTML =
        '<span class="pictogram" aria-hidden="true">' + esc.picto + '</span>' +
        '<span class="name">' + esc.titulo + '</span>' +
        '<span class="done">' + done + '</span>';
      b.addEventListener('click', function () { abrirChat(esc); });
      cont.appendChild(b);
    });
    renderStars();
  }

  function irMenu() {
    scenario = null;
    renderMenu();
    showScreen('menuScreen');
  }

  /* ---------- Normas ---------- */
  function paintRules() {
    var cont = $('#listaNormas');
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
  function escribirTexto(el, text) {
    /* Not inside an email address (name@domain): those are not links. */
    var re = /(?<![@\w.-])(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:com|net|org|online|ly|gl|io|es|uk)\b(?:\/[^\s.,;:!?)]*)?/gi;
    var last = 0;
    var m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var enlace = document.createElement('span');
      enlace.className = 'link';
      enlace.textContent = m[0];
      el.appendChild(enlace);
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
    if (quien === 'ellos' && scenario && scenario.grupo) {
      var inicio = remitente !== ultimoRemitente;
      var avatar = document.createElement('span');
      avatar.className = 'avatar-sender' + (inicio ? '' : ' empty');
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = inicio ? remitente.charAt(0) : '';
      row.appendChild(avatar);
      if (inicio) {
        var nombre = document.createElement('span');
        nombre.className = 'sender';
        nombre.textContent = remitente;
        columna.appendChild(nombre);
      }
    }
    var b = document.createElement('div');
    b.className = 'bubble ' + (quien === 'ellos' ? 'them' : 'me');
    escribirTexto(b, text);
    columna.appendChild(b);
    row.appendChild(columna);
    if (quien === 'yo') {
      var estado = document.createElement('span');
      estado.className = 'status-line';
      estado.setAttribute('aria-hidden', 'true');
      estado.textContent = '✓✓';
      columna.appendChild(estado);
    }
    $('#chatMensajes').appendChild(row);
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
    $('#chatMensajes').appendChild(row);
    return row;
  }

  /* Quoted text is what the other person wrote (a bubble). Anything around the
     quotes is narration: it goes to a labelled context note, not to the chat. */
  function partesMensaje(text) {
    var out = [];
    var re = /["“]([^"”]+)["”]/g;
    var last = 0;
    var m;
    while ((m = re.exec(text)) !== null) {
      var antes = text.slice(last, m.index).replace(/[\s:]+$/, '');
      if (antes) out.push({ tipo: 'contexto', text: antes });
      out.push({ tipo: 'ellos', text: m[1] });
      last = re.lastIndex;
    }
    if (last === 0) return [{ tipo: 'ellos', text: text }];
    var despues = text.slice(last).trim();
    if (despues) out.push({ tipo: 'ellos', text: despues });
    return out;
  }

  /* In a group, each message comes from the next member; never the same one twice in a row. */
  function siguienteRemitente() {
    if (!scenario.grupo) return scenario.contacto;
    var n = scenario.nombres.length;
    var nombre = scenario.nombres[scenario.emisor % n];
    scenario.emisor += 1;
    if (nombre === ultimoRemitente) {
      nombre = scenario.nombres[scenario.emisor % n];
      scenario.emisor += 1;
    }
    return nombre;
  }

  function mostrarMensaje(step) {
    if (step.tipo === 'contexto') {
      contexto(step.text);
      return;
    }
    partesMensaje(step.text).forEach(function (p) {
      if (p.tipo === 'contexto') contexto(p.text);
      else if (scenario.tipo === 'correo') correoMensaje(p.text);
      else burbuja('ellos', p.text, siguienteRemitente());
    });
  }

  /* Context note: labelled and boxed, so it never reads as a message. */
  function contexto(text) {
    ultimoRemitente = null;
    correoActual = null;
    var row = document.createElement('div');
    row.className = 'note-context';
    var etiqueta = document.createElement('span');
    etiqueta.className = 'note-tag';
    etiqueta.textContent = App.i18n.t('etiquetaContexto');
    var cuerpo = document.createElement('span');
    escribirTexto(cuerpo, text);
    row.appendChild(etiqueta);
    row.appendChild(cuerpo);
    $('#chatMensajes').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- Correo: una tarjeta por correo ---------- */
  /* In an email, each message is part of one card: the sender and the subject
     fill its header; any other text is a paragraph of the body. */
  var RE_DE = /^(De|From):\s*/i;
  var RE_ASUNTO = /^(Asunto|Subject):\s*/i;

  function correoPon(fila, valor) {
    fila.lastChild.textContent = '';
    escribirTexto(fila.lastChild, valor);
    fila.hidden = false;
  }

  function correoFila(clase, etiqueta, valor) {
    var f = document.createElement('p');
    f.className = 'mail-row ' + clase;
    var e = document.createElement('span');
    e.className = 'mail-tag';
    e.textContent = etiqueta;
    f.appendChild(e);
    f.appendChild(document.createElement('span'));
    f.hidden = true;
    if (valor) correoPon(f, valor);
    return f;
  }

  /* Opens the card of the email being read, or returns the one already open. */
  function correoAbrir() {
    if (correoActual) return correoActual;
    var card = document.createElement('article');
    card.className = 'mail';
    var cabecera = document.createElement('div');
    cabecera.className = 'mail-header';
    var de = correoFila('from', App.i18n.t('correoDe'), scenario.contacto);
    var asunto = correoFila('subject', App.i18n.t('correoAsunto'), '');
    var cuerpo = document.createElement('div');
    cuerpo.className = 'mail-body';
    cabecera.appendChild(de);
    cabecera.appendChild(asunto);
    card.appendChild(cabecera);
    card.appendChild(cuerpo);
    $('#chatMensajes').appendChild(card);
    correoActual = { card: card, de: de, asunto: asunto, cuerpo: cuerpo };
    return correoActual;
  }

  function correoMensaje(text) {
    var c = correoAbrir();
    if (RE_DE.test(text)) {
      correoPon(c.de, text.replace(RE_DE, ''));
    } else if (RE_ASUNTO.test(text)) {
      correoPon(c.asunto, text.replace(RE_ASUNTO, ''));
    } else {
      var p = document.createElement('p');
      escribirTexto(p, text);
      c.cuerpo.appendChild(p);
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
    $('#chatMensajes').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
  }

  function clearZoneAnswer() {
    $('#chatOpciones').innerHTML = '';
    $('#chatPregunta').classList.add('hidden');
    $('#consejo').classList.add('hidden');
    $('#consejoSeguro').classList.add('hidden');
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
    scenario = { id: esc.id, contacto: v.contacto, tipo: v.tipo, steps: v.steps, regla: v.regla };
    idx = 0;
    despuesDeRespuesta = false;
    scenario.grupo = esGrupo(v.contacto);
    scenario.nombres = App.utils.shuffle(NOMBRES_GRUPO).slice(0, 3);
    scenario.emisor = 0;
    correoActual = null;
    ultimoRemitente = null;
    $('#chatAlias').textContent = v.contacto;
    var tipo = types[v.tipo] || types.mensaje;
    $('#chatAvatar').textContent = tipo.icono;
    $('#chatTipo').textContent = tipo.icono + ' ' + App.i18n.t(tipo.etiqueta);
    $('#chatMensajes').innerHTML = '';
    $('#reglaFinal').classList.add('hidden');
    clearZoneAnswer();
    showScreen('pantallaChat');
    nextStep();
  }

  /* A message or context note stays on screen until «Entendido», so the person can read
     it before the next one arrives. The button sits in its own zone at the end of the log. */
  function esperarEntendido() {
    var zona = document.createElement('div');
    zona.className = 'chat-got-it';
    $('#chatMensajes').appendChild(zona);
    App.feedback.waitAck(zona, function () {
      zona.remove();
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
    if (step.tipo === 'msg' || step.tipo === 'contexto') {
      /* An email arrives whole: no typing indicator, which is a chat thing. */
      var escribe = step.tipo === 'msg' && scenario.tipo !== 'correo' ? indicadorEscribiendo() : null;
      setTimeout(function () {
        if (escribe) escribe.remove();
        if (!scenario) return;
        if (despuesDeRespuesta) {
          separador(App.i18n.t('separadorDespues'));
          despuesDeRespuesta = false;
        }
        mostrarMensaje(step);
        esperarEntendido();
      }, DELAY);
    } else if (step.tipo === 'eleccion') {
      paintChoice(step);
    } else if (step.tipo === 'accion') {
      paintAction(step);
    }
  }

  function paintChoice(step) {
    clearZoneAnswer();
    attempts = 0;
    $('#chatPregunta').classList.remove('hidden');
    var cont = $('#chatOpciones');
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
    if (op.segura) {
      App.feedback.markCorrect(btn, $$('#chatOpciones .btn-option'));
      btn.classList.add('correct');
      App.feedback.success($('#feedback'));
      if (scenario.tipo === 'correo') {
        /* An email has no reply bubble: the chosen answer goes in a rule. */
        separador(App.i18n.t('separadorElegiste') + ': ' + op.text);
      } else {
        separador(App.i18n.t('separadorElegiste'));
        burbuja('yo', op.text);
      }
      despuesDeRespuesta = true;
      if (op.avisoSeguro) {
        $('#consejoSeguroTexto').textContent = op.avisoSeguro;
        $('#consejoSeguro').classList.remove('hidden');
      }
      /* The praise and the safety advice stay until «Entendido», so they can be read. */
      App.feedback.waitAck(op.avisoSeguro ? $('#consejoSeguro') : $('#feedback'), function () {
        clearZoneAnswer();
        nextStep();
      });
    } else {
      attempts += 1;
      btn.classList.add('encourage');
      btn.disabled = true;
      App.feedback.encourage($('#feedback'));
      /* Socratic: the first mistake gets a hint; the second explains the danger. */
      $('#consejoTexto').textContent = attempts > 1
        ? (op.aviso || op.pista || App.i18n.t('pista'))
        : (op.pista || op.aviso || App.i18n.t('pista'));
      $('#consejo').classList.remove('hidden');
      App.feedback.lockUntilAck($$('#chatOpciones .btn-option'), $('#consejo'));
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
    $('#chatOpciones').appendChild(btn);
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
    $('#reglaTexto').textContent = esc.regla;
    $('#notaSegura').textContent = App.i18n.t('safetyNote');
    $('#reglaFinal').classList.remove('hidden');
    App.feedback.celebrate(App.i18n.t('chatSuperado'));
  }

  /* ---------- Eventos ---------- */
  var btnBackOfRules = $('#btnVolverDeNormas');
  if (btnBackOfRules) btnBackOfRules.addEventListener('click', irMenu);
  var btnSalirChat = $('#btnSalirChat');
  if (btnSalirChat) btnSalirChat.addEventListener('click', irMenu);
  var btnBackToMenu = $('#btnBackToMenu');
  if (btnBackToMenu) btnBackToMenu.addEventListener('click', irMenu);

  /* ---------- Arranque ---------- */
  renderMenu();
})();
