/* ============================================================
   Routime — Chat activity: the chat simulator that Chat Acoso, Chat Seguro
   and Alerta Phishing share.

   It paints the menu, the rules and the chat (messages, choices, advice and
   the closing rule), and keeps the progress. A mistake is never punished: it
   is explained and the person chooses again. The activity gives its data
   (DATA in data.js), its texts and, when it needs them, these functions:

   App.chatActivity({
     toolId:              the storage key,
     doneKey:             the key of the text of the celebration,
     open(variant):       paints what this activity adds to the chat header,
     finish():            paints what this activity adds to the closing rule,
     writeText(el, text): writes the text of a bubble or a note,
     isEmail(scenario):   true when the conversation is an email, not a chat,
     message(text, scenario): shows a message in its own way; true when it did,
     startBlock():        a new block starts, so nothing goes on from the last message
   })
   Styles: assets/css/chat-activity.css. Requires utils, i18n, storage,
   feedback and activity-glue.
   ============================================================ */
(function () {
  'use strict';

  window.App = window.App || {};

  window.App.chatActivity = function (host) {
    var $ = App.utils.$;
    var $$ = App.utils.$$;
    var SCREENS = ['menuScreen', 'screenRules', 'screenChat'];
    var DELAY = App.utils.reducedMotion() ? 0 : 700;
    var ITEMS = DATA[App.i18n.locale()] || DATA.es;

    /* Persistent progress */
    var progress = App.storage.getWithStars(host.toolId);
    if (!progress.completed) progress.completed = {};

    /* Chat in progress */
    var scenario = null;
    var idx = 0;
    var attempts = 0;   /* mistakes in the current question (rule 12) */
    var lastSender = null;     /* who sent the last bubble (group chats show names) */
    var GROUP_NAMES = ['Lucas', 'Marta', 'Dani', 'Sara', 'Hugo', 'Julia'];
    /* A group has several people writing; a chat with one person does not. */
    function isGroup(contact) { return /(^|\s)(grupo|group|compañeros|chat|amigos|friends|mates|equipo|team)(\s|$)/i.test(contact); }
    /* How a text is written in a bubble or a note: plain, unless the activity has its own way. */
    var writeText = host.writeText || function (el, text) { el.textContent = text; };

    var glue = App.activityGlue({
      toolId: host.toolId,
      progress: function () { return progress; },
      starsEl: function () { return $('#stars'); }
    });
    var save = glue.save, renderStars = glue.paintStars;

    function showScreen(id) {
      App.utils.showOnly(SCREENS, id);
    }

    function openRules() {
      paintRules();
      showScreen('screenRules');
    }

    /* ---------- Menu ---------- */
    /* «My rules» is the first card of the menu, unless the page has a button for it. */
    function rulesCard() {
      var card = App.buttons.create('chat-card');
      card.innerHTML =
        '<span class="pictogram" aria-hidden="true">📜</span>' +
        '<span class="name">' + App.i18n.t('rulesTitle') + '</span>' +
        '<span class="done"></span>';
      card.addEventListener('click', openRules);
      return card;
    }

    function renderMenu() {
      var cont = $('#listChats');
      cont.innerHTML = '';
      if (!$('#btnRules')) cont.appendChild(rulesCard());
      ITEMS.scenarios.forEach(function (esc) {
        var b = App.buttons.create('chat-card');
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
      var total = ITEMS.scenarios.length;
      var done = ITEMS.scenarios.filter(function (esc) { return progress.completed[esc.id]; }).length;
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
      ITEMS.rules.forEach(function (n) {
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
        var start = sender !== lastSender;
        var avatar = document.createElement('span');
        avatar.className = 'avatar-sender' + (start ? '' : ' empty');
        avatar.setAttribute('aria-hidden', 'true');
        avatar.textContent = start ? sender.charAt(0) : '';
        row.appendChild(avatar);
        if (start) {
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

    /* An email arrives whole and has no reply bubble: typing and answering are of a chat. */
    function isChat() { return !(host.isEmail && host.isEmail(scenario)); }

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
        else if (!(host.message && host.message(p.text, scenario))) bubble('ellos', p.text, nextRemitente());
      });
    }

    /* A note or a system line ends the run of messages: the next one shows who writes it again. */
    function startBlock() {
      lastSender = null;
      if (host.startBlock) host.startBlock();
    }

    /* Context note: labelled and boxed, so it never reads as a message. */
    function context(text) {
      startBlock();
      var row = document.createElement('div');
      row.className = 'note-context';
      var tagText = document.createElement('span');
      tagText.className = 'note-tag';
      tagText.textContent = App.i18n.t('labelContext');
      var body = document.createElement('span');
      writeText(body, text);
      row.appendChild(tagText);
      row.appendChild(body);
      $('#chatMessages').appendChild(row);
      row.scrollIntoView({ block: 'nearest' });
    }

    /* System line of the chat, as a real chat shows a block or a closed chat: centred, not a bubble. */
    function systemNotice(text) {
      startBlock();
      var row = document.createElement('div');
      row.className = 'chat-system';
      row.setAttribute('role', 'status');
      row.textContent = text;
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
      scenario = { id: esc.id, contact: v.contact, type: v.type, steps: v.steps, rule: v.rule };
      idx = 0;
      scenario.group = isGroup(v.contact);
      scenario.names = App.utils.shuffle(GROUP_NAMES).slice(0, 3);
      scenario.emisor = 0;
      startBlock();
      $('#chatAlias').textContent = v.contact;
      if (host.open) host.open(v);
      $('#chatMessages').innerHTML = '';
      $('#reglaFinal').classList.add('hidden');
      clearZoneAnswer();
      showScreen('screenChat');
      nextStep();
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
        var write = step.type === 'msg' && isChat() ? typingIndicator() : null;
        setTimeout(function () {
          if (write) write.remove();
          if (!scenario) return;
          showMessage(step);
          nextStep();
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
        var btn = App.buttons.create('btn-option');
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
        if (isChat()) bubble('yo', op.text);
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
      var btn = App.buttons.create('btn btn-block');
      btn.textContent = step.text;
      btn.addEventListener('click', function () {
        btn.disabled = true;
        systemNotice(step.confirmation);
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
      if (host.finish) host.finish();
      $('#reglaFinal').classList.remove('hidden');
      App.feedback.celebrate(App.i18n.t(host.doneKey));
    }

    /* ---------- Events ---------- */
    if ($('#btnRules')) $('#btnRules').addEventListener('click', openRules);
    $('#btnBackDeRules').addEventListener('click', goMenu);
    $('#btnExitChat').addEventListener('click', goMenu);
    $('#btnBackToMenu').addEventListener('click', goMenu);
    /* ---------- Startup ---------- */
    renderMenu();
  };
})();
