/* ============================================================
   Routime — Builders (data)
   Available blocks, world sizes and templates (models).

   - tamanos: the 3 canvas sizes of free mode. They are not
     difficulty levels (there is no right or wrong answer in free
     mode), only how much space the person wants — that is why the
     block palette is ALWAYS the same (the 8 blocks) at any size.
   - templates: each one carries its own gridSize (the canvas adapts
     to the chosen model) and a matrix of block ids (null = free
     cell). Ordered from simplest to most complex.
   The visible names are in strings.js (keys template<Name>, block<Id>
   — no dots: App.i18n.t() reads the dot as a nested key, and a flat
   key 'template.house' NEVER resolves); here only ASCII ids
   (no accents: 'cesped', not 'césped', because the id is used as a
   CSS class and as part of an i18n key).
   ============================================================ */

var DATA = {};

/* Free-mode world sizes */
DATA.tamanos = [
  { id: 'pequeno', cols: 6, rows: 4 },
  { id: 'mediano', cols: 8, rows: 5 },
  { id: 'grande', cols: 10, rows: 6 }
];

/* The 8 blocks, always all available. They are identified by their
   CSS texture (class block-<id>) and their aria-label (key block<Id>
   in strings.js); they have no pictogram. */
DATA.blocks = [
  { id: 'tierra' },
  { id: 'cesped' },
  { id: 'piedra' },
  { id: 'madera' },
  { id: 'agua' },
  { id: 'techo' },
  { id: 'ladrillo' },
  { id: 'arena' }
];

/* Templates (models to copy), from simplest to most complex */
DATA.plantillas = [
  {
    id: 'casita',
    gridSize: { cols: 6, rows: 4 },
    name: 'plantillaCasita',
    matriz: [
      [null, null, 'techo', 'techo', null, null],
      [null, 'madera', 'madera', 'madera', 'madera', null],
      [null, 'madera', 'madera', 'agua', 'madera', null],
      ['cesped', 'cesped', 'tierra', 'tierra', 'cesped', 'cesped']
    ]
  },
  {
    id: 'castillo',
    gridSize: { cols: 6, rows: 4 },
    name: 'plantillaCastillo',
    matriz: [
      ['piedra', 'piedra', 'piedra', 'piedra', 'piedra', 'piedra'],
      ['piedra', null, null, null, null, 'piedra'],
      ['piedra', 'piedra', 'piedra', 'piedra', 'piedra', 'piedra'],
      ['tierra', 'tierra', 'tierra', 'tierra', 'tierra', 'tierra']
    ]
  },
  {
    id: 'piscina',
    gridSize: { cols: 8, rows: 5 },
    name: 'plantillaPiscina',
    matriz: [
      ['cesped', 'cesped', 'cesped', 'cesped', 'cesped', 'cesped', 'cesped', 'cesped'],
      ['cesped', 'piedra', 'piedra', 'piedra', 'piedra', 'piedra', 'piedra', 'cesped'],
      ['cesped', 'piedra', 'agua', 'agua', 'agua', 'agua', 'piedra', 'cesped'],
      ['cesped', 'piedra', 'agua', 'agua', 'agua', 'agua', 'piedra', 'cesped'],
      ['cesped', 'cesped', 'piedra', 'piedra', 'piedra', 'piedra', 'cesped', 'cesped']
    ]
  },
  {
    id: 'puente',
    gridSize: { cols: 8, rows: 5 },
    name: 'plantillaPuente',
    matriz: [
      [null, null, null, null, null, null, null, null],
      [null, null, 'madera', 'madera', 'madera', 'madera', null, null],
      ['agua', 'agua', 'madera', 'madera', 'agua', 'agua', 'agua', 'agua'],
      ['agua', 'agua', 'agua', 'agua', 'agua', 'agua', 'agua', 'agua'],
      ['arena', 'arena', 'arena', 'arena', 'arena', 'arena', 'arena', 'arena']
    ]
  },
  {
    id: 'ciudad',
    gridSize: { cols: 10, rows: 6 },
    name: 'plantillaCiudad',
    matriz: [
      [null, null, null, null, null, null, null, null, null, null],
      ['piedra', 'techo', 'piedra', null, 'ladrillo', 'techo', 'ladrillo', null, 'madera', 'techo'],
      ['piedra', 'piedra', 'piedra', null, 'ladrillo', 'ladrillo', 'ladrillo', null, 'madera', 'madera'],
      ['tierra', 'tierra', 'tierra', 'tierra', 'tierra', 'tierra', 'tierra', 'tierra', 'tierra', 'tierra'],
      ['cesped', 'cesped', 'cesped', 'cesped', 'cesped', 'cesped', 'cesped', 'cesped', 'cesped', 'cesped'],
      [null, null, null, null, null, null, null, null, null, null]
    ]
  },
  {
    id: 'rio',
    gridSize: { cols: 10, rows: 6 },
    name: 'plantillaRio',
    matriz: [
      ['cesped', 'cesped', 'cesped', 'agua', 'agua', 'agua', 'agua', 'cesped', 'cesped', 'cesped'],
      ['cesped', 'madera', 'madera', 'agua', 'agua', 'agua', 'agua', 'piedra', 'piedra', 'piedra'],
      ['tierra', 'tierra', 'tierra', 'agua', 'agua', 'agua', 'agua', 'tierra', 'tierra', 'tierra'],
      ['tierra', null, null, 'agua', 'agua', 'agua', 'agua', null, null, 'tierra'],
      ['piedra', null, null, 'agua', 'agua', 'agua', 'agua', null, null, 'madera'],
      ['piedra', 'piedra', 'piedra', 'agua', 'agua', 'agua', 'agua', 'madera', 'madera', 'madera']
    ]
  }
];
