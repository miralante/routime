/* ============================================================
   Datos: Encaja la Pieza (memoria/atención — tetris adaptado:
   mover, girar y bajar una pieza hasta su hueco, SIN caída
   automática ni cronómetro — regla 5).
   Formato: DATA.es / DATA.en, cada uno con:
   { porRonda, columnas, filas,
     piezas: { clave: [orientaciones] } (compartidas entre idiomas;
       cada orientación es una lista de celdas [x, y], y hacia abajo,
       normalizadas a origen 0,0),
     niveles: [{ id, name, descripcion, piezas: [claves] }] }
   El tablero se GENERA en app.js: se elige pieza, orientación final
   y column al azar; el hueco es la huella exacta de la pieza
   apoyada en el suelo, y el resto de esas filas se rellena. Así la
   pieza correcta siempre cae limpia hasta su sitio.
   Progresión (regla 13, un solo cambio por nivel): la única variable
   es el tamaño de la pieza (2 → 3 → 4 celdas). El tablero (6×5) y
   los controles no cambian nunca.
   Fallos: 1º pista socrática, 2º se marca el hueco, 3º se encaja
   sola con explicación (nadie se queda atascado).
   app.js usa DATA[App.i18n.locale()] || DATA.es.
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
