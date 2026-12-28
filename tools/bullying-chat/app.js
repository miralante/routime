/* Routime — Chat Acoso (autonomy: recognizing peer bullying and knowing how to react).
   People you know insult, exclude, spread rumors or threaten, and every chat ends by
   telling a trusted person. The chat itself is assets/js/chat-activity.js; data in data.js. */
(function () {
  'use strict';
  var $ = App.utils.$;

  App.chatActivity({
    toolId: 'chat-acoso',
    doneKey: 'chatSuperado',
    open: function (variant) { $('#chatBadge').textContent = variant.relacion; },
    finish: function () { $('#transfer').textContent = App.i18n.t('transfer'); }
  });
})();
