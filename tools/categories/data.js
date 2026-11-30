/* ============================================================
   Data: Categories (language — classify words), es/en.
   Format: DATA[locale] = { perRound, levels: [{ id, name,
     description, stars, categories: string[] (the boxes of
     that level), items: [{ picto, word, category }] }] }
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
  porRound: 10,
  niveles: [
    {
      id: 1,
      name: 'Nivel 1',
      description: 'Animales o ropa',
      stars: 1,
      categories: ['Animales', 'Ropa'],
      items: [
        { picto: '🐶', word: 'Perro', category: 'Animales' },
        { picto: '🐱', word: 'Gato', category: 'Animales' },
        { picto: '🐘', word: 'Elefante', category: 'Animales' },
        { picto: '🦁', word: 'León', category: 'Animales' },
        { picto: '🐦', word: 'Pájaro', category: 'Animales' },
        { picto: '🐟', word: 'Pez', category: 'Animales' },
        { picto: '🐴', word: 'Caballo', category: 'Animales' },
        { picto: '🐮', word: 'Vaca', category: 'Animales' },
        { picto: '🐷', word: 'Cerdo', category: 'Animales' },
        { picto: '🐰', word: 'Conejo', category: 'Animales' },
        { picto: '👕', word: 'Camiseta', category: 'Ropa' },
        { picto: '👖', word: 'Pantalón', category: 'Ropa' },
        { picto: '🧦', word: 'Calcetines', category: 'Ropa' },
        { picto: '👗', word: 'Vestido', category: 'Ropa' },
        { picto: '🧥', word: 'Abrigo', category: 'Ropa' },
        { picto: '👟', word: 'Zapatillas', category: 'Ropa' },
        { picto: '🧤', word: 'Guantes', category: 'Ropa' },
        { picto: '🎩', word: 'Sombrero', category: 'Ropa' },
        { picto: '👔', word: 'Corbata', category: 'Ropa' },
        { picto: '🧣', word: 'Bufanda', category: 'Ropa' }
      ]
    },
    {
      id: 2,
      name: 'Nivel 2',
      description: 'Comida, animales o ropa',
      stars: 2,
      categories: ['Comida', 'Animales', 'Ropa'],
      items: [
        { picto: '🍎', word: 'Manzana', category: 'Comida' },
        { picto: '🍞', word: 'Pan', category: 'Comida' },
        { picto: '🧀', word: 'Queso', category: 'Comida' },
        { picto: '🥛', word: 'Leche', category: 'Comida' },
        { picto: '🍕', word: 'Pizza', category: 'Comida' },
        { picto: '🍗', word: 'Pollo', category: 'Comida' },
        { picto: '🍚', word: 'Arroz', category: 'Comida' },
        { picto: '🍫', word: 'Chocolate', category: 'Comida' },
        { picto: '🐶', word: 'Perro', category: 'Animales' },
        { picto: '🐱', word: 'Gato', category: 'Animales' },
        { picto: '🐦', word: 'Pájaro', category: 'Animales' },
        { picto: '🐟', word: 'Pez', category: 'Animales' },
        { picto: '🐴', word: 'Caballo', category: 'Animales' },
        { picto: '🦁', word: 'León', category: 'Animales' },
        { picto: '🐮', word: 'Vaca', category: 'Animales' },
        { picto: '🐰', word: 'Conejo', category: 'Animales' },
        { picto: '👕', word: 'Camiseta', category: 'Ropa' },
        { picto: '👖', word: 'Pantalón', category: 'Ropa' },
        { picto: '🧦', word: 'Calcetines', category: 'Ropa' },
        { picto: '👗', word: 'Vestido', category: 'Ropa' },
        { picto: '🧥', word: 'Abrigo', category: 'Ropa' },
        { picto: '👟', word: 'Zapatillas', category: 'Ropa' },
        { picto: '🎩', word: 'Sombrero', category: 'Ropa' },
        { picto: '🧣', word: 'Bufanda', category: 'Ropa' }
      ]
    },
    {
      id: 3,
      name: 'Nivel 3',
      description: 'Frutas, verduras o frutos secos',
      stars: 3,
      categories: ['Frutas', 'Verduras', 'Frutos secos'],
      items: [
        { picto: '🍎', word: 'Manzana', category: 'Frutas' },
        { picto: '🍌', word: 'Plátano', category: 'Frutas' },
        { picto: '🍇', word: 'Uvas', category: 'Frutas' },
        { picto: '🍊', word: 'Naranja', category: 'Frutas' },
        { picto: '🍓', word: 'Fresa', category: 'Frutas' },
        { picto: '🍉', word: 'Sandía', category: 'Frutas' },
        { picto: '🍍', word: 'Piña', category: 'Frutas' },
        { picto: '🍑', word: 'Melocotón', category: 'Frutas' },
        { picto: '🍒', word: 'Cereza', category: 'Frutas' },
        { picto: '🥝', word: 'Kiwi', category: 'Frutas' },
        { picto: '🥕', word: 'Zanahoria', category: 'Verduras' },
        { picto: '🥦', word: 'Brócoli', category: 'Verduras' },
        { picto: '🍅', word: 'Tomate', category: 'Verduras' },
        { picto: '🥒', word: 'Pepino', category: 'Verduras' },
        { picto: '🌽', word: 'Maíz', category: 'Verduras' },
        { picto: '🥔', word: 'Patata', category: 'Verduras' },
        { picto: '🧅', word: 'Cebolla', category: 'Verduras' },
        { picto: '🫑', word: 'Pimiento', category: 'Verduras' },
        { picto: '🥬', word: 'Lechuga', category: 'Verduras' },
        { picto: '🍆', word: 'Berenjena', category: 'Verduras' },
        { picto: '🥜', word: 'Cacahuete', category: 'Frutos secos' },
        { picto: '🌰', word: 'Castaña', category: 'Frutos secos' },
        { picto: '🥥', word: 'Coco', category: 'Frutos secos' }
      ]
    }
  ]
  },
  en: {
  porRound: 10,
  niveles: [
    {
      id: 1,
      name: 'Level 1',
      description: 'Animals or clothes',
      stars: 1,
      categories: ['Animals', 'Clothes'],
      items: [
        { picto: '🐶', word: 'Dog', category: 'Animals' },
        { picto: '🐱', word: 'Cat', category: 'Animals' },
        { picto: '🐘', word: 'Elephant', category: 'Animals' },
        { picto: '🦁', word: 'Lion', category: 'Animals' },
        { picto: '🐦', word: 'Bird', category: 'Animals' },
        { picto: '🐟', word: 'Fish', category: 'Animals' },
        { picto: '🐴', word: 'Horse', category: 'Animals' },
        { picto: '🐮', word: 'Cow', category: 'Animals' },
        { picto: '🐷', word: 'Pig', category: 'Animals' },
        { picto: '🐰', word: 'Rabbit', category: 'Animals' },
        { picto: '👕', word: 'T-shirt', category: 'Clothes' },
        { picto: '👖', word: 'Trousers', category: 'Clothes' },
        { picto: '🧦', word: 'Socks', category: 'Clothes' },
        { picto: '👗', word: 'Dress', category: 'Clothes' },
        { picto: '🧥', word: 'Coat', category: 'Clothes' },
        { picto: '👟', word: 'Trainers', category: 'Clothes' },
        { picto: '🧤', word: 'Gloves', category: 'Clothes' },
        { picto: '🎩', word: 'Hat', category: 'Clothes' },
        { picto: '👔', word: 'Tie', category: 'Clothes' },
        { picto: '🧣', word: 'Scarf', category: 'Clothes' }
      ]
    },
    {
      id: 2,
      name: 'Level 2',
      description: 'Food, animals or clothes',
      stars: 2,
      categories: ['Food', 'Animals', 'Clothes'],
      items: [
        { picto: '🍎', word: 'Apple', category: 'Food' },
        { picto: '🍞', word: 'Bread', category: 'Food' },
        { picto: '🧀', word: 'Cheese', category: 'Food' },
        { picto: '🥛', word: 'Milk', category: 'Food' },
        { picto: '🍕', word: 'Pizza', category: 'Food' },
        { picto: '🍗', word: 'Chicken', category: 'Food' },
        { picto: '🍚', word: 'Rice', category: 'Food' },
        { picto: '🍫', word: 'Chocolate', category: 'Food' },
        { picto: '🐶', word: 'Dog', category: 'Animals' },
        { picto: '🐱', word: 'Cat', category: 'Animals' },
        { picto: '🐦', word: 'Bird', category: 'Animals' },
        { picto: '🐟', word: 'Fish', category: 'Animals' },
        { picto: '🐴', word: 'Horse', category: 'Animals' },
        { picto: '🦁', word: 'Lion', category: 'Animals' },
        { picto: '🐮', word: 'Cow', category: 'Animals' },
        { picto: '🐰', word: 'Rabbit', category: 'Animals' },
        { picto: '👕', word: 'T-shirt', category: 'Clothes' },
        { picto: '👖', word: 'Trousers', category: 'Clothes' },
        { picto: '🧦', word: 'Socks', category: 'Clothes' },
        { picto: '👗', word: 'Dress', category: 'Clothes' },
        { picto: '🧥', word: 'Coat', category: 'Clothes' },
        { picto: '👟', word: 'Trainers', category: 'Clothes' },
        { picto: '🎩', word: 'Hat', category: 'Clothes' },
        { picto: '🧣', word: 'Scarf', category: 'Clothes' }
      ]
    },
    {
      id: 3,
      name: 'Level 3',
      description: 'Fruit, vegetables or nuts',
      stars: 3,
      categories: ['Fruit', 'Vegetables', 'Nuts'],
      items: [
        { picto: '🍎', word: 'Apple', category: 'Fruit' },
        { picto: '🍌', word: 'Banana', category: 'Fruit' },
        { picto: '🍇', word: 'Grapes', category: 'Fruit' },
        { picto: '🍊', word: 'Orange', category: 'Fruit' },
        { picto: '🍓', word: 'Strawberry', category: 'Fruit' },
        { picto: '🍉', word: 'Watermelon', category: 'Fruit' },
        { picto: '🍍', word: 'Pineapple', category: 'Fruit' },
        { picto: '🍑', word: 'Peach', category: 'Fruit' },
        { picto: '🍒', word: 'Cherry', category: 'Fruit' },
        { picto: '🥝', word: 'Kiwi', category: 'Fruit' },
        { picto: '🥕', word: 'Carrot', category: 'Vegetables' },
        { picto: '🥦', word: 'Broccoli', category: 'Vegetables' },
        { picto: '🍅', word: 'Tomato', category: 'Vegetables' },
        { picto: '🥒', word: 'Cucumber', category: 'Vegetables' },
        { picto: '🌽', word: 'Corn', category: 'Vegetables' },
        { picto: '🥔', word: 'Potato', category: 'Vegetables' },
        { picto: '🧅', word: 'Onion', category: 'Vegetables' },
        { picto: '🫑', word: 'Pepper', category: 'Vegetables' },
        { picto: '🥬', word: 'Lettuce', category: 'Vegetables' },
        { picto: '🍆', word: 'Aubergine', category: 'Vegetables' },
        { picto: '🥜', word: 'Peanut', category: 'Nuts' },
        { picto: '🌰', word: 'Chestnut', category: 'Nuts' },
        { picto: '🥥', word: 'Coconut', category: 'Nuts' }
      ]
    }
  ]
  }
};
