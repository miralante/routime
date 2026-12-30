/* ==========================================================================
   Piano Keys — Logic
   A virtual piano played with the computer keyboard or by tapping
   the keys on screen (they are real buttons, not decorative).
   Uses the Web Audio API to generate piano sounds.
   Musical data in data.js, texts in strings.js.
   ========================================================================== */
(function () {
  'use strict';

  var $ = App.utils.$;
  var $$ = App.utils.$$;
  var SLUG = 'piano-teclas';

  /* Maps the id of each melody/song in data.js to its text key
     in strings.js (the names don't live in data.js: they're language content). */
  var MELODY_KEYS = {
    ascendente: 'melodiaAscendente', descendente: 'melodiaDescendente',
    doremi: 'melodiaDoReMy', arcoiris: 'melodiaArcoiris', ondina: 'melodiaOndina'
  };
  var SONG_KEYS = {
    cumpleanos: 'cancionCumpleanos', estrellita: 'cancionEstrellita',
    himnoalegria: 'cancionHimnoalegria', verde: 'cancionVerde'
  };
  var DIFFICULTY_KEYS = { facil: 'difficultyFacil', media: 'difficultyMedia' };

  /* ---------- State and persistence ---------- */
  var state = App.storage.get(SLUG);
  state.name = typeof state.name === 'string' ? state.name : '';
  state.stars = state.stars || 0;
  state.completed = state.completed || {};
  state.canciones = state.canciones || [];
  state.grabacion = state.grabacion || [];
  state.grabando = false;
  state.octava = typeof state.octava === 'number' ? state.octava : 0; /* -1..1 */

  var glue = App.activityGlue({
    toolId: SLUG,
    progress: function () { return state; }
  });
  var save = glue.save;

  /* ---------- Audio: Web Audio API ---------- */
  var audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Musical notes with frequencies in Hz (central octave)
  var NOTES = {
    'C': 261.63, 'C#': 277.18, 'D': 293.66, 'D#': 311.13,
    'E': 329.63, 'F': 349.23, 'F#': 369.99, 'G': 392.00,
    'G#': 415.30, 'A': 440.00, 'A#': 466.16, 'B': 493.88
  };

  // Mapping of keyboard keys to notes
  var KEY_NOTES = {
    'a': 'C', 'w': 'C#', 's': 'D', 'e': 'D#', 'd': 'E',
    'f': 'F', 't': 'F#', 'g': 'G', 'y': 'G#', 'h': 'A',
    'u': 'A#', 'j': 'B'
  };

  function frequencyOf(nota) {
    var freq = NOTES[nota];
    if (!freq) return null;
    return freq * Math.pow(2, state.octava);
  }

  function tapNote(nota, duracion) {
    initAudio();
    var freq = frequencyOf(nota);
    if (!freq) return;

    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    var now = audioCtx.currentTime;

    // Piano sound: combination of waves
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Envolvente ADSR simplificada
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.5, now + 0.02); // Attack
    gain.gain.exponentialRampToValueAtTime(0.3, now + 0.1); // Decay
    gain.gain.exponentialRampToValueAtTime(0.001, now + (duracion || 0.5)); // Release

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + (duracion || 0.5));
  }

  function playMelody(sequenceValue, callback) {
    var i = 0;
    function next() {
      if (i >= sequenceValue.length) {
        if (callback) callback();
        return;
      }
      var item = sequenceValue[i];
      tapNote(item.nota, item.duracion || 0.4);
      lightKey(item.nota, 300);
      i++;
      setTimeout(next, 500);
    }
    next();
  }

  function lightKey(nota, duracion) {
    $$('[data-note="' + nota + '"]').forEach(function (el) {
      el.classList.add('active');
      setTimeout(function () { el.classList.remove('active'); }, duracion || 400);
    });
  }

  /* ---------- Visual feedback ---------- */
  /* Pre-existing bug: received the id without '#' and $(id) (querySelector)
     never found the element, silently throwing an exception every time
     it was called (recording, Simon, follow melody, songs, composer
     never showed their feedback message). Found by testing the
     real tool with Playwright, not by reading the code. */
  function showFeedback(id, text, type) {
    var el = $('#' + id);
    el.textContent = text;
    el.className = 'feedback ' + (type || '');
  }

  function createParticles() {
    var container = $('#particles');
    var colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#2ecc71'];
    for (var i = 0; i < 30; i++) {
      var p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDelay = Math.random() * 2 + 's';
      container.appendChild(p);
    }
    setTimeout(function () { container.innerHTML = ''; }, 4000);
  }

  /* ---------- Pantallas ---------- */
  var SCREEN_IDS = {
    screenName: 'nameScreen', menuScreen: 'menuScreen', screenFree: 'freeScreen',
    screenFollow: 'followScreen', screenSimon: 'simonScreen',
    screenSongs: 'songsScreen', screenComposer: 'composerScreen'
  };
  var SCREENS = Object.keys(SCREEN_IDS).map(function (key) { return SCREEN_IDS[key]; });

  function screenElement(id) {
    return document.getElementById(SCREEN_IDS[id] || id);
  }

  function showScreen(id) {
    var target = SCREEN_IDS[id] || id;
    SCREENS.forEach(function (p) {
      var el = document.getElementById(p);
      if (el) el.classList.toggle('hidden', p !== target);
    });
  }

  function goMenu() {
    renderMenu();
    showScreen('menuScreen');
  }

  function goName() {
    $('#inputName').value = state.name;
    $('#noticeName').textContent = '';
    showScreen('screenName');
    $('#inputName').focus();
  }

  function nice(name) {
    return name ? name.charAt(0).toUpperCase() + name.slice(1) : '';
  }

  function renderMenu() {
    $('#saludo').textContent = '';
    $$('.card-tile-mode').forEach(function (t) {
      var m = t.dataset.mode;
      var badge = t.querySelector('.done');
      badge.textContent = state.completed[m] ? '⭐' : '';
    });
    updateStars();
  }

  /* One star for a finished game or melody. With firstOnly (a song only listened to) just the first time. */
  function reward(keyName, firstOnly) {
    if (firstOnly && state.completed[keyName]) return;
    state.completed[keyName] = true;
    state.stars += 1;
    save();
    updateStars();
    createParticles();
  }

  function updateStars() {
    $('#stars').textContent = '';
  }

  /* ---------- Free mode ---------- */
  function goFree() {
    showScreen('screenFree');
    $('#btnExitFree').onclick = goMenu;
    $('#instructionFree').textContent = '';
    state.sequenceActual = [];
    updateSequenceFree();
    updateRecordButton();
  }

  function updateSequenceFree() {
    var el = $('#notaActual');
    if (state.sequenceActual && state.sequenceActual.length > 0) {
      var ult = state.sequenceActual[state.sequenceActual.length - 1];
      el.textContent = ult.nota;
    } else {
      el.textContent = '🎹';
    }
  }

  function noteKey(key) {
    var nota = KEY_NOTES[key.toLowerCase()];
    if (nota) {
      tapNote(nota, 0.5);
      lightKey(nota);

      if (state.grabando) {
        state.grabacion.push({ nota: nota, tecla: key });
      }

      // Only in free mode do we show the note
      if (!screenElement('screenFree').classList.contains('hidden')) {
        state.sequenceActual = state.sequenceActual || [];
        state.sequenceActual.push({ nota: nota });
        updateSequenceFree();
      }
    }
  }

  /* ---------- Octava ---------- */
  $('#btnOctavaMore').addEventListener('click', function () {
    if (state.octava >= 1) {
      if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(App.i18n.t('octavaMaxima'));
      return;
    }
    state.octava += 1;
    save();
    if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(App.i18n.t('octavaMoreTts'));
  });

  $('#btnOctavaLess').addEventListener('click', function () {
    if (state.octava <= -1) {
      if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(App.i18n.t('octavaMinima'));
      return;
    }
    state.octava -= 1;
    save();
    if (App.tts && App.tts.enabled && App.tts.speak) App.tts.speak(App.i18n.t('octavaLessTts'));
  });

  /* ---------- Recording ---------- */
  function updateRecordButton() {
    var btnPlayRecording = $('#btnReproducirGrabacion');
    btnPlayRecording.classList.toggle('hidden', state.grabacion.length === 0 || state.grabando);
  }

  $('#btnGrabando').addEventListener('click', function () {
    state.grabando = !state.grabando;
    this.classList.toggle('recording', state.grabando);
    this.textContent = App.i18n.t(state.grabando ? 'parar' : 'grabando');
    if (state.grabando) {
      state.grabacion = [];
      $('#btnReproducirGrabacion').classList.add('hidden');
      showFeedback('feedbackFree', App.i18n.t('grabandoNotice'), 'success');
    } else {
      showFeedback('feedbackFree',
        state.grabacion.length > 0
          ? App.i18n.t('grabadoNotice', { n: state.grabacion.length })
          : App.i18n.t('noTocado'), '');
      updateRecordButton();
    }
  });

  $('#btnReproducirGrabacion').addEventListener('click', function () {
    var seq = state.grabacion.map(function (n) { return { nota: n.nota, duracion: 0.4 }; });
    playMelody(seq);
  });

  /* ---------- Simon says ---------- */
  var simon = { sequence: [], level: 1, puntos: 0, turnPlayer: false, idxPlayer: 0 };

  function goSimon() {
    showScreen('screenSimon');
    simon.sequence = [];
    simon.level = 1;
    simon.puntos = 0;
    updateSimonUI();
    setTimeout(startSimon, 1000);
  }

  function updateSimonUI() {
    $('#levelSimon').textContent = '';
    $('#puntosSimon').textContent = '';
  }

  function startSimon() {
    var notas = ['C', 'E', 'G', 'B'];
    simon.sequence.push(notas[Math.floor(Math.random() * notas.length)]);
    showFeedback('feedbackSimon', App.i18n.t('observaSequence'), '');
    playSimon();
  }

  function playSimon() {
    var i = 0;
    function next() {
      if (i >= simon.sequence.length) {
        simon.turnPlayer = false;
        simon.idxPlayer = 0;
        showFeedback('feedbackSimon', App.i18n.t('yourTurn'), '');
        simon.turnPlayer = true;
        return;
      }
      var nota = simon.sequence[i];
      tapNote(nota, 0.3);
      var el = document.querySelector('.simon-key[data-note="' + nota + '"]');
      if (el) {
        el.classList.add('lit');
        setTimeout(function () { el.classList.remove('lit'); }, 400);
      }
      i++;
      setTimeout(next, 600);
    }
    setTimeout(next, 500);
  }

  function clickSimon(nota) {
    if (!simon.turnPlayer) return;

    tapNote(nota, 0.3);
    var el = document.querySelector('.simon-key[data-note="' + nota + '"]');
    if (el) {
      el.classList.add('lit');
      setTimeout(function () { el.classList.remove('lit'); }, 300);
    }

    if (nota === simon.sequence[simon.idxPlayer]) {
      simon.idxPlayer++;
      simon.puntos += 10;
      updateSimonUI();

      if (simon.idxPlayer >= simon.sequence.length) {
        simon.turnPlayer = false;
        simon.level++;
        showFeedback('feedbackSimon', App.i18n.t('correct'), 'success');
        createParticles();

        /* The praise stays until «Entendido»; then the next sequence starts. */
        App.feedback.waitAck($('#feedbackSimon'), function () {
          simon.sequence.push(['C', 'E', 'G', 'B'][Math.floor(Math.random() * 4)]);
          showFeedback('feedbackSimon', App.i18n.t('observaNext'), '');
          playSimon();
          updateSimonUI();
        });
      }
    } else {
      simon.turnPlayer = false;
      showFeedback('feedbackSimon', App.i18n.t('finGame', { n: simon.puntos }), 'encourage');
      if (window.App && App.feedback && App.feedback.encourage) {
        App.feedback.encourage(document.getElementById('feedbackSimon'));
      }

      if (simon.level > 1) {
        reward('simon');
      }
    }
  }

  $('#simonBoard').addEventListener('click', function (e) {
    var key = e.target.closest('.simon-key');
    if (key) {
      clickSimon(key.dataset.note);
    }
  });

  $('#btnExitSimon').addEventListener('click', goMenu);

  /* ---------- Follow the melody ---------- */
  var seguir = { melody: null, idx: 0, esperando: true };

  function goFollow() {
    showScreen('screenFollow');
    var list = DATA.melodiesFollow;
    seguir.melody = list[Math.floor(Math.random() * list.length)];
    seguir.idx = 0;
    seguir.esperando = true;
    var nameMelody = App.i18n.t(MELODY_KEYS[seguir.melody.id]);
    $('#instructionSeguir').textContent = '';
    showFeedback('feedbackSeguir', '', '');
    renderProgressFollow();
  }

  function renderProgressFollow() {
    var el = $('#progressGame');
    el.innerHTML = '';
    seguir.melody.sequence.forEach(function (_, i) {
      var dot = document.createElement('div');
      dot.className = 'progress-dot' + (i < seguir.idx ? ' done' : (i === seguir.idx && seguir.esperando ? ' current' : ''));
      el.appendChild(dot);
    });
  }

  $('#btnReproducir').addEventListener('click', function () {
    var seq = seguir.melody.sequence.map(function (n) { return { nota: n, duracion: 0.4 }; });
    playMelody(seq, function () {
      showFeedback('feedbackSeguir', App.i18n.t('nowRepitela'), '');
      seguir.esperando = true;
    });
  });

  $('#btnExitSeguir').addEventListener('click', goMenu);

  /* ---------- Canciones ---------- */
  function goSongs() {
    showScreen('screenSongs');
    var cont = $('#listCanciones');
    cont.innerHTML = '';
    DATA.canciones.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-song';
      var icono = document.createElement('span');
      icono.className = 'icon';
      icono.setAttribute('aria-hidden', 'true');
      icono.textContent = state.completed[c.id] ? '✅' : '🎹';
      var title = document.createElement('span');
      title.className = 'title';
      title.textContent = App.i18n.t(SONG_KEYS[c.id]);
      var difficulty = document.createElement('span');
      difficulty.className = 'difficulty';
      difficulty.textContent = App.i18n.t(DIFFICULTY_KEYS[c.difficulty]);
      btn.appendChild(icono);
      btn.appendChild(title);
      btn.appendChild(difficulty);
      btn.addEventListener('click', function () { playSong(c); });
      cont.appendChild(btn);
    });
  }

  function playSong(song) {
    showScreen('screenFree');
    $('#btnExitFree').onclick = goSongs;
    var nameSong = App.i18n.t(SONG_KEYS[song.id]);
    $('#instructionFree').textContent = '';

    // Play the song
    var seq = song.sequence.map(function (n) { return { nota: n, duracion: 0.35 }; });
    showFeedback('feedbackFree', App.i18n.t('escuchando'), '');
    playMelody(seq, function () {
      showFeedback('feedbackFree', App.i18n.t('nowYourRepite'), 'success');
      reward(song.id, true);
    });
  }

  $('#btnExitCanciones').addEventListener('click', goMenu);

  /* ---------- Compositor ---------- */
  var compositor = { sequence: [] };

  function goComposer() {
    showScreen('screenComposer');
    compositor.sequence = [];
    $('#nombrarCancion').classList.add('hidden');
    renderComposer();
    renderSavedSongs();
  }

  function renderComposer() {
    var el = $('#sequenceCompositor');
    el.innerHTML = '';
    if (compositor.sequence.length === 0) {
      var p = document.createElement('p');
      p.className = 'placeholder-text';
      p.textContent = App.i18n.t('placeholderEmpty');
      el.appendChild(p);
    } else {
      compositor.sequence.forEach(function (item) {
        var div = document.createElement('div');
        div.className = 'note-secondary';
        var name = document.createElement('span');
        name.className = 'name';
        name.textContent = item.nota;
        var tecla = document.createElement('span');
        tecla.className = 'key';
        tecla.textContent = item.tecla;
        div.appendChild(name);
        div.appendChild(tecla);
        el.appendChild(div);
      });
    }
  }

  function renderSavedSongs() {
    var el = $('#cancionesGuardadas');
    el.innerHTML = '';
    if (state.canciones.length === 0) return;

    var h3 = document.createElement('h3');
    h3.textContent = App.i18n.t('tusCanciones');
    el.appendChild(h3);

    state.canciones.forEach(function (c, i) {
      var div = document.createElement('div');
      div.className = 'song-saved';

      var name = document.createElement('span');
      name.className = 'name';
      name.textContent = c.name + ' ' + App.i18n.t('notasCount', { n: c.notas.length });

      var actions = document.createElement('div');
      actions.className = 'actions';
      var btnPlay = document.createElement('button');
      btnPlay.type = 'button';
      btnPlay.textContent = '▶️';
      btnPlay.dataset.action = 'play';
      btnPlay.dataset.idx = String(i);
      btnPlay.setAttribute('aria-label', App.i18n.t('reproducirCompBtn'));
      var btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.textContent = '🗑️';
      btnDel.dataset.action = 'borrar';
      btnDel.dataset.idx = String(i);
      btnDel.setAttribute('aria-label', App.i18n.t('deleteCompBtn'));

      actions.appendChild(btnPlay);
      actions.appendChild(btnDel);
      div.appendChild(name);
      div.appendChild(actions);
      el.appendChild(div);
    });
  }

  $('#cancionesGuardadas').addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-action]');
    if (!btn) return;
    var idx = Number(btn.dataset.idx);
    var c = state.canciones[idx];
    if (!c) return;
    if (btn.dataset.action === 'play') {
      var seq = c.notas.map(function (n) { return { nota: n, duracion: 0.35 }; });
      playMelody(seq);
    } else if (btn.dataset.action === 'borrar') {
      state.canciones.splice(idx, 1);
      save();
      renderSavedSongs();
      showFeedback('feedbackComp', App.i18n.t('cancionBorrada'), '');
    }
  });

  $('#btnReproducirComp').addEventListener('click', function () {
    if (compositor.sequence.length === 0) {
      showFeedback('feedbackComp', App.i18n.t('tocaNotasFirst'), 'encourage');
      return;
    }
    var seq = compositor.sequence.map(function (n) { return { nota: n.nota, duracion: 0.35 }; });
    playMelody(seq, function () {
      showFeedback('feedbackComp', App.i18n.t('bonitaMelodia'), 'success');
    });
  });

  $('#btnDeleteComp').addEventListener('click', function () {
    compositor.sequence = [];
    renderComposer();
    showFeedback('feedbackComp', App.i18n.t('borrado'), '');
  });

  /* Save song: own on-screen input instead of native prompt()
     (no audio, no Easy Read, breaks the app's whole style). */
  $('#btnSaveComp').addEventListener('click', function () {
    if (compositor.sequence.length === 0) {
      showFeedback('feedbackComp', App.i18n.t('tocaNotasFirst'), 'encourage');
      return;
    }
    var input = $('#inputNameCancion');
    input.value = App.i18n.t('promptNameDefault');
    $('#nombrarCancion').classList.remove('hidden');
    input.focus();
    input.select();
  });

  $('#btnConfirmarSave').addEventListener('click', function () {
    var name = $('#inputNameCancion').value.trim().slice(0, 30) || App.i18n.t('promptNameDefault');
    state.canciones.push({
      name: name,
      notas: compositor.sequence.map(function (n) { return n.nota; })
    });
    save();
    compositor.sequence = [];
    $('#nombrarCancion').classList.add('hidden');
    renderComposer();
    renderSavedSongs();
    showFeedback('feedbackComp', App.i18n.t('cancionSaved'), 'success');
    createParticles();
  });

  $('#btnCancelarSave').addEventListener('click', function () {
    $('#nombrarCancion').classList.add('hidden');
  });

  $('#inputNameCancion').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); $('#btnConfirmarSave').click(); }
    else if (e.key === 'Escape') { $('#btnCancelarSave').click(); }
  });

  $('#btnExitCompositor').addEventListener('click', goMenu);

  /* ---------- Physical keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.repeat) return;

    initAudio();
    var key = e.key.toLowerCase();

    // If we're in the composer, add a note
    if (!screenElement('screenComposer').classList.contains('hidden')) {
      var nota = KEY_NOTES[key];
      if (nota) {
        tapNote(nota, 0.5);
        compositor.sequence.push({ nota: nota, tecla: key.toUpperCase() });
        renderComposer();
        return;
      }
    }

    // Simon - using the ASDF keys
    if (!screenElement('screenSimon').classList.contains('hidden')) {
      var mapSimon = { 'a': 'C', 's': 'E', 'd': 'G', 'f': 'B' };
      if (mapSimon[key]) {
        clickSimon(mapSimon[key]);
        return;
      }
    }

    // Follow the melody
    if (!screenElement('screenFollow').classList.contains('hidden') && !seguir.esperando) {
      var noteFollow = KEY_NOTES[key];
      if (noteFollow) {
        if (noteFollow === seguir.melody.sequence[seguir.idx]) {
          seguir.idx++;
          renderProgressFollow();
          if (seguir.idx >= seguir.melody.sequence.length) {
            seguir.esperando = true;
            App.feedback.success($('#feedbackSeguir'));
            reward('seguir');
            createParticles();
          }
        } else {
          App.feedback.encourage($('#feedbackSeguir'));
          seguir.idx = 0;
          renderProgressFollow();
        }
        return;
      }
    }

    // Free mode and others
    noteKey(key);
  });

  /* ---------- Click/tap on the visual piano (real buttons) ---------- */
  document.addEventListener('click', function (e) {
    var key = e.target.closest('.piano-visual [data-key]');
    if (!key) return;
    initAudio();
    var nota = key.dataset.note;
    if (!nota) return;
    tapNote(nota, 0.5);
    lightKey(nota);

    if (state.grabando) {
      state.grabacion.push({ nota: nota, tecla: key.dataset.key });
    }

    // Compositor
    if (!screenElement('screenComposer').classList.contains('hidden')) {
      compositor.sequence.push({ nota: nota, tecla: key.dataset.key.toUpperCase() });
      renderComposer();
    } else if (!screenElement('screenFree').classList.contains('hidden')) {
      state.sequenceActual = state.sequenceActual || [];
      state.sequenceActual.push({ nota: nota });
      updateSequenceFree();
    }
  });

  /* ---------- Name ---------- */
  function saveName() {
    var v = $('#inputName').value.trim().slice(0, 15);
    state.name = v;
    save();
    goMenu();
  }

  $('#btnSaveName').addEventListener('click', saveName);
  $('#inputName').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') saveName();
  });

  /* ---------- Menu ---------- */
  $('#menuGames').addEventListener('click', function (e) {
    var t = e.target.closest('.card-tile-mode');
    if (!t) return;
    var m = t.dataset.mode;

    initAudio(); // Enable audio on the first click

    if (m === 'libre') goFree();
    else if (m === 'seguir') goFollow();
    else if (m === 'simon') goSimon();
    else if (m === 'canciones') goSongs();
    else if (m === 'compositor') goComposer();
  });

  $('#btnCambiarName').addEventListener('click', goName);

  /* ---------- Arranque ---------- */
  if (state.name) goMenu();
  else goName();
  updateStars();

})();
