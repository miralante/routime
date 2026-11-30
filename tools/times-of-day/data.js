/* ============================================================
   Datos: Partes del Día (autonomía — organizar tareas diarias por
   timeOfDay del día).
   Formato: DATA[locale] = { porRonda, momentos: string[3] (Mañana,
     Tarde, Noche — compartidos por todos los niveles), niveles: [{
     id, name, descripcion, estrellas,
     items: [{ picto, tarea, timeOfDay }] }] }
   'timeOfDay' de cada item debe coincidir con uno de los valores de
   'momentos'. Al colocar bien una tarea, se añade a la lista visual
   de esa caja (no desaparece: la ronda construye 3 listas completas).
   Progresión (regla 13, un solo cambio por nivel): nivel 1 usa
   tareas con un timeOfDay del día muy obvio (desayunar, dormir…);
   nivel 2 mantiene 3 cajas y solo cambia a tareas menos evidentes
   (peinarse antes de salir, dejar la ropa preparada…), sin añadir
   ni quitar cajas.
   app.js usa DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 9,
    moments: ['Mañana', 'Tarde', 'Noche'],
    niveles: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Momentos muy claros',
        stars: 1,
        items: [
          { picto: '🥐', task: 'Desayunar', timeOfDay: 'Mañana' },
          { picto: '🛏️', task: 'Levantarte de la cama', timeOfDay: 'Mañana' },
          { picto: '🎒', task: 'Ir al colegio', timeOfDay: 'Mañana' },
          { picto: '🪥', task: 'Lavarte los dientes al despertar', timeOfDay: 'Mañana' },
          { picto: '🍽️', task: 'Comer', timeOfDay: 'Tarde' },
          { picto: '📚', task: 'Hacer los deberes', timeOfDay: 'Tarde' },
          { picto: '🍎', task: 'Merendar', timeOfDay: 'Tarde' },
          { picto: '⚽', task: 'Jugar en el parque', timeOfDay: 'Tarde' },
          { picto: '🍲', task: 'Cenar', timeOfDay: 'Noche' },
          { picto: '🌙', task: 'Ponerte el pijama', timeOfDay: 'Noche' },
          { picto: '🛁', task: 'Bañarte antes de dormir', timeOfDay: 'Noche' },
          { picto: '😴', task: 'Dormir', timeOfDay: 'Noche' },
          { picto: '👋', task: 'Decir buenos días', timeOfDay: 'Mañana' },
          { picto: '🌆', task: 'Volver a casa del colegio', timeOfDay: 'Tarde' }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Momentos menos claros',
        stars: 2,
        items: [
          { picto: '☀️', task: 'Abrir las cortinas al levantarte', timeOfDay: 'Mañana' },
          { picto: '🧴', task: 'Peinarte antes de ir al cole', timeOfDay: 'Mañana' },
          { picto: '🚌', task: 'Coger el autobús del colegio', timeOfDay: 'Mañana' },
          { picto: '🧦', task: 'Ponerte los calcetines antes de salir de casa', timeOfDay: 'Mañana' },
          { picto: '📖', task: 'Leer un rato después de comer', timeOfDay: 'Tarde' },
          { picto: '🎨', task: 'Hacer una manualidad después del cole', timeOfDay: 'Tarde' },
          { picto: '🐕', task: 'Sacar a pasear al perro', timeOfDay: 'Tarde' },
          { picto: '🧃', task: 'Merendar un zumo', timeOfDay: 'Tarde' },
          { picto: '🔦', task: 'Apagar la luz para dormir', timeOfDay: 'Noche' },
          { picto: '📱', task: 'Dejar el móvil cargando', timeOfDay: 'Noche' },
          { picto: '🧸', task: 'Coger el peluche para dormir', timeOfDay: 'Noche' },
          { picto: '👖', task: 'Dejar la ropa preparada para mañana', timeOfDay: 'Noche' },
          { picto: '🛒', task: 'Ayudar a guardar la compra de la tarde', timeOfDay: 'Tarde' },
          { picto: '🦷', task: 'Lavarte los dientes antes de acostarte', timeOfDay: 'Noche' }
        ]
      }
    ]
  },
  en: {
    porRound: 9,
    moments: ['Morning', 'Afternoon', 'Night'],
    niveles: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Very clear times of day',
        stars: 1,
        items: [
          { picto: '🥐', task: 'Have breakfast', timeOfDay: 'Morning' },
          { picto: '🛏️', task: 'Get out of bed', timeOfDay: 'Morning' },
          { picto: '🎒', task: 'Go to school', timeOfDay: 'Morning' },
          { picto: '🪥', task: 'Brush your teeth when you wake up', timeOfDay: 'Morning' },
          { picto: '🍽️', task: 'Have lunch', timeOfDay: 'Afternoon' },
          { picto: '📚', task: 'Do your homework', timeOfDay: 'Afternoon' },
          { picto: '🍎', task: 'Have a snack', timeOfDay: 'Afternoon' },
          { picto: '⚽', task: 'Play at the park', timeOfDay: 'Afternoon' },
          { picto: '🍲', task: 'Have dinner', timeOfDay: 'Night' },
          { picto: '🌙', task: 'Put on your pyjamas', timeOfDay: 'Night' },
          { picto: '🛁', task: 'Take a bath before bed', timeOfDay: 'Night' },
          { picto: '😴', task: 'Sleep', timeOfDay: 'Night' },
          { picto: '👋', task: 'Say good morning', timeOfDay: 'Morning' },
          { picto: '🌆', task: 'Come home from school', timeOfDay: 'Afternoon' }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Less obvious times of day',
        stars: 2,
        items: [
          { picto: '☀️', task: 'Open the curtains when you get up', timeOfDay: 'Morning' },
          { picto: '🧴', task: 'Comb your hair before school', timeOfDay: 'Morning' },
          { picto: '🚌', task: 'Catch the school bus', timeOfDay: 'Morning' },
          { picto: '🧦', task: 'Put your socks on before leaving home', timeOfDay: 'Morning' },
          { picto: '📖', task: 'Read for a while after lunch', timeOfDay: 'Afternoon' },
          { picto: '🎨', task: 'Do a craft after school', timeOfDay: 'Afternoon' },
          { picto: '🐕', task: 'Take the dog for a walk', timeOfDay: 'Afternoon' },
          { picto: '🧃', task: 'Have a juice for your snack', timeOfDay: 'Afternoon' },
          { picto: '🔦', task: 'Turn off the light to sleep', timeOfDay: 'Night' },
          { picto: '📱', task: 'Leave your phone charging', timeOfDay: 'Night' },
          { picto: '🧸', task: 'Get your teddy bear for bed', timeOfDay: 'Night' },
          { picto: '👖', task: "Lay out tomorrow's clothes", timeOfDay: 'Night' },
          { picto: '🛒', task: 'Help put away the afternoon shopping', timeOfDay: 'Afternoon' },
          { picto: '🦷', task: 'Brush your teeth before bed', timeOfDay: 'Night' }
        ]
      }
    ]
  }
};
