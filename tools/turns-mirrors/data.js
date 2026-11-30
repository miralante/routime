/* ============================================================
   Datos: Giros y Espejos (memoria/atención — percepción viso-espacial:
   rotación mental, reflejos e inversiones de grafías).
   Formato: DATA.es / DATA.en, cada uno con:
   { porRonda, niveles: [{ id, tipo, nombre, descripcion, items }] }
   'tipo' controla la mecánica (misma clave en ambos idiomas):
     'giro'   → items: [{ picto, distractores: [picto, picto] }]
                El modelo se muestra derecho; la opción correcta es el
                MISMO picto girado (90/180/270 al azar); las incorrectas
                son otros pictos también girados.
     'espejo' → items: [{ picto }]
                Correcta = el picto reflejado en horizontal (scaleX -1);
                incorrectas = el picto sin reflejar y reflejado en
                vertical. Pictos siempre asimétricos para que se note.
     'letras' → items: [{ modelo, opciones: [3 letras], correcta: 0 }]
                Grafías simétricas (b/d/p/q, n/u, M/W, 6/9): tocar la
                letra idéntica al modelo entre sus letras espejo.
   Progresión (regla 13, un solo cambio por nivel): la única variable
   es el tipo de transformación a discriminar (girado → espejo →
   letras espejo). Siempre 1 modelo y 3 opciones (regla 11).
   Los pictos son iguales en ambos idiomas; solo se traducen los
   textos de nivel. app.js usa DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
(function () {
  'use strict';

  var GIRO = [
    { picto: '✈️', distractores: ['🚁', '🚗'] },
    { picto: '🚗', distractores: ['🚌', '🚲'] },
    { picto: '🐘', distractores: ['🐕', '🐄'] },
    { picto: '🦆', distractores: ['🐦', '🐔'] },
    { picto: '🐟', distractores: ['🐬', '🦈'] },
    { picto: '🔑', distractores: ['🔧', '✏️'] },
    { picto: '✏️', distractores: ['🖊️', '🔑'] },
    { picto: '👟', distractores: ['🥾', '🧦'] },
    { picto: '🚲', distractores: ['🛵', '🚗'] },
    { picto: '🐢', distractores: ['🐊', '🦎'] },
    { picto: '🚌', distractores: ['🚗', '🚚'] },
    { picto: '☕', distractores: ['🍺', '🥤'] }
  ];

  var ESPEJO = [
    { picto: '✈️' }, { picto: '🚗' }, { picto: '🐘' }, { picto: '🦆' },
    { picto: '🐟' }, { picto: '🔑' }, { picto: '✏️' }, { picto: '👟' },
    { picto: '🚲' }, { picto: '🐢' }, { picto: '🛵' }, { picto: '☕' }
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
