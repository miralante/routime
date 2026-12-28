/* ============================================================
   Data: Categories (language — classify words), es/en.
   Format: DATA[locale] = { perRound, levels: [{ id, name,
     description, stars, categories: string[] (the boxes of
     that level), items: [{ pictogram, word, category }] }] }
   The 'category' of each item must match one of the values
   of 'categories' in the same level. At least 60 items per language.
   Same pictograms in both languages. app.js uses DATA[App.i18n.locale()].
   To extend: add items to the array of the matching level.
   Progression (rule 13, one change per level): level 1→2 raises the
   number of boxes (2→3), with domains always very different from each
   other. Level 2→3 keeps 3 boxes and only refines the semantic
   distinction (the three categories are foods, harder to tell apart
   than Food/Animals/Clothes).
   ============================================================ */
const DATA = {
  es: {
  perRound: 10,
  levels: [
    {
      id: 1,
      name: 'Nivel 1',
      description: 'Animales o ropa',
      stars: 1,
      categories: ['Animales', 'Ropa'],
      items: [
        { pictogram: '🐶', word: 'Perro', category: 'Animales' },
        { pictogram: '🐱', word: 'Gato', category: 'Animales' },
        { pictogram: '🐘', word: 'Elefante', category: 'Animales' },
        { pictogram: '🦁', word: 'León', category: 'Animales' },
        { pictogram: '🐦', word: 'Pájaro', category: 'Animales' },
        { pictogram: '🐟', word: 'Pez', category: 'Animales' },
        { pictogram: '🐴', word: 'Caballo', category: 'Animales' },
        { pictogram: '🐮', word: 'Vaca', category: 'Animales' },
        { pictogram: '🐷', word: 'Cerdo', category: 'Animales' },
        { pictogram: '🐰', word: 'Conejo', category: 'Animales' },
        { pictogram: '👕', word: 'Camiseta', category: 'Ropa' },
        { pictogram: '👖', word: 'Pantalón', category: 'Ropa' },
        { pictogram: '🧦', word: 'Calcetines', category: 'Ropa' },
        { pictogram: '👗', word: 'Vestido', category: 'Ropa' },
        { pictogram: '🧥', word: 'Abrigo', category: 'Ropa' },
        { pictogram: '👟', word: 'Zapatillas', category: 'Ropa' },
        { pictogram: '🧤', word: 'Guantes', category: 'Ropa' },
        { pictogram: '🎩', word: 'Sombrero', category: 'Ropa' },
        { pictogram: '👔', word: 'Corbata', category: 'Ropa' },
        { pictogram: '🧣', word: 'Bufanda', category: 'Ropa' }
      ]
    },
    {
      id: 2,
      name: 'Nivel 2',
      description: 'Comida, animales o ropa',
      stars: 2,
      categories: ['Comida', 'Animales', 'Ropa'],
      items: [
        { pictogram: '🍎', word: 'Manzana', category: 'Comida' },
        { pictogram: '🍞', word: 'Pan', category: 'Comida' },
        { pictogram: '🧀', word: 'Queso', category: 'Comida' },
        { pictogram: '🥛', word: 'Leche', category: 'Comida' },
        { pictogram: '🍕', word: 'Pizza', category: 'Comida' },
        { pictogram: '🍗', word: 'Pollo', category: 'Comida' },
        { pictogram: '🍚', word: 'Arroz', category: 'Comida' },
        { pictogram: '🍫', word: 'Chocolate', category: 'Comida' },
        { pictogram: '🐶', word: 'Perro', category: 'Animales' },
        { pictogram: '🐱', word: 'Gato', category: 'Animales' },
        { pictogram: '🐦', word: 'Pájaro', category: 'Animales' },
        { pictogram: '🐟', word: 'Pez', category: 'Animales' },
        { pictogram: '🐴', word: 'Caballo', category: 'Animales' },
        { pictogram: '🦁', word: 'León', category: 'Animales' },
        { pictogram: '🐮', word: 'Vaca', category: 'Animales' },
        { pictogram: '🐰', word: 'Conejo', category: 'Animales' },
        { pictogram: '👕', word: 'Camiseta', category: 'Ropa' },
        { pictogram: '👖', word: 'Pantalón', category: 'Ropa' },
        { pictogram: '🧦', word: 'Calcetines', category: 'Ropa' },
        { pictogram: '👗', word: 'Vestido', category: 'Ropa' },
        { pictogram: '🧥', word: 'Abrigo', category: 'Ropa' },
        { pictogram: '👟', word: 'Zapatillas', category: 'Ropa' },
        { pictogram: '🎩', word: 'Sombrero', category: 'Ropa' },
        { pictogram: '🧣', word: 'Bufanda', category: 'Ropa' }
      ]
    },
    {
      id: 3,
      name: 'Nivel 3',
      description: 'Frutas, verduras o frutos secos',
      stars: 3,
      categories: ['Frutas', 'Verduras', 'Frutos secos'],
      items: [
        { pictogram: '🍎', word: 'Manzana', category: 'Frutas' },
        { pictogram: '🍌', word: 'Plátano', category: 'Frutas' },
        { pictogram: '🍇', word: 'Uvas', category: 'Frutas' },
        { pictogram: '🍊', word: 'Naranja', category: 'Frutas' },
        { pictogram: '🍓', word: 'Fresa', category: 'Frutas' },
        { pictogram: '🍉', word: 'Sandía', category: 'Frutas' },
        { pictogram: '🍍', word: 'Piña', category: 'Frutas' },
        { pictogram: '🍑', word: 'Melocotón', category: 'Frutas' },
        { pictogram: '🍒', word: 'Cereza', category: 'Frutas' },
        { pictogram: '🥝', word: 'Kiwi', category: 'Frutas' },
        { pictogram: '🥕', word: 'Zanahoria', category: 'Verduras' },
        { pictogram: '🥦', word: 'Brócoli', category: 'Verduras' },
        { pictogram: '🍅', word: 'Tomate', category: 'Verduras' },
        { pictogram: '🥒', word: 'Pepino', category: 'Verduras' },
        { pictogram: '🌽', word: 'Maíz', category: 'Verduras' },
        { pictogram: '🥔', word: 'Patata', category: 'Verduras' },
        { pictogram: '🧅', word: 'Cebolla', category: 'Verduras' },
        { pictogram: '🌶️', word: 'Pimiento', category: 'Verduras' },
        { pictogram: '🥬', word: 'Lechuga', category: 'Verduras' },
        { pictogram: '🍆', word: 'Berenjena', category: 'Verduras' },
        { pictogram: '🥜', word: 'Cacahuete', category: 'Frutos secos' },
        { pictogram: '🌰', word: 'Castaña', category: 'Frutos secos' },
        { pictogram: '🥥', word: 'Coco', category: 'Frutos secos' }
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
      description: 'Animals or clothes',
      stars: 1,
      categories: ['Animals', 'Clothes'],
      items: [
        { pictogram: '🐶', word: 'Dog', category: 'Animals' },
        { pictogram: '🐱', word: 'Cat', category: 'Animals' },
        { pictogram: '🐘', word: 'Elephant', category: 'Animals' },
        { pictogram: '🦁', word: 'Lion', category: 'Animals' },
        { pictogram: '🐦', word: 'Bird', category: 'Animals' },
        { pictogram: '🐟', word: 'Fish', category: 'Animals' },
        { pictogram: '🐴', word: 'Horse', category: 'Animals' },
        { pictogram: '🐮', word: 'Cow', category: 'Animals' },
        { pictogram: '🐷', word: 'Pig', category: 'Animals' },
        { pictogram: '🐰', word: 'Rabbit', category: 'Animals' },
        { pictogram: '👕', word: 'T-shirt', category: 'Clothes' },
        { pictogram: '👖', word: 'Trousers', category: 'Clothes' },
        { pictogram: '🧦', word: 'Socks', category: 'Clothes' },
        { pictogram: '👗', word: 'Dress', category: 'Clothes' },
        { pictogram: '🧥', word: 'Coat', category: 'Clothes' },
        { pictogram: '👟', word: 'Trainers', category: 'Clothes' },
        { pictogram: '🧤', word: 'Gloves', category: 'Clothes' },
        { pictogram: '🎩', word: 'Hat', category: 'Clothes' },
        { pictogram: '👔', word: 'Tie', category: 'Clothes' },
        { pictogram: '🧣', word: 'Scarf', category: 'Clothes' }
      ]
    },
    {
      id: 2,
      name: 'Level 2',
      description: 'Food, animals or clothes',
      stars: 2,
      categories: ['Food', 'Animals', 'Clothes'],
      items: [
        { pictogram: '🍎', word: 'Apple', category: 'Food' },
        { pictogram: '🍞', word: 'Bread', category: 'Food' },
        { pictogram: '🧀', word: 'Cheese', category: 'Food' },
        { pictogram: '🥛', word: 'Milk', category: 'Food' },
        { pictogram: '🍕', word: 'Pizza', category: 'Food' },
        { pictogram: '🍗', word: 'Chicken', category: 'Food' },
        { pictogram: '🍚', word: 'Rice', category: 'Food' },
        { pictogram: '🍫', word: 'Chocolate', category: 'Food' },
        { pictogram: '🐶', word: 'Dog', category: 'Animals' },
        { pictogram: '🐱', word: 'Cat', category: 'Animals' },
        { pictogram: '🐦', word: 'Bird', category: 'Animals' },
        { pictogram: '🐟', word: 'Fish', category: 'Animals' },
        { pictogram: '🐴', word: 'Horse', category: 'Animals' },
        { pictogram: '🦁', word: 'Lion', category: 'Animals' },
        { pictogram: '🐮', word: 'Cow', category: 'Animals' },
        { pictogram: '🐰', word: 'Rabbit', category: 'Animals' },
        { pictogram: '👕', word: 'T-shirt', category: 'Clothes' },
        { pictogram: '👖', word: 'Trousers', category: 'Clothes' },
        { pictogram: '🧦', word: 'Socks', category: 'Clothes' },
        { pictogram: '👗', word: 'Dress', category: 'Clothes' },
        { pictogram: '🧥', word: 'Coat', category: 'Clothes' },
        { pictogram: '👟', word: 'Trainers', category: 'Clothes' },
        { pictogram: '🎩', word: 'Hat', category: 'Clothes' },
        { pictogram: '🧣', word: 'Scarf', category: 'Clothes' }
      ]
    },
    {
      id: 3,
      name: 'Level 3',
      description: 'Fruit, vegetables or nuts',
      stars: 3,
      categories: ['Fruit', 'Vegetables', 'Nuts'],
      items: [
        { pictogram: '🍎', word: 'Apple', category: 'Fruit' },
        { pictogram: '🍌', word: 'Banana', category: 'Fruit' },
        { pictogram: '🍇', word: 'Grapes', category: 'Fruit' },
        { pictogram: '🍊', word: 'Orange', category: 'Fruit' },
        { pictogram: '🍓', word: 'Strawberry', category: 'Fruit' },
        { pictogram: '🍉', word: 'Watermelon', category: 'Fruit' },
        { pictogram: '🍍', word: 'Pineapple', category: 'Fruit' },
        { pictogram: '🍑', word: 'Peach', category: 'Fruit' },
        { pictogram: '🍒', word: 'Cherry', category: 'Fruit' },
        { pictogram: '🥝', word: 'Kiwi', category: 'Fruit' },
        { pictogram: '🥕', word: 'Carrot', category: 'Vegetables' },
        { pictogram: '🥦', word: 'Broccoli', category: 'Vegetables' },
        { pictogram: '🍅', word: 'Tomato', category: 'Vegetables' },
        { pictogram: '🥒', word: 'Cucumber', category: 'Vegetables' },
        { pictogram: '🌽', word: 'Corn', category: 'Vegetables' },
        { pictogram: '🥔', word: 'Potato', category: 'Vegetables' },
        { pictogram: '🧅', word: 'Onion', category: 'Vegetables' },
        { pictogram: '🌶️', word: 'Pepper', category: 'Vegetables' },
        { pictogram: '🥬', word: 'Lettuce', category: 'Vegetables' },
        { pictogram: '🍆', word: 'Aubergine', category: 'Vegetables' },
        { pictogram: '🥜', word: 'Peanut', category: 'Nuts' },
        { pictogram: '🌰', word: 'Chestnut', category: 'Nuts' },
        { pictogram: '🥥', word: 'Coconut', category: 'Nuts' }
      ]
    }
  ]
  }
};
