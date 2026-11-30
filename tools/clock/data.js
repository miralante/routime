/* ============================================================
   Data: The Clock (Routime — autonomy: reading the time).
   Format: DATA[locale] = {
     perRound,             number of questions per round
     modes:    [{ id }]    four mechanics (read, put, convert,
                           situations); app.js dispatches by id.
     levels:   [{ id, name, description, stars,
                 minutes: number[] }]   minute values the round
                                        can show at that level.
     moments:  [{ id, pictogram, hour (0-23) }]   base 24h hour per
                                              moment of day.
   }

   The texts live in strings.<locale>.js:
     App.i18n.t('mode.' + id + '.name' | '.description' | '.question-prompt')
     App.i18n.t('level.' + id + '.name')
     App.i18n.t('timeOfDay.' + id + '.name' | '.question-prompt')

   To extend:
     - new mode → add the id here and its body in app.js, next to the
       other modes.
     - new level → add it here + text in strings.<locale>.js.
     - new timeOfDay → add it here + text in both strings files.

   app.js uses DATA[App.i18n.locale()] || DATA.es (see bank()).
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
      { id: 'breakfast', pictogram: '🥐', hour: 8 },
      { id: 'school',  pictogram: '🏫', hour: 9 },
      { id: 'lunch',   pictogram: '🍽️', hour: 14 },
      { id: 'snack', pictogram: '🍪', hour: 17 },
      { id: 'dinner',     pictogram: '🌙', hour: 21 },
      { id: 'sleep',   pictogram: '😴', hour: 22 }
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
      { id: 'breakfast', pictogram: '🥐', hour: 8 },
      { id: 'school',  pictogram: '🏫', hour: 9 },
      { id: 'lunch',   pictogram: '🍽️', hour: 14 },
      { id: 'snack', pictogram: '🍪', hour: 17 },
      { id: 'dinner',     pictogram: '🌙', hour: 21 },
      { id: 'sleep',   pictogram: '😴', hour: 22 }
    ]
  }
};