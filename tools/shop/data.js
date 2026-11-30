/* ============================================================
   Data: The Shop (autonomy — using money in real life).
   Three activities from a menu (rule 10):

   - 'A purchase' (tienda): a complete guided purchase simulation
     in 3 steps (is there enough? → pay → is the change right?). The
     cases are GENERATED on the fly with the PRODUCTOS bank and the
     NIVELES_IMPORTE ladder. Rule 13: the only variable = the fineness
     of the amounts (whole → with ,50 → with tenths).

   - 'What's left?' (quedame): expense control with chained subtraction
     (you start with a bill and keep buying). The expenses are ALWAYS the
     real price of the product from the bank, so as not to contradict
     the reference prices of 'Much or little?'.
     Same NIVELES_IMPORTE ladder (rule 13).

   - 'Much or little?' (mucho): sense of price. The bank price is the
     REFERENCE for what something usually costs; either the real price
     ("it is fine") or an inflated one ("it is too much") is shown.
     Rule 13: the only variable = how obvious the excess is
     (×10 → ×5 → ×3 multiplier), see MUCHO_BASE.

   ▶ TO ADD A PRODUCT: one line in PRODUCTOS with
     { picto, clave, precio (euros, multiple of 0.05, REALISTIC:
     it is the reference price) } + the name in NOMBRES.es/en.
     The level is derived from the price alone (nivelDePrecio) and the
     product feeds all three activities at once.

   The visual money lives in assets/js/dinero.js (App.dinero).
   Amounts in cents (whole numbers). app.js uses
   DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */

/* Shared amounts ladder (rule 13: the only variable is the
   granularity; 'paso' is the multiple in cents, in bucket). */
const NIVELES_IMPORTE = [
  { id: 1, paso: 100 },
  { id: 2, paso: 50 },
  { id: 3, paso: 10 }
];

/* Ladder of 'Much or little?': the obvious excess. */
const MUCHO_BASE = [
  { id: 1, mult: 10 },
  { id: 2, mult: 5 },
  { id: 3, mult: 3 }
];

/* Ladder of 'Is it trustworthy?': the obvious suspicious bargain
   (rule 13: the only variable = the price divisor). */
const FIAR_BASE = [
  { id: 1, div: 10 },
  { id: 2, div: 5 },
  { id: 3, div: 3 }
];

/* The level of a product is derived ONLY from its price. */
function levelDePrice(cent) {
  if (cent % 100 === 0) return 1;   /* whole euros */
  if (cent % 50 === 0) return 2;    /* ends in ,50 */
  return 3;                         /* tenths (,10 … ,90) */
}

/* ▶ Product bank with realistic reference prices. */
const PRODUCTOS = [
  /* Level 1 — whole-number prices */
  { picto: '🥛', clave: 'leche', precio: 1 },
  { picto: '📓', clave: 'cuaderno', precio: 2 },
  { picto: '🧢', clave: 'gorra', precio: 6 },
  { picto: '⚽', clave: 'balon', precio: 8 },
  { picto: '📕', clave: 'libro', precio: 10 },
  { picto: '🎒', clave: 'backpack', precio: 15 },
  { picto: '🎮', clave: 'videojuego', precio: 25 },
  { picto: '👟', clave: 'zapatillas', precio: 35 },
  /* Level 2 — prices ending in ,50 */
  { picto: '🍪', clave: 'galletas', precio: 1.50 },
  { picto: '🧃', clave: 'zumo', precio: 2.50 },
  { picto: '🍦', clave: 'helado', precio: 2.50 },
  { picto: '🥪', clave: 'bocadillo', precio: 3.50 },
  { picto: '🧴', clave: 'gel', precio: 4.50 },
  { picto: '☕', clave: 'taza', precio: 5.50 },
  { picto: '🧸', clave: 'peluche', precio: 7.50 },
  /* Level 3 — prices with tenths */
  { picto: '✏️', clave: 'sacapuntas', precio: 0.60 },
  { picto: '🍬', clave: 'caramelos', precio: 0.70 },
  { picto: '🍎', clave: 'manzana', precio: 0.90 },
  { picto: '🥐', clave: 'cruasan', precio: 1.10 },
  { picto: '🥖', clave: 'barraPan', precio: 1.20 },
  { picto: '🍫', clave: 'chocolatina', precio: 1.80 },
  { picto: '🔋', clave: 'pilas', precio: 2.60 },
  { picto: '🧴', clave: 'champu', precio: 3.90 },
  { picto: '🧣', clave: 'bufanda', precio: 6.90 }
];

