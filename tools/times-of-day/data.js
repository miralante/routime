/* ============================================================
   Data: Parts of the Day (autonomy — organising daily tasks by
   the time of day).
   Format: DATA[locale] = { perRound, moments: string[3] (Morning,
     Afternoon, Night — shared by all levels), levels: [{
     id, name, description, stars,
     items: [{ pictogram, task, timeOfDay }] }] }
   The 'timeOfDay' of each item must match one of the values of
   'moments'. When a task is placed correctly, it is added to the visual list
   of that box (it does not disappear: the round builds 3 complete lists).
   Progression (rule 13, one change per level): level 1 uses tasks
   with a very obvious time of day (having breakfast, sleeping…);
   level 2 keeps 3 boxes and only changes to less obvious tasks
   (combing hair before leaving, leaving clothes ready…), without
   adding or removing boxes.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 9,
    moments: ['Mañana', 'Tarde', 'Noche'],
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Momentos muy claros',
        stars: 1,
        items: [
          { pictogram: '🥐', task: 'Desayunar', timeOfDay: 'Mañana' },
          { pictogram: '🛏️', task: 'Levantarte de la cama', timeOfDay: 'Mañana' },
          { pictogram: '🎒', task: 'Ir al colegio', timeOfDay: 'Mañana' },
          { pictogram: '🪥', task: 'Lavarte los dientes al despertar', timeOfDay: 'Mañana' },
          { pictogram: '🍽️', task: 'Comer', timeOfDay: 'Tarde' },
          { pictogram: '📚', task: 'Hacer los deberes', timeOfDay: 'Tarde' },
          { pictogram: '🍎', task: 'Merendar', timeOfDay: 'Tarde' },
          { pictogram: '⚽', task: 'Jugar en el parque', timeOfDay: 'Tarde' },
          { pictogram: '🍲', task: 'Cenar', timeOfDay: 'Noche' },
          { pictogram: '🌙', task: 'Ponerte el pijama', timeOfDay: 'Noche' },
          { pictogram: '🛁', task: 'Bañarte antes de dormir', timeOfDay: 'Noche' },
          { pictogram: '😴', task: 'Dormir', timeOfDay: 'Noche' },
          { pictogram: '👋', task: 'Decir buenos días', timeOfDay: 'Mañana' },
          { pictogram: '🌆', task: 'Volver a casa del colegio', timeOfDay: 'Tarde' }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Momentos menos claros',
        stars: 2,
        items: [
          { pictogram: '☀️', task: 'Abrir las cortinas al levantarte', timeOfDay: 'Mañana' },
          { pictogram: '🧴', task: 'Peinarte antes de ir al cole', timeOfDay: 'Mañana' },
          { pictogram: '🚌', task: 'Coger el autobús del colegio', timeOfDay: 'Mañana' },
          { pictogram: '🧦', task: 'Ponerte los calcetines antes de salir de casa', timeOfDay: 'Mañana' },
          { pictogram: '📖', task: 'Leer un rato después de comer', timeOfDay: 'Tarde' },
          { pictogram: '🎨', task: 'Hacer una manualidad después del cole', timeOfDay: 'Tarde' },
          { pictogram: '🐕', task: 'Sacar a pasear al perro', timeOfDay: 'Tarde' },
          { pictogram: '🧃', task: 'Merendar un zumo', timeOfDay: 'Tarde' },
          { pictogram: '🔦', task: 'Apagar la luz para dormir', timeOfDay: 'Noche' },
          { pictogram: '📱', task: 'Dejar el móvil cargando', timeOfDay: 'Noche' },
          { pictogram: '🧸', task: 'Coger el peluche para dormir', timeOfDay: 'Noche' },
          { pictogram: '👖', task: 'Dejar la ropa preparada para mañana', timeOfDay: 'Noche' },
          { pictogram: '🛒', task: 'Ayudar a guardar la compra de la tarde', timeOfDay: 'Tarde' },
          { pictogram: '🦷', task: 'Lavarte los dientes antes de acostarte', timeOfDay: 'Noche' }
        ]
      }
    ]
  },
  en: {
    porRound: 9,
    moments: ['Morning', 'Afternoon', 'Night'],
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Very clear times of day',
        stars: 1,
        items: [
          { pictogram: '🥐', task: 'Have breakfast', timeOfDay: 'Morning' },
          { pictogram: '🛏️', task: 'Get out of bed', timeOfDay: 'Morning' },
          { pictogram: '🎒', task: 'Go to school', timeOfDay: 'Morning' },
          { pictogram: '🪥', task: 'Brush your teeth when you wake up', timeOfDay: 'Morning' },
          { pictogram: '🍽️', task: 'Have lunch', timeOfDay: 'Afternoon' },
          { pictogram: '📚', task: 'Do your homework', timeOfDay: 'Afternoon' },
          { pictogram: '🍎', task: 'Have a snack', timeOfDay: 'Afternoon' },
          { pictogram: '⚽', task: 'Play at the park', timeOfDay: 'Afternoon' },
          { pictogram: '🍲', task: 'Have dinner', timeOfDay: 'Night' },
          { pictogram: '🌙', task: 'Put on your pyjamas', timeOfDay: 'Night' },
          { pictogram: '🛁', task: 'Take a bath before bed', timeOfDay: 'Night' },
          { pictogram: '😴', task: 'Sleep', timeOfDay: 'Night' },
          { pictogram: '👋', task: 'Say good morning', timeOfDay: 'Morning' },
          { pictogram: '🌆', task: 'Come home from school', timeOfDay: 'Afternoon' }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Less obvious times of day',
        stars: 2,
        items: [
          { pictogram: '☀️', task: 'Open the curtains when you get up', timeOfDay: 'Morning' },
          { pictogram: '🧴', task: 'Comb your hair before school', timeOfDay: 'Morning' },
          { pictogram: '🚌', task: 'Catch the school bus', timeOfDay: 'Morning' },
          { pictogram: '🧦', task: 'Put your socks on before leaving home', timeOfDay: 'Morning' },
          { pictogram: '📖', task: 'Read for a while after lunch', timeOfDay: 'Afternoon' },
          { pictogram: '🎨', task: 'Do a craft after school', timeOfDay: 'Afternoon' },
          { pictogram: '🐕', task: 'Take the dog for a walk', timeOfDay: 'Afternoon' },
          { pictogram: '🧃', task: 'Have a juice for your snack', timeOfDay: 'Afternoon' },
          { pictogram: '🔦', task: 'Turn off the light to sleep', timeOfDay: 'Night' },
          { pictogram: '📱', task: 'Leave your phone charging', timeOfDay: 'Night' },
          { pictogram: '🧸', task: 'Get your teddy bear for bed', timeOfDay: 'Night' },
          { pictogram: '👖', task: "Lay out tomorrow's clothes", timeOfDay: 'Night' },
          { pictogram: '🛒', task: 'Help put away the afternoon shopping', timeOfDay: 'Afternoon' },
          { pictogram: '🦷', task: 'Brush your teeth before bed', timeOfDay: 'Night' }
        ]
      }
    ]
  }
};
