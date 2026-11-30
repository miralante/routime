/* ============================================================
   Data: Before the Emergency (autonomy: preparation at home with
   the family).
   Format: DATA.es / DATA.en, each with:
   { perRound,
     knowledge: [{ pictogram, question, options: string[3], correct }],
     checklist: [{ id, pictogram, name, done }] }
   'knowledge' is a quiz of 8 rounds (no levels): each question is
   something that can be kept at home BEFORE anything happens (112
   number saved, address written down, smoke detector, medicines out
   of reach, light and gas keys, etc.). The correct option is ALWAYS
   the one taught in prevention; the others are common options that
   do not help, or are unsafe (for example, leaving medicines on a low
   table).
   'checklist' is a task-list style mini checklist: 8 things to tick
   if they are already ready at home. There is no right or wrong
   answer: it is a family review, not an exam. At the end the ticked
   and missing items are listed, to do at home with the family.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
var DATA = {
  es: {
    perRound: 8,
    knowledge: [
      { pictogram: '📞', question: '¿Dónde tiene que estar escrito el número 112?', options: ['En un sitio visible junto al teléfono de casa y guardado en el móvil', 'Solo en la cabeza, no hace falta escribirlo', 'En un papel guardado en un cajón'], correct: 0 },
      { pictogram: '🏠', question: '¿Dónde tiene que estar tu dirección escrita?', options: ['En un papel visible junto al 112 y sabiéndola de memoria', 'Solo en la cabeza, no hace falta', 'En la agenda del trabajo de tu madre'], correct: 0 },
      { pictogram: '🚪', question: '¿Cómo se cierra la puerta de casa por dentro para que se pueda salir en una emergencia?', options: ['Con llave por dentro o sin llave, pero que se abra fácil desde dentro', 'Con llave echada y sin dejar la llave en la cerradura', 'Solo con el pestillo'], correct: 0 },
      { pictogram: '🧯', question: '¿Dónde tiene que estar el detector de humo?', options: ['En el techo de la cocina y del pasillo, con pilas que funcionen', 'En el suelo del salón', 'No hace falta tener detector'], correct: 0 },
      { pictogram: '💊', question: '¿Dónde deben estar las pastillas y los productos de limpieza?', options: ['En un armario alto o con cierre, fuera del alcance de niños pequeños', 'En una mesa baja para tenerlas a mano', 'En el suelo del baño'], correct: 0 },
      { pictogram: '⚡', question: '¿Sabes dónde está la llave de la luz de casa?', options: ['Sí, y sé dónde se apaga todo el interruptor general', 'No, pero la busca mi madre cuando hace falta', 'No hace falta saberlo'], correct: 0 },
      { pictogram: '🔥', question: '¿Sabes dónde se cierra la llave del gas?', options: ['Sí, y la he practicado con una persona de confianza', 'No, no sé dónde está', 'No hace falta, el gas se cierra solo'], correct: 0 },
      { pictogram: '🌩️', question: 'Si hay una tormenta muy fuerte, ¿qué haces con los aparatos enchufados?', options: ['Desenchufar lo importante y no tocar cables', 'Seguir usándolos normalmente', 'Abrir ventanas para que entre aire'], correct: 0 }
    ],
    checklist: [
      { id: 't112', pictogram: '📞', name: 'Tengo el 112 guardado en el móvil y escrito junto al teléfono de casa', done: false },
      { id: 'dir', pictogram: '🏠', name: 'Sé mi dirección completa y la tengo escrita en un papel visible', done: false },
      { id: 'lla', pictogram: '🚪', name: 'La puerta de casa se puede abrir desde dentro sin llave cuando está cerrada', done: false },
      { id: 'det', pictogram: '🧯', name: 'Hay detector de humo con pilas que funcionan en la cocina o el pasillo', done: false },
      { id: 'pas', pictogram: '💊', name: 'Las pastillas y productos de limpieza están fuera del alcance de niños pequeños', done: false },
      { id: 'luz', pictogram: '⚡', name: 'Sé dónde está el interruptor general de la luz', done: false },
      { id: 'gas', pictogram: '🔥', name: 'Sé dónde se cierra la llave del gas (y lo he practicado con una persona de confianza)', done: false },
      { id: 'punto', pictogram: '🤝', name: 'Tengo con mi familia un punto de encuentro fuera de casa por si tenemos que salir', done: false }
    ]
  },
  en: {
    perRound: 8,
    knowledge: [
      { pictogram: '📞', question: 'Where should the number 112 be written down?', options: ['In a visible place next to the home phone and saved in the mobile', 'Only in your head, no need to write it down', 'On a piece of paper kept in a drawer'], correct: 0 },
      { pictogram: '🏠', question: 'Where should your home address be written down?', options: ['On a visible paper next to 112 and also known by heart', 'Only in your head, no need for that', 'In your mother\'s work diary'], correct: 0 },
      { pictogram: '🚪', question: 'How should the front door be locked from inside so you can get out in an emergency?', options: ['With a key from inside or without a key, but easy to open from inside', 'Locked with the key and without leaving the key in the lock', 'With the latch only'], correct: 0 },
      { pictogram: '🧯', question: 'Where should a smoke detector be placed?', options: ['On the kitchen ceiling and the hallway, with working batteries', 'On the living-room floor', 'You do not need a smoke detector'], correct: 0 },
      { pictogram: '💊', question: 'Where should pills and cleaning products be kept?', options: ['In a high or locked cupboard, out of reach of small children', 'On a low table so they are at hand', 'On the bathroom floor'], correct: 0 },
      { pictogram: '⚡', question: 'Do you know where the house lights switch is?', options: ['Yes, and I also know where the main breaker is', 'No, but my mother looks for it when needed', 'You do not need to know'], correct: 0 },
      { pictogram: '🔥', question: 'Do you know where the gas shut-off valve is?', options: ['Yes, and I have practiced it with a trusted person', 'No, I do not know where it is', 'You do not need to, the gas turns itself off'], correct: 0 },
      { pictogram: '🌩️', question: 'If there is a very strong storm, what do you do with plugged-in devices?', options: ['Unplug the important ones and do not touch cables', 'Keep using them as usual', 'Open the windows to let air in'], correct: 0 }
    ],
    checklist: [
      { id: 't112', pictogram: '📞', name: 'I have 112 saved in my mobile and written next to the home phone', done: false },
      { id: 'dir', pictogram: '🏠', name: 'I know my full address and have it written on a visible paper', done: false },
      { id: 'lla', pictogram: '🚪', name: 'The front door can be opened from inside without a key when it is locked', done: false },
      { id: 'det', pictogram: '🧯', name: 'There is a smoke detector with working batteries in the kitchen or hallway', done: false },
      { id: 'pas', pictogram: '💊', name: 'Pills and cleaning products are out of reach of small children', done: false },
      { id: 'luz', pictogram: '⚡', name: 'I know where the main electricity switch is', done: false },
      { id: 'gas', pictogram: '🔥', name: 'I know where the gas shut-off valve is (and have practiced with a trusted person)', done: false },
      { id: 'punto', pictogram: '🤝', name: 'My family and I have a meeting point outside the house in case we have to leave', done: false }
    ]
  }
};
