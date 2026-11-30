/* ============================================================
   Datos: Parejas — símbolos y niveles.
   simbolos: emojis cotidianos (se eligen al azar en cada partida).
   Son iguales en es/en: no son text, son pictogramas.
   niveles: { id, nombreKey, parejas, estrellas, columnas }
   nombreKey apunta a un text registrado en strings.js (App.i18n.t).
   Progresión (regla 13, un solo cambio por nivel): 'columnas' se
   mantiene fija en 4 en los tres niveles; la única variable de
   dificultad es 'pairs' (3→4→6).
   Para ampliar: añadir emojis a simbolos o niveles nuevos.
   app.js usa DATA[App.i18n.locale()].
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
