/* ============================================================
   Data: Fit the Piece (memory/attention — adapted tetris: move,
   rotate and drop a piece into its gap, WITHOUT automatic drop
   or stopwatch — rule 5).
   Format: DATA.es / DATA.en, each with:
   { porRonda, columnas, filas,
     piezas: { clave: [orientations] } (shared between languages;
       each orientation is a list of cells [x, y], y downwards,
       normalised to origin 0,0),
     niveles: [{ id, name, descripcion, piezas: [claves] }] }
   The board is GENERATED in app.js: a piece, a final orientation and
   a column are chosen at random; the gap is the exact footprint of the piece
   resting on the floor, and the rest of those rows is filled. This way
   the correct piece always falls cleanly into its place.
   Progression (rule 13, one change per level): the only variable
   is the size of the piece (2 → 3 → 4 cells). The board (6×5) and
   the controls never change.
   Mistakes: 1st Socratic hint, 2nd the gap is marked, 3rd it fits
   by itself with an explanation (nobody gets stuck).
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
(function () {
  'use strict';

  var PIEZAS = {
    /* duo: 2 cells */
    duo: [
      [[0, 0], [1, 0]],
      [[0, 0], [0, 1]]
    ],
    /* trominoes: 3 cells */
    triI: [
      [[0, 0], [1, 0], [2, 0]],
      [[0, 0], [0, 1], [0, 2]]
    ],
    triL: [
      [[0, 0], [0, 1], [1, 1]],
      [[0, 0], [1, 0], [0, 1]],
      [[0, 0], [1, 0], [1, 1]],
      [[1, 0], [0, 1], [1, 1]]
    ],
    /* tetrominoes: 4 cells */
    cuadrado: [
      [[0, 0], [1, 0], [0, 1], [1, 1]]
    ],
    barra: [
      [[0, 0], [1, 0], [2, 0], [3, 0]],
      [[0, 0], [0, 1], [0, 2], [0, 3]]
    ],
    te: [
      [[0, 0], [1, 0], [2, 0], [1, 1]],
      [[0, 0], [0, 1], [0, 2], [1, 1]],
      [[1, 0], [0, 1], [1, 1], [2, 1]],
      [[1, 0], [1, 1], [1, 2], [0, 1]]
    ],
    ele: [
      [[0, 0], [0, 1], [0, 2], [1, 2]],
      [[0, 0], [1, 0], [2, 0], [0, 1]],
      [[0, 0], [1, 0], [1, 1], [1, 2]],
      [[2, 0], [0, 1], [1, 1], [2, 1]]
    ]
  };

  window.DATA = {
    es: {
      porRound: 4,
      columnas: 6,
      rows: 5,
      pieces: PIEZAS,
      levels: [
        { id: 1, name: 'Nivel 1', description: 'Piezas de 2', pieces: ['duo'] },
        { id: 2, name: 'Nivel 2', description: 'Piezas de 3', pieces: ['triI', 'triL'] },
        { id: 3, name: 'Nivel 3', description: 'Piezas de 4', pieces: ['cuadrado', 'barra', 'te', 'ele'] }
      ]
    },
    en: {
      porRound: 4,
      columnas: 6,
      rows: 5,
      pieces: PIEZAS,
      levels: [
        { id: 1, name: 'Level 1', description: '2-cell pieces', pieces: ['duo'] },
        { id: 2, name: 'Level 2', description: '3-cell pieces', pieces: ['triI', 'triL'] },
        { id: 3, name: 'Level 3', description: '4-cell pieces', pieces: ['cuadrado', 'barra', 'te', 'ele'] }
      ]
    }
  };
})();
