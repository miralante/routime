/* ============================================================
   Data: The Shopping (reasoning / autonomy — instrumental daily
   living: supermarket sections and planning the shopping list).
   Format: DATA.es / DATA.en, each with:
   { sections: { perRound, levels: [{ id, name, description,
       stars, categories: string[3], items: [{ picto, word,
       category }] }] },
     list: { perRound, moments: string[3] (shared by all levels),
       levels: [{ id, name, description, stars,
       items: [{ picto, word, timeOfDay }] }] } }
   Two independent activities, chosen from a menu (rule 10):
   - 'sections': exact clone of the "Where do I store it?" engine:
     product -> supermarket section (Fruit/Meat/Cleaning). Rule 13:
     the only variable per level is how obvious the product is.
   - 'list': exact clone of the "Parts of the day" engine: product ->
     meal of the day (Breakfast/Lunch/Dinner), building a visual list
     per box. Rule 13: the only variable per level is how obvious the
     product is.
   It closes the instrumental daily-living chain together with
   The Purse (paying) and The Home (cooking).
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    sections: {
      perRound: 10,
      levels: [
        {
          id: 1,
          name: 'Nivel 1',
          description: 'Productos muy claros',
          stars: 1,
          categories: ['Frutería', 'Carnicería', 'Limpieza'],
          items: [
            { picto: '🍎', word: 'Manzana', category: 'Frutería' },
            { picto: '🍌', word: 'Plátano', category: 'Frutería' },
            { picto: '🍇', word: 'Uvas', category: 'Frutería' },
            { picto: '🍊', word: 'Naranja', category: 'Frutería' },
            { picto: '🍗', word: 'Pollo', category: 'Carnicería' },
            { picto: '🥩', word: 'Filete de ternera', category: 'Carnicería' },
            { picto: '🌭', word: 'Salchichas', category: 'Carnicería' },
            { picto: '🥓', word: 'Bacon', category: 'Carnicería' },
            { picto: '🧽', word: 'Estropajo', category: 'Limpieza' },
            { picto: '🧴', word: 'Detergente', category: 'Limpieza' },
            { picto: '🧻', word: 'Papel higiénico', category: 'Limpieza' },
            { picto: '🧹', word: 'Escoba', category: 'Limpieza' },
            { picto: '🍓', word: 'Fresas', category: 'Frutería' },
            { picto: '🧼', word: 'Pastilla de jabón', category: 'Limpieza' }
          ]
        },
        {
          id: 2,
          name: 'Nivel 2',
          description: 'Productos menos evidentes',
          stars: 2,
          categories: ['Frutería', 'Carnicería', 'Limpieza'],
          items: [
            { picto: '🍋', word: 'Limón', category: 'Frutería' },
            { picto: '🥔', word: 'Patata', category: 'Frutería' },
            { picto: '🧄', word: 'Ajo', category: 'Frutería' },
            { picto: '🍅', word: 'Tomate', category: 'Frutería' },
            { picto: '🦃', word: 'Pavo', category: 'Carnicería' },
            { picto: '🍖', word: 'Costillas', category: 'Carnicería' },
            { picto: '🥚', word: 'Huevos', category: 'Carnicería' },
            { picto: '🐔', word: 'Muslos de pollo', category: 'Carnicería' },
            { picto: '🧼', word: 'Jabón de manos', category: 'Limpieza' },
            { picto: '🪣', word: 'Cubo', category: 'Limpieza' },
            { picto: '🧺', word: 'Cesta de la ropa', category: 'Limpieza' },
            { picto: '🧤', word: 'Guantes de goma', category: 'Limpieza' },
            { picto: '🥬', word: 'Acelgas', category: 'Frutería' },
            { picto: '🧆', word: 'Albóndigas', category: 'Carnicería' }
          ]
        }
      ]
    },
    list: {
      perRound: 8,
      moments: ['Desayuno', 'Comida', 'Cena'],
      levels: [
        {
          id: 1,
          name: 'Nivel 1',
          description: 'Productos muy claros',
          stars: 1,
          items: [
            { picto: '🥛', word: 'Leche', timeOfDay: 'Desayuno' },
            { picto: '🥐', word: 'Cruasán', timeOfDay: 'Desayuno' },
            { picto: '🍞', word: 'Pan de molde', timeOfDay: 'Desayuno' },
            { picto: '🍯', word: 'Miel', timeOfDay: 'Desayuno' },
            { picto: '🍚', word: 'Arroz', timeOfDay: 'Comida' },
            { picto: '🥔', word: 'Patatas', timeOfDay: 'Comida' },
            { picto: '🍅', word: 'Tomate frito', timeOfDay: 'Comida' },
            { picto: '🐟', word: 'Filetes de merluza', timeOfDay: 'Comida' },
            { picto: '🥣', word: 'Sopa de sobre', timeOfDay: 'Cena' },
            { picto: '🥗', word: 'Lechuga para ensalada', timeOfDay: 'Cena' },
            { picto: '🧀', word: 'Queso', timeOfDay: 'Cena' },
            { picto: '🍳', word: 'Huevos para tortilla', timeOfDay: 'Cena' },
            { picto: '🍪', word: 'Galletas', timeOfDay: 'Desayuno' },
            { picto: '🍗', word: 'Pollo asado', timeOfDay: 'Comida' }
          ]
        },
        {
          id: 2,
          name: 'Nivel 2',
          description: 'Productos menos evidentes',
          stars: 2,
          items: [
            { picto: '🥣', word: 'Cereales', timeOfDay: 'Desayuno' },
            { picto: '🍊', word: 'Zumo de naranja', timeOfDay: 'Desayuno' },
            { picto: '🧈', word: 'Mantequilla', timeOfDay: 'Desayuno' },
            { picto: '🍫', word: 'Cacao en polvo', timeOfDay: 'Desayuno' },
            { picto: '🍝', word: 'Pasta', timeOfDay: 'Comida' },
            { picto: '🫘', word: 'Lentejas', timeOfDay: 'Comida' },
            { picto: '🌽', word: 'Maíz en lata', timeOfDay: 'Comida' },
            { picto: '🧅', word: 'Cebolla para el sofrito', timeOfDay: 'Comida' },
            { picto: '🍲', word: 'Caldo', timeOfDay: 'Cena' },
            { picto: '🥒', word: 'Pepino', timeOfDay: 'Cena' },
            { picto: '🥪', word: 'Pan de sándwich', timeOfDay: 'Cena' },
            { picto: '🍇', word: 'Uvas de postre', timeOfDay: 'Cena' },
            { picto: '🫐', word: 'Arándanos para el yogur', timeOfDay: 'Desayuno' },
            { picto: '🥫', word: 'Atún en lata', timeOfDay: 'Cena' }
          ]
        }
      ]
    }
  },
  en: {
    sections: {
      perRound: 10,
      levels: [
        {
          id: 1,
          name: 'Level 1',
          description: 'Very clear products',
          stars: 1,
          categories: ['Fruit shop', 'Butcher', 'Cleaning'],
          items: [
            { picto: '🍎', word: 'Apple', category: 'Fruit shop' },
            { picto: '🍌', word: 'Banana', category: 'Fruit shop' },
            { picto: '🍇', word: 'Grapes', category: 'Fruit shop' },
            { picto: '🍊', word: 'Orange', category: 'Fruit shop' },
            { picto: '🍗', word: 'Chicken', category: 'Butcher' },
            { picto: '🥩', word: 'Beef steak', category: 'Butcher' },
            { picto: '🌭', word: 'Sausages', category: 'Butcher' },
            { picto: '🥓', word: 'Bacon', category: 'Butcher' },
            { picto: '🧽', word: 'Scourer', category: 'Cleaning' },
            { picto: '🧴', word: 'Detergent', category: 'Cleaning' },
            { picto: '🧻', word: 'Toilet paper', category: 'Cleaning' },
            { picto: '🧹', word: 'Broom', category: 'Cleaning' },
            { picto: '🍓', word: 'Strawberries', category: 'Fruit shop' },
            { picto: '🧼', word: 'Bar of soap', category: 'Cleaning' }
          ]
        },
        {
          id: 2,
          name: 'Level 2',
          description: 'Less obvious products',
          stars: 2,
          categories: ['Fruit shop', 'Butcher', 'Cleaning'],
          items: [
            { picto: '🍋', word: 'Lemon', category: 'Fruit shop' },
            { picto: '🥔', word: 'Potato', category: 'Fruit shop' },
            { picto: '🧄', word: 'Garlic', category: 'Fruit shop' },
            { picto: '🍅', word: 'Tomato', category: 'Fruit shop' },
            { picto: '🦃', word: 'Turkey', category: 'Butcher' },
            { picto: '🍖', word: 'Ribs', category: 'Butcher' },
            { picto: '🥚', word: 'Eggs', category: 'Butcher' },
            { picto: '🐔', word: 'Chicken thighs', category: 'Butcher' },
            { picto: '🧼', word: 'Hand soap', category: 'Cleaning' },
            { picto: '🪣', word: 'Bucket', category: 'Cleaning' },
            { picto: '🧺', word: 'Laundry basket', category: 'Cleaning' },
            { picto: '🧤', word: 'Rubber gloves', category: 'Cleaning' },
            { picto: '🥬', word: 'Chard', category: 'Fruit shop' },
            { picto: '🧆', word: 'Meatballs', category: 'Butcher' }
          ]
        }
      ]
    },
    list: {
      perRound: 8,
      moments: ['Breakfast', 'Lunch', 'Dinner'],
      levels: [
        {
          id: 1,
          name: 'Level 1',
          description: 'Very clear products',
          stars: 1,
          items: [
            { picto: '🥛', word: 'Milk', timeOfDay: 'Breakfast' },
            { picto: '🥐', word: 'Croissant', timeOfDay: 'Breakfast' },
            { picto: '🍞', word: 'Sliced bread', timeOfDay: 'Breakfast' },
            { picto: '🍯', word: 'Honey', timeOfDay: 'Breakfast' },
            { picto: '🍚', word: 'Rice', timeOfDay: 'Lunch' },
            { picto: '🥔', word: 'Potatoes', timeOfDay: 'Lunch' },
            { picto: '🍅', word: 'Tomato sauce', timeOfDay: 'Lunch' },
            { picto: '🐟', word: 'Hake fillets', timeOfDay: 'Lunch' },
            { picto: '🥣', word: 'Instant soup', timeOfDay: 'Dinner' },
            { picto: '🥗', word: 'Lettuce for salad', timeOfDay: 'Dinner' },
            { picto: '🧀', word: 'Cheese', timeOfDay: 'Dinner' },
            { picto: '🍳', word: 'Eggs for omelette', timeOfDay: 'Dinner' },
            { picto: '🍪', word: 'Biscuits', timeOfDay: 'Breakfast' },
            { picto: '🍗', word: 'Roast chicken', timeOfDay: 'Lunch' }
          ]
        },
        {
          id: 2,
          name: 'Level 2',
          description: 'Less obvious products',
          stars: 2,
          items: [
            { picto: '🥣', word: 'Cereal', timeOfDay: 'Breakfast' },
            { picto: '🍊', word: 'Orange juice', timeOfDay: 'Breakfast' },
            { picto: '🧈', word: 'Butter', timeOfDay: 'Breakfast' },
            { picto: '🍫', word: 'Cocoa powder', timeOfDay: 'Breakfast' },
            { picto: '🍝', word: 'Pasta', timeOfDay: 'Lunch' },
            { picto: '🫘', word: 'Lentils', timeOfDay: 'Lunch' },
            { picto: '🌽', word: 'Tinned sweetcorn', timeOfDay: 'Lunch' },
            { picto: '🧅', word: 'Onion for the sauce', timeOfDay: 'Lunch' },
            { picto: '🍲', word: 'Broth', timeOfDay: 'Dinner' },
            { picto: '🥒', word: 'Cucumber', timeOfDay: 'Dinner' },
            { picto: '🥪', word: 'Sandwich bread', timeOfDay: 'Dinner' },
            { picto: '🍇', word: 'Grapes for dessert', timeOfDay: 'Dinner' },
            { picto: '🫐', word: 'Blueberries for yoghurt', timeOfDay: 'Breakfast' },
            { picto: '🥫', word: 'Tinned tuna', timeOfDay: 'Dinner' }
          ]
        }
      ]
    }
  }
};
