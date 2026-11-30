/* ============================================================
   Data: Task List (autonomy — organising mixed tasks: home, work and
   personal, in the logical order of the day).
   Format: DATA.es / DATA.en, each with:
   { perRound, levels: [{ id, name, description, stars,
     lists: [{ name, items: [{ pictogram, text }] }] }] }
   'items' is in the correct order (the first one is done first).
   Unlike The House (steps of ONE household task), here each 'items' mixes
   independent tasks from different areas of the day (home, work, personal
   care) that have to be sorted by logic or chronology, not just
   steps of a single activity.
   Progression (rule 13, one change per level, same pattern as
   The House): level 1 uses lists of 3 tasks; level 2 keeps the
   same type of content and only goes up to 4 tasks per list.
   To extend: add lists to the array of the matching level.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 5,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: '3 tareas',
        stars: 1,
        lists: [
          { name: 'Tu mañana antes de salir', items: [
            { pictogram: '👕', text: 'Vestirte' },
            { pictogram: '🥐', text: 'Desayunar' },
            { pictogram: '🎒', text: 'Coger la mochila y salir' }
          ] },
          { name: 'Llegar al trabajo', items: [
            { pictogram: '🚌', text: 'Coger el autobús' },
            { pictogram: '🏢', text: 'Entrar al trabajo' },
            { pictogram: '🕐', text: 'Fichar la entrada' }
          ] },
          { name: 'Una tarea en el taller', items: [
            { pictogram: '📦', text: 'Coger las cajas' },
            { pictogram: '🏷️', text: 'Poner las etiquetas' },
            { pictogram: '📚', text: 'Apilarlas en su sitio' }
          ] },
          { name: 'Terminar la jornada', items: [
            { pictogram: '🧹', text: 'Recoger tu puesto' },
            { pictogram: '🕐', text: 'Fichar la salida' },
            { pictogram: '🚪', text: 'Salir del trabajo' }
          ] },
          { name: 'Volver a casa', items: [
            { pictogram: '🚌', text: 'Coger el autobús de vuelta' },
            { pictogram: '🔑', text: 'Abrir la puerta de casa' },
            { pictogram: '🛋️', text: 'Descansar un rato' }
          ] },
          { name: 'Antes de cenar', items: [
            { pictogram: '🧺', text: 'Dejar la ropa de trabajo' },
            { pictogram: '🧼', text: 'Lavarte las manos' },
            { pictogram: '🍲', text: 'Poner la mesa para cenar' }
          ] },
          { name: 'Tu noche', items: [
            { pictogram: '🍽️', text: 'Cenar' },
            { pictogram: '🪥', text: 'Lavarte los dientes' },
            { pictogram: '😴', text: 'Irte a dormir' }
          ] },
          { name: 'Preparar el día siguiente', items: [
            { pictogram: '⏰', text: 'Poner el despertador' },
            { pictogram: '🎒', text: 'Dejar la mochila preparada' },
            { pictogram: '🌙', text: 'Apagar la luz' }
          ] }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: '4 tareas',
        stars: 2,
        lists: [
          { name: 'Antes de salir a trabajar', items: [
            { pictogram: '⏰', text: 'Despertarte con la alarma' },
            { pictogram: '🪥', text: 'Asearte' },
            { pictogram: '👕', text: 'Vestirte con la ropa de trabajo' },
            { pictogram: '🥐', text: 'Desayunar' }
          ] },
          { name: 'Llegar y prepararte en el trabajo', items: [
            { pictogram: '🚌', text: 'Coger el autobús' },
            { pictogram: '🕐', text: 'Fichar la entrada' },
            { pictogram: '🧤', text: 'Ponerte los guantes de trabajo' },
            { pictogram: '📋', text: 'Ver la lista de tareas del día' }
          ] },
          { name: 'Un encargo del taller', items: [
            { pictogram: '📋', text: 'Leer el encargo' },
            { pictogram: '📦', text: 'Preparar el material' },
            { pictogram: '🔧', text: 'Hacer el trabajo' },
            { pictogram: '✅', text: 'Revisar que está bien hecho' }
          ] },
          { name: 'Tu descanso en el trabajo', items: [
            { pictogram: '🕐', text: 'Esperar a que sea la hora' },
            { pictogram: '🥪', text: 'Sacar la comida' },
            { pictogram: '🍽️', text: 'Comer con calma' },
            { pictogram: '🔙', text: 'Volver a tu puesto' }
          ] },
          { name: 'Terminar y volver a casa', items: [
            { pictogram: '🧹', text: 'Recoger tu puesto de trabajo' },
            { pictogram: '🕐', text: 'Fichar la salida' },
            { pictogram: '🚌', text: 'Coger el autobús de vuelta' },
            { pictogram: '🔑', text: 'Llegar a casa' }
          ] },
          { name: 'Tu tarde en casa', items: [
            { pictogram: '🧺', text: 'Cambiarte de ropa' },
            { pictogram: '📺', text: 'Descansar un rato' },
            { pictogram: '🛒', text: 'Ir a comprar lo que falte' },
            { pictogram: '🍲', text: 'Preparar la cena' }
          ] },
          { name: 'Antes de dormir', items: [
            { pictogram: '🍽️', text: 'Cenar' },
            { pictogram: '🧴', text: 'Ducharte' },
            { pictogram: '🪥', text: 'Lavarte los dientes' },
            { pictogram: '😴', text: 'Meterte en la cama' }
          ] },
          { name: 'Dejar todo listo para mañana', items: [
            { pictogram: '👕', text: 'Preparar la ropa de trabajo' },
            { pictogram: '🎒', text: 'Dejar la mochila lista' },
            { pictogram: '⏰', text: 'Poner el despertador' },
            { pictogram: '🌙', text: 'Apagar la luz' }
          ] }
        ]      },
      {
        id: 3,
        name: 'Nivel 3',
        description: 'Crea tu lista',
        stars: 1,
        listsFree: true      }
    ]
  },
  en: {
    porRound: 5,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: '3 tasks',
        stars: 1,
        lists: [
          { name: 'Your morning before leaving', items: [
            { pictogram: '👕', text: 'Get dressed' },
            { pictogram: '🥐', text: 'Have breakfast' },
            { pictogram: '🎒', text: 'Grab your bag and go' }
          ] },
          { name: 'Getting to work', items: [
            { pictogram: '🚌', text: 'Catch the bus' },
            { pictogram: '🏢', text: 'Go into work' },
            { pictogram: '🕐', text: 'Clock in' }
          ] },
          { name: 'A task at the workshop', items: [
            { pictogram: '📦', text: 'Get the boxes' },
            { pictogram: '🏷️', text: 'Put on the labels' },
            { pictogram: '📚', text: 'Stack them in their place' }
          ] },
          { name: 'Finishing your shift', items: [
            { pictogram: '🧹', text: 'Tidy your workstation' },
            { pictogram: '🕐', text: 'Clock out' },
            { pictogram: '🚪', text: 'Leave work' }
          ] },
          { name: 'Getting back home', items: [
            { pictogram: '🚌', text: 'Catch the bus back' },
            { pictogram: '🔑', text: 'Open the front door' },
            { pictogram: '🛋️', text: 'Rest for a while' }
          ] },
          { name: 'Before dinner', items: [
            { pictogram: '🧺', text: 'Put away your work clothes' },
            { pictogram: '🧼', text: 'Wash your hands' },
            { pictogram: '🍲', text: 'Set the table for dinner' }
          ] },
          { name: 'Your evening', items: [
            { pictogram: '🍽️', text: 'Have dinner' },
            { pictogram: '🪥', text: 'Brush your teeth' },
            { pictogram: '😴', text: 'Go to sleep' }
          ] },
          { name: 'Getting ready for tomorrow', items: [
            { pictogram: '⏰', text: 'Set the alarm' },
            { pictogram: '🎒', text: 'Leave your bag ready' },
            { pictogram: '🌙', text: 'Turn off the light' }
          ] }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: '4 tasks',
        stars: 2,
        lists: [
          { name: 'Before leaving for work', items: [
            { pictogram: '⏰', text: 'Wake up to the alarm' },
            { pictogram: '🪥', text: 'Wash and get ready' },
            { pictogram: '👕', text: 'Put on your work clothes' },
            { pictogram: '🥐', text: 'Have breakfast' }
          ] },
          { name: 'Arriving and getting ready at work', items: [
            { pictogram: '🚌', text: 'Catch the bus' },
            { pictogram: '🕐', text: 'Clock in' },
            { pictogram: '🧤', text: 'Put on your work gloves' },
            { pictogram: '📋', text: "Check the day's task list" }
          ] },
          { name: 'A workshop order', items: [
            { pictogram: '📋', text: 'Read the order' },
            { pictogram: '📦', text: 'Get the materials ready' },
            { pictogram: '🔧', text: 'Do the work' },
            { pictogram: '✅', text: 'Check it is done well' }
          ] },
          { name: 'Your break at work', items: [
            { pictogram: '🕐', text: 'Wait until it is time' },
            { pictogram: '🥪', text: 'Get out your food' },
            { pictogram: '🍽️', text: 'Eat calmly' },
            { pictogram: '🔙', text: 'Go back to your workstation' }
          ] },
          { name: 'Finishing and heading home', items: [
            { pictogram: '🧹', text: 'Tidy your workstation' },
            { pictogram: '🕐', text: 'Clock out' },
            { pictogram: '🚌', text: 'Catch the bus back' },
            { pictogram: '🔑', text: 'Arrive home' }
          ] },
          { name: 'Your afternoon at home', items: [
            { pictogram: '🧺', text: 'Change your clothes' },
            { pictogram: '📺', text: 'Rest for a while' },
            { pictogram: '🛒', text: 'Go buy what is missing' },
            { pictogram: '🍲', text: 'Get dinner ready' }
          ] },
          { name: 'Before bed', items: [
            { pictogram: '🍽️', text: 'Have dinner' },
            { pictogram: '🧴', text: 'Take a shower' },
            { pictogram: '🪥', text: 'Brush your teeth' },
            { pictogram: '😴', text: 'Get into bed' }
          ] },
          { name: 'Getting everything ready for tomorrow', items: [
            { pictogram: '👕', text: 'Get your work clothes ready' },
            { pictogram: '🎒', text: 'Leave your bag ready' },
            { pictogram: '⏰', text: 'Set the alarm' },
            { pictogram: '🌙', text: 'Turn off the light' }
          ] }
        ]
      },
      {
        id: 3,
        name: 'Level 3',
        description: 'Create your list',
        stars: 1,
        listsFree: true
      }
    ]
  }
};
