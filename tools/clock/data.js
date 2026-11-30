/* ============================================================
   Datos: El Reloj (Routime — autonomía: leer la hora).
   Formato: DATA[locale] = {
     porRonda,             number of questions per round
     modos:    [{ id }]    four mechanics (leer, poner, convertir,
                           situaciones); app.js dispatcha por id.
     niveles:  [{ id, name, descripcion, estrellas,
                 minutos: number[] }]   minute values the round
                                        can show at that level.
     momentos: [{ id, picto, hora (0-23) }]   base 24h hour per
                                              moment of day.
   }

   Los textos viven en strings.<locale>.js:
     App.i18n.t('modo.' + id + '.name' | '.descripcion' | '.question-prompt')
     App.i18n.t('nivel.' + id + '.name')
     App.i18n.t('timeOfDay.' + id + '.name' | '.question-prompt')

   Para ampliar:
     - nuevo modo → añadir id aquí y su cuerpo en app.js bajo el
       mismo `runModo(modoId, ...)`.
     - nuevo nivel → añadir aquí + text en strings.<locale>.js.
     - nuevo timeOfDay → añadir aquí + text en ambos strings.

   app.js usa DATA[App.i18n.locale()] || DATA.es (ver banco()).
   ============================================================ */
var DATA = {
  es: {
    perRound: 8,
    modes: [
      { id: 'read' },
      { id: 'put' },
      { id: 'convert' },
      { id: 'situations' }
    ],
    levels: [
      { id: 1, name: 'Nivel 1', description: 'Horas en punto', stars: 1, minutes: [0] },
      { id: 2, name: 'Nivel 2', description: 'Y media',        stars: 2, minutes: [0, 30] },
      { id: 3, name: 'Nivel 3', description: 'Y cuarto, menos cuarto', stars: 3, minutes: [0, 15, 30, 45] }
    ],
    moments: [
      { id: 'breakfast', picto: '🥐', hour: 8 },
      { id: 'school',  picto: '🏫', hour: 9 },
      { id: 'lunch',   picto: '🍽️', hour: 14 },
      { id: 'snack', picto: '🍪', hour: 17 },
      { id: 'dinner',     picto: '🌙', hour: 21 },
      { id: 'sleep',   picto: '😴', hour: 22 }
    ]
  },
  en: {
    perRound: 8,
    modes: [
      { id: 'read' },
      { id: 'put' },
      { id: 'convert' },
      { id: 'situations' }
    ],
    levels: [
      { id: 1, name: 'Level 1', description: "O'clock",       stars: 1, minutes: [0] },
      { id: 2, name: 'Level 2', description: 'Half past',     stars: 2, minutes: [0, 30] },
      { id: 3, name: 'Level 3', description: 'Quarters past / to', stars: 3, minutes: [0, 15, 30, 45] }
    ],
    moments: [
      { id: 'breakfast', picto: '🥐', hour: 8 },
      { id: 'school',  picto: '🏫', hour: 9 },
      { id: 'lunch',   picto: '🍽️', hour: 14 },
      { id: 'snack', picto: '🍪', hour: 17 },
      { id: 'dinner',     picto: '🌙', hour: 21 },
      { id: 'sleep',   picto: '😴', hour: 22 }
    ]
  }
};