/* ============================================================
   Data: Pairs — symbols and levels.
   simbolos: everyday emojis (chosen at random in each game).
   They are the same in es/en: they are not text, they are pictograms.
   niveles: { id, nombreKey, parejas, estrellas, columnas }
   nombreKey points to a text registered in strings.js (App.i18n.t).
   Progression (rule 13, one change per level): 'columnas' stays fixed
   at 4 in the three levels; the only difficulty variable is 'pairs' (3→4→6).
   To extend: add emojis to simbolos or new levels.
   app.js uses DATA[App.i18n.locale()].
   ============================================================ */
const SIMBOLOS = [
  '🐶', '🐱', '🐰', '🐟', '🐥', '🦋',
  '🍎', '🍌', '🍓', '🥕', '🍞', '🧀',
  '🏠', '🚗', '⚽', '🌞', '🌈', '⭐',
  '👕', '🔑', '📱', '🪥', '🥄', '🎈'
];

const NIVELES = [
  { id: 'facil', nameKey: 'nivelFacil', pairs: 3, stars: 1, columnas: 4 },
  { id: 'medio', nameKey: 'nivelMedio', pairs: 4, stars: 2, columnas: 4 },
  { id: 'dificil', nameKey: 'nivelDificil', pairs: 6, stars: 3, columnas: 4 }
];

const DATA = {
  es: { simbolos: SIMBOLOS, levels: NIVELES },
  en: { simbolos: SIMBOLOS, levels: NIVELES }
};
