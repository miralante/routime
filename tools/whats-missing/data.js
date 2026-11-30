/* ============================================================
   Datos: ¿Qué falta? (memoria visual a corto plazo).
   Formato: niveles = [{ id, nombreKey, descripcionKey, estrellas,
     cantidad: number (objetos a memorizar) }]
   nombreKey/descripcionKey apuntan a textos registrados en
   strings.js (App.i18n.t).
   pool: string[] — pictos de los que se sortean las escenas
   (debe tener bastantes más elementos que la mayor 'cantidad').
   Los pictos son emojis: iguales en es/en.
   Para ampliar: añadir pictos a 'pool' o niveles nuevos.
   app.js usa DATA[App.i18n.locale()].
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
