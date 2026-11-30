/* ============================================================
   Data: Complete the Word (language — spelling).
   Each word is seen with one letter covered; you have to choose the
   correct letter among 3 options to complete it correctly written.
   Format:
   DATA.es / DATA.en = [{ id, name, words: [{ picto, word, blank,
     options: string[3] }] }]
   - 'word' is the complete word, correctly written, in uppercase.
   - 'blank' is the index (0 = first letter) of the letter that is
     covered. app.js replaces it with a gap and rebuilds the complete
     word when correct.
   - 'options' are the 3 letters offered; options[0] is always the
     correct one (app.js shuffles them when painted).
   - '—' in the options stands for "no letter" (to show that a silent
     letter, like the H, cannot be omitted even though it is not heard).
   The 'id' of each group stays the same in es/en to keep the
   progress when changing language. The groups are not a translation
   of each other: each language has its own real spelling difficulties
   (I18N.md §3) — in Spanish, letters that get confused because they
   sound the same (b/v, c/z, g/j, ll/y) and the silent h; in English,
   pairs of letters that sound the same (c/k, soft c/s, soft g/j, the
   "ph" spelling) and silent or double letters.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
var DATA = {
  es: [
    {
      id: 'level1',
      name: 'Nivel 1 · Vocales',
      words: [
        { picto: '🏠', word: 'CASA', blank: 1, options: ['A', 'E', 'O'] },
        { picto: '🐶', word: 'PERRO', blank: 1, options: ['E', 'A', 'O'] },
        { picto: '☀️', word: 'SOL', blank: 1, options: ['O', 'A', 'U'] },
        { picto: '🌙', word: 'LUNA', blank: 1, options: ['U', 'A', 'O'] },
        { picto: '🪑', word: 'MESA', blank: 1, options: ['E', 'A', 'I'] },
        { picto: '📖', word: 'LIBRO', blank: 1, options: ['I', 'E', 'A'] },
        { picto: '🌸', word: 'FLOR', blank: 2, options: ['O', 'A', 'E'] },
        { picto: '👟', word: 'ZAPATO', blank: 1, options: ['A', 'E', 'O'] }
      ]
    },
    {
      id: 'level2',
      name: 'Nivel 2 · Letras que se confunden',
      words: [
        { picto: '🐄', word: 'VACA', blank: 0, options: ['V', 'B', 'F'] },
        { picto: '🌳', word: 'ÁRBOL', blank: 2, options: ['B', 'V', 'D'] },
        { picto: '☁️', word: 'CIELO', blank: 0, options: ['C', 'S', 'Z'] },
        { picto: '☕', word: 'TAZA', blank: 2, options: ['Z', 'C', 'S'] },
        { picto: '🦒', word: 'JIRAFA', blank: 0, options: ['J', 'G', 'H'] },
        { picto: '🧑‍🤝‍🧑', word: 'GENTE', blank: 0, options: ['G', 'J', 'H'] },
        { picto: '🔑', word: 'LLAVE', blank: 1, options: ['L', 'Y', 'R'] },
        { picto: '🥛', word: 'YOGUR', blank: 0, options: ['Y', 'LL', 'I'] }
      ]
    },
    {
      id: 'level3',
      name: 'Nivel 3 · H y letters dobles',
      words: [
        { picto: '🏨', word: 'HOTEL', blank: 0, options: ['H', '—', 'J'] },
        { picto: '🥚', word: 'HUEVO', blank: 0, options: ['H', '—', 'G'] },
        { picto: '🕐', word: 'AHORA', blank: 1, options: ['H', '—', 'J'] },
        { picto: '🦉', word: 'BÚHO', blank: 2, options: ['H', '—', 'J'] },
        { picto: '🚗', word: 'CARRO', blank: 3, options: ['R', 'D', 'L'] },
        { picto: '🧢', word: 'GORRA', blank: 3, options: ['R', 'D', 'L'] },
        { picto: '🗼', word: 'TORRE', blank: 3, options: ['R', 'D', 'L'] },
        { picto: '🏘️', word: 'BARRIO', blank: 3, options: ['R', 'D', 'L'] }
      ]
    }
  ],
  en: [
    {
      id: 'level1',
      name: 'Level 1 · Vowels',
      words: [
        { picto: '🐱', word: 'CAT', blank: 1, options: ['A', 'E', 'O'] },
        { picto: '🐶', word: 'DOG', blank: 1, options: ['O', 'A', 'E'] },
        { picto: '☀️', word: 'SUN', blank: 1, options: ['U', 'A', 'O'] },
        { picto: '🛏️', word: 'BED', blank: 1, options: ['E', 'A', 'I'] },
        { picto: '📖', word: 'BOOK', blank: 1, options: ['O', 'A', 'E'] },
        { picto: '🐟', word: 'FISH', blank: 1, options: ['I', 'E', 'A'] },
        { picto: '🌙', word: 'MOON', blank: 1, options: ['O', 'A', 'E'] },
        { picto: '👟', word: 'SHOE', blank: 2, options: ['O', 'A', 'E'] }
      ]
    },
    {
      id: 'level2',
      name: 'Level 2 · Tricky letter pairs',
      words: [
        { picto: '🪁', word: 'KITE', blank: 0, options: ['K', 'C', 'Q'] },
        { picto: '🕯️', word: 'CANDLE', blank: 0, options: ['C', 'K', 'S'] },
        { picto: '🏙️', word: 'CITY', blank: 0, options: ['C', 'S', 'K'] },
        { picto: '🐍', word: 'SNAKE', blank: 0, options: ['S', 'C', 'Z'] },
        { picto: '🧌', word: 'GIANT', blank: 0, options: ['G', 'J', 'D'] },
        { picto: '🧃', word: 'JUICE', blank: 0, options: ['J', 'G', 'D'] },
        { picto: '📱', word: 'PHONE', blank: 0, options: ['P', 'F', 'B'] },
        { picto: '🐘', word: 'ELEPHANT', blank: 3, options: ['P', 'F', 'B'] }
      ]
    },
    {
      id: 'level3',
      name: 'Level 3 · Silent letters and doubles',
      words: [
        { picto: '🔪', word: 'KNIFE', blank: 0, options: ['K', '—', 'C'] },
        { picto: '👍', word: 'THUMB', blank: 4, options: ['B', '—', 'P'] },
        { picto: '⏰', word: 'HOUR', blank: 0, options: ['H', '—', 'W'] },
        { picto: '🏝️', word: 'ISLAND', blank: 1, options: ['S', '—', 'Z'] },
        { picto: '🐰', word: 'RABBIT', blank: 3, options: ['B', 'P', 'D'] },
        { picto: '🪜', word: 'LADDER', blank: 3, options: ['D', 'T', 'B'] },
        { picto: '🐱', word: 'KITTEN', blank: 3, options: ['T', 'D', 'P'] },
        { picto: '☀️', word: 'SUMMER', blank: 3, options: ['M', 'N', 'B'] }
      ]
    }
  ]
};
