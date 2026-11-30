/* ============================================================
   Data: Calm (guided breathing and relaxation). ES/EN.
   Format: DATA.<language>.levels = [{ id, name, descripcion,
     estrellas, ciclos (number of inhale/exhale repetitions) }]
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   To extend: add a session with a different number of cycles.
   ============================================================ */
const DATA = {
  es: {
    levels: [
      { id: 1, name: 'Sesión corta', description: '3 respiraciones', stars: 1, ciclos: 3 },
      { id: 2, name: 'Sesión media', description: '5 respiraciones', stars: 2, ciclos: 5 },
      { id: 3, name: 'Sesión larga', description: '8 respiraciones', stars: 3, ciclos: 8 }
    ]
  },
  en: {
    levels: [
      { id: 1, name: 'Short session', description: '3 breaths', stars: 1, ciclos: 3 },
      { id: 2, name: 'Medium session', description: '5 breaths', stars: 2, ciclos: 5 },
      { id: 3, name: 'Long session', description: '8 breaths', stars: 3, ciclos: 8 }
    ]
  }
};
