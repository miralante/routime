/* ============================================================
   Routime — How do I feel? (emotional management)
   Identify the current emotion → adapted response + record.
   All emotions are valid: they are never judged.
   Daily record in storage → "My week" view (7 days).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'emociones';
  var $ = App.utils.$;

  var selectionScreen = $('#screenSelection');
  var responseScreen = $('#screenAnswer');
  var breathingScreen = $('#screenRespiracion');
  var weekScreen = $('#screenWeek');

  /* Progress: emotion history [{date, id}] */
  var progress = App.storage.get(TOOL_ID);
  if (!Array.isArray(progress.historial)) progress.historial = [];

  var emotionCurrent = null;
  var breathingTimer = null;
  var ITEMS = DATA[App.i18n.locale()] || DATA.es;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; }
  });
  var save = glue.save;

  if (typeof progress.stars !== 'number') progress.stars = 0;

  function paintStars() {
    App.chrome.paintStars(progress.stars, $('#stars'));
  }

  function showScreen(screen) {
    [selectionScreen, responseScreen, breathingScreen, weekScreen]
      .forEach(function (p) { p.classList.add('hidden'); });
    screen.classList.remove('hidden');
  }

  /* ---- Emotion selection ---- */
  function renderEmotions() {
    var cont = $('#emociones');
    cont.innerHTML = '';
    ITEMS.emociones.forEach(function (emo) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-emotion';
      btn.style.borderColor = emo.color;
      btn.style.background = emo.softColor;
      btn.innerHTML =
        '<span class="pictogram" aria-hidden="true">' + emo.pictogram + '</span>' +
        '<span class="name" style="color:' + emo.color + '">' + emo.name + '</span>';
      btn.addEventListener('click', function () { select(emo); });
      cont.appendChild(btn);
    });
  }

  function select(emo) {
    emotionCurrent = emo;

    /* Log it (one entry per day: the last one chosen) */
    var today = App.utils.hoy();
    var loggedToday = progress.historial.some(function (r) { return r.date === today; });
    progress.historial = progress.historial.filter(function (r) {
      return r.date !== today;
    });
    progress.historial.push({ date: today, id: emo.id });
    /* Keep only the last 30 days */
    if (progress.historial.length > 30) {
      progress.historial = progress.historial.slice(-30);
    }
    /* One star for the day's check-in, whatever the emotion. It is only counted in the header:
       no celebration screen, which would cover the answer to someone who is not feeling well. */
    if (!loggedToday) progress.stars += 1;
    save();
    paintStars();

    /* Paint the adapted response */
    $('#answerPicto').textContent = '';
    $('#answerMessage').textContent = '';
    $('#answerMessage').style.color = emo.color;
    $('#answerSugerencia').textContent = '';
    document.body.style.background = emo.softColor;

    var btnBreathe = $('#btnRespirar');
    if (emo.suggestion.type === 'respiracion') {
      btnBreathe.classList.remove('hidden');
    } else {
      btnBreathe.classList.add('hidden');
    }

    showScreen(responseScreen);
  }

  /* ---- Breathing exercise (3 cycles) ---- */
  function breathe() {
    showScreen(breathingScreen);
    var circulo = $('#circuloRespiracion');
    var text = $('#textRespiracion');
    var cyclesEl = $('#ciclosRespiracion');
    var cycle = 0;
    var total = 3;

    /* Start small so the first "coge aire" truly animates from nothing */
    circulo.className = 'shrink';

    function step(inhale) {
      if (cycle >= total) {
        text.textContent = App.i18n.t('respiracionFinal');
        cyclesEl.textContent = '';
        if (App.tts && App.tts.speak) App.tts.speak(App.i18n.t('respiracionFinal'));
        circulo.className = '';
        return;
      }
      cyclesEl.textContent = '';
      if (inhale) {
        text.textContent = App.i18n.t('cogeAire');
        if (App.tts && App.tts.speak) App.tts.speak(App.i18n.t('cogeAire'));
        circulo.className = 'grow';
      } else {
        text.textContent = App.i18n.t('sueltaAire');
        if (App.tts && App.tts.speak) App.tts.speak(App.i18n.t('sueltaAire'));
        circulo.className = 'shrink';
        cycle += 1;
      }
      breathingTimer = setTimeout(function () { step(!inhale); }, 4000);
    }

    step(true);
  }

  function exitBreathing() {
    clearTimeout(breathingTimer);
    showScreen(responseScreen);
  }

  /* ---- Mi week ---- */
  function seeWeek() {
    var cont = $('#listWeek');
    cont.innerHTML = '';
    var todayDate = new Date();

    for (var i = 6; i >= 0; i--) {
      var d = new Date(todayDate);
      d.setDate(todayDate.getDate() - i);
      var key = d.getFullYear() + '-' +
        String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0');

      var record = null;
      for (var j = 0; j < progress.historial.length; j++) {
        if (progress.historial[j].date === key) record = progress.historial[j];
      }
      var emo = record ? ITEMS.emociones.filter(function (e) { return e.id === record.id; })[0] : null;

      var row = document.createElement('div');
      row.className = 'day-week card';
      var nameDay = (i === 0) ? App.i18n.t('today') : ITEMS.days[d.getDay()];
      row.innerHTML =
        '<span class="day">' + nameDay + '</span>' +
        '<span class="pictogram" aria-hidden="true">' + (emo ? emo.pictogram : '·') + '</span>' +
        '<span class="name">' + (emo ? emo.name : App.i18n.t('withoutRegistro')) + '</span>';
      cont.appendChild(row);
    }
    showScreen(weekScreen);
  }

  function backSelection() {
    document.body.style.background = '';
    showScreen(selectionScreen);
  }

  /* Events */
  $('#btnRespirar').addEventListener('click', breathe);
  $('#btnExitRespiracion').addEventListener('click', exitBreathing);
  $('#btnBackSelection').addEventListener('click', backSelection);
  $('#btnWeek').addEventListener('click', seeWeek);
  $('#btnBackDeWeek').addEventListener('click', backSelection);

  renderEmotions();
  paintStars();
})();
