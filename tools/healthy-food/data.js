/* ============================================================
   Datos: Comida Sana (autonomía/hogar — alimentación saludable).
   Formato: DATA[locale] = { porRonda, niveles: [{ id, name,
     descripcion, estrellas, categorias: string[2] (las cajas de
     ese nivel), items: [{ picto, palabra, categoria, consecuencia }] }] }
   'categoria' de cada item debe coincidir con uno de los valores de
   'categorias' del mismo nivel. 'consecuencia' es una frase corta y
   positiva (nunca de miedo ni culpa) sobre cómo te sienta ese
   alimento en el cuerpo, para acompañar la explicación del acierto.
   Pictos iguales en ambos idiomas. app.js usa DATA[App.i18n.locale()].
   Progresión (regla 13, un solo cambio por nivel): las dos cajas son
   siempre "Cada día" / "De vez en cuando" (enfoque de moderación, sin
   etiquetar ningún alimento como "malo"); nivel 1→2 solo sube lo
   evidente del alimento (de frutas y dulces muy claros a alimentos
   procesados más sutiles).
   ============================================================ */
const DATA = {
  es: {
    porRound: 10,
    niveles: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Alimentos muy claros',
        stars: 1,
        categories: ['Cada día', 'De vez en cuando'],
        items: [
          { picto: '🍎', word: 'Manzana', category: 'Cada día', consecuencia: 'Te da energía para jugar.' },
          { picto: '🍌', word: 'Plátano', category: 'Cada día', consecuencia: 'Te da energía para todo el día.' },
          { picto: '🍊', word: 'Naranja', category: 'Cada día', consecuencia: 'Ayuda a tus defensas.' },
          { picto: '🍇', word: 'Uvas', category: 'Cada día', consecuencia: 'Fruta fresca de cada día.' },
          { picto: '🥕', word: 'Zanahoria', category: 'Cada día', consecuencia: 'Es buena para tus ojos.' },
          { picto: '🥦', word: 'Brócoli', category: 'Cada día', consecuencia: 'Te ayuda a crecer fuerte.' },
          { picto: '🍅', word: 'Tomate', category: 'Cada día', consecuencia: 'Es fresco y te hidrata.' },
          { picto: '🥬', word: 'Lechuga', category: 'Cada día', consecuencia: 'Es ligera y te deja con energía.' },
          { picto: '💧', word: 'Agua', category: 'Cada día', consecuencia: 'Te mantiene hidratado/a todo el día.' },
          { picto: '🐟', word: 'Pescado', category: 'Cada día', consecuencia: 'Te da fuerza para tus músculos.' },
          { picto: '🍗', word: 'Pollo a la plancha', category: 'Cada día', consecuencia: 'Te da fuerza sin pesarte mucho.' },
          { picto: '🥛', word: 'Yogur natural', category: 'Cada día', consecuencia: 'Sienta bien a tu tripa.' },
          { picto: '🍬', word: 'Chuches', category: 'De vez en cuando', consecuencia: 'Están ricas, pero no dan energía de verdad.' },
          { picto: '🥤', word: 'Refresco de cola', category: 'De vez en cuando', consecuencia: 'Tiene mucho azúcar; el agua hidrata mejor.' },
          { picto: '🍟', word: 'Patatas fritas de bolsa', category: 'De vez en cuando', consecuencia: 'Comer muchas te puede dar sed.' },
          { picto: '🍔', word: 'Hamburguesa de comida rápida', category: 'De vez en cuando', consecuencia: 'Llena rápido, pero luego te deja cansado/a.' },
          { picto: '🍕', word: 'Pizza de comida rápida', category: 'De vez en cuando', consecuencia: 'Está rica de vez en cuando, no cada día.' },
          { picto: '🍩', word: 'Donut', category: 'De vez en cuando', consecuencia: 'Tiene mucho azúcar; mejor de vez en cuando.' },
          { picto: '🍫', word: 'Chocolatina', category: 'De vez en cuando', consecuencia: 'Es un capricho para de vez en cuando.' },
          { picto: '🍦', word: 'Helado', category: 'De vez en cuando', consecuencia: 'Es un capricho, no de cada día.' },
          { picto: '🌭', word: 'Perrito caliente', category: 'De vez en cuando', consecuencia: 'De vez en cuando está bien, no cada día.' },
          { picto: '🍗', word: 'Nuggets fritos', category: 'De vez en cuando', consecuencia: 'Fritos: mejor de vez en cuando.' },
          { picto: '🍪', word: 'Galletas con mucho azúcar', category: 'De vez en cuando', consecuencia: 'Con mucho azúcar; de vez en cuando.' },
          { picto: '🥐', word: 'Bollo relleno', category: 'De vez en cuando', consecuencia: 'Es un capricho dulce, no de cada día.' }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Alimentos menos evidentes',
        stars: 2,
        categories: ['Cada día', 'De vez en cuando'],
        items: [
          { picto: '🫘', word: 'Lentejas', category: 'Cada día', consecuencia: 'Te da energía que dura toda la tarde.' },
          { picto: '🥚', word: 'Huevo cocido', category: 'Cada día', consecuencia: 'Te ayuda a empezar bien el día.' },
          { picto: '🍚', word: 'Arroz integral', category: 'Cada día', consecuencia: 'Te da energía que dura más tiempo.' },
          { picto: '🍝', word: 'Pasta integral', category: 'Cada día', consecuencia: 'Va bien en un día con mucho movimiento.' },
          { picto: '🥝', word: 'Kiwi', category: 'Cada día', consecuencia: 'Ayuda a tus defensas, como la naranja.' },
          { picto: '🥒', word: 'Pepino', category: 'Cada día', consecuencia: 'Es fresco y te hidrata.' },
          { picto: '🐟', word: 'Atún al natural', category: 'Cada día', consecuencia: 'Te da fuerza sin grasa de más.' },
          { picto: '🥛', word: 'Leche semidesnatada', category: 'Cada día', consecuencia: 'Buena para tus huesos cada día.' },
          { picto: '🌰', word: 'Puñado de frutos secos', category: 'Cada día', consecuencia: 'Un puñado te da energía entre horas.' },
          { picto: '🫒', word: 'Aceite de oliva en la ensalada', category: 'Cada día', consecuencia: 'Un poco cada día es bueno para el corazón.' },
          { picto: '🥣', word: 'Avena', category: 'Cada día', consecuencia: 'Te llena y te da energía por la mañana.' },
          { picto: '🍐', word: 'Pera', category: 'Cada día', consecuencia: 'Fruta fresca de cada día.' },
          { picto: '🥣', word: 'Cereales de chocolate', category: 'De vez en cuando', consecuencia: 'Tienen azúcar añadido; de vez en cuando.' },
          { picto: '🧃', word: 'Zumo envasado', category: 'De vez en cuando', consecuencia: 'La fruta entera es mejor cada día.' },
          { picto: '🥤', word: 'Batido de chocolate', category: 'De vez en cuando', consecuencia: 'Es un capricho dulce, no de cada día.' },
          { picto: '🍞', word: 'Bollería industrial', category: 'De vez en cuando', consecuencia: 'Rica de vez en cuando, no cada mañana.' },
          { picto: '🍦', word: 'Yogur azucarado de sabores', category: 'De vez en cuando', consecuencia: 'Tiene más azúcar que el yogur natural.' },
          { picto: '🍟', word: 'Patatas fritas de restaurante', category: 'De vez en cuando', consecuencia: 'Ricas de vez en cuando, no cada comida.' },
          { picto: '🌭', word: 'Salchichas tipo frankfurt', category: 'De vez en cuando', consecuencia: 'Mejor de vez en cuando que cada día.' },
          { picto: '🥐', word: 'Croissant de chocolate', category: 'De vez en cuando', consecuencia: 'Un capricho dulce para de vez en cuando.' },
          { picto: '🍫', word: 'Chocolate con leche', category: 'De vez en cuando', consecuencia: 'Rico de vez en cuando, en un trocito.' },
          { picto: '🍿', word: 'Snacks de bolsa', category: 'De vez en cuando', consecuencia: 'Salados: mejor de vez en cuando.' },
          { picto: '🍕', word: 'Pizza congelada', category: 'De vez en cuando', consecuencia: 'Rápida de hacer, pero de vez en cuando.' },
          { picto: '🍮', word: 'Flan industrial', category: 'De vez en cuando', consecuencia: 'Dulce envasado, de vez en cuando.' }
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
        description: 'Very clear foods',
        stars: 1,
        categories: ['Every day', 'Now and then'],
        items: [
          { picto: '🍎', word: 'Apple', category: 'Every day', consecuencia: 'Gives you energy to play.' },
          { picto: '🍌', word: 'Banana', category: 'Every day', consecuencia: 'Gives you energy for the whole day.' },
          { picto: '🍊', word: 'Orange', category: 'Every day', consecuencia: 'Helps your body fight off colds.' },
          { picto: '🍇', word: 'Grapes', category: 'Every day', consecuencia: 'Fresh fruit for every day.' },
          { picto: '🥕', word: 'Carrot', category: 'Every day', consecuencia: 'Good for your eyes.' },
          { picto: '🥦', word: 'Broccoli', category: 'Every day', consecuencia: 'Helps you grow strong.' },
          { picto: '🍅', word: 'Tomato', category: 'Every day', consecuencia: 'Fresh and helps keep you hydrated.' },
          { picto: '🥬', word: 'Lettuce', category: 'Every day', consecuencia: 'Light, and leaves you full of energy.' },
          { picto: '💧', word: 'Water', category: 'Every day', consecuencia: 'Keeps you hydrated all day.' },
          { picto: '🐟', word: 'Fish', category: 'Every day', consecuencia: 'Gives strength to your muscles.' },
          { picto: '🍗', word: 'Grilled chicken', category: 'Every day', consecuencia: 'Gives you strength without feeling heavy.' },
          { picto: '🥛', word: 'Plain yoghurt', category: 'Every day', consecuencia: 'Feels good on your tummy.' },
          { picto: '🍬', word: 'Sweets', category: 'Now and then', consecuencia: 'Tasty, but they don’t give real energy.' },
          { picto: '🥤', word: 'Cola soda', category: 'Now and then', consecuencia: 'Full of sugar; water hydrates you better.' },
          { picto: '🍟', word: 'Bagged crisps', category: 'Now and then', consecuencia: 'Eating a lot can leave you thirsty.' },
          { picto: '🍔', word: 'Fast-food burger', category: 'Now and then', consecuencia: 'Fills you fast, but can leave you tired later.' },
          { picto: '🍕', word: 'Fast-food pizza', category: 'Now and then', consecuencia: 'Tasty now and then, not every day.' },
          { picto: '🍩', word: 'Donut', category: 'Now and then', consecuencia: 'Full of sugar; better now and then.' },
          { picto: '🍫', word: 'Candy bar', category: 'Now and then', consecuencia: 'A treat for now and then.' },
          { picto: '🍦', word: 'Ice cream', category: 'Now and then', consecuencia: 'A treat, not an every-day food.' },
          { picto: '🌭', word: 'Hot dog', category: 'Now and then', consecuencia: 'Fine now and then, not every day.' },
          { picto: '🍗', word: 'Fried nuggets', category: 'Now and then', consecuencia: 'Fried food: better now and then.' },
          { picto: '🍪', word: 'Sugary biscuits', category: 'Now and then', consecuencia: 'Full of sugar; save them for now and then.' },
          { picto: '🥐', word: 'Filled pastry', category: 'Now and then', consecuencia: 'A sweet treat, not an every-day food.' }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Less obvious foods',
        stars: 2,
        categories: ['Every day', 'Now and then'],
        items: [
          { picto: '🫘', word: 'Lentils', category: 'Every day', consecuencia: 'Energy that lasts all afternoon.' },
          { picto: '🥚', word: 'Boiled egg', category: 'Every day', consecuencia: 'Helps you start the day well.' },
          { picto: '🍚', word: 'Brown rice', category: 'Every day', consecuencia: 'Energy that lasts longer.' },
          { picto: '🍝', word: 'Wholemeal pasta', category: 'Every day', consecuencia: 'Good for a day full of movement.' },
          { picto: '🥝', word: 'Kiwi', category: 'Every day', consecuencia: 'Helps your body, just like oranges.' },
          { picto: '🥒', word: 'Cucumber', category: 'Every day', consecuencia: 'Fresh and keeps you hydrated.' },
          { picto: '🐟', word: 'Tuna in water', category: 'Every day', consecuencia: 'Gives you strength without extra fat.' },
          { picto: '🥛', word: 'Semi-skimmed milk', category: 'Every day', consecuencia: 'Good for your bones every day.' },
          { picto: '🌰', word: 'Handful of nuts', category: 'Every day', consecuencia: 'A handful gives you energy between meals.' },
          { picto: '🫒', word: 'Olive oil on the salad', category: 'Every day', consecuencia: 'A little every day is good for your heart.' },
          { picto: '🥣', word: 'Porridge oats', category: 'Every day', consecuencia: 'Fills you up with morning energy.' },
          { picto: '🍐', word: 'Pear', category: 'Every day', consecuencia: 'Fresh fruit for every day.' },
          { picto: '🥣', word: 'Chocolate cereal', category: 'Now and then', consecuencia: 'Added sugar; save it for now and then.' },
          { picto: '🧃', word: 'Packaged juice', category: 'Now and then', consecuencia: 'Whole fruit is better every day.' },
          { picto: '🥤', word: 'Chocolate milkshake', category: 'Now and then', consecuencia: 'A sweet treat, not an every-day drink.' },
          { picto: '🍞', word: 'Packaged pastries', category: 'Now and then', consecuencia: 'Tasty now and then, not every morning.' },
          { picto: '🍦', word: 'Sugary flavoured yoghurt', category: 'Now and then', consecuencia: 'Has more sugar than plain yoghurt.' },
          { picto: '🍟', word: 'Restaurant fries', category: 'Now and then', consecuencia: 'Tasty now and then, not every meal.' },
          { picto: '🌭', word: 'Frankfurter sausages', category: 'Now and then', consecuencia: 'Better now and then than every day.' },
          { picto: '🥐', word: 'Chocolate croissant', category: 'Now and then', consecuencia: 'A sweet treat for now and then.' },
          { picto: '🍫', word: 'Milk chocolate', category: 'Now and then', consecuencia: 'Tasty now and then, in a small piece.' },
          { picto: '🍿', word: 'Bagged snacks', category: 'Now and then', consecuencia: 'Salty: better now and then.' },
          { picto: '🍕', word: 'Frozen pizza', category: 'Now and then', consecuencia: 'Quick to make, but a now-and-then food.' },
          { picto: '🍮', word: 'Packaged custard', category: 'Now and then', consecuencia: 'A packaged sweet, for now and then.' }
        ]
      }
    ]
  }
};
