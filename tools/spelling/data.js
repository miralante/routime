/* ============================================================
   Data: Complete the Word (language — spelling).
   Each word is seen with one letter covered; you have to choose the
   correct letter among 3 options to complete it correctly written.
   Format:
   DATA.es / DATA.en = [{ id, name, words: [{ pictogram, word, blank,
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
   (i18n.md §3) — in Spanish, letters that get confused because they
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
        { pictogram: '🏠', word: 'CASA', blank: 1, options: ['A', 'E', 'O'] },
        { pictogram: '🐶', word: 'PERRO', blank: 1, options: ['E', 'A', 'O'] },
        { pictogram: '☀️', word: 'SOL', blank: 1, options: ['O', 'A', 'U'] },
        { pictogram: '🌙', word: 'LUNA', blank: 1, options: ['U', 'A', 'O'] },
        { pictogram: '🪑', word: 'MESA', blank: 1, options: ['E', 'A', 'I'] },
        { pictogram: '📖', word: 'LIBRO', blank: 1, options: ['I', 'E', 'A'] },
        { pictogram: '🌸', word: 'FLOR', blank: 2, options: ['O', 'A', 'E'] },
        { pictogram: '👟', word: 'ZAPATO', blank: 1, options: ['A', 'E', 'O'] }
      ]
    },
    {
      id: 'level2',
      name: 'Nivel 2 · Letras que se confunden',
      words: [
        { pictogram: '🐄', word: 'VACA', blank: 0, options: ['V', 'B', 'F'] },
        { pictogram: '🌳', word: 'ÁRBOL', blank: 2, options: ['B', 'V', 'D'] },
        { pictogram: '☁️', word: 'CIELO', blank: 0, options: ['C', 'S', 'Z'] },
        { pictogram: '☕', word: 'TAZA', blank: 2, options: ['Z', 'C', 'S'] },
        { pictogram: '🦒', word: 'JIRAFA', blank: 0, options: ['J', 'G', 'H'] },
        { pictogram: '🧑‍🤝‍🧑', word: 'GENTE', blank: 0, options: ['G', 'J', 'H'] },
        { pictogram: '🔑', word: 'LLAVE', blank: 1, options: ['L', 'Y', 'R'] },
        { pictogram: '🥛', word: 'YOGUR', blank: 0, options: ['Y', 'LL', 'I'] }
      ]
    },
    {
      id: 'level3',
      name: 'Nivel 3 · H y letters dobles',
      words: [
        { pictogram: '🏨', word: 'HOTEL', blank: 0, options: ['H', '—', 'J'] },
        { pictogram: '🥚', word: 'HUEVO', blank: 0, options: ['H', '—', 'G'] },
        { pictogram: '🕐', word: 'AHORA', blank: 1, options: ['H', '—', 'J'] },
        { pictogram: '🦉', word: 'BÚHO', blank: 2, options: ['H', '—', 'J'] },
        { pictogram: '🚗', word: 'CARRO', blank: 3, options: ['R', 'D', 'L'] },
        { pictogram: '🧢', word: 'GORRA', blank: 3, options: ['R', 'D', 'L'] },
        { pictogram: '🗼', word: 'TORRE', blank: 3, options: ['R', 'D', 'L'] },
        { pictogram: '🏘️', word: 'BARRIO', blank: 3, options: ['R', 'D', 'L'] }
      ]
    }
  ],
  en: [
    {
      id: 'level1',
      name: 'Level 1 · Vowels',
      words: [
        { pictogram: '🐱', word: 'CAT', blank: 1, options: ['A', 'E', 'O'] },
        { pictogram: '🐶', word: 'DOG', blank: 1, options: ['O', 'A', 'E'] },
        { pictogram: '☀️', word: 'SUN', blank: 1, options: ['U', 'A', 'O'] },
        { pictogram: '🛏️', word: 'BED', blank: 1, options: ['E', 'A', 'I'] },
        { pictogram: '📖', word: 'BOOK', blank: 1, options: ['O', 'A', 'E'] },
        { pictogram: '🐟', word: 'FISH', blank: 1, options: ['I', 'E', 'A'] },
        { pictogram: '🌙', word: 'MOON', blank: 1, options: ['O', 'A', 'E'] },
        { pictogram: '👟', word: 'SHOE', blank: 2, options: ['O', 'A', 'E'] }
      ]
    },
    {
      id: 'level2',
      name: 'Level 2 · Tricky letter pairs',
      words: [
        { pictogram: '🪁', word: 'KITE', blank: 0, options: ['K', 'C', 'Q'] },
        { pictogram: '🕯️', word: 'CANDLE', blank: 0, options: ['C', 'K', 'S'] },
        { pictogram: '🏙️', word: 'CITY', blank: 0, options: ['C', 'S', 'K'] },
        { pictogram: '🐍', word: 'SNAKE', blank: 0, options: ['S', 'C', 'Z'] },
        { pictogram: '🦒', word: 'GIRAFFE', blank: 0, options: ['G', 'J', 'D'] },
        { pictogram: '🧃', word: 'JUICE', blank: 0, options: ['J', 'G', 'D'] },
        { pictogram: '📱', word: 'PHONE', blank: 0, options: ['P', 'F', 'B'] },
        { pictogram: '🐘', word: 'ELEPHANT', blank: 3, options: ['P', 'F', 'B'] }
      ]
    },
    {
      id: 'level3',
      name: 'Level 3 · Silent letters and doubles',
      words: [
        { pictogram: '🔪', word: 'KNIFE', blank: 0, options: ['K', '—', 'C'] },
        { pictogram: '👍', word: 'THUMB', blank: 4, options: ['B', '—', 'P'] },
        { pictogram: '⏰', word: 'HOUR', blank: 0, options: ['H', '—', 'W'] },
        { pictogram: '🏝️', word: 'ISLAND', blank: 1, options: ['S', '—', 'Z'] },
        { pictogram: '🐰', word: 'RABBIT', blank: 3, options: ['B', 'P', 'D'] },
        { pictogram: '🍮', word: 'PUDDING', blank: 3, options: ['D', 'T', 'B'] },
        { pictogram: '🐱', word: 'KITTEN', blank: 3, options: ['T', 'D', 'P'] },
        { pictogram: '☀️', word: 'SUMMER', blank: 3, options: ['M', 'N', 'B'] }
      ]
    }
  ]
};
