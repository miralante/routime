/* ============================================================
   Routime — Personal data (hidden route for the caregiver).
   - "Mis Datos": address and phone fields for the "my-details"
     activity. Read-modify-write, so the activity's own progress is
     never touched here.
   - Reset of the person's data: clears the language, the first
     names (Piano) and the address/phone fields. Progress is kept.
   Two-step confirmation (one tap asks, the second runs).
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

  /* Tools that store a first name (see equipo/index.html
     §Progress and privacy). Keep this list up to date if a
     new tool asks for a name. */
  var TOOLS_WITH_NAME = ['piano-keys'];

  /* 'my-details' stores address/phone fields for the "Mis Datos"
     activity, same personal-data-by-exception status as a first
     name. */
  var MY_DETAILS_TOOL_ID = 'my-details';
  var MAX_FAMILY_CONTACTS = 4;

  function renderMyDetails() {
    var data = App.storage.get(MY_DETAILS_TOOL_ID);
    $('#inputOwnAddress').value = data.ownAddress || '';
    $('#inputFamilyAddress').value = data.familyAddress || '';
    $('#inputOwnPhone').value = data.ownPhone || '';
    var contacts = Array.isArray(data.familyContacts) ? data.familyContacts : [];
    for (var i = 0; i < MAX_FAMILY_CONTACTS; i++) {
      var contact = contacts[i] || {};
      $('#inputContact' + (i + 1) + 'Label').value = contact.label || '';
      $('#inputContact' + (i + 1) + 'Phone').value = contact.phone || '';
    }
  }

  function saveMyDetails() {
    var data = App.storage.get(MY_DETAILS_TOOL_ID);
    data.ownAddress = $('#inputOwnAddress').value.trim();
    data.familyAddress = $('#inputFamilyAddress').value.trim();
    data.ownPhone = $('#inputOwnPhone').value.trim();
    var contacts = [];
    for (var i = 0; i < MAX_FAMILY_CONTACTS; i++) {
      var label = $('#inputContact' + (i + 1) + 'Label').value.trim();
      var phone = $('#inputContact' + (i + 1) + 'Phone').value.trim();
      if (phone) contacts.push({ label: label, phone: phone });
    }
    data.familyContacts = contacts;
    App.storage.set(MY_DETAILS_TOOL_ID, data);
    var f = $('#feedbackMyDetails');
    f.textContent = App.i18n.t('feedbackMyDetailsSaved');
    f.className = 'feedback acierto';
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

  function resetPerson() {
    TOOLS_WITH_NAME.forEach(function (id) {
      var state = App.storage.get(id);
      if (typeof state.nombre === 'string' && state.nombre) {
        state.nombre = '';
        App.storage.set(id, state);
      }
    });
    var myDetails = App.storage.get(MY_DETAILS_TOOL_ID);
    myDetails.ownAddress = '';
    myDetails.familyAddress = '';
    myDetails.ownPhone = '';
    myDetails.familyContacts = [];
    App.storage.set(MY_DETAILS_TOOL_ID, myDetails);
    renderMyDetails();
    var f = $('#feedbackPersona');
    f.textContent = App.i18n.t('feedbackResetPersonDone');
    f.className = 'feedback acierto';
    /* The language goes last: the page still needs the locale that is
       loaded now to resolve its text; the new one applies on reload. */
    App.storage.remove('locale');
  }

  $('#btnSaveMyDetails').addEventListener('click', saveMyDetails);
  renderMyDetails();
  confirmTwice($('#btnResetPersona'), 'btnResetPerson', 'confirmResetPerson', resetPerson);
})();
