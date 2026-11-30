/* ============================================================
   Data: scenes for the differences game.
   Format: ESCENAS = [{ id, nombreKey, objetos, diferencias }]
   - nombreKey points to a text registered in strings.js (App.i18n.t).
   - objetos: [{ celda: 0-15, picto }] — position in a 4x4 grid.
     The left scene is always drawn the same as "objetos".
   - diferencias: [{ celda, pictoDerecha }] — in those cells, the
     right scene shows "pictoDerecha" instead of the original picto.
     That is where the user must touch.
   The pictos are emojis: the same in es/en. To extend: add
   new scenes to the array (at least 3-5 differences). app.js uses
   DATA[App.i18n.locale()].
   ============================================================ */
const ESCENAS = [
    {
      id: 'cocina',
      nameKey: 'sceneCocina',
      objects: [
        { celda: 0, picto: '🍎' },
        { celda: 1, picto: '🍌' },
        { celda: 2, picto: '🍇' },
        { celda: 4, picto: '🥕' },
        { celda: 5, picto: '🍞' },
        { celda: 7, picto: '🥛' },
        { celda: 9, picto: '☕' },
        { celda: 10, picto: '🍳' },
        { celda: 13, picto: '🍽️' },
        { celda: 14, picto: '🧂' }
      ],
      diferencias: [
        { celda: 0, pictoRight: '🍊' },
        { celda: 5, pictoRight: '🥐' },
        { celda: 9, pictoRight: '🍵' },
        { celda: 14, pictoRight: '🌶️' }
      ]
    },
    {
      id: 'parque',
      nameKey: 'sceneParque',
      objects: [
        { celda: 0, picto: '🌳' },
        { celda: 2, picto: '🌸' },
        { celda: 3, picto: '🐦' },
        { celda: 5, picto: '⚽' },
        { celda: 6, picto: '🎈' },
        { celda: 8, picto: '🐿️' },
        { celda: 10, picto: '🦋' },
        { celda: 12, picto: '🌻' },
        { celda: 13, picto: '🪑' },
        { celda: 15, picto: '☀️' }
      ],
      diferencias: [
        { celda: 0, pictoRight: '🌲' },
        { celda: 3, pictoRight: '🦆' },
        { celda: 10, pictoRight: '🐝' },
        { celda: 15, pictoRight: '🌤️' }
      ]
    },
    {
      id: 'dormitorio',
      nameKey: 'sceneDormitorio',
      objects: [
        { celda: 1, picto: '🛏️' },
        { celda: 2, picto: '🧸' },
        { celda: 4, picto: '📚' },
        { celda: 6, picto: '🪟' },
        { celda: 7, picto: '👕' },
        { celda: 9, picto: '🧦' },
        { celda: 11, picto: '⏰' },
        { celda: 12, picto: '🖼️' },
        { celda: 14, picto: '🪴' },
        { celda: 15, picto: '💡' }
      ],
      diferencias: [
        { celda: 2, pictoRight: '⚽' },
        { celda: 4, pictoRight: '✏️' },
        { celda: 6, pictoRight: '🚪' },
        { celda: 11, pictoRight: '📅' }
      ]
    }
];

const DATA = {
  es: { porRound: 3, escenas: ESCENAS },
  en: { porRound: 3, escenas: ESCENAS }
};
