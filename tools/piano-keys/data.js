/* ============================================================
   Data: Piano (musical notes, independent of the language).
   Format:
   - DATA.melodiasSeguir = [{ id, secuencia: string[] }] — mode
     "Follow the melody". The name is NOT here: it is text and lives in
     strings.js. app.js looks it up with MELODIA_KEYS[id] (see app.js).
   - DATA.canciones = [{ id, dificultad: 'facil'|'media', secuencia }]
     — mode "Songs". The name is not here either, same pattern
     with CANCION_KEYS (see app.js). 'dificultad' is translated with
     App.i18n.t('dificultad' + Facil/Media).
   The notes are do-re-mi-... in Anglo-Saxon notation (C D E F G A B,
   sharps with #): they are musical data, they do not change with the language.
   To extend: add a new melody or song with an id, its
   secuencia, and its name in strings.js (es and en).
   ============================================================ */
const DATA = {
  melodiasSeguir: [
    { id: 'ascendente', secuencia: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'] },
    { id: 'descendente', secuencia: ['C', 'B', 'A', 'G', 'F', 'E', 'D', 'C'] },
    { id: 'doremi', secuencia: ['C', 'D', 'E', 'C', 'E', 'D', 'C'] },
    { id: 'arcoiris', secuencia: ['C', 'E', 'G', 'C', 'G', 'E', 'C'] },
    { id: 'ondina', secuencia: ['E', 'F', 'G', 'A', 'G', 'F', 'E', 'D', 'C'] }
  ],

  canciones: [
    {
      id: 'cumpleanos', difficulty: 'facil',
      secuencia: ['C', 'C', 'D', 'C', 'F', 'E', 'C', 'C', 'D', 'C', 'G', 'F', 'C', 'C', 'C', 'A', 'F', 'E', 'D', 'B', 'B', 'A', 'F', 'G', 'F']
    },
    {
      id: 'estrellita', difficulty: 'facil',
      secuencia: ['C', 'C', 'G', 'G', 'A', 'A', 'G', 'F', 'F', 'E', 'E', 'D', 'D', 'C']
    },
    {
      /* "Himno de la alegría" (Beethoven) / "Ode to Joy": there used
         to be a second entry here ("Twinkle") with the SAME sequence
         as "estrellita" — they're the same melody in two languages,
         not two different songs. Replaced with a genuinely different
         song so content isn't repeated. */
      id: 'himnoalegria', difficulty: 'media',
      secuencia: ['E', 'E', 'F', 'G', 'G', 'F', 'E', 'D', 'C', 'C', 'D', 'E', 'D', 'C']
    },
    {
      id: 'verde', difficulty: 'media',
      secuencia: ['E', 'E', 'E', 'E', 'E', 'E', 'E', 'G', 'C', 'D', 'E', 'F', 'F', 'F', 'F', 'F', 'E', 'E', 'E', 'E', 'E', 'E', 'E', 'D', 'D', 'E', 'D', 'G']
    }
  ]
};
