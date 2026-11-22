/* ============================================================
   Routime — Progress and backup (hidden route for the caregiver).
   - Read-only progress per activity.
   - Backup: export every 'routime:*' key to a file, and import
     one back. Importing replaces the progress of the activities
     that appear in the file.
   Two-step confirmation on import (one tap asks, the second runs).
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var PREFIX = 'routime:';
  var importFile = null;

  /* Backup: every 'routime:*' key exactly as it is in localStorage
     (some are JSON, 'locale' is a plain string), so there is no need
     to know each activity's internal format. */
  function exportProgress() {
    var data = {};
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && key.indexOf(PREFIX) === 0) {
        data[key] = localStorage.getItem(key);
      }
    }
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'Routime-progress.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    var f = $('#feedbackExportar');
    f.textContent = App.i18n.t('feedbackExportDone');
    f.className = 'feedback acierto';
  }

  function validateBackup(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
    var keys = Object.keys(data);
    if (!keys.length) return false;
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].indexOf(PREFIX) !== 0) return false;
      if (typeof data[keys[i]] !== 'string') return false;
    }
    return true;
  }

  function importProgress() {
    var f = $('#feedbackImportar');
    if (!importFile) return;
    try {
      var data = JSON.parse(importFile);
    } catch (e) {
      f.textContent = App.i18n.t('feedbackInvalidFile');
      f.className = 'feedback animo';
      return;
    }
    if (!validateBackup(data)) {
      f.textContent = App.i18n.t('feedbackInvalidBackup');
      f.className = 'feedback animo';
      return;
    }
    for (var key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        try { localStorage.setItem(key, data[key]); } catch (e) { /* ignore */ }
      }
    }
    f.textContent = App.i18n.t('feedbackImportDone');
    f.className = 'feedback acierto';
    renderActivityProgress();
  }

  /* Read-only progress: each cell already exists in the HTML with
     data-tool="<slug>"; this only fills in the text. */
  function renderActivityProgress() {
    App.utils.$$('#progreso-actividades [data-tool]').forEach(function (cell) {
      var data = App.storage.get(cell.dataset.tool);
      var stars = typeof data.stars === 'number' ? data.stars :
        (typeof data.estrellas === 'number' ? data.estrellas : 0);
      cell.textContent = stars > 0 ? '⭐ ' + stars : App.i18n.t('notStarted');
    });
  }

  /* Two-step confirmation on the same button. */
  function confirmTwice(btn, normalKey, confirmKey, onConfirm) {
    var confirming = false;
    var timeoutId = null;
    btn.textContent = App.i18n.t(normalKey);
    btn.addEventListener('click', function () {
      if (!confirming) {
        confirming = true;
        btn.textContent = App.i18n.t(confirmKey);
        timeoutId = setTimeout(function () {
          confirming = false;
          btn.textContent = App.i18n.t(normalKey);
        }, 5000);
        return;
      }
      clearTimeout(timeoutId);
      confirming = false;
      btn.textContent = App.i18n.t(normalKey);
      onConfirm();
    });
  }

  $('#btnExportar').addEventListener('click', exportProgress);

  $('#inputImportar').addEventListener('change', function (ev) {
    var file = ev.target.files && ev.target.files[0];
    var importBtn = $('#btnImportar');
    var f = $('#feedbackImportar');
    importFile = null;
    importBtn.disabled = true;
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      importFile = reader.result;
      importBtn.disabled = false;
      f.textContent = '';
      f.className = 'feedback';
    };
    reader.onerror = function () {
      f.textContent = App.i18n.t('feedbackReadError');
      f.className = 'feedback animo';
    };
    reader.readAsText(file);
  });

  confirmTwice($('#btnImportar'), 'btnImport', 'confirmImport', importProgress);

  renderActivityProgress();
})();
