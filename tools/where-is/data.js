/* ============================================================
   Data: Where Is It? (memory/attention — addressing and location:
   spatial vocabulary left/right/above/below).
   Format: DATA.es / DATA.en, each with:
   { perRound,
     objetos: [{ picto, el, del }]
       'el'  → name with article to be a subject ("el perro" / "the dog").
       'del' → form with "of" for the instruction ("del perro",
               "de la casa"); in English both are "the dog".
     niveles: [{ id, nombre, descripcion, eje, relaciones }] }
   'eje' controls the layout ('fila' | 'columna' | 'mixto') and
   'relaciones' which concepts are asked ('izq'|'der'|'enc'|'deb').
   The items are GENERATED in app.js: 3 different objects at random
   (reference in the centre, target to one side, distractor to the other)
   and a relation from the level. The text of each relation is in
   strings.js (rel_*, mira_*).
   Progression (rule 13, one change per level): the only variable
   is the spatial axis worked on (horizontal → vertical → both
   mixed). Always 3 objects on screen.
   The pictograms are the same in both languages; the names are not.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 8,
    objects: [
      { picto: '🏠', el: 'la casa', del: 'de la casa' },
      { picto: '🌳', el: 'el árbol', del: 'del árbol' },
      { picto: '🚗', el: 'el coche', del: 'del coche' },
      { picto: '🐕', el: 'el perro', del: 'del perro' },
      { picto: '⭐', el: 'la estrella', del: 'de la estrella' },
      { picto: '🌸', el: 'la flor', del: 'de la flor' },
      { picto: '🍎', el: 'la manzana', del: 'de la manzana' },
      { picto: '⚽', el: 'la pelota', del: 'de la pelota' },
      { picto: '🪑', el: 'la silla', del: 'de la silla' },
      { picto: '🐦', el: 'el pájaro', del: 'del pájaro' }
    ],
    niveles: [
      { id: 1, name: 'Nivel 1', description: 'Izquierda y derecha', eje: 'fila', relaciones: ['izq', 'der'] },
      { id: 2, name: 'Nivel 2', description: 'Encima y debajo', eje: 'columna', relaciones: ['enc', 'deb'] },
      { id: 3, name: 'Nivel 3', description: 'Todo mezclado', eje: 'mixto', relaciones: ['izq', 'der', 'enc', 'deb'] }
    ]
  },
  en: {
    porRound: 8,
    objects: [
      { picto: '🏠', el: 'the house', del: 'the house' },
      { picto: '🌳', el: 'the tree', del: 'the tree' },
      { picto: '🚗', el: 'the car', del: 'the car' },
      { picto: '🐕', el: 'the dog', del: 'the dog' },
      { picto: '⭐', el: 'the star', del: 'the star' },
      { picto: '🌸', el: 'the flower', del: 'the flower' },
      { picto: '🍎', el: 'the apple', del: 'the apple' },
      { picto: '⚽', el: 'the ball', del: 'the ball' },
      { picto: '🪑', el: 'the chair', del: 'the chair' },
      { picto: '🐦', el: 'the bird', del: 'the bird' }
    ],
    niveles: [
      { id: 1, name: 'Level 1', description: 'Left and right', eje: 'fila', relaciones: ['izq', 'der'] },
      { id: 2, name: 'Level 2', description: 'Above and below', eje: 'columna', relaciones: ['enc', 'deb'] },
      { id: 3, name: 'Level 3', description: 'All mixed', eje: 'mixto', relaciones: ['izq', 'der', 'enc', 'deb'] }
    ]
  }
};
