/* ============================================================
   Data: The Theatre (memory/attention — building scenes with depth:
   in front/behind, background and foreground).
   Format: DATA.es / DATA.en, each with:
   { perRound,
     referencias: [{ picto, el, del }] (scenery: tree, house…),
     personajes: [{ picto, el }] (who is placed: dog, cat…),
       'el'  → name with article to be a subject ("el perro" / "the dog").
       'del' → form with "of" for the instruction ("del árbol",
               "de la casa"); in English both are "the tree".
     niveles: [{ id, name, description, ordenes }] }
   The stage has 2 rows × 4 columns: the top row is the BACKGROUND
   (it looks smaller) and the bottom one is the FRONT (larger).
   Each scene is GENERATED in app.js: each column gets a
   reference (in a random row) and 'ordenes' are given one at a time ("Put
   the dog in front of the tree") — the correct spot is the other
   row, same column as the named reference. Columns without an instruction act as distractors.
   Progression (rule 13, one change per level): the only variable
   is the number of instructions per scene (2 → 3 → 4). The relations
   (front/behind) and the stage never change.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 3,
    referencias: [
      { picto: '🌳', el: 'el árbol', del: 'del árbol' },
      { picto: '🏠', el: 'la casa', del: 'de la casa' },
      { picto: '⛰️', el: 'la montaña', del: 'de la montaña' },
      { picto: '🏰', el: 'el castillo', del: 'del castillo' },
      { picto: '🌻', el: 'el girasol', del: 'del girasol' },
      { picto: '⛺', el: 'la tienda', del: 'de la tienda' }
    ],
    personajes: [
      { picto: '🐕', el: 'el perro' },
      { picto: '🐈', el: 'el gato' },
      { picto: '👧', el: 'la niña' },
      { picto: '👦', el: 'el niño' },
      { picto: '🐰', el: 'el conejo' },
      { picto: '🦆', el: 'el pato' },
      { picto: '⭐', el: 'la estrella' },
      { picto: '⚽', el: 'la pelota' }
    ],
    levels: [
      { id: 1, name: 'Nivel 1', description: '2 personajes', ordenes: 2 },
      { id: 2, name: 'Nivel 2', description: '3 personajes', ordenes: 3 },
      { id: 3, name: 'Nivel 3', description: '4 personajes', ordenes: 4 }
    ]
  },
  en: {
    porRound: 3,
    referencias: [
      { picto: '🌳', el: 'the tree', del: 'the tree' },
      { picto: '🏠', el: 'the house', del: 'the house' },
      { picto: '⛰️', el: 'the mountain', del: 'the mountain' },
      { picto: '🏰', el: 'the castle', del: 'the castle' },
      { picto: '🌻', el: 'the sunflower', del: 'the sunflower' },
      { picto: '⛺', el: 'the tent', del: 'the tent' }
    ],
    personajes: [
      { picto: '🐕', el: 'the dog' },
      { picto: '🐈', el: 'the cat' },
      { picto: '👧', el: 'the girl' },
      { picto: '👦', el: 'the boy' },
      { picto: '🐰', el: 'the rabbit' },
      { picto: '🦆', el: 'the duck' },
      { picto: '⭐', el: 'the star' },
      { picto: '⚽', el: 'the ball' }
    ],
    levels: [
      { id: 1, name: 'Level 1', description: '2 characters', ordenes: 2 },
      { id: 2, name: 'Level 2', description: '3 characters', ordenes: 3 },
      { id: 3, name: 'Level 3', description: '4 characters', ordenes: 4 }
    ]
  }
};
