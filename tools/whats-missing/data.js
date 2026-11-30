/* ============================================================
   Data: What's Missing? (short-term visual memory).
   Format: niveles = [{ id, nombreKey, descripcionKey, estrellas,
     cantidad: number (objects to memorise) }]
   nombreKey/descripcionKey point to texts registered in
   strings.js (App.i18n.t).
   pool: string[] — pictograms from which the scenes are drawn
   (it must have quite a few more elements than the largest 'cantidad').
   The pictograms are emojis: the same in es/en.
   To extend: add pictograms to 'pool' or new levels.
   app.js uses DATA[App.i18n.locale()].
   ============================================================ */
const POOL = [
  '🍎', '🍌', '⚽', '📚', '🧸', '🎈', '🔑', '👟',
  '🕶️', '☂️', '🎧', '📱', '✏️', '🧦', '🍪', '🚗',
  '🎁', '🧩', '🖍️', '🍉'
];

const NIVELES = [
  { id: 1, nameKey: 'nivel1', descriptionKey: 'descripcion4', stars: 1, cantidad: 4 },
  { id: 2, nameKey: 'nivel2', descriptionKey: 'descripcion5', stars: 2, cantidad: 5 },
  { id: 3, nameKey: 'nivel3', descriptionKey: 'descripcion6', stars: 3, cantidad: 6 }
];

const DATA = {
  es: { porRound: 6, pool: POOL, levels: NIVELES },
  en: { porRound: 6, pool: POOL, levels: NIVELES }
};
