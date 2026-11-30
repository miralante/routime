/* ============================================================
   Data: Tracing (fine motor skills — tracing shapes and letters). ES/EN.

   Progressive system in 5 levels:
     1. Straight lines (horizontal, vertical, diagonal) in all
        directions.
     2. Angles and combinations of directions (up, down,
        left, right).
     3. Basic curves (circle, oval, wave, loop).
     4. Straight letters of the alphabet (vowels and consonants without
        a curve).
     5. Curved letters of the alphabet (consonants with a curve).

   There is also a "Free mode" where the user chooses which letters
   to practise (uppercase / lowercase / mixed) and the app
   builds a round with that selection.

   Structure:
     - FORMAS_COMUNES: shared geometric catalogue (ES and EN
       reuse the same points).
     - DATA.<language>.levels: the 5 guided levels.
     - DATA.<language>.alfabeto: lists of uppercase and lowercase
       letters available in that language, with a reference id
       and a name to show.
     - DATA.<language>.porRondaLibre: size of the round when
       the user practises in free mode.

   To extend: add the common shape to the catalogue and then
   reference it in the 'formas' of the matching language.
   ============================================================ */

/* Shared geometry catalogue. The names to show are
   defined in each language. If a letter does not exist in an alphabet,
   it is enough not to include it in its 'alfabeto' list. */
