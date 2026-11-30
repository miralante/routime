/* ============================================================
   Routime — ¿Cómo me siento? (gestión emocional)
   Identificar la emoción current → respuesta adaptada + registro.
   Todas las emociones son válidas: nunca se juzga.
   Registro diario en storage → vista "Mi semana" (7 días).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'emociones';
  var $ = App.utils.$;

  var selectionScreen = $('#screenSelection');
  var responseScreen = $('#screenAnswer');
  var breathingScreen = $('#screenRespiracion');
  var weekScreen = $('#screenWeek');

  /* Progreso: historial de emociones [{fecha, id}] */
  var progress = App.storage.get(TOOL_ID);
  if (!Array.isArray(progress.historial)) progress.historial = [];

  var emotionCurrent = null;
  var respiracionTimer = null;
  var DATOS = DATA[App.i18n.locale()] || DATA.es;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; }
  });
  var save = glue.save;

  function showScreen(screen) {
    [selectionScreen, responseScreen, breathingScreen, weekScreen]
      .forEach(function (p) { p.classList.add('hidden'); });
    screen.classList.remove('hidden');
  }

  /* ---- Emotion selection ---- */
  function renderEmotions() {
    var cont = $('#emociones');
    cont.innerHTML = '';
    DATOS.emociones.forEach(function (emo) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-emotion';
      btn.style.borderColor = emo.color;
      btn.style.background = emo.colorSuave;
      btn.innerHTML =
        '<span class="pictogram" aria-hidden="true">' + emo.picto + '</span>' +
        '<span class="name" style="color:' + emo.color + '">' + emo.name + '</span>';
      btn.addEventListener('click', function () { select(emo); });
      cont.appendChild(btn);
    });
  }

  function select(emo) {
    emotionCurrent = emo;

    /* Log it (one entry per day: the last one chosen) */
    var hoy = App.utils.hoy();
    progress.historial = progress.historial.filter(function (r) {
      return r.date !== hoy;
    });
    progress.historial.push({ date: hoy, id: emo.id });
    /* Keep only the last 30 days */
    if (progress.historial.length > 30) {
      progress.historial = progress.historial.slice(-30);
    }
    save();

    /* Paint the adapted response */
    $('#answerPicto').textContent = '';
    $('#answerMessage').textContent = '';
    $('#answerMessage').style.color = emo.color;
    $('#answerSugerencia').textContent = '';
    document.body.style.background = emo.colorSuave;

    var btnBreathe = $('#btnRespirar');
    if (emo.sugerencia.type === 'respiracion') {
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
    var ciclosEl = $('#ciclosRespiracion');
    var ciclo = 0;
    var total = 3;

    /* Start small so the first "coge aire" truly animates from nothing */
    circulo.className = 'shrink';

    function step(inhalar) {
      if (ciclo >= total) {
        text.textContent = App.i18n.t('respiracionFinal');
        ciclosEl.textContent = '';
        if (App.tts && App.tts.speak) App.tts.speak(App.i18n.t('respiracionFinal'));
        circulo.className = '';
        return;
      }
      ciclosEl.textContent = '';
      if (inhalar) {
        text.textContent = App.i18n.t('cogeAire');
        if (App.tts && App.tts.speak) App.tts.speak(App.i18n.t('cogeAire'));
        circulo.className = 'grow';
      } else {
        text.textContent = App.i18n.t('sueltaAire');
        if (App.tts && App.tts.speak) App.tts.speak(App.i18n.t('sueltaAire'));
        circulo.className = 'shrink';
        ciclo += 1;
      }
      respiracionTimer = setTimeout(function () { step(!inhalar); }, 4000);
    }

    step(true);
  }

  function exitRespiracion() {
    clearTimeout(respiracionTimer);
    showScreen(responseScreen);
  }

  /* ---- Mi semana ---- */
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

      var registro = null;
      for (var j = 0; j < progress.historial.length; j++) {
        if (progress.historial[j].date === key) registro = progress.historial[j];
      }
      var emo = registro ? DATOS.emociones.filter(function (e) { return e.id === registro.id; })[0] : null;

      var row = document.createElement('div');
      row.className = 'day-week card';
      var nameDay = (i === 0) ? App.i18n.t('today') : DATOS.days[d.getDay()];
      row.innerHTML =
        '<span class="day">' + nameDay + '</span>' +
        '<span class="pictogram" aria-hidden="true">' + (emo ? emo.picto : '·') + '</span>' +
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
  $('#btnExitRespiracion').addEventListener('click', exitRespiracion);
  $('#btnBackSelection').addEventListener('click', backSelection);
  $('#btnWeek').addEventListener('click', seeWeek);
  $('#btnBackDeWeek').addEventListener('click', backSelection);

  renderEmotions();
})();
