/* ============================================================
   Data: Coloured Spelling (language — visual spelling).
   The user sees a complete sentence and writes it letter by letter.
   When comparing their text with the correct one, the letters that
   differ are coloured so they can see and fix their own mistakes
   without pressure.
   Format:
   DATA.es / DATA.en = [{ id, name, sentences: [ { pictogram,
     correct: 'CORRECT SENTENCE IN UPPERCASE',
     hint?: 'optional hint' } ] }]
   - correct is in UPPERCASE and WITHOUT written ACCENTS so that the
     match with the person's input is character by character
     (accents are not shown in uppercase following Spanish spelling
     rules, but they are pronounced by App.tts when pressing Listen).
     No special characters are used such as 'ñ': the Spanish ñ is
     kept as it is (UPPERCASE: Ñ).
   - The text is short (Easy Read, §5 rule 1) and works on the real
     spelling mistakes of the language (ES: b/v, c/z/s, g/j, silent h,
     uppercase after a full stop; EN: their/there/they're, silent
     letters, -ed/-ing, double letters).
   - The sentences are shuffled every round (App.utils.shuffle).
   'id' stays the same in es/en to keep the progress when changing
   language. app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
var DATA = {
  es: [
    {
      id: 'level1',
      name: 'Nivel 1 · Mayúsculas y palabra',
      sentences: [
        { pictogram: '🧒', correct: 'EL NINO JUEGA EN EL PARQUE' },
        { pictogram: '🐶', correct: 'MI PERRO SE LLAMA LUNA' },
        { pictogram: '☀️', correct: 'HOY ES UN DIA MUY BONITO' },
        { pictogram: '🏠', correct: 'MI CASA ES GRANDE Y BLANCA' },
        { pictogram: '🐱', correct: 'EL GATO BEBE AGUA FRESCA' },
        { pictogram: '🍎', correct: 'YO COMO UNA MANZANA ROJA' }
      ]
    },
    {
      id: 'level2',
      name: 'Nivel 2 · Letras que se confunden',
      sentences: [
        { pictogram: '🌳', correct: 'EL ARBOL TIENE MUCHAS HOJAS' },
        { pictogram: '☕', correct: 'BEBE UNA TAZA DE CAFE CALIENTE' },
        { pictogram: '🚌', correct: 'EL AUTOBUS LLEGA A LAS OCHO' },
        { pictogram: '🦒', correct: 'LA JIRAFA ES MUY ALTA' },
        { pictogram: '🐘', correct: 'EL ELEFANTE GRIS CAMINA DESPACIO' },
        { pictogram: '🌙', correct: 'POR LA NOCHE CIELO ES OSCURO' }
      ]
    },
    {
      id: 'level3',
      name: 'Nivel 3 · H muda y reglas',
      sentences: [
        { pictogram: '🥚', correct: 'EL HUEVO ESTA EN LA NEVERA' },
        { pictogram: '🏨', correct: 'EL HOTEL ESTA CERCA DEL MAR' },
        { pictogram: '⏰', correct: 'YA ES HORA DE LEVANTARSE' },
        { pictogram: '🗼', correct: 'LA TORRE ES MUY ALTA Y ANCHA' },
        { pictogram: '🍞', correct: 'EL PAN ESTA RICO Y TIENE QUESO' },
        { pictogram: '📚', correct: 'EL LIBRO HABLA DE UNA HADA PEQUENA' }
      ]
    }
  ],
  en: [
    {
      id: 'level1',
      name: 'Level 1 · Capital letters and words',
      sentences: [
        { pictogram: '🧒', correct: 'THE KID PLAYS IN THE PARK' },
        { pictogram: '🐶', correct: 'MY DOG IS CALLED LUNA' },
        { pictogram: '☀️', correct: 'TODAY IS A VERY NICE DAY' },
        { pictogram: '🏠', correct: 'MY HOUSE IS BIG AND WHITE' },
        { pictogram: '🐱', correct: 'THE CAT DRINKS FRESH WATER' },
        { pictogram: '🍎', correct: 'I EAT A RED APPLE' }
      ]
    },
    {
      id: 'level2',
      name: 'Level 2 · Tricky letter pairs',
      sentences: [
        { pictogram: '🪁', correct: 'I FLY A KITE IN THE SKY' },
        { pictogram: '📞', correct: 'I CALL MY GRANDMA ON THE PHONE' },
        { pictogram: '🐘', correct: 'THE ELEPHANT EATS GREEN LEAVES' },
        { pictogram: '🏙️', correct: 'THE CITY IS FULL OF BRIGHT LIGHTS' },
        { pictogram: '🐍', correct: 'THE LONG SNAKE SLEEPS ALL DAY' },
        { pictogram: '🕯️', correct: 'WE LIGHT ONE CANDLE AT NIGHT' }
      ]
    },
    {
      id: 'level3',
      name: 'Level 3 · Silent letters and doubles',
      sentences: [
        { pictogram: '🔪', correct: 'I USE A KNIFE TO CUT THE BREAD' },
        { pictogram: '⏰', correct: 'ONE HOUR HAS SIXTY MINUTES' },
        { pictogram: '🐰', correct: 'THE WHITE RABBIT RUNS IN THE GARDEN' },
        { pictogram: '🪜', correct: 'I CLIMB THE LONG LADDER SLOWLY' },
        { pictogram: '🐝', correct: 'THE LITTLE BEE MAKES SWEET HONEY' },
        { pictogram: '☀️', correct: 'SUMMER IS WARM AND THE DAYS ARE LONG' }
      ]
    }
  ]
};
