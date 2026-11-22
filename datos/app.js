/* ============================================================
   Routime — Personal data (hidden route for the caregiver).
   "Mis Datos": address and phone fields for the "my-details"
   activity. Read-modify-write, so the activity's own progress is
   never touched here. The reset of the person's data lives in the
   gear drawer (locale-picker-config.js, personalReset).
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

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

  $('#btnSaveMyDetails').addEventListener('click', saveMyDetails);
  renderMyDetails();
})();
