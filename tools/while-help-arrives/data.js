/* ============================================================
   Data: While Help Is On Its Way (autonomy — what to do after
   calling 112, while the ambulance / fire brigade / police is coming).
   Format: DATA.es / DATA.en, each with:
   { perRound,
     queHago: [{ pictogram, situation, options: string[3], correct }],
     steps: [{ name, items: [{ pictogram, text }] }] }
   'queHago' is an 8-round quiz (no levels): each situation
   is real (fire, serious injury, heavy bleeding, gas, fainting,
   an accident, allergy, choking). The correct option is
   ALWAYS the safe action taught in basic first aid
   (get out, do not move, press, recovery position, etc.). The others
   are very common real mistakes (moving the injured person, giving water,
   applying mud, inducing vomiting, waiting still doing nothing).
   "Doing nothing" is NEVER offered as the correct option — the
   teaching principle: there is always something safe to do (sometimes the
   only thing is "get out and keep your distance").
   'steps' is sorting practice (Task List engine): for a
   type of emergency, sort the 3 immediate actions into the
   logical order. The structure varies with the emergency so that
   sequencing is LEARNED, not a fixed script.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
var DATA = {
  es: {
    porRound: 8,
    queHago: [
      { pictogram: '🔥', situation: 'Hay fuego en la cocina y acabas de llamar al 112. ¿Qué haces ahora?', options: ['Salir de casa, cerrar la puerta al salir y esperar la ayuda en la calle', 'Volver a entrar para apagar el fuego con agua', 'Esconderte dentro del baño'], correct: 0 },
      { pictogram: '🚑', situation: 'Alguien se ha caído y está sangrando mucho. Acabas de llamar al 112.', options: ['Presionar la herida con una tela limpia y no soltarla hasta que llegue la ayuda', 'Darle agua para que beba', 'Esperar parado a su lado sin hacer nada'], correct: 0 },
      { pictogram: '😵', situation: 'Una persona se ha desmayado y no responde. Ya has llamado al 112.', options: ['Ponerla de lado con cuidado, hablarle y no dejarla sola', 'Echarle agua en la cara para que se despierte', 'Moverla y sentarla en una silla'], correct: 0 },
      { pictogram: '😮‍💨', situation: 'Alguien no puede respirar bien y se le cambia el color. Acabas de llamar al 112.', options: ['Aflojarle la ropa, mantenerlo sentado y no darle nada por la boca', 'Darle algo de comer o de beber', 'Tumbarlo boca arriba bien plano'], correct: 0 },
      { pictogram: '💨', situation: 'Huele mucho a gas en casa. Ya has llamado al 112.', options: ['Salir sin encender nada y esperar la ayuda en la calle', 'Encender la luz para ver mejor', 'Abrir una ventana y quedarte dentro'], correct: 0 },
      { pictogram: '🚗', situation: 'Hay un accidente de coche y alguien está herido. Ya has llamado al 112.', options: ['Ponerte en un sitio seguro y NO mover al herido', 'Mover al herido para apartarlo del coche', 'Acercarte al coche para ver si puedes arrancarlo'], correct: 0 },
      { pictogram: '🐝', situation: 'A una persona alérgica le ha picado una avispa y se le hincha mucho. Acabas de llamar al 112.', options: ['Mantenerla tranquila, sentada y sin darle nada hasta que llegue la ayuda', 'Ponerle barro en la picadura', 'Darle una pastilla que tengas en casa'], correct: 0 },
      { pictogram: '💊', situation: 'Un niño pequeño se ha tragado unas pastillas. Ya has llamado al 112.', options: ['Esperar la ayuda sin darle de comer ni de beber y no provocar el vómito', 'Darle mucha agua para que las expulse', 'Hacerle vomitar metiéndole el dedo en la boca'], correct: 0 }
    ],
    steps: [
      { name: '🔥 Fuego en la cocina', items: [
        { pictogram: '🚪', text: 'Salir de la cocina' },
        { pictogram: '🔒', text: 'Cerrar la puerta al salir' },
        { pictogram: '🛑', text: 'Esperar la ayuda en la calle' }
      ] },
      { name: '🩸 Herida que sangra mucho', items: [
        { pictogram: '🧼', text: 'Poner una tela limpia en la herida' },
        { pictogram: '✋', text: 'Presionar fuerte sin soltar' },
        { pictogram: '⏱️', text: 'Mantener la presión hasta que llegue la ayuda' }
      ] },
      { name: '😵 Alguien se ha desmayado', items: [
        { pictogram: '🗣️', text: 'Hablarle para ver si responde' },
        { pictogram: '↩️', text: 'Ponerlo de lado con cuidado' },
        { pictogram: '👀', text: 'Quedarse a su lado hasta que llegue la ayuda' }
      ] },
      { name: '💨 Olor fuerte a gas', items: [
        { pictogram: '🚪', text: 'Salir de casa' },
        { pictogram: '🚫', text: 'No encender la luz ni nada' },
        { pictogram: '📞', text: 'Llamar al 112 desde fuera' }
      ] }
    ]
  },
  en: {
    porRound: 8,
    queHago: [
      { pictogram: '🔥', situation: 'There is a fire in the kitchen and you have just called 112. What do you do now?', options: ['Leave the house, close the door behind you, and wait for help outside', 'Go back in to put the fire out with water', 'Hide inside the bathroom'], correct: 0 },
      { pictogram: '🚑', situation: 'Someone has fallen and is bleeding a lot. You have just called 112.', options: ['Press the wound with a clean cloth and do not let go until help arrives', 'Give them water to drink', 'Stand next to them and wait without doing anything'], correct: 0 },
      { pictogram: '😵', situation: 'A person has fainted and is not responding. You have just called 112.', options: ['Lay them on their side gently, talk to them, and do not leave them alone', 'Pour water on their face to wake them up', 'Move them and sit them in a chair'], correct: 0 },
      { pictogram: '😮‍💨', situation: 'Someone cannot breathe well and is changing colour. You have just called 112.', options: ['Loosen their clothes, keep them sitting, and do not give them anything to eat or drink', 'Give them something to eat or drink', 'Lay them flat on their back'], correct: 0 },
      { pictogram: '💨', situation: 'There is a strong smell of gas at home. You have just called 112.', options: ['Leave without turning anything on and wait for help out on the street', 'Turn the light on to see better', 'Open a window and stay inside'], correct: 0 },
      { pictogram: '🚗', situation: 'There is a car accident and someone is hurt. You have just called 112.', options: ['Stand in a safe place and DO NOT move the injured person', 'Move the injured person away from the car', 'Walk up to the car to see if you can start it'], correct: 0 },
      { pictogram: '🐝', situation: 'An allergic person has been stung by a wasp and is swelling a lot. You have just called 112.', options: ['Keep them calm, sitting, and do not give them anything until help arrives', 'Put mud on the sting', 'Give them a pill you have at home'], correct: 0 },
      { pictogram: '💊', situation: 'A small child has swallowed some pills. You have just called 112.', options: ['Wait for help without giving them food or drink and do not make them vomit', 'Give them lots of water to flush them out', 'Make them vomit by putting your finger in their mouth'], correct: 0 }
    ],
    steps: [
      { name: '🔥 Fire in the kitchen', items: [
        { pictogram: '🚪', text: 'Leave the kitchen' },
        { pictogram: '🔒', text: 'Close the door behind you' },
        { pictogram: '🛑', text: 'Wait for help out on the street' }
      ] },
      { name: '🩸 A wound that bleeds a lot', items: [
        { pictogram: '🧼', text: 'Put a clean cloth on the wound' },
        { pictogram: '✋', text: 'Press firmly without letting go' },
        { pictogram: '⏱️', text: 'Keep pressing until help arrives' }
      ] },
      { name: '😵 Someone has fainted', items: [
        { pictogram: '🗣️', text: 'Talk to them to see if they respond' },
        { pictogram: '↩️', text: 'Lay them on their side gently' },
        { pictogram: '👀', text: 'Stay beside them until help arrives' }
      ] },
      { name: '💨 Strong smell of gas', items: [
        { pictogram: '🚪', text: 'Leave the house' },
        { pictogram: '🚫', text: 'Do not turn on the light or anything' },
        { pictogram: '📞', text: 'Call 112 from outside' }
      ] }
    ]
  }
};
