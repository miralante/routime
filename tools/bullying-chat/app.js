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
  var SCREENS = ['menuScreen', 'pantallaNormas', 'pantallaChat'];
  var DELAY = App.utils.reducedMotion() ? 0 : 700;
  var DATOS = DATA[App.i18n.locale()] || DATA.es;

  /* Persistent progress */
  var progress = App.storage.getWithStars(TOOL_ID);
  if (!progress.completed) progress.completed = {};

  /* Chat in progress */
  var scenario = null;
  var idx = 0;
  var attempts = 0;   /* Socratic counter per option (rule 12) */
  var despuesDeRespuesta = false; /* the next message follows a chosen answer */
  var ultimoRemitente = null;     /* who sent the last bubble (group chats show names) */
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

  /* ---------- Rules ---------- */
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

  /* ---------- Chat: bubbles ---------- */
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
    b.textContent = text;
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
      else burbuja('ellos', p.text, siguienteRemitente());
    });
  }

  /* Context note: labelled and boxed, so it never reads as a message. */
  function contexto(text) {
    ultimoRemitente = null;
    var row = document.createElement('div');
    row.className = 'note-context';
    var etiqueta = document.createElement('span');
    etiqueta.className = 'note-tag';
    etiqueta.textContent = App.i18n.t('etiquetaContexto');
    var cuerpo = document.createElement('span');
    cuerpo.textContent = text;
    row.appendChild(etiqueta);
    row.appendChild(cuerpo);
    $('#chatMensajes').appendChild(row);
    row.scrollIntoView({ block: 'nearest' });
  }

  /* Context separator: a dashed rule with a label, not a bubble. */
  function separador(text) {
    ultimoRemitente = null;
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

  /* ---------- Chat: step engine ---------- */
  function abrirChat(esc) {
    /* Each menu card is a thematic group with several variants
       (cases); ONE is played at random so the script can't be
       memorized. The star (progress.completed) is still per group. */
    var v = esc.variantes[Math.floor(Math.random() * esc.variantes.length)];
    scenario = { id: esc.id, contacto: v.contacto, relacion: v.relacion, steps: v.steps, regla: v.regla };
    idx = 0;
    despuesDeRespuesta = false;
    scenario.grupo = esGrupo(v.contacto);
    scenario.nombres = App.utils.shuffle(NOMBRES_GRUPO).slice(0, 3);
    scenario.emisor = 0;
    ultimoRemitente = null;
    $('#chatAlias').textContent = v.contacto;
    $('#chatBadge').textContent = v.relacion;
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
      var escribe = step.tipo === 'msg' ? indicadorEscribiendo() : null;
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
      separador(App.i18n.t('separadorElegiste'));
      burbuja('yo', op.text);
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
      $('#consejoTexto').textContent = op.pista || op.aviso || App.i18n.t('pista');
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
    $('#transferencia').textContent = App.i18n.t('transferencia');
    $('#reglaFinal').classList.remove('hidden');
    App.feedback.celebrate(App.i18n.t('chatSuperado'));
  }

  /* ---------- Events ---------- */
  $('#btnVolverDeNormas').addEventListener('click', irMenu);
  $('#btnSalirChat').addEventListener('click', irMenu);
  $('#btnBackToMenu').addEventListener('click', irMenu);
  /* ---------- Startup ---------- */
  renderMenu();
})();

