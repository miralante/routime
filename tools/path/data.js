/* ============================================================
   Data: The Path (memory/attention — spatial orientation and
   route planning, floor robot / Bee-Bot style).
   Format: DATA.es / DATA.en, each with:
   { porRonda, filas, columnas,
     niveles: [{ id, name, descripcion, obstaculos }] }
   Each path is GENERATED in app.js: the exit (🐢) and goal (⭐) are placed
   at a minimum distance, and 'obstaculos' trees (🌳) at random;
   a breadth-first search (BFS) checks that a path always exists, and
   if not, it is generated again.
   Progression (rule 13, one change per level): the only variable
   is the number of obstacles (0 → 3 → 5). The board (4×4) and the
   controls never change.
   Bumping into a tree or the edge is not a punished mistake: it is
   only signalled calmly and the person keeps trying (rule 5).
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 3,
    filas: 4,
    columnas: 4,
    levels: [
      { id: 1, name: 'Nivel 1', description: 'Camino libre', obstaculos: 0 },
      { id: 2, name: 'Nivel 2', description: 'Con 3 árboles', obstaculos: 3 },
      { id: 3, name: 'Nivel 3', description: 'Con 5 árboles', obstaculos: 5 }
    ]
  },
  en: {
    porRound: 3,
    filas: 4,
    columnas: 4,
    levels: [
      { id: 1, name: 'Level 1', description: 'Open path', obstaculos: 0 },
      { id: 2, name: 'Level 2', description: 'With 3 trees', obstaculos: 3 },
      { id: 3, name: 'Level 3', description: 'With 5 trees', obstaculos: 5 }
    ]
  }
};
