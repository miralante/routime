/* ============================================================
   Data: Emergencies (autonomy — recognising a real emergency and
   practising how to ask for help).
   Format: DATA.es / DATA.en, each with:
   { perRound,
     reconocer: [{ pictogram, situation, options: string[3], correct }],
     llamadas: [{ name, items: [{ pictogram, text }] }],
     ascensor: { tituloEscenario, tituloLlamada,
                 escenario: { steps, regla }, llamada: { steps, regla } } }
   'reconocer' is a single-round quiz (no levels): it mixes real
   emergencies (fire, someone injured who does not respond, cannot
   breathe) with things that are NOT an emergency (cannot find the
   remote, the food burns a little) so that the contrast teaches the
   difference. The correct option in a real emergency is always to
   ask for help NOW; in the others, always to solve it calmly — never
   "do nothing" or "call 112 for anything" (calling without need is
   also a mistake that is taught here).
   'llamadas' is the practice of asking for help: ALWAYS the same order
   of 3 steps (name → what is happening → where you are), with the
   sorting engine of the Task List — only the emergency described changes,
   so that the structure of the call is learned, not a fixed script.
   No levels (rule 13 does not apply: each round already mixes difficulty
   on purpose, as teaching contrast, not as progression).
   'ascensor' is the third sub-activity: a guided two-stage scenario
   (what to do and what to say through the intercom) with the step
   engine of this file. See the block comment for the format.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 8,
    reconocer: [
      { type: 'emergency', pictogram: '🔥', situation: 'Ves fuego de verdad en la cocina de tu casa.', options: ['Es una emergencia: pedir ayuda ya (llamar al 112 o avisar a una persona de confianza)', 'No es una emergencia: puede esperar', 'Apagarlo tú solo con agua'], correct: 0 },
      { type: 'none', pictogram: '📺', situation: 'No encuentras el mando de la tele.', options: ['No es una emergencia: buscarlo con calma o esperar', 'Es una emergencia: llamar al 112', 'Gritar muy fuerte pidiendo ayuda'], correct: 0 },
      { type: 'emergency', pictogram: '🤕', situation: 'Alguien se ha caído y no puede levantarse ni hablar bien.', options: ['Es una emergencia: pedir ayuda ya', 'No es una emergencia: esperar a que se le pase', 'Moverlo tú para que se levante'], correct: 0 },
      { type: 'none', pictogram: '🍝', situation: 'Se te ha quemado un poco la comida.', options: ['No es una emergencia: apagar el fuego y ventilar con calma', 'Es una emergencia: llamar al 112', 'Salir corriendo de casa'], correct: 0 },
      { type: 'emergency', pictogram: '🩸', situation: 'Alguien se ha hecho una herida muy grande y sangra mucho.', options: ['Es una emergencia: pedir ayuda ya', 'No es una emergencia: ponerle una tirita', 'Esperar a ver si se le pasa solo'], correct: 0 },
      { type: 'none', pictogram: '🧦', situation: 'No encuentras un calcetín.', options: ['No es una emergencia: seguir buscando con calma', 'Es una emergencia: llamar al 112', 'Ponerte a llorar sin buscar'], correct: 0 },
      { type: 'emergency', pictogram: '😮‍💨', situation: 'Alguien no puede respirar bien y se pone de otro color.', options: ['Es una emergencia: pedir ayuda ya', 'No es una emergencia: esperar un rato', 'Darle algo de comer'], correct: 0 },
      { type: 'none', pictogram: '🎮', situation: 'Se te ha quedado sin batería el videojuego.', options: ['No es una emergencia: cargarlo con calma', 'Es una emergencia: llamar al 112', 'Avisar a la policía'], correct: 0 },
      { type: 'emergency', pictogram: '🚗', situation: 'Ves un accidente de coche en la calle y alguien está herido.', options: ['Es una emergencia: pedir ayuda ya', 'No es una emergencia: seguir caminando', 'Acercarte a mover el coche'], correct: 0 },
      { type: 'none', pictogram: '🌧️', situation: 'Está lloviendo y se te ha olvidado el paraguas.', options: ['No es una emergencia: buscar cobijo o esperar con calma', 'Es una emergencia: llamar al 112', 'Correr por la calzada'], correct: 0 },
      { type: 'emergency', pictogram: '😵', situation: 'Una persona se ha desmayado y no responde cuando le hablas.', options: ['Es una emergencia: pedir ayuda ya', 'No es una emergencia: dejarla dormir', 'Echarle agua en la cara'], correct: 0 },
      { type: 'none', pictogram: '🍪', situation: 'Se han acabado tus galletas favoritas.', options: ['No es una emergencia: apuntarlas en la lista de la compra', 'Es una emergencia: llamar al 112', 'Enfadarte y tirar la caja'], correct: 0 },
      { type: 'emergency', pictogram: '💨', situation: 'Huele muy fuerte a gas en casa.', options: ['Es una emergencia: salir, avisar a una persona de confianza o llamar al 112', 'No es una emergencia: abrir la ventana y ya está', 'Encender la luz para ver mejor'], correct: 0 },
      { type: 'none', pictogram: '📶', situation: 'El wifi de casa no funciona.', options: ['No es una emergencia: avisar con calma a una persona de confianza', 'Es una emergencia: llamar al 112', 'Golpear el aparato del wifi'], correct: 0 },
      { type: 'emergency', pictogram: '🐝', situation: 'A una persona alérgica le ha picado una avispa y se le hincha mucho la cara.', options: ['Es una emergencia: pedir ayuda ya', 'No es una emergencia: ponerle barro en la picadura', 'Esperar a ver cómo sigue mañana'], correct: 0 },
      { type: 'urgent', pictogram: '🚽', situation: 'El baño se está inundando y el agua no para de salir.', options: ['Es urgente: avisar ya a una persona de confianza (no hace falta llamar al 112)', 'Es una emergencia: llamar al 112', 'No hacer nada y cerrar la puerta'], correct: 0 },
      { type: 'none', pictogram: '🧃', situation: 'Se te ha caído el zumo al suelo.', options: ['No es una emergencia: limpiarlo con calma', 'Es una emergencia: llamar al 112', 'Dejarlo ahí sin decir nada'], correct: 0 },
      { type: 'emergency', pictogram: '💊', situation: 'Un niño pequeño se ha tragado unas pastillas que no eran para él.', options: ['Es una emergencia: pedir ayuda ya', 'No es una emergencia: darle agua y esperar', 'Darle de comer para que se le pase'], correct: 0 }
    ],
    llamadas: [
      { name: 'Hay fuego en la cocina', items: [
        { pictogram: '📛', text: 'Decir tu nombre' },
        { pictogram: '🔥', text: 'Decir qué está pasando: hay un fuego' },
        { pictogram: '📍', text: 'Decir dónde estás' }
      ] },
      { name: 'Alguien se ha caído y no se levanta', items: [
        { pictogram: '📛', text: 'Decir tu nombre' },
        { pictogram: '🤕', text: 'Decir qué está pasando: alguien se ha caído' },
        { pictogram: '📍', text: 'Decir dónde estás' }
      ] },
      { name: 'Ves un accidente de coche', items: [
        { pictogram: '📛', text: 'Decir tu nombre' },
        { pictogram: '🚗', text: 'Decir qué está pasando: hay un accidente' },
        { pictogram: '📍', text: 'Decir dónde estás' }
      ] },
      { name: 'Un familiar no puede respirar bien', items: [
        { pictogram: '📛', text: 'Decir tu nombre' },
        { pictogram: '😮‍💨', text: 'Decir qué está pasando: no puede respirar bien' },
        { pictogram: '📍', text: 'Decir dónde estás' }
      ] },
      { name: 'Una persona se ha desmayado y no responde', items: [
        { pictogram: '📛', text: 'Decir tu nombre' },
        { pictogram: '😵', text: 'Decir qué está pasando: alguien no responde' },
        { pictogram: '📍', text: 'Decir dónde estás' }
      ] },
      { name: 'Huele muy fuerte a gas en casa', items: [
        { pictogram: '📛', text: 'Decir tu nombre' },
        { pictogram: '💨', text: 'Decir qué está pasando: huele a gas' },
        { pictogram: '📍', text: 'Decir dónde estás' }
      ] },
      { name: 'Alguien sangra mucho por una herida grande', items: [
        { pictogram: '📛', text: 'Decir tu nombre' },
        { pictogram: '🩸', text: 'Decir qué está pasando: una herida sangra mucho' },
        { pictogram: '📍', text: 'Decir dónde estás' }
      ] },
      { name: 'Un niño se ha tragado unas pastillas', items: [
        { pictogram: '📛', text: 'Decir tu nombre' },
        { pictogram: '💊', text: 'Decir qué está pasando: se ha tragado unas pastillas' },
        { pictogram: '📍', text: 'Decir dónde estás' }
      ] }
    ],
    /* Sub-activity: "Trapped in the elevator". It is an emergency with
       its own rules (inside, you wait; the door is not forced) and with
       its own information (the intercom belongs to the building: you have
       to say the building and the floor). That is why it lives inside
       Emergencies and not as a loose item in another place.
       'escenario' = what to do (step engine: narration + a 3-option question).
       'llamada' = what to say through the intercom (same engine,
       3 questions). Each step:
       { type: 'narracion', pictogram, text } or
       { type: 'question', text, options: [{ text, correct,
       explanation, hint }] }.
       The correct option always has an explanation; each wrong one
       has its hint (Socratic method, rule 12). Second person and
       genderless. */
    ascensor: {
      titleEscenario: 'El ascensor se para',
      titleLlamada: 'La llamada por el interfono',
      escenario: {
        steps: [
          { type: 'narracion', pictogram: '🛗', text: 'Entras en el ascensor. Pulsas el botón de la planta. El ascensor arranca y se para. Las puertas no se abren.' },
          { type: 'question', pictogram: '❓', text: '¿Qué haces primero?', options: [
            { text: 'Pulsar el botón de alarma del ascensor', correct: true, explanation: 'El botón de alarma avisa al edificio. Es la forma más rápida de pedir ayuda.', hint: '' },
            { text: 'Empujar la puerta para salir', correct: false, explanation: '', hint: 'Si empujas la puerta, puedes salir pero te puedes hacer mucho daño. Mira la cabina: hay un botón de alarma.' },
            { text: 'Quedarte callado hasta que el ascensor se mueva solo', correct: false, explanation: '', hint: 'Tener calma está bien, pero solo no vas a salir. Mira si hay un botón de alarma o un teléfono para pedir ayuda.' }
          ] },
          { type: 'narracion', pictogram: '🔔', text: 'Suena la alarma. En la cabina hay un botón de alarma, un interfono y un teléfono.' },
          { type: 'question', pictogram: '❓', text: 'El botón de alarma no suena. ¿Qué haces?', options: [
            { text: 'Coger el teléfono de la cabina o llamar al 112 con tu móvil', correct: true, explanation: 'El 112 sirve para pedir ayuda en cualquier sitio. También puedes usar el teléfono de la cabina.', hint: '' },
            { text: 'Esperar sin hacer nada', correct: false, explanation: '', hint: 'Esperar está bien cuando ya has pedido ayuda. Pero si la alarma no suena, tienes que pedirla por otro lado.' },
            { text: 'Empujar la puerta para salir', correct: false, explanation: '', hint: 'Empujar la puerta es peligroso. Pide ayuda antes: por el interfono, por el teléfono o con el 112.' }
          ] },
          { type: 'narracion', pictogram: '📞', text: 'Coges el interfono. Una persona contesta: «Dime, ¿qué pasa?»' },
          { type: 'question', pictogram: '❓', text: '¿Qué le dices?', options: [
            { text: 'Tu nombre, que estás en el ascensor y que no puedes salir, y en qué edificio y planta estás', correct: true, explanation: 'Con tu nombre y el edificio y la planta te encuentran rápido. Por eso hay que decir las tres cosas.', hint: '' },
            { text: 'Solo «Ayuda»', correct: false, explanation: '', hint: 'Te van a preguntar más. Dilo todo: tu nombre, qué pasa y dónde estás.' },
            { text: 'Cuelgar el interfono', correct: false, explanation: '', hint: 'Si cuelgas no podrán ayudarte. Espera en línea y explica lo que pasa.' }
          ] },
          { type: 'narracion', pictogram: '👷', text: 'La persona del edificio te dice: «Ya aviso al técnico. Quédate dentro y no toques la puerta.»' },
          { type: 'question', pictogram: '❓', text: '¿Qué haces mientras esperas?', options: [
            { text: 'Quedarte dentro con calma, sin forzar la puerta, y seguir hablando con quien te ayuda', correct: true, explanation: 'El ascensor es un lugar seguro. Lo peligroso es forzar la puerta o salir sin ayuda.', hint: '' },
            { text: 'Forzar las puertas para salir', correct: false, explanation: '', hint: 'Si el ascensor está parado, las puertas no se abren. Espera dentro y deja que te abran.' },
            { text: 'Llorar y gritar', correct: false, explanation: '', hint: 'Los nervios pasan. Respira, siéntate y sigue hablando con quien te ayuda.' }
          ] }
        ],
        regla: '⭐ Para recordar: pide ayuda con la alarma, el interfono, el teléfono o el 112. Di tu nombre, qué pasa y en qué edificio y planta estás. Espera dentro, con calma y sin forzar la puerta.'
      },
      llamada: {
        steps: [
          { type: 'narracion', pictogram: '📞', text: 'Suena el interfono del ascensor. Una persona dice: «¿Quién es?»' },
          { type: 'question', pictogram: '❓', text: '¿Qué dices primero?', options: [
            { text: 'Tu nombre', correct: true, explanation: 'Empieza por tu nombre. Así saben quién eres y pueden buscarte.', hint: '' },
            { text: 'Solo «Ayuda»', correct: false, explanation: '', hint: 'Empieza por tu nombre. Después explicas qué pasa.' },
            { text: 'No decir nada', correct: false, explanation: '', hint: 'Contestar es el primer paso. Di tu nombre.' }
          ] },
          { type: 'narracion', pictogram: '📞', text: 'La persona pregunta: «¿Qué ha pasado?»' },
          { type: 'question', pictogram: '❓', text: '¿Qué dices?', options: [
            { text: 'Que estás en el ascensor y que no puedes salir', correct: true, explanation: 'Así saben que necesitas ayuda ahora. Dilo claro y en una frase.', hint: '' },
            { text: 'Que el ascensor está roto', correct: false, explanation: '', hint: 'Que está roto no dice que tú estás dentro. Dilo: «Estoy en el ascensor y no puedo salir».' },
            { text: 'Cuelgar el interfono', correct: false, explanation: '', hint: 'Si cuelgas, la llamada se acaba. Espera y explica.' }
          ] },
          { type: 'narracion', pictogram: '📞', text: 'La persona pregunta: «¿Dónde estás?»' },
          { type: 'question', pictogram: '❓', text: '¿Qué dices?', options: [
            { text: 'El nombre del edificio y la planta', correct: true, explanation: 'El interfono es del edificio. Con el nombre del edificio y la planta te encuentran.', hint: '' },
            { text: 'Solo «En un ascensor»', correct: false, explanation: '', hint: 'Hay muchos ascensores. Di el nombre del edificio y la planta.' },
            { text: 'No saber el nombre del edificio ni la planta', correct: false, explanation: '', hint: 'Si no lo sabes, dilo. Ellos lo pueden buscar. Para saberlo, mira el cartel del portal antes de subir.' }
          ] }
        ],
        regla: '⭐ Para recordar: en la llamada dices tu nombre, qué pasa (estoy en el ascensor y no puedo salir) y dónde estás (edificio y planta).'
      }
    }
  },
  en: {
    porRound: 8,
    reconocer: [
      { type: 'emergency', pictogram: '🔥', situation: 'You see real fire in your kitchen.', options: ['It is an emergency: get help now (call 112 or tell a trusted person)', 'It is not an emergency: it can wait', 'Put it out yourself with water'], correct: 0 },
      { type: 'none', pictogram: '📺', situation: 'You cannot find the TV remote.', options: ['It is not an emergency: look for it calmly or wait', 'It is an emergency: call 112', 'Shout very loudly for help'], correct: 0 },
      { type: 'emergency', pictogram: '🤕', situation: 'Someone has fallen and cannot get up or speak properly.', options: ['It is an emergency: get help now', 'It is not an emergency: wait for it to pass', 'Move them yourself to make them stand up'], correct: 0 },
      { type: 'none', pictogram: '🍝', situation: 'Your food got a little burnt.', options: ['It is not an emergency: turn off the heat and air the room calmly', 'It is an emergency: call 112', 'Run out of the house'], correct: 0 },
      { type: 'emergency', pictogram: '🩸', situation: 'Someone has a very big wound and is bleeding a lot.', options: ['It is an emergency: get help now', 'It is not an emergency: put a plaster on it', 'Wait and see if it stops on its own'], correct: 0 },
      { type: 'none', pictogram: '🧦', situation: 'You cannot find a sock.', options: ['It is not an emergency: keep looking calmly', 'It is an emergency: call 112', 'Start crying without looking'], correct: 0 },
      { type: 'emergency', pictogram: '😮‍💨', situation: 'Someone cannot breathe well and changes colour.', options: ['It is an emergency: get help now', 'It is not an emergency: wait a while', 'Give them something to eat'], correct: 0 },
      { type: 'none', pictogram: '🎮', situation: 'Your video game ran out of battery.', options: ['It is not an emergency: charge it calmly', 'It is an emergency: call 112', 'Tell the police'], correct: 0 },
      { type: 'emergency', pictogram: '🚗', situation: 'You see a car accident on the street and someone is hurt.', options: ['It is an emergency: get help now', 'It is not an emergency: keep walking', 'Go move the car'], correct: 0 },
      { type: 'none', pictogram: '🌧️', situation: 'It is raining and you forgot your umbrella.', options: ['It is not an emergency: find shelter or wait calmly', 'It is an emergency: call 112', 'Run onto the road'], correct: 0 },
      { type: 'emergency', pictogram: '😵', situation: 'A person has fainted and does not respond when you talk to them.', options: ['It is an emergency: get help now', 'It is not an emergency: let them sleep', 'Throw water on their face'], correct: 0 },
      { type: 'none', pictogram: '🍪', situation: 'Your favourite biscuits have run out.', options: ['It is not an emergency: add them to the shopping list', 'It is an emergency: call 112', 'Get angry and throw the box'], correct: 0 },
      { type: 'emergency', pictogram: '💨', situation: 'There is a very strong smell of gas at home.', options: ['It is an emergency: leave, tell a trusted person or call 112', 'It is not an emergency: just open the window', 'Turn on the light to see better'], correct: 0 },
      { type: 'none', pictogram: '📶', situation: 'The home wifi is not working.', options: ['It is not an emergency: calmly tell a trusted person', 'It is an emergency: call 112', 'Hit the wifi router'], correct: 0 },
      { type: 'emergency', pictogram: '🐝', situation: 'A wasp stung someone with an allergy and their face is swelling a lot.', options: ['It is an emergency: get help now', 'It is not an emergency: put mud on the sting', 'Wait and see how they are tomorrow'], correct: 0 },
      { type: 'urgent', pictogram: '🚽', situation: 'The bathroom is flooding and the water will not stop.', options: ['It is urgent: tell a trusted person right away (no need to call 112)', 'It is an emergency: call 112', 'Do nothing and close the door'], correct: 0 },
      { type: 'none', pictogram: '🧃', situation: 'You spilled your juice on the floor.', options: ['It is not an emergency: clean it up calmly', 'It is an emergency: call 112', 'Leave it there and say nothing'], correct: 0 },
      { type: 'emergency', pictogram: '💊', situation: 'A small child swallowed pills that were not for them.', options: ['It is an emergency: get help now', 'It is not an emergency: give them water and wait', 'Give them food to make it pass'], correct: 0 }
    ],
    llamadas: [
      { name: 'There is a fire in the kitchen', items: [
        { pictogram: '📛', text: 'Say your name' },
        { pictogram: '🔥', text: 'Say what is happening: there is a fire' },
        { pictogram: '📍', text: 'Say where you are' }
      ] },
      { name: 'Someone has fallen and cannot get up', items: [
        { pictogram: '📛', text: 'Say your name' },
        { pictogram: '🤕', text: 'Say what is happening: someone has fallen' },
        { pictogram: '📍', text: 'Say where you are' }
      ] },
      { name: 'You see a car accident', items: [
        { pictogram: '📛', text: 'Say your name' },
        { pictogram: '🚗', text: 'Say what is happening: there is an accident' },
        { pictogram: '📍', text: 'Say where you are' }
      ] },
      { name: 'A family member cannot breathe well', items: [
        { pictogram: '📛', text: 'Say your name' },
        { pictogram: '😮‍💨', text: 'Say what is happening: they cannot breathe well' },
        { pictogram: '📍', text: 'Say where you are' }
      ] },
      { name: 'A person has fainted and does not respond', items: [
        { pictogram: '📛', text: 'Say your name' },
        { pictogram: '😵', text: 'Say what is happening: someone does not respond' },
        { pictogram: '📍', text: 'Say where you are' }
      ] },
      { name: 'There is a strong smell of gas at home', items: [
        { pictogram: '📛', text: 'Say your name' },
        { pictogram: '💨', text: 'Say what is happening: it smells of gas' },
        { pictogram: '📍', text: 'Say where you are' }
      ] },
      { name: 'Someone is bleeding a lot from a big wound', items: [
        { pictogram: '📛', text: 'Say your name' },
        { pictogram: '🩸', text: 'Say what is happening: a wound is bleeding a lot' },
        { pictogram: '📍', text: 'Say where you are' }
      ] },
      { name: 'A child has swallowed some pills', items: [
        { pictogram: '📛', text: 'Say your name' },
        { pictogram: '💊', text: 'Say what is happening: they swallowed some pills' },
        { pictogram: '📍', text: 'Say where you are' }
      ] }
    ],
    ascensor: {
      titleEscenario: 'The lift stops',
      titleLlamada: 'The intercom call',
      escenario: {
        steps: [
          { type: 'narracion', pictogram: '🛗', text: 'You get into the lift. You press the floor button. The lift starts and then stops. The doors do not open.' },
          { type: 'question', pictogram: '❓', text: 'What do you do first?', options: [
            { text: 'Press the alarm button in the lift', correct: true, explanation: 'The alarm button tells the building. It is the quickest way to get help.', hint: '' },
            { text: 'Push the doors to get out', correct: false, explanation: '', hint: 'If you push the doors you may get out, but you can hurt yourself a lot. Look in the cabin: there is an alarm button.' },
            { text: 'Stay quiet until the lift moves again on its own', correct: false, explanation: '', hint: 'Staying calm is good, but you will not get out on your own. Look for an alarm button or a phone to ask for help.' }
          ] },
          { type: 'narracion', pictogram: '🔔', text: 'The alarm rings. In the cabin there is an alarm button, an intercom and a phone.' },
          { type: 'question', pictogram: '❓', text: 'The alarm button does not ring. What do you do?', options: [
            { text: 'Use the phone in the cabin or call 112 on your mobile', correct: true, explanation: 'You can call 112 for help anywhere. You can also use the phone in the cabin.', hint: '' },
            { text: 'Wait and do nothing', correct: false, explanation: '', hint: 'Waiting is fine when you have already asked for help. But if the alarm does not ring, ask another way.' },
            { text: 'Push the doors to get out', correct: false, explanation: '', hint: 'Pushing the doors is dangerous. Ask for help first: intercom, phone or 112.' }
          ] },
          { type: 'narracion', pictogram: '📞', text: 'You pick up the intercom. A person answers: "Tell me, what happened?"' },
          { type: 'question', pictogram: '❓', text: 'What do you say?', options: [
            { text: 'Your name, that you are in the lift and cannot get out, and which building and floor you are on', correct: true, explanation: 'With your name and the building and the floor they find you fast. That is why you say all three.', hint: '' },
            { text: 'Only "Help"', correct: false, explanation: '', hint: 'They will ask you more. Say it all: your name, what happened and where you are.' },
            { text: 'Hang up the intercom', correct: false, explanation: '', hint: 'If you hang up they cannot help you. Stay on the line and explain.' }
          ] },
          { type: 'narracion', pictogram: '👷', text: 'The person from the building says: "I will call the technician. Stay inside and do not touch the door."' },
          { type: 'question', pictogram: '❓', text: 'What do you do while you wait?', options: [
            { text: 'Stay inside calmly, without forcing the doors, and keep talking to the person helping you', correct: true, explanation: 'The lift is a safe place. What is dangerous is forcing the doors or getting out without help.', hint: '' },
            { text: 'Force the doors to get out', correct: false, explanation: '', hint: 'If the lift is stopped the doors will not open. Wait inside and let them open them for you.' },
            { text: 'Cry and shout', correct: false, explanation: '', hint: 'The nerves pass. Breathe, sit down and keep talking to the person helping you.' }
          ] }
        ],
        regla: '⭐ To remember: ask for help with the alarm, the intercom, the phone or 112. Say your name, what happened and which building and floor you are on. Wait inside, calmly, without forcing the doors.'
      },
      llamada: {
        steps: [
          { type: 'narracion', pictogram: '📞', text: 'The intercom in the lift rings. A person says: "Who is it?"' },
          { type: 'question', pictogram: '❓', text: 'What do you say first?', options: [
            { text: 'Your name', correct: true, explanation: 'Start with your name. Then they know who you are and they can look for you.', hint: '' },
            { text: 'Only "Help"', correct: false, explanation: '', hint: 'Start with your name. Then explain what happened.' },
            { text: 'Say nothing', correct: false, explanation: '', hint: 'Answering is the first step. Say your name.' }
          ] },
          { type: 'narracion', pictogram: '📞', text: 'The person asks: "What happened?"' },
          { type: 'question', pictogram: '❓', text: 'What do you say?', options: [
            { text: 'That you are in the lift and cannot get out', correct: true, explanation: 'Now they know you need help right now. Say it clearly, in one sentence.', hint: '' },
            { text: 'That the lift is broken', correct: false, explanation: '', hint: '"The lift is broken" does not say that you are inside. Say it: "I am in the lift and I cannot get out".' },
            { text: 'Hang up the intercom', correct: false, explanation: '', hint: 'If you hang up, the call ends. Wait and explain.' }
          ] },
          { type: 'narracion', pictogram: '📞', text: 'The person asks: "Where are you?"' },
          { type: 'question', pictogram: '❓', text: 'What do you say?', options: [
            { text: 'The name of the building and the floor', correct: true, explanation: 'The intercom belongs to the building. With the name of the building and the floor they find you.', hint: '' },
            { text: 'Only "In a lift"', correct: false, explanation: '', hint: 'There are many lifts. Say the name of the building and the floor.' },
            { text: 'Not knowing the name of the building or the floor', correct: false, explanation: '', hint: 'If you do not know it, say so. They can look it up. To know it, check the sign at the entrance before you go up.' }
          ] }
        ],
        regla: '⭐ To remember: in the call you say your name, what happened (I am in the lift and I cannot get out) and where you are (building and floor).'
      }
    }
  }
};