/* Name of each product, per language (key -> name). */
const NOMBRES = {
  es: {
    leche: 'La leche', cuaderno: 'El cuaderno', gorra: 'La gorra', balon: 'El balón',
    libro: 'El libro', backpack: 'La mochila', videojuego: 'El videojuego', zapatillas: 'Las zapatillas',
    galletas: 'Las galletas', zumo: 'El zumo', helado: 'El helado', bocadillo: 'El bocadillo',
    gel: 'El gel de ducha', taza: 'La taza', peluche: 'El peluche',
    sacapuntas: 'El sacapuntas', caramelos: 'Los caramelos', manzana: 'La manzana',
    cruasan: 'El cruasán', barraPan: 'La barra de pan', chocolatina: 'La chocolatina',
    pilas: 'Las pilas', champu: 'El champú', bufanda: 'La bufanda'
  },
  en: {
    leche: 'The milk', cuaderno: 'The notebook', gorra: 'The cap', balon: 'The ball',
    libro: 'The book', backpack: 'The backpack', videojuego: 'The video game', zapatillas: 'The trainers',
    galletas: 'The biscuits', zumo: 'The juice', helado: 'The ice cream', bocadillo: 'The sandwich',
    gel: 'The shower gel', taza: 'The mug', peluche: 'The teddy bear',
    sacapuntas: 'The pencil sharpener', caramelos: 'The sweets', manzana: 'The apple',
    cruasan: 'The croissant', barraPan: 'The loaf of bread', chocolatina: 'The chocolate bar',
    pilas: 'The batteries', champu: 'The shampoo', bufanda: 'The scarf'
  }
};

/* Name and description of each level, per language. */
const NIVELES_TXT = {
  es: {
    importe: { 1: 'Importes enteros', 2: 'Con 50 céntimos', 3: 'Con 10 y 20 céntimos' },
    mucho: { 1: 'Diferencias enormes', 2: 'Diferencias grandes', 3: 'Diferencias claras' },
    credit: { 1: 'Gangas imposibles', 2: 'Gangas enormes', 3: 'Gangas claras' }
  },
  en: {
    importe: { 1: 'Whole amounts', 2: 'With 50 cents', 3: 'With 10 and 20 cents' },
    mucho: { 1: 'Huge differences', 2: 'Big differences', 3: 'Clear differences' },
    credit: { 1: 'Impossible bargains', 2: 'Huge bargains', 3: 'Clear bargains' }
  }
};

function construirShop(loc) {
  var txt = NIVELES_TXT[loc] || NIVELES_TXT.es;
  var names = NOMBRES[loc] || NOMBRES.es;
  var prefijo = loc === 'en' ? 'Level ' : 'Nivel ';

  var productos = PRODUCTOS.map(function (p) {
    var cent = Math.round(p.precio * 100);
    return { picto: p.picto, name: names[p.clave] || p.clave, priceCent: cent, bucket: levelDePrice(cent) };
  });

  var importe = NIVELES_IMPORTE.map(function (n) {
    return { id: n.id, name: prefijo + n.id, description: txt.importe[n.id], paso: n.paso };
  });

  var mucho = MUCHO_BASE.map(function (n) {
    return { id: n.id, name: prefijo + n.id, description: txt.mucho[n.id], mult: n.mult };
  });

  var credit = FIAR_BASE.map(function (n) {
    return { id: n.id, name: prefijo + n.id, description: txt.credit[n.id], div: n.div };
  });

  return {
    porRound: 6,
    porRoundShop: 3,
    productos: productos,
    importe: { levels: importe },
    mucho: { levels: mucho },
    credit: { levels: credit }
  };
}

const DATA = {
  es: construirShop('es'),
  en: construirShop('en')
};