const FORMAS_COMUNES = {
  /* --- Level 1: straight lines, different directions --- */
  lineaHorizontal:  { puntos: [[10, 50], [90, 50]], hint: 'recta-horizontal' },
  lineaVertical:    { puntos: [[50, 10], [50, 90]], hint: 'recta-vertical' },
  lineaDiagonal:    { puntos: [[15, 85], [85, 15]], hint: 'recta-diagonal' },
  lineaDiagonalInv: { puntos: [[15, 15], [85, 85]], hint: 'recta-diagonal' },
  /* --- Level 2: angles and combinations of directions --- */
  angulo:           { puntos: [[20, 15], [20, 85], [80, 85]], hint: 'angulo-L' },
  triangulo:        { puntos: [[50, 15], [85, 85], [15, 85], [50, 15]], hint: 'triangulo' },
  cuadrado:         { puntos: [[20, 20], [80, 20], [80, 80], [20, 80], [20, 20]], hint: 'cuadrado' },
  cruz:             { puntos: [[50, 15], [50, 85], [50, 50], [15, 50], [85, 50]], hint: 'cruz' },
  arrowRight:    { puntos: [[15, 50], [85, 50], [65, 30], [85, 50], [65, 70]], hint: 'flecha-derecha' },
  arrowArriba:     { puntos: [[50, 85], [50, 15], [30, 35], [50, 15], [70, 35]], hint: 'flecha-arriba' },
  /* --- Level 3: basic curves --- */
  circulo: {
    puntos: [[50, 17], [62.6, 19.5], [73.3, 26.7], [80.5, 37.4], [83, 50],
             [80.5, 62.6], [73.3, 73.3], [62.6, 80.5], [50, 83],
             [37.4, 80.5], [26.7, 73.3], [19.5, 62.6], [17, 50],
             [19.5, 37.4], [26.7, 26.7], [37.4, 19.5], [50, 17]],
    hint: 'circulo'
  },
  ovalo: {
    puntos: [[50, 17], [68, 19.5], [80, 35], [83, 50], [80, 65], [68, 80.5],
             [50, 83], [32, 80.5], [20, 65], [17, 50], [20, 35], [32, 19.5], [50, 17]],
    hint: 'ovalo'
  },
  onda: {
    puntos: [[15, 50], [30, 25], [45, 50], [60, 75], [75, 50], [85, 50]],
    hint: 'onda'
  },
  bucle: {
    puntos: [[20, 50], [20, 30], [35, 22], [50, 30], [50, 50],
             [50, 70], [35, 78], [20, 70], [20, 50], [80, 50]],
    hint: 'bucle'
  },
  /* --- Level 4: straight uppercase letters (no curve) --- */
  letterA: { puntos: [[20, 85], [50, 15], [80, 85], [65, 60], [35, 60]], hint: 'letra-A' },
  letterE: { puntos: [[25, 15], [25, 85], [75, 85], [25, 85], [70, 50],
                      [25, 50], [25, 15], [75, 15]], hint: 'letra-E' },
  letterF: { puntos: [[25, 15], [25, 85], [75, 85], [25, 85], [70, 50],
                      [25, 50], [25, 15]], hint: 'letra-F' },
  letterH: { puntos: [[25, 15], [25, 85], [25, 50], [75, 50],
                      [75, 85], [75, 15]], hint: 'letra-H' },
  letterI: { puntos: [[50, 15], [50, 85]], hint: 'letra-I' },
  letterK: { puntos: [[25, 15], [25, 85], [25, 50], [75, 15],
                      [25, 50], [75, 85]], hint: 'letra-K' },
  letterL: { puntos: [[25, 15], [25, 85], [75, 85]], hint: 'letra-L' },
  letterN: { puntos: [[20, 85], [20, 15], [80, 85], [80, 15]], hint: 'letra-N' },
  letterT: { puntos: [[20, 15], [80, 15], [50, 15], [50, 85]], hint: 'letra-T' },
  letterV: { puntos: [[20, 15], [50, 85], [80, 15]], hint: 'letra-V' },
  letterX: { puntos: [[20, 15], [80, 85], [50, 50], [20, 85], [80, 15]], hint: 'letra-X' },
  letterY: { puntos: [[20, 15], [50, 50], [80, 15], [50, 50], [50, 85]], hint: 'letra-Y' },
  letterZ: { puntos: [[20, 15], [80, 15], [20, 85], [80, 85]], hint: 'letra-Z' },
  /* --- Level 5: curved uppercase letters --- */
  letterB: {
    puntos: [[25, 15], [25, 85], [55, 85], [70, 78], [75, 65], [70, 50],
             [25, 50], [55, 50], [70, 35], [75, 22], [55, 15], [25, 15]],
    hint: 'letra-B'
  },
  letterC: {
    puntos: [[75.3, 71.2], [64.8, 79.5], [51.9, 82.9], [38.7, 81], [27.4, 74],
             [19.7, 63.1], [17, 50], [19.7, 36.9], [27.4, 26], [38.7, 19],
             [51.9, 17.1], [64.8, 20.5], [75.3, 28.8]],
    hint: 'letra-C'
  },
  letterD: {
    puntos: [[25, 15], [25, 85], [55, 85], [70, 78], [78, 65], [80, 50],
             [78, 35], [70, 22], [55, 15], [25, 15]],
    hint: 'letra-D'
  },
  letterG: {
    puntos: [[75.3, 71.2], [64.8, 79.5], [51.9, 82.9], [38.7, 81], [27.4, 74],
             [19.7, 63.1], [17, 50], [19.7, 36.9], [27.4, 26], [38.7, 19],
             [51.9, 17.1], [64.8, 20.5], [75.3, 28.8], [75.3, 50], [55, 50]],
    hint: 'letra-G'
  },
  letterJ: {
    puntos: [[60, 15], [60, 65], [58.5, 75], [50, 82], [40, 80],
             [33, 73], [30, 65]],
    hint: 'letra-J'
  },
  letterM: {
    puntos: [[20, 85], [20, 15], [50, 55], [80, 15], [80, 85]],
    hint: 'letra-M'
  },
  letterO: {
    puntos: [[50, 17], [62.6, 19.5], [73.3, 26.7], [80.5, 37.4], [83, 50],
             [80.5, 62.6], [73.3, 73.3], [62.6, 80.5], [50, 83],
             [37.4, 80.5], [26.7, 73.3], [19.5, 62.6], [17, 50],
             [19.5, 37.4], [26.7, 26.7], [37.4, 19.5], [50, 17]],
    hint: 'letra-O'
  },
  letterP: {
    puntos: [[25, 85], [25, 15], [55, 15], [70, 22], [75, 35], [70, 50],
             [55, 50], [25, 50]],
    hint: 'letra-P'
  },
  letterQ: {
    puntos: [[50, 17], [62.6, 19.5], [73.3, 26.7], [80.5, 37.4], [83, 50],
             [80.5, 62.6], [73.3, 73.3], [62.6, 80.5], [50, 83],
             [37.4, 80.5], [26.7, 73.3], [19.5, 62.6], [17, 50],
             [19.5, 37.4], [26.7, 26.7], [37.4, 19.5], [50, 17],
             [55, 55], [85, 85]],
    hint: 'letra-Q'
  },
  letterR: {
    puntos: [[25, 85], [25, 15], [55, 15], [70, 22], [75, 35], [70, 50],
             [55, 50], [25, 50], [55, 50], [75, 85]],
    hint: 'letra-R'
  },
  letterS: {
    puntos: [[70, 20], [35, 20], [30, 35], [70, 50], [65, 70], [30, 80]],
    hint: 'letra-S'
  },
  letterU: {
    puntos: [[28, 20], [28, 62], [29.7, 53.6], [34.4, 46.4], [41.6, 41.7],
             [50, 40], [58.4, 41.7], [65.6, 46.4], [70.3, 53.6], [72, 62],
             [72, 20]],
    hint: 'letra-U'
  },
  letterW: {
    puntos: [[20, 15], [20, 85], [50, 45], [80, 85], [80, 15]],
    hint: 'letra-W'
  },
  /* --- Special Spanish letter: uppercase and lowercase Ñ --- */
  letterEnye: {
    puntos: [[20, 85], [20, 15], [80, 15], [80, 85], [20, 15],
             [20, 35], [80, 35]],
    hint: 'letra-Ñ'
  },
  /* --- Lowercase letters: straight (no curve) --- */
  minusculaA: { puntos: [[50, 85], [30, 25], [70, 25], [50, 85],
                         [40, 55], [60, 55]], hint: 'letra-a' },
  minusculaE: { puntos: [[70, 35], [40, 30], [25, 45], [30, 65], [50, 75],
                         [70, 70], [60, 50], [40, 50], [25, 50]], hint: 'letra-e' },
  minusculaF: { puntos: [[60, 22], [45, 22], [35, 35], [35, 78],
                         [25, 85], [40, 75]], hint: 'letra-f' },
  minusculaH: { puntos: [[25, 78], [25, 25], [25, 50], [60, 50], [70, 60],
                         [70, 85]], hint: 'letra-h' },
  minusculaI: { puntos: [[50, 30], [50, 85], [40, 25], [60, 25], [50, 30]],
                hint: 'letra-i' },
  minusculaK: { puntos: [[25, 78], [25, 25], [25, 55], [65, 35],
                         [25, 55], [65, 80]], hint: 'letra-k' },
  minusculaL: { puntos: [[35, 25], [35, 80], [60, 80]], hint: 'letra-l' },
  minusculaN: { puntos: [[25, 78], [25, 35], [25, 50], [60, 50], [70, 60],
                         [70, 85]], hint: 'letra-n' },
  minusculaT: { puntos: [[30, 30], [70, 30], [50, 30], [50, 80],
                         [40, 85], [60, 80]], hint: 'letra-t' },
  minusculaV: { puntos: [[25, 30], [50, 80], [75, 30]], hint: 'letra-v' },
  minusculaX: { puntos: [[25, 30], [70, 80], [50, 55], [25, 80], [70, 30]],
                hint: 'letra-x' },
  minusculaY: { puntos: [[25, 30], [50, 55], [75, 30], [50, 55], [50, 88],
                         [40, 92], [60, 92]], hint: 'letra-y' },
  minusculaZ: { puntos: [[25, 30], [70, 30], [25, 80], [70, 80]], hint: 'letra-z' },
  /* --- Letters specific to Spanish (lowercase ñ) --- */
  minusculaEnye: {
    puntos: [[25, 78], [25, 35], [25, 50], [60, 50], [70, 60], [70, 85],
             [55, 70], [40, 70], [70, 50], [25, 50], [40, 30], [55, 30], [70, 50]],
    hint: 'letra-ñ'
  },
  /* --- Lowercase letters: curved --- */
  minusculaB: { puntos: [[30, 20], [30, 85], [55, 85], [70, 78], [72, 65],
                         [60, 55], [45, 55], [30, 55], [55, 55], [70, 45],
                         [72, 30], [55, 20], [30, 20]], hint: 'letra-b' },
  minusculaC: {
    puntos: [[70, 50], [65, 35], [50, 28], [35, 35], [28, 50], [35, 65],
             [50, 72], [65, 65]],
    hint: 'letra-c'
  },
  minusculaD: { puntos: [[70, 20], [70, 85], [45, 85], [30, 78], [25, 65],
                         [30, 50], [45, 42], [70, 50]], hint: 'letra-d' },
  minusculaG: {
    puntos: [[70, 50], [65, 35], [50, 28], [35, 35], [28, 50], [35, 65],
             [50, 72], [65, 65], [70, 60], [70, 85], [55, 92], [38, 85]],
    hint: 'letra-g'
  },
  minusculaJ: { puntos: [[60, 30], [60, 80], [55, 92], [40, 92], [35, 80]],
                hint: 'letra-j' },
  minusculaM: { puntos: [[25, 78], [25, 35], [45, 50], [55, 50], [75, 35],
                         [75, 78]], hint: 'letra-m' },
  minusculaO: {
    puntos: [[50, 28], [65, 32], [73, 50], [65, 68], [50, 72], [35, 68],
             [27, 50], [35, 32], [50, 28]],
    hint: 'letra-o'
  },
  minusculaP: { puntos: [[25, 30], [25, 92], [25, 55], [50, 55], [65, 50],
                         [68, 40], [60, 30], [45, 30], [25, 30]], hint: 'letra-p' },
  minusculaQ: {
    puntos: [[50, 28], [65, 32], [73, 50], [65, 68], [50, 72], [35, 68],
             [27, 50], [35, 32], [50, 28], [60, 65], [80, 90]],
    hint: 'letra-q'
  },
  minusculaR: { puntos: [[25, 78], [25, 35], [25, 50], [50, 50], [60, 45],
                         [55, 35], [40, 30], [25, 30]], hint: 'letra-r' },
  minusculaS: {
    puntos: [[65, 35], [35, 35], [28, 45], [35, 55], [60, 60], [65, 70],
             [58, 75], [32, 72]],
    hint: 'letra-s'
  },
  minusculaU: { puntos: [[25, 35], [25, 60], [32, 70], [48, 72], [64, 70],
                         [70, 60], [70, 35], [70, 78], [85, 88]], hint: 'letra-u' },
  minusculaW: { puntos: [[20, 30], [35, 80], [50, 50], [65, 80], [80, 30]],
                hint: 'letra-w' }
};

