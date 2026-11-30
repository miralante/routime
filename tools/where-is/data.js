/* ============================================================
   Data: Where Is It? (memory/attention — addressing and location:
   spatial vocabulary left/right/above/below).
   Format: DATA.es / DATA.en, each with:
   { perRound,
     objects: [{ pictogram, el, del }]
       'el'  → name with article to be a subject ("el perro" / "the dog").
       'del' → form with "of" for the instruction ("del perro",
               "de la home"); in English both are "the dog".
     levels: [{ id, name, description, eje, relaciones }] }
   'eje' controls the layout ('row' | 'columna' | 'mixto') and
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
      { pictogram: '🏠', el: 'la casa', del: 'de la casa' },
      { pictogram: '🌳', el: 'el árbol', del: 'del árbol' },
      { pictogram: '🚗', el: 'el coche', del: 'del coche' },
      { pictogram: '🐕', el: 'el perro', del: 'del perro' },
      { pictogram: '⭐', el: 'la estrella', del: 'de la estrella' },
      { pictogram: '🌸', el: 'la flor', del: 'de la flor' },
      { pictogram: '🍎', el: 'la manzana', del: 'de la manzana' },
      { pictogram: '⚽', el: 'la pelota', del: 'de la pelota' },
      { pictogram: '🪑', el: 'la silla', del: 'de la silla' },
      { pictogram: '🐦', el: 'el pájaro', del: 'del pájaro' }
    ],
    levels: [
      { id: 1, name: 'Nivel 1', description: 'Izquierda y derecha', eje: 'fila', relaciones: ['izq', 'der'] },
      { id: 2, name: 'Nivel 2', description: 'Encima y debajo', eje: 'columna', relaciones: ['enc', 'deb'] },
      { id: 3, name: 'Nivel 3', description: 'Todo mezclado', eje: 'mixto', relaciones: ['izq', 'der', 'enc', 'deb'] }
    ]
  },
  en: {
    porRound: 8,
    objects: [
      { pictogram: '🏠', el: 'the house', del: 'the house' },
      { pictogram: '🌳', el: 'the tree', del: 'the tree' },
      { pictogram: '🚗', el: 'the car', del: 'the car' },
      { pictogram: '🐕', el: 'the dog', del: 'the dog' },
      { pictogram: '⭐', el: 'the star', del: 'the star' },
      { pictogram: '🌸', el: 'the flower', del: 'the flower' },
      { pictogram: '🍎', el: 'the apple', del: 'the apple' },
      { pictogram: '⚽', el: 'the ball', del: 'the ball' },
      { pictogram: '🪑', el: 'the chair', del: 'the chair' },
      { pictogram: '🐦', el: 'the bird', del: 'the bird' }
    ],
    levels: [
      { id: 1, name: 'Level 1', description: 'Left and right', eje: 'fila', relaciones: ['izq', 'der'] },
      { id: 2, name: 'Level 2', description: 'Above and below', eje: 'columna', relaciones: ['enc', 'deb'] },
      { id: 3, name: 'Level 3', description: 'All mixed', eje: 'mixto', relaciones: ['izq', 'der', 'enc', 'deb'] }
    ]
  }
};
