/* ============================================================
   Data: The Shopping (reasoning / autonomy — instrumental daily
   living: supermarket sections and planning the shopping list).
   Format: DATA.es / DATA.en, each with:
   { sections: { perRound, levels: [{ id, name, description,
       stars, categories: string[3], items: [{ pictogram, word,
       category }] }] },
     list: { perRound, moments: string[3] (shared by all levels),
       levels: [{ id, name, description, stars,
       items: [{ pictogram, word, timeOfDay }] }] } }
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
            { pictogram: '🍎', word: 'Manzana', category: 'Frutería' },
            { pictogram: '🍌', word: 'Plátano', category: 'Frutería' },
            { pictogram: '🍇', word: 'Uvas', category: 'Frutería' },
            { pictogram: '🍊', word: 'Naranja', category: 'Frutería' },
            { pictogram: '🍗', word: 'Pollo', category: 'Carnicería' },
            { pictogram: '🥩', word: 'Filete de ternera', category: 'Carnicería' },
            { pictogram: '🌭', word: 'Salchichas', category: 'Carnicería' },
            { pictogram: '🥓', word: 'Bacon', category: 'Carnicería' },
            { pictogram: '🧽', word: 'Estropajo', category: 'Limpieza' },
            { pictogram: '🧴', word: 'Detergente', category: 'Limpieza' },
            { pictogram: '🧻', word: 'Papel higiénico', category: 'Limpieza' },
            { pictogram: '🧹', word: 'Escoba', category: 'Limpieza' },
            { pictogram: '🍓', word: 'Fresas', category: 'Frutería' },
            { pictogram: '🧼', word: 'Pastilla de jabón', category: 'Limpieza' }
          ]
        },
        {
          id: 2,
          name: 'Nivel 2',
          description: 'Productos menos evidentes',
          stars: 2,
          categories: ['Frutería', 'Carnicería', 'Limpieza'],
          items: [
            { pictogram: '🍋', word: 'Limón', category: 'Frutería' },
            { pictogram: '🥔', word: 'Patata', category: 'Frutería' },
            { pictogram: '🧄', word: 'Ajo', category: 'Frutería' },
            { pictogram: '🍅', word: 'Tomate', category: 'Frutería' },
            { pictogram: '🦃', word: 'Pavo', category: 'Carnicería' },
            { pictogram: '🍖', word: 'Costillas', category: 'Carnicería' },
            { pictogram: '🥚', word: 'Huevos', category: 'Carnicería' },
            { pictogram: '🐔', word: 'Muslos de pollo', category: 'Carnicería' },
            { pictogram: '🧼', word: 'Jabón de manos', category: 'Limpieza' },
            { pictogram: '🗑️', word: 'Cubo de basura', category: 'Limpieza' },
            { pictogram: '🧺', word: 'Cesta de la ropa', category: 'Limpieza' },
            { pictogram: '🧤', word: 'Guantes de goma', category: 'Limpieza' },
            { pictogram: '🥬', word: 'Acelgas', category: 'Frutería' },
            { pictogram: '🧆', word: 'Albóndigas', category: 'Carnicería' }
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
            { pictogram: '🥛', word: 'Leche', timeOfDay: 'Desayuno' },
            { pictogram: '🥐', word: 'Cruasán', timeOfDay: 'Desayuno' },
            { pictogram: '🍞', word: 'Pan de molde', timeOfDay: 'Desayuno' },
            { pictogram: '🍯', word: 'Miel', timeOfDay: 'Desayuno' },
            { pictogram: '🍚', word: 'Arroz', timeOfDay: 'Comida' },
            { pictogram: '🥔', word: 'Patatas', timeOfDay: 'Comida' },
            { pictogram: '🍅', word: 'Tomate frito', timeOfDay: 'Comida' },
            { pictogram: '🐟', word: 'Filetes de merluza', timeOfDay: 'Comida' },
            { pictogram: '🥣', word: 'Sopa de sobre', timeOfDay: 'Cena' },
            { pictogram: '🥗', word: 'Lechuga para ensalada', timeOfDay: 'Cena' },
            { pictogram: '🧀', word: 'Queso', timeOfDay: 'Cena' },
            { pictogram: '🍳', word: 'Huevos para tortilla', timeOfDay: 'Cena' },
            { pictogram: '🍪', word: 'Galletas', timeOfDay: 'Desayuno' },
            { pictogram: '🍗', word: 'Pollo asado', timeOfDay: 'Comida' }
          ]
        },
        {
          id: 2,
          name: 'Nivel 2',
          description: 'Productos menos evidentes',
          stars: 2,
          items: [
            { pictogram: '🥣', word: 'Cereales', timeOfDay: 'Desayuno' },
            { pictogram: '🍊', word: 'Zumo de naranja', timeOfDay: 'Desayuno' },
            { pictogram: '🧈', word: 'Mantequilla', timeOfDay: 'Desayuno' },
            { pictogram: '🍫', word: 'Cacao en polvo', timeOfDay: 'Desayuno' },
            { pictogram: '🍝', word: 'Pasta', timeOfDay: 'Comida' },
            { pictogram: '🥘', word: 'Lentejas', timeOfDay: 'Comida' },
            { pictogram: '🌽', word: 'Maíz en lata', timeOfDay: 'Comida' },
            { pictogram: '🧅', word: 'Cebolla para el sofrito', timeOfDay: 'Comida' },
            { pictogram: '🍲', word: 'Caldo', timeOfDay: 'Cena' },
            { pictogram: '🥒', word: 'Pepino', timeOfDay: 'Cena' },
            { pictogram: '🥪', word: 'Pan de sándwich', timeOfDay: 'Cena' },
            { pictogram: '🍇', word: 'Uvas de postre', timeOfDay: 'Cena' },
            { pictogram: '🍒', word: 'Cerezas para el yogur', timeOfDay: 'Desayuno' },
            { pictogram: '🥫', word: 'Atún en lata', timeOfDay: 'Cena' }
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
            { pictogram: '🍎', word: 'Apple', category: 'Fruit shop' },
            { pictogram: '🍌', word: 'Banana', category: 'Fruit shop' },
            { pictogram: '🍇', word: 'Grapes', category: 'Fruit shop' },
            { pictogram: '🍊', word: 'Orange', category: 'Fruit shop' },
            { pictogram: '🍗', word: 'Chicken', category: 'Butcher' },
            { pictogram: '🥩', word: 'Beef steak', category: 'Butcher' },
            { pictogram: '🌭', word: 'Sausages', category: 'Butcher' },
            { pictogram: '🥓', word: 'Bacon', category: 'Butcher' },
            { pictogram: '🧽', word: 'Scourer', category: 'Cleaning' },
            { pictogram: '🧴', word: 'Detergent', category: 'Cleaning' },
            { pictogram: '🧻', word: 'Toilet paper', category: 'Cleaning' },
            { pictogram: '🧹', word: 'Broom', category: 'Cleaning' },
            { pictogram: '🍓', word: 'Strawberries', category: 'Fruit shop' },
            { pictogram: '🧼', word: 'Bar of soap', category: 'Cleaning' }
          ]
        },
        {
          id: 2,
          name: 'Level 2',
          description: 'Less obvious products',
          stars: 2,
          categories: ['Fruit shop', 'Butcher', 'Cleaning'],
          items: [
            { pictogram: '🍋', word: 'Lemon', category: 'Fruit shop' },
            { pictogram: '🥔', word: 'Potato', category: 'Fruit shop' },
            { pictogram: '🧄', word: 'Garlic', category: 'Fruit shop' },
            { pictogram: '🍅', word: 'Tomato', category: 'Fruit shop' },
            { pictogram: '🦃', word: 'Turkey', category: 'Butcher' },
            { pictogram: '🍖', word: 'Ribs', category: 'Butcher' },
            { pictogram: '🥚', word: 'Eggs', category: 'Butcher' },
            { pictogram: '🐔', word: 'Chicken thighs', category: 'Butcher' },
            { pictogram: '🧼', word: 'Hand soap', category: 'Cleaning' },
            { pictogram: '🗑️', word: 'Rubbish bin', category: 'Cleaning' },
            { pictogram: '🧺', word: 'Laundry basket', category: 'Cleaning' },
            { pictogram: '🧤', word: 'Rubber gloves', category: 'Cleaning' },
            { pictogram: '🥬', word: 'Chard', category: 'Fruit shop' },
            { pictogram: '🧆', word: 'Meatballs', category: 'Butcher' }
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
            { pictogram: '🥛', word: 'Milk', timeOfDay: 'Breakfast' },
            { pictogram: '🥐', word: 'Croissant', timeOfDay: 'Breakfast' },
            { pictogram: '🍞', word: 'Sliced bread', timeOfDay: 'Breakfast' },
            { pictogram: '🍯', word: 'Honey', timeOfDay: 'Breakfast' },
            { pictogram: '🍚', word: 'Rice', timeOfDay: 'Lunch' },
            { pictogram: '🥔', word: 'Potatoes', timeOfDay: 'Lunch' },
            { pictogram: '🍅', word: 'Tomato sauce', timeOfDay: 'Lunch' },
            { pictogram: '🐟', word: 'Hake fillets', timeOfDay: 'Lunch' },
            { pictogram: '🥣', word: 'Instant soup', timeOfDay: 'Dinner' },
            { pictogram: '🥗', word: 'Lettuce for salad', timeOfDay: 'Dinner' },
            { pictogram: '🧀', word: 'Cheese', timeOfDay: 'Dinner' },
            { pictogram: '🍳', word: 'Eggs for omelette', timeOfDay: 'Dinner' },
            { pictogram: '🍪', word: 'Biscuits', timeOfDay: 'Breakfast' },
            { pictogram: '🍗', word: 'Roast chicken', timeOfDay: 'Lunch' }
          ]
        },
        {
          id: 2,
          name: 'Level 2',
          description: 'Less obvious products',
          stars: 2,
          items: [
            { pictogram: '🥣', word: 'Cereal', timeOfDay: 'Breakfast' },
            { pictogram: '🍊', word: 'Orange juice', timeOfDay: 'Breakfast' },
            { pictogram: '🧈', word: 'Butter', timeOfDay: 'Breakfast' },
            { pictogram: '🍫', word: 'Cocoa powder', timeOfDay: 'Breakfast' },
            { pictogram: '🍝', word: 'Pasta', timeOfDay: 'Lunch' },
            { pictogram: '🥘', word: 'Lentils', timeOfDay: 'Lunch' },
            { pictogram: '🌽', word: 'Tinned sweetcorn', timeOfDay: 'Lunch' },
            { pictogram: '🧅', word: 'Onion for the sauce', timeOfDay: 'Lunch' },
            { pictogram: '🍲', word: 'Broth', timeOfDay: 'Dinner' },
            { pictogram: '🥒', word: 'Cucumber', timeOfDay: 'Dinner' },
            { pictogram: '🥪', word: 'Sandwich bread', timeOfDay: 'Dinner' },
            { pictogram: '🍇', word: 'Grapes for dessert', timeOfDay: 'Dinner' },
            { pictogram: '🍒', word: 'Cherries for yoghurt', timeOfDay: 'Breakfast' },
            { pictogram: '🥫', word: 'Tinned tuna', timeOfDay: 'Dinner' }
          ]
        }
      ]
    }
  }
};
