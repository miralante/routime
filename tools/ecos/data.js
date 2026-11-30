/* ============================================================
   Datos: Ecos (memoria auditiva y ritmo — repetir secuencias).
   Formato: colores = [{ id, nombreKey, frecuencia }] (los 4
   paneles fijos del juego) y niveles = [{ id, nombreKey,
   descripcionKey, estrellas, longitud (steps por secuencia) }].
   nombreKey/descripcionKey apuntan a textos registrados en
   strings.js (App.i18n.t). Las frecuencias no dependen del idioma.
   Para ampliar: añadir niveles con otra longitud.
   app.js usa DATA[App.i18n.locale()].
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
