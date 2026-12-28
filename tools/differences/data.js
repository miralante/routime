/* ============================================================
   Data: scenes for the differences game.
   Format: ESCENAS = [{ id, nombreKey, objects, diferencias }]
   - nombreKey points to a text registered in strings.js (App.i18n.t).
   - objects: [{ cell: 0-15, pictogram }] — position in a 4x4 grid.
     The left scene is always drawn the same as "objects".
   - diferencias: [{ cell, pictoDerecha }] — in those cells, the
     right scene shows "pictoDerecha" instead of the original pictogram.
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
        { cell: 0, pictogram: '🍎' },
        { cell: 1, pictogram: '🍌' },
        { cell: 2, pictogram: '🍇' },
        { cell: 4, pictogram: '🥕' },
        { cell: 5, pictogram: '🍞' },
        { cell: 7, pictogram: '🥛' },
        { cell: 9, pictogram: '☕' },
        { cell: 10, pictogram: '🍳' },
        { cell: 13, pictogram: '🍽️' },
        { cell: 14, pictogram: '🧂' }
      ],
      diferencias: [
        { cell: 0, pictoRight: '🍊' },
        { cell: 5, pictoRight: '🥐' },
        { cell: 9, pictoRight: '🍵' },
        { cell: 14, pictoRight: '🌶️' }
      ]
    },
    {
      id: 'parque',
      nameKey: 'sceneParque',
      objects: [
        { cell: 0, pictogram: '🌳' },
        { cell: 2, pictogram: '🌸' },
        { cell: 3, pictogram: '🐦' },
        { cell: 5, pictogram: '⚽' },
        { cell: 6, pictogram: '🎈' },
        { cell: 8, pictogram: '🐿️' },
        { cell: 10, pictogram: '🦋' },
        { cell: 12, pictogram: '🌻' },
        { cell: 13, pictogram: '🪑' },
        { cell: 15, pictogram: '☀️' }
      ],
      diferencias: [
        { cell: 0, pictoRight: '🌲' },
        { cell: 3, pictoRight: '🦆' },
        { cell: 10, pictoRight: '🐝' },
        { cell: 15, pictoRight: '🌤️' }
      ]
    },
    {
      id: 'dormitorio',
      nameKey: 'sceneDormitorio',
      objects: [
        { cell: 1, pictogram: '🛏️' },
        { cell: 2, pictogram: '🧸' },
        { cell: 4, pictogram: '📚' },
        { cell: 6, pictogram: '🛋️' },
        { cell: 7, pictogram: '👕' },
        { cell: 9, pictogram: '🧦' },
        { cell: 11, pictogram: '⏰' },
        { cell: 12, pictogram: '🖼️' },
        { cell: 14, pictogram: '🌵' },
        { cell: 15, pictogram: '💡' }
      ],
      diferencias: [
        { cell: 2, pictoRight: '⚽' },
        { cell: 4, pictoRight: '✏️' },
        { cell: 6, pictoRight: '🚪' },
        { cell: 11, pictoRight: '📅' }
      ]
    }
];

const DATA = {
  es: { porRound: 3, escenas: ESCENAS },
  en: { porRound: 3, escenas: ESCENAS }
};
