/* ============================================================
   Data: Healthy Food (autonomy/home — healthy eating).
   Format: DATA[locale] = { perRound, levels: [{ id, name,
     description, stars, categories: string[2 or 3] (the boxes of
     that level), icons: { category: pictogram } (optional, shown
     before the box text and hidden from screen readers),
     items: [{ pictogram, word, category, consequence }] }] }
   The 'category' of each item must match one of the values of
   'categories' in the same level. 'consequence' is a short,
   positive sentence (never fear or guilt) about how that food
   makes you feel in the body, to accompany the explanation of the correct answer.
   Same pictograms in both languages. app.js uses DATA[App.i18n.locale()].
   Progression (rule 13, one change per level): levels 1 and 2 have
   two boxes, "Every day" / "Now and then" (moderation approach,
   without labelling any food as "bad"); level 1→2 only raises the
   obviousness of the food. Level 3 changes one variable only: it adds
   a third box, "A few times a week", for foods that the balanced
   plan recommends a set number of times per week.
   Frequencies and portion sizes follow the Spanish Ministry of
   Health's "Estilos de vida saludable" planning table (Planificación
   de alimentos, Sanidad / AESAN; source SENC 2004). Keep them in step
   with that table when they change.
   ============================================================ */
const DATA = {
  es: {
    perRound: 10,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Alimentos muy claros',
        stars: 1,
        categories: ['Cada día', 'De vez en cuando'],
        icons: { 'Cada día': '☀️', 'De vez en cuando': '🍰' },
        items: [
          { pictogram: '🍎', word: 'Manzana', category: 'Cada día', consequence: 'Te da energía para jugar.' },
          { pictogram: '🍌', word: 'Plátano', category: 'Cada día', consequence: 'Te da energía para todo el día.' },
          { pictogram: '🍊', word: 'Naranja', category: 'Cada día', consequence: 'Ayuda a tus defensas.' },
          { pictogram: '🍇', word: 'Uvas', category: 'Cada día', consequence: 'Fruta fresca de cada día.' },
          { pictogram: '🍑', word: 'Melocotón', category: 'Cada día', consequence: 'Fruta fresca y dulce de cada día.' },
          { pictogram: '🥕', word: 'Zanahoria', category: 'Cada día', consequence: 'Es buena para tus ojos.' },
          { pictogram: '🥦', word: 'Brócoli', category: 'Cada día', consequence: 'Te ayuda a crecer fuerte.' },
          { pictogram: '🍅', word: 'Tomate', category: 'Cada día', consequence: 'Es fresco y te hidrata.' },
          { pictogram: '🥬', word: 'Lechuga', category: 'Cada día', consequence: 'Es ligera y te deja con energía.' },
          { pictogram: '💧', word: 'Agua', category: 'Cada día', consequence: 'Te mantiene hidratado/a todo el día.' },
          { pictogram: '🥔', word: 'Patata cocida', category: 'Cada día', consequence: 'Te da energía para la comida del día.' },
          { pictogram: '🥛', word: 'Yogur natural', category: 'Cada día', consequence: 'Sienta bien a tu tripa.' },
          { pictogram: '🍬', word: 'Chuches', category: 'De vez en cuando', consequence: 'Están ricas, pero no dan energía de verdad.' },
          { pictogram: '🥤', word: 'Refresco de cola', category: 'De vez en cuando', consequence: 'Tiene mucho azúcar; el agua hidrata mejor.' },
          { pictogram: '🍟', word: 'Patatas fritas de bolsa', category: 'De vez en cuando', consequence: 'Comer muchas te puede dar sed.' },
          { pictogram: '🍔', word: 'Hamburguesa de comida rápida', category: 'De vez en cuando', consequence: 'Llena rápido, pero luego te deja cansado/a.' },
          { pictogram: '🍕', word: 'Pizza de comida rápida', category: 'De vez en cuando', consequence: 'Está rica de vez en cuando, no cada día.' },
          { pictogram: '🍩', word: 'Donut', category: 'De vez en cuando', consequence: 'Tiene mucho azúcar; mejor de vez en cuando.' },
          { pictogram: '🍫', word: 'Chocolatina', category: 'De vez en cuando', consequence: 'Es un capricho para de vez en cuando.' },
          { pictogram: '🍦', word: 'Helado', category: 'De vez en cuando', consequence: 'Es un capricho, no de cada día.' },
          { pictogram: '🌭', word: 'Perrito caliente', category: 'De vez en cuando', consequence: 'De vez en cuando está bien, no cada día.' },
          { pictogram: '🍗', word: 'Nuggets fritos', category: 'De vez en cuando', consequence: 'Fritos: mejor de vez en cuando.' },
          { pictogram: '🍪', word: 'Galletas con mucho azúcar', category: 'De vez en cuando', consequence: 'Con mucho azúcar; de vez en cuando.' },
          { pictogram: '🥐', word: 'Bollo relleno', category: 'De vez en cuando', consequence: 'Es un capricho dulce, no de cada día.' }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Alimentos menos evidentes',
        stars: 2,
        categories: ['Cada día', 'De vez en cuando'],
        icons: { 'Cada día': '☀️', 'De vez en cuando': '🍰' },
        items: [
          { pictogram: '🧀', word: 'Queso fresco', category: 'Cada día', consequence: 'Una porción pequeña cada día te aporta calcio.' },
          { pictogram: '🍚', word: 'Arroz integral', category: 'Cada día', consequence: 'Te da energía que dura más tiempo.' },
          { pictogram: '🍝', word: 'Pasta integral', category: 'Cada día', consequence: 'Va bien en un día con mucho movimiento.' },
          { pictogram: '🥝', word: 'Kiwi', category: 'Cada día', consequence: 'Ayuda a tus defensas, como la naranja.' },
          { pictogram: '🥒', word: 'Pepino', category: 'Cada día', consequence: 'Es fresco y te hidrata.' },
          { pictogram: '🌶️', word: 'Pimiento', category: 'Cada día', consequence: 'Verdura fresca, con muchas vitaminas.' },
          { pictogram: '🍈', word: 'Melón', category: 'Cada día', consequence: 'Fruta fresca y ligera, con mucha agua.' },
          { pictogram: '🥖', word: 'Pan integral', category: 'Cada día', consequence: 'Te da energía que dura más que el pan blanco.' },
          { pictogram: '🥛', word: 'Leche semidesnatada', category: 'Cada día', consequence: 'Buena para tus huesos cada día.' },
          { pictogram: '🥗', word: 'Aceite de oliva en la ensalada', category: 'Cada día', consequence: 'Un poco cada día es bueno para el corazón.' },
          { pictogram: '🥣', word: 'Avena', category: 'Cada día', consequence: 'Te llena y te da energía por la mañana.' },
          { pictogram: '🍐', word: 'Pera', category: 'Cada día', consequence: 'Fruta fresca de cada día.' },
          { pictogram: '🥣', word: 'Cereales de chocolate', category: 'De vez en cuando', consequence: 'Tienen azúcar añadido; de vez en cuando.' },
          { pictogram: '🧃', word: 'Zumo envasado', category: 'De vez en cuando', consequence: 'La fruta entera es mejor cada día.' },
          { pictogram: '🥤', word: 'Batido de chocolate', category: 'De vez en cuando', consequence: 'Es un capricho dulce, no de cada día.' },
          { pictogram: '🍞', word: 'Bollería industrial', category: 'De vez en cuando', consequence: 'Rica de vez en cuando, no cada mañana.' },
          { pictogram: '🍦', word: 'Yogur azucarado de sabores', category: 'De vez en cuando', consequence: 'Tiene más azúcar que el yogur natural.' },
          { pictogram: '🍟', word: 'Patatas fritas de restaurante', category: 'De vez en cuando', consequence: 'Ricas de vez en cuando, no cada comida.' },
          { pictogram: '🌭', word: 'Salchichas tipo frankfurt', category: 'De vez en cuando', consequence: 'Mejor de vez en cuando que cada día.' },
          { pictogram: '🥐', word: 'Croissant de chocolate', category: 'De vez en cuando', consequence: 'Un capricho dulce para de vez en cuando.' },
          { pictogram: '🍫', word: 'Chocolate con leche', category: 'De vez en cuando', consequence: 'Rico de vez en cuando, en un trocito.' },
          { pictogram: '🍿', word: 'Snacks de bolsa', category: 'De vez en cuando', consequence: 'Salados: mejor de vez en cuando.' },
          { pictogram: '🍕', word: 'Pizza congelada', category: 'De vez en cuando', consequence: 'Rápida de hacer, pero de vez en cuando.' },
          { pictogram: '🍮', word: 'Flan industrial', category: 'De vez en cuando', consequence: 'Dulce envasado, de vez en cuando.' }
        ]
      },
      {
        id: 3,
        name: 'Nivel 3',
        description: 'Con qué frecuencia',
        stars: 3,
        categories: ['Cada día', 'Algunas veces a la semana', 'De vez en cuando'],
        icons: { 'Cada día': '☀️', 'Algunas veces a la semana': '📅', 'De vez en cuando': '🍰' },
        items: [
          { pictogram: '🍉', word: 'Fruta de temporada', category: 'Cada día', consequence: 'Una ración es una pieza mediana. Tres o más al día.' },
          { pictogram: '🥗', word: 'Ensalada de verduras', category: 'Cada día', consequence: 'Una ración es un plato. Dos o más al día.' },
          { pictogram: '🍚', word: 'Arroz blanco', category: 'Cada día', consequence: 'Una ración es un plato normal (60-80 g en crudo).' },
          { pictogram: '🥛', word: 'Leche', category: 'Cada día', consequence: 'Una ración es una taza (200-250 ml). Dos a cuatro al día.' },
          { pictogram: '🐟', word: 'Pescado', category: 'Algunas veces a la semana', consequence: 'Una ración es un filete (125-150 g). Tres o cuatro veces a la semana.' },
          { pictogram: '🐟', word: 'Atún al natural', category: 'Algunas veces a la semana', consequence: 'Una ración son 125-150 g. Tres o cuatro veces a la semana.' },
          { pictogram: '🍗', word: 'Pollo a la plancha', category: 'Algunas veces a la semana', consequence: 'Una ración son 100-125 g, un filete pequeño. Alterna con otras carnes.' },
          { pictogram: '🥚', word: 'Huevo cocido', category: 'Algunas veces a la semana', consequence: 'Una ración es de uno a dos huevos. Tres o cuatro veces a la semana.' },
          { pictogram: '🥘', word: 'Lentejas', category: 'Algunas veces a la semana', consequence: 'Una ración es un plato normal (60-80 g). Dos a cuatro veces a la semana.' },
          { pictogram: '🌰', word: 'Puñado de frutos secos', category: 'Algunas veces a la semana', consequence: 'Una ración es un puñado (20-30 g). Tres a siete veces a la semana.' },
          { pictogram: '🍭', word: 'Caramelos', category: 'De vez en cuando', consequence: 'Dulces: de vez en cuando, en poca cantidad.' },
          { pictogram: '🥤', word: 'Refresco', category: 'De vez en cuando', consequence: 'Mejor agua cada día; el refresco, de vez en cuando.' },
          { pictogram: '🧈', word: 'Mantequilla', category: 'De vez en cuando', consequence: 'Un poco de vez en cuando. El aceite de oliva es mejor cada día.' },
          { pictogram: '🥓', word: 'Chorizo', category: 'De vez en cuando', consequence: 'Embutido: mejor de vez en cuando, en poca cantidad.' },
          { pictogram: '🧁', word: 'Magdalenas', category: 'De vez en cuando', consequence: 'Dulces: de vez en cuando.' }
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
        description: 'Very clear foods',
        stars: 1,
        categories: ['Every day', 'Now and then'],
        icons: { 'Every day': '☀️', 'Now and then': '🍰' },
        items: [
          { pictogram: '🍎', word: 'Apple', category: 'Every day', consequence: 'Gives you energy to play.' },
          { pictogram: '🍌', word: 'Banana', category: 'Every day', consequence: 'Gives you energy for the whole day.' },
          { pictogram: '🍊', word: 'Orange', category: 'Every day', consequence: 'Helps your body fight off colds.' },
          { pictogram: '🍇', word: 'Grapes', category: 'Every day', consequence: 'Fresh fruit for every day.' },
          { pictogram: '🍑', word: 'Peach', category: 'Every day', consequence: 'Fresh, sweet fruit for every day.' },
          { pictogram: '🥕', word: 'Carrot', category: 'Every day', consequence: 'Good for your eyes.' },
          { pictogram: '🥦', word: 'Broccoli', category: 'Every day', consequence: 'Helps you grow strong.' },
          { pictogram: '🍅', word: 'Tomato', category: 'Every day', consequence: 'Fresh and helps keep you hydrated.' },
          { pictogram: '🥬', word: 'Lettuce', category: 'Every day', consequence: 'Light, and leaves you full of energy.' },
          { pictogram: '💧', word: 'Water', category: 'Every day', consequence: 'Keeps you hydrated all day.' },
          { pictogram: '🥔', word: 'Boiled potato', category: 'Every day', consequence: 'Gives you energy for the meal.' },
          { pictogram: '🥛', word: 'Plain yoghurt', category: 'Every day', consequence: 'Feels good on your tummy.' },
          { pictogram: '🍬', word: 'Sweets', category: 'Now and then', consequence: 'Tasty, but they don’t give real energy.' },
          { pictogram: '🥤', word: 'Cola soda', category: 'Now and then', consequence: 'Full of sugar; water hydrates you better.' },
          { pictogram: '🍟', word: 'Bagged crisps', category: 'Now and then', consequence: 'Eating a lot can leave you thirsty.' },
          { pictogram: '🍔', word: 'Fast-food burger', category: 'Now and then', consequence: 'Fills you fast, but can leave you tired later.' },
          { pictogram: '🍕', word: 'Fast-food pizza', category: 'Now and then', consequence: 'Tasty now and then, not every day.' },
          { pictogram: '🍩', word: 'Donut', category: 'Now and then', consequence: 'Full of sugar; better now and then.' },
          { pictogram: '🍫', word: 'Candy bar', category: 'Now and then', consequence: 'A treat for now and then.' },
          { pictogram: '🍦', word: 'Ice cream', category: 'Now and then', consequence: 'A treat, not an every-day food.' },
          { pictogram: '🌭', word: 'Hot dog', category: 'Now and then', consequence: 'Fine now and then, not every day.' },
          { pictogram: '🍗', word: 'Fried nuggets', category: 'Now and then', consequence: 'Fried food: better now and then.' },
          { pictogram: '🍪', word: 'Sugary biscuits', category: 'Now and then', consequence: 'Full of sugar; save them for now and then.' },
          { pictogram: '🥐', word: 'Filled pastry', category: 'Now and then', consequence: 'A sweet treat, not an every-day food.' }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Less obvious foods',
        stars: 2,
        categories: ['Every day', 'Now and then'],
        icons: { 'Every day': '☀️', 'Now and then': '🍰' },
        items: [
          { pictogram: '🧀', word: 'Fresh cheese', category: 'Every day', consequence: 'A small portion every day gives you calcium.' },
          { pictogram: '🍚', word: 'Brown rice', category: 'Every day', consequence: 'Energy that lasts longer.' },
          { pictogram: '🍝', word: 'Wholemeal pasta', category: 'Every day', consequence: 'Good for a day full of movement.' },
          { pictogram: '🥝', word: 'Kiwi', category: 'Every day', consequence: 'Helps your body, just like oranges.' },
          { pictogram: '🥒', word: 'Cucumber', category: 'Every day', consequence: 'Fresh and keeps you hydrated.' },
          { pictogram: '🌶️', word: 'Pepper', category: 'Every day', consequence: 'Fresh vegetable, full of vitamins.' },
          { pictogram: '🍈', word: 'Melon', category: 'Every day', consequence: 'Fresh, light fruit with lots of water.' },
          { pictogram: '🥖', word: 'Wholemeal bread', category: 'Every day', consequence: 'Energy that lasts longer than white bread.' },
          { pictogram: '🥛', word: 'Semi-skimmed milk', category: 'Every day', consequence: 'Good for your bones every day.' },
          { pictogram: '🥗', word: 'Olive oil on the salad', category: 'Every day', consequence: 'A little every day is good for your heart.' },
          { pictogram: '🥣', word: 'Porridge oats', category: 'Every day', consequence: 'Fills you up with morning energy.' },
          { pictogram: '🍐', word: 'Pear', category: 'Every day', consequence: 'Fresh fruit for every day.' },
          { pictogram: '🥣', word: 'Chocolate cereal', category: 'Now and then', consequence: 'Added sugar; save it for now and then.' },
          { pictogram: '🧃', word: 'Packaged juice', category: 'Now and then', consequence: 'Whole fruit is better every day.' },
          { pictogram: '🥤', word: 'Chocolate milkshake', category: 'Now and then', consequence: 'A sweet treat, not an every-day drink.' },
          { pictogram: '🍞', word: 'Packaged pastries', category: 'Now and then', consequence: 'Tasty now and then, not every morning.' },
          { pictogram: '🍦', word: 'Sugary flavoured yoghurt', category: 'Now and then', consequence: 'Has more sugar than plain yoghurt.' },
          { pictogram: '🍟', word: 'Restaurant fries', category: 'Now and then', consequence: 'Tasty now and then, not every meal.' },
          { pictogram: '🌭', word: 'Frankfurter sausages', category: 'Now and then', consequence: 'Better now and then than every day.' },
          { pictogram: '🥐', word: 'Chocolate croissant', category: 'Now and then', consequence: 'A sweet treat for now and then.' },
          { pictogram: '🍫', word: 'Milk chocolate', category: 'Now and then', consequence: 'Tasty now and then, in a small piece.' },
          { pictogram: '🍿', word: 'Bagged snacks', category: 'Now and then', consequence: 'Salty: better now and then.' },
          { pictogram: '🍕', word: 'Frozen pizza', category: 'Now and then', consequence: 'Quick to make, but a now-and-then food.' },
          { pictogram: '🍮', word: 'Packaged custard', category: 'Now and then', consequence: 'A packaged sweet, for now and then.' }
        ]
      },
      {
        id: 3,
        name: 'Level 3',
        description: 'How often',
        stars: 3,
        categories: ['Every day', 'A few times a week', 'Now and then'],
        icons: { 'Every day': '☀️', 'A few times a week': '📅', 'Now and then': '🍰' },
        items: [
          { pictogram: '🍉', word: 'Seasonal fruit', category: 'Every day', consequence: 'One portion is a medium piece. Three or more a day.' },
          { pictogram: '🥗', word: 'Mixed salad', category: 'Every day', consequence: 'One portion is a plate. Two or more a day.' },
          { pictogram: '🍚', word: 'White rice', category: 'Every day', consequence: 'One portion is a normal plate (60–80 g raw).' },
          { pictogram: '🥛', word: 'Milk', category: 'Every day', consequence: 'One portion is a cup (200–250 ml). Two to four a day.' },
          { pictogram: '🐟', word: 'Fish', category: 'A few times a week', consequence: 'One portion is one fillet (125–150 g). Three or four times a week.' },
          { pictogram: '🐟', word: 'Tuna in water', category: 'A few times a week', consequence: 'One portion is 125–150 g. Three or four times a week.' },
          { pictogram: '🍗', word: 'Grilled chicken', category: 'A few times a week', consequence: 'One portion is 100–125 g, a small fillet. Alternate with other meats.' },
          { pictogram: '🥚', word: 'Boiled egg', category: 'A few times a week', consequence: 'One portion is one or two eggs. Three or four times a week.' },
          { pictogram: '🥘', word: 'Lentils', category: 'A few times a week', consequence: 'One portion is a normal plate (60–80 g). Two to four times a week.' },
          { pictogram: '🌰', word: 'Handful of nuts', category: 'A few times a week', consequence: 'One portion is a handful (20–30 g). Three to seven times a week.' },
          { pictogram: '🍭', word: 'Caramels', category: 'Now and then', consequence: 'Sweets: now and then, in small amounts.' },
          { pictogram: '🥤', word: 'Soft drink', category: 'Now and then', consequence: 'Water is better every day; soft drinks now and then.' },
          { pictogram: '🧈', word: 'Butter', category: 'Now and then', consequence: 'A little now and then. Olive oil is better every day.' },
          { pictogram: '🥓', word: 'Chorizo sausage', category: 'Now and then', consequence: 'Cured sausage: better now and then, in small amounts.' },
          { pictogram: '🧁', word: 'Muffin', category: 'Now and then', consequence: 'Sweet: now and then.' }
        ]
      }
    ]
  }
};
