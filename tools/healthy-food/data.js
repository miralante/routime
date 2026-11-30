/* ============================================================
   Data: Healthy Food (autonomy/home — healthy eating).
   Format: DATA[locale] = { perRound, levels: [{ id, name,
     description, stars, categories: string[2] (the boxes of
     that level), items: [{ pictogram, word, category, consequence }] }] }
   The 'category' of each item must match one of the values of
   'categories' in the same level. 'consequence' is a short,
   positive sentence (never fear or guilt) about how that food
   makes you feel in the body, to accompany the explanation of the correct answer.
   Same pictograms in both languages. app.js uses DATA[App.i18n.locale()].
   Progression (rule 13, one change per level): the two boxes are
   always "Every day" / "Now and then" (moderation approach, without
   labelling any food as "bad"); level 1→2 only raises the obviousness
   of the food (from very clear fruit and sweets to subtler processed foods).
   ============================================================ */
const DATA = {
  es: {
    porRound: 10,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Alimentos muy claros',
        stars: 1,
        categories: ['Cada día', 'De vez en cuando'],
        items: [
          { pictogram: '🍎', word: 'Manzana', category: 'Cada día', consecuencia: 'Te da energía para jugar.' },
          { pictogram: '🍌', word: 'Plátano', category: 'Cada día', consecuencia: 'Te da energía para todo el día.' },
          { pictogram: '🍊', word: 'Naranja', category: 'Cada día', consecuencia: 'Ayuda a tus defensas.' },
          { pictogram: '🍇', word: 'Uvas', category: 'Cada día', consecuencia: 'Fruta fresca de cada día.' },
          { pictogram: '🥕', word: 'Zanahoria', category: 'Cada día', consecuencia: 'Es buena para tus ojos.' },
          { pictogram: '🥦', word: 'Brócoli', category: 'Cada día', consecuencia: 'Te ayuda a crecer fuerte.' },
          { pictogram: '🍅', word: 'Tomate', category: 'Cada día', consecuencia: 'Es fresco y te hidrata.' },
          { pictogram: '🥬', word: 'Lechuga', category: 'Cada día', consecuencia: 'Es ligera y te deja con energía.' },
          { pictogram: '💧', word: 'Agua', category: 'Cada día', consecuencia: 'Te mantiene hidratado/a todo el día.' },
          { pictogram: '🐟', word: 'Pescado', category: 'Cada día', consecuencia: 'Te da fuerza para tus músculos.' },
          { pictogram: '🍗', word: 'Pollo a la plancha', category: 'Cada día', consecuencia: 'Te da fuerza sin pesarte mucho.' },
          { pictogram: '🥛', word: 'Yogur natural', category: 'Cada día', consecuencia: 'Sienta bien a tu tripa.' },
          { pictogram: '🍬', word: 'Chuches', category: 'De vez en cuando', consecuencia: 'Están ricas, pero no dan energía de verdad.' },
          { pictogram: '🥤', word: 'Refresco de cola', category: 'De vez en cuando', consecuencia: 'Tiene mucho azúcar; el agua hidrata mejor.' },
          { pictogram: '🍟', word: 'Patatas fritas de bolsa', category: 'De vez en cuando', consecuencia: 'Comer muchas te puede dar sed.' },
          { pictogram: '🍔', word: 'Hamburguesa de comida rápida', category: 'De vez en cuando', consecuencia: 'Llena rápido, pero luego te deja cansado/a.' },
          { pictogram: '🍕', word: 'Pizza de comida rápida', category: 'De vez en cuando', consecuencia: 'Está rica de vez en cuando, no cada día.' },
          { pictogram: '🍩', word: 'Donut', category: 'De vez en cuando', consecuencia: 'Tiene mucho azúcar; mejor de vez en cuando.' },
          { pictogram: '🍫', word: 'Chocolatina', category: 'De vez en cuando', consecuencia: 'Es un capricho para de vez en cuando.' },
          { pictogram: '🍦', word: 'Helado', category: 'De vez en cuando', consecuencia: 'Es un capricho, no de cada día.' },
          { pictogram: '🌭', word: 'Perrito caliente', category: 'De vez en cuando', consecuencia: 'De vez en cuando está bien, no cada día.' },
          { pictogram: '🍗', word: 'Nuggets fritos', category: 'De vez en cuando', consecuencia: 'Fritos: mejor de vez en cuando.' },
          { pictogram: '🍪', word: 'Galletas con mucho azúcar', category: 'De vez en cuando', consecuencia: 'Con mucho azúcar; de vez en cuando.' },
          { pictogram: '🥐', word: 'Bollo relleno', category: 'De vez en cuando', consecuencia: 'Es un capricho dulce, no de cada día.' }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Alimentos menos evidentes',
        stars: 2,
        categories: ['Cada día', 'De vez en cuando'],
        items: [
          { pictogram: '🫘', word: 'Lentejas', category: 'Cada día', consecuencia: 'Te da energía que dura toda la tarde.' },
          { pictogram: '🥚', word: 'Huevo cocido', category: 'Cada día', consecuencia: 'Te ayuda a empezar bien el día.' },
          { pictogram: '🍚', word: 'Arroz integral', category: 'Cada día', consecuencia: 'Te da energía que dura más tiempo.' },
          { pictogram: '🍝', word: 'Pasta integral', category: 'Cada día', consecuencia: 'Va bien en un día con mucho movimiento.' },
          { pictogram: '🥝', word: 'Kiwi', category: 'Cada día', consecuencia: 'Ayuda a tus defensas, como la naranja.' },
          { pictogram: '🥒', word: 'Pepino', category: 'Cada día', consecuencia: 'Es fresco y te hidrata.' },
          { pictogram: '🐟', word: 'Atún al natural', category: 'Cada día', consecuencia: 'Te da fuerza sin grasa de más.' },
          { pictogram: '🥛', word: 'Leche semidesnatada', category: 'Cada día', consecuencia: 'Buena para tus huesos cada día.' },
          { pictogram: '🌰', word: 'Puñado de frutos secos', category: 'Cada día', consecuencia: 'Un puñado te da energía entre horas.' },
          { pictogram: '🫒', word: 'Aceite de oliva en la ensalada', category: 'Cada día', consecuencia: 'Un poco cada día es bueno para el corazón.' },
          { pictogram: '🥣', word: 'Avena', category: 'Cada día', consecuencia: 'Te llena y te da energía por la mañana.' },
          { pictogram: '🍐', word: 'Pera', category: 'Cada día', consecuencia: 'Fruta fresca de cada día.' },
          { pictogram: '🥣', word: 'Cereales de chocolate', category: 'De vez en cuando', consecuencia: 'Tienen azúcar añadido; de vez en cuando.' },
          { pictogram: '🧃', word: 'Zumo envasado', category: 'De vez en cuando', consecuencia: 'La fruta entera es mejor cada día.' },
          { pictogram: '🥤', word: 'Batido de chocolate', category: 'De vez en cuando', consecuencia: 'Es un capricho dulce, no de cada día.' },
          { pictogram: '🍞', word: 'Bollería industrial', category: 'De vez en cuando', consecuencia: 'Rica de vez en cuando, no cada mañana.' },
          { pictogram: '🍦', word: 'Yogur azucarado de sabores', category: 'De vez en cuando', consecuencia: 'Tiene más azúcar que el yogur natural.' },
          { pictogram: '🍟', word: 'Patatas fritas de restaurante', category: 'De vez en cuando', consecuencia: 'Ricas de vez en cuando, no cada comida.' },
          { pictogram: '🌭', word: 'Salchichas tipo frankfurt', category: 'De vez en cuando', consecuencia: 'Mejor de vez en cuando que cada día.' },
          { pictogram: '🥐', word: 'Croissant de chocolate', category: 'De vez en cuando', consecuencia: 'Un capricho dulce para de vez en cuando.' },
          { pictogram: '🍫', word: 'Chocolate con leche', category: 'De vez en cuando', consecuencia: 'Rico de vez en cuando, en un trocito.' },
          { pictogram: '🍿', word: 'Snacks de bolsa', category: 'De vez en cuando', consecuencia: 'Salados: mejor de vez en cuando.' },
          { pictogram: '🍕', word: 'Pizza congelada', category: 'De vez en cuando', consecuencia: 'Rápida de hacer, pero de vez en cuando.' },
          { pictogram: '🍮', word: 'Flan industrial', category: 'De vez en cuando', consecuencia: 'Dulce envasado, de vez en cuando.' }
        ]
      }
    ]
  },
  en: {
    porRound: 10,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Very clear foods',
        stars: 1,
        categories: ['Every day', 'Now and then'],
        items: [
          { pictogram: '🍎', word: 'Apple', category: 'Every day', consecuencia: 'Gives you energy to play.' },
          { pictogram: '🍌', word: 'Banana', category: 'Every day', consecuencia: 'Gives you energy for the whole day.' },
          { pictogram: '🍊', word: 'Orange', category: 'Every day', consecuencia: 'Helps your body fight off colds.' },
          { pictogram: '🍇', word: 'Grapes', category: 'Every day', consecuencia: 'Fresh fruit for every day.' },
          { pictogram: '🥕', word: 'Carrot', category: 'Every day', consecuencia: 'Good for your eyes.' },
          { pictogram: '🥦', word: 'Broccoli', category: 'Every day', consecuencia: 'Helps you grow strong.' },
          { pictogram: '🍅', word: 'Tomato', category: 'Every day', consecuencia: 'Fresh and helps keep you hydrated.' },
          { pictogram: '🥬', word: 'Lettuce', category: 'Every day', consecuencia: 'Light, and leaves you full of energy.' },
          { pictogram: '💧', word: 'Water', category: 'Every day', consecuencia: 'Keeps you hydrated all day.' },
          { pictogram: '🐟', word: 'Fish', category: 'Every day', consecuencia: 'Gives strength to your muscles.' },
          { pictogram: '🍗', word: 'Grilled chicken', category: 'Every day', consecuencia: 'Gives you strength without feeling heavy.' },
          { pictogram: '🥛', word: 'Plain yoghurt', category: 'Every day', consecuencia: 'Feels good on your tummy.' },
          { pictogram: '🍬', word: 'Sweets', category: 'Now and then', consecuencia: 'Tasty, but they don’t give real energy.' },
          { pictogram: '🥤', word: 'Cola soda', category: 'Now and then', consecuencia: 'Full of sugar; water hydrates you better.' },
          { pictogram: '🍟', word: 'Bagged crisps', category: 'Now and then', consecuencia: 'Eating a lot can leave you thirsty.' },
          { pictogram: '🍔', word: 'Fast-food burger', category: 'Now and then', consecuencia: 'Fills you fast, but can leave you tired later.' },
          { pictogram: '🍕', word: 'Fast-food pizza', category: 'Now and then', consecuencia: 'Tasty now and then, not every day.' },
          { pictogram: '🍩', word: 'Donut', category: 'Now and then', consecuencia: 'Full of sugar; better now and then.' },
          { pictogram: '🍫', word: 'Candy bar', category: 'Now and then', consecuencia: 'A treat for now and then.' },
          { pictogram: '🍦', word: 'Ice cream', category: 'Now and then', consecuencia: 'A treat, not an every-day food.' },
          { pictogram: '🌭', word: 'Hot dog', category: 'Now and then', consecuencia: 'Fine now and then, not every day.' },
          { pictogram: '🍗', word: 'Fried nuggets', category: 'Now and then', consecuencia: 'Fried food: better now and then.' },
          { pictogram: '🍪', word: 'Sugary biscuits', category: 'Now and then', consecuencia: 'Full of sugar; save them for now and then.' },
          { pictogram: '🥐', word: 'Filled pastry', category: 'Now and then', consecuencia: 'A sweet treat, not an every-day food.' }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Less obvious foods',
        stars: 2,
        categories: ['Every day', 'Now and then'],
        items: [
          { pictogram: '🫘', word: 'Lentils', category: 'Every day', consecuencia: 'Energy that lasts all afternoon.' },
          { pictogram: '🥚', word: 'Boiled egg', category: 'Every day', consecuencia: 'Helps you start the day well.' },
          { pictogram: '🍚', word: 'Brown rice', category: 'Every day', consecuencia: 'Energy that lasts longer.' },
          { pictogram: '🍝', word: 'Wholemeal pasta', category: 'Every day', consecuencia: 'Good for a day full of movement.' },
          { pictogram: '🥝', word: 'Kiwi', category: 'Every day', consecuencia: 'Helps your body, just like oranges.' },
          { pictogram: '🥒', word: 'Cucumber', category: 'Every day', consecuencia: 'Fresh and keeps you hydrated.' },
          { pictogram: '🐟', word: 'Tuna in water', category: 'Every day', consecuencia: 'Gives you strength without extra fat.' },
          { pictogram: '🥛', word: 'Semi-skimmed milk', category: 'Every day', consecuencia: 'Good for your bones every day.' },
          { pictogram: '🌰', word: 'Handful of nuts', category: 'Every day', consecuencia: 'A handful gives you energy between meals.' },
          { pictogram: '🫒', word: 'Olive oil on the salad', category: 'Every day', consecuencia: 'A little every day is good for your heart.' },
          { pictogram: '🥣', word: 'Porridge oats', category: 'Every day', consecuencia: 'Fills you up with morning energy.' },
          { pictogram: '🍐', word: 'Pear', category: 'Every day', consecuencia: 'Fresh fruit for every day.' },
          { pictogram: '🥣', word: 'Chocolate cereal', category: 'Now and then', consecuencia: 'Added sugar; save it for now and then.' },
          { pictogram: '🧃', word: 'Packaged juice', category: 'Now and then', consecuencia: 'Whole fruit is better every day.' },
          { pictogram: '🥤', word: 'Chocolate milkshake', category: 'Now and then', consecuencia: 'A sweet treat, not an every-day drink.' },
          { pictogram: '🍞', word: 'Packaged pastries', category: 'Now and then', consecuencia: 'Tasty now and then, not every morning.' },
          { pictogram: '🍦', word: 'Sugary flavoured yoghurt', category: 'Now and then', consecuencia: 'Has more sugar than plain yoghurt.' },
          { pictogram: '🍟', word: 'Restaurant fries', category: 'Now and then', consecuencia: 'Tasty now and then, not every meal.' },
          { pictogram: '🌭', word: 'Frankfurter sausages', category: 'Now and then', consecuencia: 'Better now and then than every day.' },
          { pictogram: '🥐', word: 'Chocolate croissant', category: 'Now and then', consecuencia: 'A sweet treat for now and then.' },
          { pictogram: '🍫', word: 'Milk chocolate', category: 'Now and then', consecuencia: 'Tasty now and then, in a small piece.' },
          { pictogram: '🍿', word: 'Bagged snacks', category: 'Now and then', consecuencia: 'Salty: better now and then.' },
          { pictogram: '🍕', word: 'Frozen pizza', category: 'Now and then', consecuencia: 'Quick to make, but a now-and-then food.' },
          { pictogram: '🍮', word: 'Packaged custard', category: 'Now and then', consecuencia: 'A packaged sweet, for now and then.' }
        ]
      }
    ]
  }
};
