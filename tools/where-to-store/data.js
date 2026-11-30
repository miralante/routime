/* ============================================================
   Data: Where Do I Store It? (autonomy — home organisation),
   es/en.
   Format: DATA[locale] = { perRound, levels: [{ id, name,
     description, stars, categories: string[] (the places of
     that level), items: [{ pictogram, word, category }] }] }
   The 'category' of each item must match one of the values of
   'categories' in the same level (Wardrobe/Fridge/Backpack).
   Order: the items of each level are grouped by place (category),
   in the order of 'categories'. app.js goes through them in sequence.
   Progression (rule 13, one change per level): level 1 uses
   objects very typical of each place; level 2 keeps the same 3
   places and only changes to less obvious objects.
   Same pictograms in both languages. app.js uses DATA[App.i18n.locale()].
   To extend: add items to the matching group (place) in
   both languages, keeping es/en parity.
   ============================================================ */
const DATA = {
  es: {
    perRound: 10,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Objetos muy típicos',
        stars: 1,
        categories: ['Armario', 'Nevera', 'Mochila'],
        items: [
          { pictogram: '👕', word: 'Camiseta', category: 'Armario' },
          { pictogram: '👖', word: 'Pantalón', category: 'Armario' },
          { pictogram: '🧦', word: 'Calcetines', category: 'Armario' },
          { pictogram: '🧥', word: 'Abrigo', category: 'Armario' },
          { pictogram: '🧤', word: 'Guantes', category: 'Armario' },
          { pictogram: '👔', word: 'Camisa', category: 'Armario' },
          { pictogram: '🥛', word: 'Leche', category: 'Nevera' },
          { pictogram: '🧀', word: 'Queso', category: 'Nevera' },
          { pictogram: '🍎', word: 'Manzana', category: 'Nevera' },
          { pictogram: '🥚', word: 'Huevos', category: 'Nevera' },
          { pictogram: '🍦', word: 'Yogur', category: 'Nevera' },
          { pictogram: '🥕', word: 'Zanahorias', category: 'Nevera' },
          { pictogram: '📓', word: 'Cuaderno', category: 'Mochila' },
          { pictogram: '✏️', word: 'Lápiz', category: 'Mochila' },
          { pictogram: '📖', word: 'Libro', category: 'Mochila' },
          { pictogram: '🖊️', word: 'Estuche', category: 'Mochila' },
          { pictogram: '✂️', word: 'Tijeras', category: 'Mochila' }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Objetos menos evidentes',
        stars: 2,
        categories: ['Armario', 'Nevera', 'Mochila'],
        items: [
          { pictogram: '🧣', word: 'Bufanda', category: 'Armario' },
          { pictogram: '👟', word: 'Zapatillas', category: 'Armario' },
          { pictogram: '👗', word: 'Vestido', category: 'Armario' },
          { pictogram: '🧢', word: 'Gorro', category: 'Armario' },
          { pictogram: '🩳', word: 'Pijama', category: 'Armario' },
          { pictogram: '🩱', word: 'Bañador', category: 'Armario' },
          { pictogram: '🧈', word: 'Mantequilla', category: 'Nevera' },
          { pictogram: '🧃', word: 'Zumo', category: 'Nevera' },
          { pictogram: '🐟', word: 'Pescado', category: 'Nevera' },
          { pictogram: '🥓', word: 'Jamón', category: 'Nevera' },
          { pictogram: '🥗', word: 'Ensalada que ha sobrado', category: 'Nevera' },
          { pictogram: '🍇', word: 'Uvas', category: 'Nevera' },
          { pictogram: '📏', word: 'Regla', category: 'Mochila' },
          { pictogram: '📅', word: 'Agenda', category: 'Mochila' },
          { pictogram: '🍶', word: 'Botella de agua', category: 'Mochila' },
          { pictogram: '🧮', word: 'Calculadora', category: 'Mochila' },
          { pictogram: '🖍️', word: 'Rotuladores', category: 'Mochila' }
        ]
      }
    ]
  },

  en: {
    perRound: 10,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Very typical objects',
        stars: 1,
        categories: ['Wardrobe', 'Fridge', 'Backpack'],
        items: [
          { pictogram: '👕', word: 'T-shirt', category: 'Wardrobe' },
          { pictogram: '👖', word: 'Trousers', category: 'Wardrobe' },
          { pictogram: '🧦', word: 'Socks', category: 'Wardrobe' },
          { pictogram: '🧥', word: 'Coat', category: 'Wardrobe' },
          { pictogram: '🧤', word: 'Gloves', category: 'Wardrobe' },
          { pictogram: '👔', word: 'Shirt', category: 'Wardrobe' },
          { pictogram: '🥛', word: 'Milk', category: 'Fridge' },
          { pictogram: '🧀', word: 'Cheese', category: 'Fridge' },
          { pictogram: '🍎', word: 'Apple', category: 'Fridge' },
          { pictogram: '🥚', word: 'Eggs', category: 'Fridge' },
          { pictogram: '🍦', word: 'Yoghurt', category: 'Fridge' },
          { pictogram: '🥕', word: 'Carrots', category: 'Fridge' },
          { pictogram: '📓', word: 'Notebook', category: 'Backpack' },
          { pictogram: '✏️', word: 'Pencil', category: 'Backpack' },
          { pictogram: '📖', word: 'Book', category: 'Backpack' },
          { pictogram: '🖊️', word: 'Pencil case', category: 'Backpack' },
          { pictogram: '✂️', word: 'Scissors', category: 'Backpack' }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Less obvious objects',
        stars: 2,
        categories: ['Wardrobe', 'Fridge', 'Backpack'],
        items: [
          { pictogram: '🧣', word: 'Scarf', category: 'Wardrobe' },
          { pictogram: '👟', word: 'Trainers', category: 'Wardrobe' },
          { pictogram: '👗', word: 'Dress', category: 'Wardrobe' },
          { pictogram: '🧢', word: 'Cap', category: 'Wardrobe' },
          { pictogram: '🩳', word: 'Pyjamas', category: 'Wardrobe' },
          { pictogram: '🩱', word: 'Swimsuit', category: 'Wardrobe' },
          { pictogram: '🧈', word: 'Butter', category: 'Fridge' },
          { pictogram: '🧃', word: 'Juice', category: 'Fridge' },
          { pictogram: '🐟', word: 'Fish', category: 'Fridge' },
          { pictogram: '🥓', word: 'Ham', category: 'Fridge' },
          { pictogram: '🥗', word: 'Leftover salad', category: 'Fridge' },
          { pictogram: '🍇', word: 'Grapes', category: 'Fridge' },
          { pictogram: '📏', word: 'Ruler', category: 'Backpack' },
          { pictogram: '📅', word: 'Planner', category: 'Backpack' },
          { pictogram: '🍶', word: 'Water bottle', category: 'Backpack' },
          { pictogram: '🧮', word: 'Calculator', category: 'Backpack' },
          { pictogram: '🖍️', word: 'Felt-tip pens', category: 'Backpack' }
        ]
      }
    ]
  }
};
