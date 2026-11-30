/* ============================================================
   Data: Echoes (auditory memory and rhythm — repeating sequences).
   Format: colores = [{ id, nombreKey, frecuencia }] (the 4
   fixed panels of the game) and niveles = [{ id, nombreKey,
   descripcionKey, estrellas, longitud (steps per sequence) }].
   nombreKey/descripcionKey point to texts registered in
   strings.js (App.i18n.t). The frequencies do not depend on the language.
   To extend: add levels with another length.
   app.js uses DATA[App.i18n.locale()].
   ============================================================ */
const COLORES = [
  { id: 'rojo', nameKey: 'colorRojo', frecuencia: 261.63 },
  { id: 'azul', nameKey: 'colorAzul', frecuencia: 329.63 },
  { id: 'verde', nameKey: 'colorVerde', frecuencia: 392.0 },
  { id: 'amarillo', nameKey: 'colorAmarillo', frecuencia: 523.25 }
];

const NIVELES = [
  { id: 1, nameKey: 'nivel1', descriptionKey: 'descripcion3', stars: 1, longitud: 3 },
  { id: 2, nameKey: 'nivel2', descriptionKey: 'descripcion4', stars: 2, longitud: 4 },
  { id: 3, nameKey: 'nivel3', descriptionKey: 'descripcion5', stars: 3, longitud: 5 }
];

const DATA = {
  es: { porRound: 5, colors: COLORES, levels: NIVELES },
  en: { porRound: 5, colors: COLORES, levels: NIVELES }
};
