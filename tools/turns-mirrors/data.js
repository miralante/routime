/* ============================================================
   Data: Turns and Mirrors (memory/attention — visual-spatial perception:
   mental rotation, reflections and inversions of written forms).
   Format: DATA.es / DATA.en, each with:
   { perRound, levels: [{ id, type, name, description, items }] }
   'type' controls the mechanic (same key in both languages):
     'giro'   → items: [{ pictogram, distractores: [pictogram, pictogram] }]
                The model is shown upright; the correct option is the
                SAME pictogram turned (90/180/270 at random); the incorrect ones
                are other pictos also turned.
     'espejo' → items: [{ pictogram }]
                Correct = the pictogram reflected horizontally (scaleX -1);
                incorrect = the pictogram not reflected and reflected
                vertically. Pictos are always asymmetric so that it shows.
     'letters' → items: [{ modelo, options: [3 letters], correct: 0 }]
                Symmetric forms (b/d/p/q, n/u, M/W, 6/9): touch the
                letter identical to the model among its mirror letters.
   Progression (rule 13, one change per level): the only variable
   is the type of transformation to tell apart (turned → mirror →
   mirror letters). Always 1 model and 3 options (rule 11).
   The pictos are the same in both languages; only the level texts are
   translated. app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
(function () {
  'use strict';

  var GIRO = [
    { pictogram: '✈️', distractores: ['🚁', '🚗'] },
    { pictogram: '🚗', distractores: ['🚌', '🚲'] },
    { pictogram: '🐘', distractores: ['🐕', '🐄'] },
    { pictogram: '🦆', distractores: ['🐦', '🐔'] },
    { pictogram: '🐟', distractores: ['🐬', '🦈'] },
    { pictogram: '🔑', distractores: ['🔧', '✏️'] },
    { pictogram: '✏️', distractores: ['🖊️', '🔑'] },
    { pictogram: '👟', distractores: ['🥾', '🧦'] },
    { pictogram: '🚲', distractores: ['🛵', '🚗'] },
    { pictogram: '🐢', distractores: ['🐊', '🦎'] },
    { pictogram: '🚌', distractores: ['🚗', '🚚'] },
    { pictogram: '☕', distractores: ['🍺', '🥤'] }
  ];

  var ESPEJO = [
    { pictogram: '✈️' }, { pictogram: '🚗' }, { pictogram: '🐘' }, { pictogram: '🦆' },
    { pictogram: '🐟' }, { pictogram: '🔑' }, { pictogram: '✏️' }, { pictogram: '👟' },
    { pictogram: '🚲' }, { pictogram: '🐢' }, { pictogram: '🛵' }, { pictogram: '☕' }
  ];

  var LETRAS = [
    { modelo: 'b', options: ['b', 'd', 'p'], correct: 0 },
    { modelo: 'd', options: ['d', 'b', 'q'], correct: 0 },
    { modelo: 'p', options: ['p', 'q', 'b'], correct: 0 },
    { modelo: 'q', options: ['q', 'p', 'd'], correct: 0 },
    { modelo: 'n', options: ['n', 'u', 'm'], correct: 0 },
    { modelo: 'u', options: ['u', 'n', 'v'], correct: 0 },
    { modelo: 'M', options: ['M', 'W', 'N'], correct: 0 },
    { modelo: 'W', options: ['W', 'M', 'V'], correct: 0 },
    { modelo: '6', options: ['6', '9', '8'], correct: 0 },
    { modelo: '9', options: ['9', '6', '8'], correct: 0 }
  ];

  window.DATA = {
    es: {
      porRound: 8,
      levels: [
        { id: 1, type: 'giro', name: 'Nivel 1', description: 'Figuras giradas', items: GIRO },
        { id: 2, type: 'espejo', name: 'Nivel 2', description: 'Reflejos en el espejo', items: ESPEJO },
        { id: 3, type: 'letras', name: 'Nivel 3', description: 'Letras que se parecen', items: LETRAS }
      ]
    },
    en: {
      porRound: 8,
      levels: [
        { id: 1, type: 'giro', name: 'Level 1', description: 'Rotated shapes', items: GIRO },
        { id: 2, type: 'espejo', name: 'Level 2', description: 'Mirror reflections', items: ESPEJO },
        { id: 3, type: 'letras', name: 'Level 3', description: 'Look-alike letters', items: LETRAS }
      ]
    }
  };
})();
