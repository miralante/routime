/* Routime — Alerta Phishing (autonomy: digital safety).
   Emails and messages to practise how to detect phishing, suspicious links and dangerous
   attachments; every case ends with a safe action. The chat itself is
   assets/js/chat-activity.js; this file adds the email card and the links. Data in data.js. */
(function () {
  'use strict';
  var $ = App.utils.$;
  /* Icon and label for each conversation type (the label lives in the strings). */
  var types = {
    correo: { icono: '📧', etiqueta: 'typeCorreo' },
    message: { icono: '💬', etiqueta: 'typeMessage' }
  };
  var currentEmail = null;        /* email card being read; null when none is open */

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

  function emailRow(clase, tagText, value) {
    var f = document.createElement('p');
    f.className = 'mail-row ' + clase;
    var e = document.createElement('span');
    e.className = 'mail-tag';
    e.textContent = tagText;
    f.appendChild(e);
    f.appendChild(document.createElement('span'));
    f.hidden = true;
    if (value) emailPut(f, value);
    return f;
  }

  /* Opens the card of the email being read, or returns the one already open. */
  function emailOpen(contact) {
    if (currentEmail) return currentEmail;
    var card = document.createElement('article');
    card.className = 'mail';
    var header = document.createElement('div');
    header.className = 'mail-header';
    var de = emailRow('from', App.i18n.t('correoDe'), contact);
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

  function emailMessage(text, contact) {
    var c = emailOpen(contact);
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

  function isEmail(scenario) { return scenario.type === 'correo'; }

  App.chatActivity({
    toolId: 'phishing-alert',
    doneKey: 'core.roundComplete',
    writeText: writeText,
    isEmail: isEmail,
    startBlock: function () { currentEmail = null; },
    message: function (text, scenario) {
      if (!isEmail(scenario)) return false;
      emailMessage(text, scenario.contact);
      return true;
    },
    open: function (variant) {
      var type = types[variant.type] || types.message;
      $('#chatAvatar').textContent = type.icono;
      $('#chatType').textContent = type.icono + ' ' + App.i18n.t(type.etiqueta);
    },
    finish: function () { $('#notaSafe').textContent = App.i18n.t('safetyNote'); }
  });
})();