const DATA = {
  es: {
    porRound: 6,
    tolerancia: 9,
    porRoundFree: 8,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Líneas en todas las direcciones',
        stars: 1,
        formas: [
          { name: 'Línea horizontal',  ref: 'lineaHorizontal' },
          { name: 'Línea vertical',    ref: 'lineaVertical' },
          { name: 'Línea diagonal ↘',  ref: 'lineaDiagonal' },
          { name: 'Línea diagonal ↗',  ref: 'lineaDiagonalInv' },
          { name: 'Línea horizontal',  ref: 'lineaHorizontal' },
          { name: 'Línea vertical',    ref: 'lineaVertical' }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Ángulos y cambios de dirección',
        stars: 2,
        formas: [
          { name: 'Ángulo',     ref: 'angulo' },
          { name: 'Triángulo',  ref: 'triangulo' },
          { name: 'Cuadrado',   ref: 'cuadrado' },
          { name: 'Cruz',       ref: 'cruz' },
          { name: 'Flecha →',   ref: 'arrowRight' },
          { name: 'Flecha ↑',   ref: 'arrowArriba' }
        ]
      },
      {
        id: 3,
        name: 'Nivel 3',
        description: 'Curvas básicas',
        stars: 3,
        formas: [
          { name: 'Círculo', ref: 'circulo' },
          { name: 'Óvalo',   ref: 'ovalo' },
          { name: 'Onda',    ref: 'onda' },
          { name: 'Bucle',   ref: 'bucle' },
          { name: 'Círculo', ref: 'circulo' },
          { name: 'Onda',    ref: 'onda' }
        ]
      },
      {
        id: 4,
        name: 'Nivel 4',
        description: 'Letras rectas del abecedario',
        stars: 4,
        formas: [
          { name: 'Mayúscula I', ref: 'letterI' },
          { name: 'Mayúscula L', ref: 'letterL' },
          { name: 'Mayúscula T', ref: 'letterT' },
          { name: 'Mayúscula V', ref: 'letterV' },
          { name: 'Mayúscula E', ref: 'letterE' },
          { name: 'Mayúscula H', ref: 'letterH' }
        ]
      },
      {
        id: 5,
        name: 'Nivel 5',
        description: 'Letras curvas del abecedario',
        stars: 5,
        formas: [
          { name: 'Mayúscula O', ref: 'letterO' },
          { name: 'Mayúscula C', ref: 'letterC' },
          { name: 'Mayúscula U', ref: 'letterU' },
          { name: 'Mayúscula S', ref: 'letterS' },
          { name: 'Mayúscula D', ref: 'letterD' },
          { name: 'Mayúscula P', ref: 'letterP' }
        ]
      }
    ],
    /* Alphabet catalogue for free mode. Uppercase and
       lowercase are chosen separately. The Ñ only exists in
       Spanish; in English it is left out. */
    alfabeto: {
      mayusculas: [
        { id: 'A', ref: 'letterA' }, { id: 'B', ref: 'letterB' },
        { id: 'C', ref: 'letterC' }, { id: 'D', ref: 'letterD' },
        { id: 'E', ref: 'letterE' }, { id: 'F', ref: 'letterF' },
        { id: 'G', ref: 'letterG' }, { id: 'H', ref: 'letterH' },
        { id: 'I', ref: 'letterI' }, { id: 'J', ref: 'letterJ' },
        { id: 'K', ref: 'letterK' }, { id: 'L', ref: 'letterL' },
        { id: 'M', ref: 'letterM' }, { id: 'N', ref: 'letterN' },
        { id: 'Ñ', ref: 'letterEnye' }, { id: 'O', ref: 'letterO' },
        { id: 'P', ref: 'letterP' }, { id: 'Q', ref: 'letterQ' },
        { id: 'R', ref: 'letterR' }, { id: 'S', ref: 'letterS' },
        { id: 'T', ref: 'letterT' }, { id: 'U', ref: 'letterU' },
        { id: 'V', ref: 'letterV' }, { id: 'W', ref: 'letterW' },
        { id: 'X', ref: 'letterX' }, { id: 'Y', ref: 'letterY' },
        { id: 'Z', ref: 'letterZ' }
      ],
      minusculas: [
        { id: 'a', ref: 'minusculaA' }, { id: 'b', ref: 'minusculaB' },
        { id: 'c', ref: 'minusculaC' }, { id: 'd', ref: 'minusculaD' },
        { id: 'e', ref: 'minusculaE' }, { id: 'f', ref: 'minusculaF' },
        { id: 'g', ref: 'minusculaG' }, { id: 'h', ref: 'minusculaH' },
        { id: 'i', ref: 'minusculaI' }, { id: 'j', ref: 'minusculaJ' },
        { id: 'k', ref: 'minusculaK' }, { id: 'l', ref: 'minusculaL' },
        { id: 'm', ref: 'minusculaM' }, { id: 'n', ref: 'minusculaN' },
        { id: 'ñ', ref: 'minusculaEnye' },
        { id: 'o', ref: 'minusculaO' }, { id: 'p', ref: 'minusculaP' },
        { id: 'q', ref: 'minusculaQ' }, { id: 'r', ref: 'minusculaR' },
        { id: 's', ref: 'minusculaS' }, { id: 't', ref: 'minusculaT' },
        { id: 'u', ref: 'minusculaU' }, { id: 'v', ref: 'minusculaV' },
        { id: 'w', ref: 'minusculaW' }, { id: 'x', ref: 'minusculaX' },
        { id: 'y', ref: 'minusculaY' }, { id: 'z', ref: 'minusculaZ' }
      ]
    }
  },
  en: {
    porRound: 6,
    tolerancia: 9,
    porRoundFree: 8,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Lines in every direction',
        stars: 1,
        formas: [
          { name: 'Horizontal line',  ref: 'lineaHorizontal' },
          { name: 'Vertical line',    ref: 'lineaVertical' },
          { name: 'Diagonal line ↘',  ref: 'lineaDiagonal' },
          { name: 'Diagonal line ↗',  ref: 'lineaDiagonalInv' },
          { name: 'Horizontal line',  ref: 'lineaHorizontal' },
          { name: 'Vertical line',    ref: 'lineaVertical' }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Corners and direction changes',
        stars: 2,
        formas: [
          { name: 'Corner',   ref: 'angulo' },
          { name: 'Triangle', ref: 'triangulo' },
          { name: 'Square',   ref: 'cuadrado' },
          { name: 'Cross',    ref: 'cruz' },
          { name: 'Arrow →',  ref: 'arrowRight' },
          { name: 'Arrow ↑',  ref: 'arrowArriba' }
        ]
      },
      {
        id: 3,
        name: 'Level 3',
        description: 'Basic curves',
        stars: 3,
        formas: [
          { name: 'Circle', ref: 'circulo' },
          { name: 'Oval',   ref: 'ovalo' },
          { name: 'Wave',   ref: 'onda' },
          { name: 'Loop',   ref: 'bucle' },
          { name: 'Circle', ref: 'circulo' },
          { name: 'Wave',   ref: 'onda' }
        ]
      },
      {
        id: 4,
        name: 'Level 4',
        description: 'Straight alphabet letters',
        stars: 4,
        formas: [
          { name: 'Uppercase I', ref: 'letterI' },
          { name: 'Uppercase L', ref: 'letterL' },
          { name: 'Uppercase T', ref: 'letterT' },
          { name: 'Uppercase V', ref: 'letterV' },
          { name: 'Uppercase E', ref: 'letterE' },
          { name: 'Uppercase H', ref: 'letterH' }
        ]
      },
      {
        id: 5,
        name: 'Level 5',
        description: 'Curved alphabet letters',
        stars: 5,
        formas: [
          { name: 'Uppercase O', ref: 'letterO' },
          { name: 'Uppercase C', ref: 'letterC' },
          { name: 'Uppercase U', ref: 'letterU' },
          { name: 'Uppercase S', ref: 'letterS' },
          { name: 'Uppercase D', ref: 'letterD' },
          { name: 'Uppercase P', ref: 'letterP' }
        ]
      }
    ],
    /* The English alphabet shares geometry with the Spanish one; the
       names are localised. Here we do not include the Ñ (it does not exist in
       English). */
    alfabeto: {
      mayusculas: [
        { id: 'A', ref: 'letterA' }, { id: 'B', ref: 'letterB' },
        { id: 'C', ref: 'letterC' }, { id: 'D', ref: 'letterD' },
        { id: 'E', ref: 'letterE' }, { id: 'F', ref: 'letterF' },
        { id: 'G', ref: 'letterG' }, { id: 'H', ref: 'letterH' },
        { id: 'I', ref: 'letterI' }, { id: 'J', ref: 'letterJ' },
        { id: 'K', ref: 'letterK' }, { id: 'L', ref: 'letterL' },
        { id: 'M', ref: 'letterM' }, { id: 'N', ref: 'letterN' },
        { id: 'O', ref: 'letterO' }, { id: 'P', ref: 'letterP' },
        { id: 'Q', ref: 'letterQ' }, { id: 'R', ref: 'letterR' },
        { id: 'S', ref: 'letterS' }, { id: 'T', ref: 'letterT' },
        { id: 'U', ref: 'letterU' }, { id: 'V', ref: 'letterV' },
        { id: 'W', ref: 'letterW' }, { id: 'X', ref: 'letterX' },
        { id: 'Y', ref: 'letterY' }, { id: 'Z', ref: 'letterZ' }
      ],
      minusculas: [
        { id: 'a', ref: 'minusculaA' }, { id: 'b', ref: 'minusculaB' },
        { id: 'c', ref: 'minusculaC' }, { id: 'd', ref: 'minusculaD' },
        { id: 'e', ref: 'minusculaE' }, { id: 'f', ref: 'minusculaF' },
        { id: 'g', ref: 'minusculaG' }, { id: 'h', ref: 'minusculaH' },
        { id: 'i', ref: 'minusculaI' }, { id: 'j', ref: 'minusculaJ' },
        { id: 'k', ref: 'minusculaK' }, { id: 'l', ref: 'minusculaL' },
        { id: 'm', ref: 'minusculaM' }, { id: 'n', ref: 'minusculaN' },
        { id: 'o', ref: 'minusculaO' }, { id: 'p', ref: 'minusculaP' },
        { id: 'q', ref: 'minusculaQ' }, { id: 'r', ref: 'minusculaR' },
        { id: 's', ref: 'minusculaS' }, { id: 't', ref: 'minusculaT' },
        { id: 'u', ref: 'minusculaU' }, { id: 'v', ref: 'minusculaV' },
        { id: 'w', ref: 'minusculaW' }, { id: 'x', ref: 'minusculaX' },
        { id: 'y', ref: 'minusculaY' }, { id: 'z', ref: 'minusculaZ' }
      ]
    }
  }
};