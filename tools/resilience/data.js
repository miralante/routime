/* ============================================================
   Data: When It's Hard (tolerating frustration, asking for help,
   showing vulnerability).
   Format: DATA.es / DATA.en, each with:
   { porRonda, niveles: [{ id, name, descripcion, estrellas,
     items: [{ picto, situacion, options: string[3], correcta }] }] }
   Progression (rule 13, one change per level): levels 1-2 keep the
   same task (cope with frustration) and only the trigger gets
   bigger/subtler (losing a game vs. repeated failure, unfairness,
   a broken plan). Levels 3-4 switch task (show vulnerability /
   ask for help) and again escalate from easy asks (not understanding
   a word) to harder ones (crying, fear, trusting again).
   To extend: add items to the matching level's array, in both
   languages. app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 6,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Cuando algo no me sale',
        stars: 1,
        items: [
          { pictogram: '🎮', situation: 'Pierdes una partida de un juego.', options: ['Respiras y piensas en intentarlo otra vez', 'Tiras el mando al suelo', 'Dejas de jugar para siempre'], correct: 0 },
          { pictogram: '🧱', situation: 'Se te cae la torre de bloques que estabas montando.', options: ['Vuelves a montarla con calma', 'Pateas los bloques', 'Te enfadas con quien esté cerca'], correct: 0 },
          { pictogram: '✏️', situation: 'Te equivocas varias veces en el mismo ejercicio.', options: ['Piensas que equivocarse es parte de aprender', 'Rompes la hoja', 'Dices que nunca vas a saber hacerlo'], correct: 0 },
          { pictogram: '🚪', situation: 'Tienes que esperar tu turno en una cola.', options: ['Esperas tranquilo/a, aunque cueste un poco', 'Empujas para pasar antes', 'Te enfadas con la gente de la cola'], correct: 0 },
          { pictogram: '🧦', situation: 'No encuentras algo que necesitas y llevas un rato buscando.', options: ['Sigues buscando con calma o pides ayuda', 'Tiras las cosas por el suelo', 'Gritas a quien esté cerca'], correct: 0 },
          { pictogram: '🖍️', situation: 'Un dibujo no te sale como querías.', options: ['Piensas que puedes intentarlo de otra forma', 'Rompes el dibujo', 'Dices que se te da mal dibujar para siempre'], correct: 0 },
          { pictogram: '🍽️', situation: 'La comida no está como a ti te gusta.', options: ['Lo dices con calma o pruebas igualmente', 'Apartas el plato de un golpe', 'Gritas que no vas a comer nunca'], correct: 0 },
          { pictogram: '🚲', situation: 'Te cuesta aprender a hacer algo nuevo, como montar en bici.', options: ['Sabes que aprender lleva tiempo', 'Dejas de intentarlo a la primera', 'Te enfadas con la bici'], correct: 0 },
          { pictogram: '🏃', situation: 'Pierdes una carrera contra un amigo.', options: ['Le felicitas y sigues jugando', 'Dices que la carrera no vale', 'Te niegas a seguir jugando'], correct: 0 },
          { pictogram: '🎲', situation: 'Sacas mal número en un juego de mesa y pierdes tu turno.', options: ['Aceptas que a veces toca perder', 'Tiras los dados lejos', 'Dices que el juego es tonto'], correct: 0 },
          { pictogram: '🚌', situation: 'Pierdes el autobús por unos segundos.', options: ['Respiras y esperas el siguiente con calma', 'Pateas la parada', 'Gritas al conductor'], correct: 0 },
          { pictogram: '🌱', situation: 'Tu planta no crece tan rápido como querías.', options: ['Sabes que las plantas necesitan tiempo', 'Arrancas la planta enfadado/a', 'Dices que nunca sabrás cuidar plantas'], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Cuando la frustración es más grande',
        stars: 2,
        items: [
          { pictogram: '📱', situation: 'La tablet se queda colgada justo cuando ibas a terminar algo.', options: ['Respiras hondo y lo vuelves a intentar', 'Golpeas la pantalla', 'Tiras la tablet'], correct: 0 },
          { pictogram: '🔁', situation: 'Llevas varios días practicando algo y sigue sin salirte.', options: ['Sigues practicando a tu ritmo, sin rendirte', 'Piensas que nunca lo vas a conseguir', 'Dejas de intentarlo del todo'], correct: 0 },
          { pictogram: '⚖️', situation: 'Algo te parece injusto, como que otro tenga más tiempo que tú.', options: ['Lo dices con calma a una persona de confianza', 'Gritas que no es justo sin parar', 'Rompes algo para desahogarte'], correct: 0 },
          { pictogram: '⏳', situation: 'Tienes que esperar mucho tiempo para algo importante para ti.', options: ['Buscas algo tranquilo que hacer mientras esperas', 'Te pones a gritar', 'Molestas a los demás para distraerte'], correct: 0 },
          { pictogram: '🧩', situation: 'Un puzle o un juego es mucho más difícil de lo que pensabas.', options: ['Lo dejas a un lado y lo intentas más tarde', 'Lo tiras al suelo enfadado/a', 'Dices que eres tonto/a por no saber hacerlo'], correct: 0 },
          { pictogram: '🚗', situation: 'Un plan que esperabas con ganas se cancela.', options: ['Aceptas que a veces los planes cambian', 'Gritas y pataleas', 'Te enfadas con quien te lo dice'], correct: 0 },
          { pictogram: '🎯', situation: 'Fallas varias veces seguidas en algo que se te suele dar bien.', options: ['Piensas que hoy no es tu mejor día, y está bien', 'Piensas que ya no vales para eso', 'Culpas a los demás de tu fallo'], correct: 0 },
          { pictogram: '🔧', situation: 'Algo se rompe justo cuando más lo necesitabas.', options: ['Buscas ayuda para arreglarlo o buscar otra forma', 'Lo tiras con rabia', 'Gritas que todo te sale mal siempre'], correct: 0 },
          { pictogram: '📶', situation: 'Se corta internet justo cuando estabas jugando online con amigos.', options: ['Avisas a tus amigos y esperas con calma', 'Golpeas el router', 'Gritas que internet es una porquería'], correct: 0 },
          { pictogram: '🏆', situation: 'No ganas un premio que esperabas mucho.', options: ['Piensas que puedes intentarlo la próxima vez', 'Dices que el concurso es una trampa', 'Te enfadas con quien sí ganó'], correct: 0 },
          { pictogram: '🚦', situation: 'Llegas tarde a algo importante por un atasco o retraso.', options: ['Aceptas que hay cosas que no puedes controlar', 'Gritas dentro del coche o autobús', 'Culpas a la persona que conduce'], correct: 0 },
          { pictogram: '📅', situation: 'Cambian de fecha un evento que tenías muchas ganas de ver.', options: ['Buscas otra cosa que hacer mientras tanto', 'Te enfadas con quien organiza el evento', 'Dices que ya no te importa nada'], correct: 0 }
        ]
      },
      {
        id: 3,
        name: 'Nivel 3',
        description: 'Pedir ayuda está bien',
        stars: 3,
        items: [
          { pictogram: '📖', situation: 'No entiendes una palabra en un texto que estás leyendo.', options: ['Preguntas qué significa esa palabra', 'Sigues leyendo sin entender nada', 'Dices que no te gusta leer nunca'], correct: 0 },
          { pictogram: '🧮', situation: 'No sabes cómo hacer un ejercicio de clase.', options: ['Pides ayuda a una persona de confianza o compañero', 'Te quedas callado/a y no entregas nada', 'Dices que no lo vas a hacer nunca'], correct: 0 },
          { pictogram: '🥾', situation: 'Te cuesta atarte los cordones tú solo/a.', options: ['Pides ayuda sin que te dé vergüenza', 'Te escondes para que nadie lo vea', 'Dices que no te importan los zapatos'], correct: 0 },
          { pictogram: '🧭', situation: 'Te has perdido y no sabes por dónde ir.', options: ['Pides ayuda a una persona de confianza', 'Sigues caminando sin decir nada', 'Te enfadas contigo mismo/a'], correct: 0 },
          { pictogram: '🗣️', situation: 'No entiendes lo que alguien te está explicando.', options: ['Pides que te lo expliquen otra vez', 'Dices que sí lo entiendes aunque no sea verdad', 'Te callas y te vas frustrado/a'], correct: 0 },
          { pictogram: '🧴', situation: 'No sabes usar algo nuevo, como una herramienta o un aparato.', options: ['Preguntas cómo se usa', 'Lo intentas a lo loco sin preguntar', 'Dices que no sirves para nada nuevo'], correct: 0 },
          { pictogram: '🎒', situation: 'Se te olvida algo importante y no sabes qué hacer.', options: ['Se lo cuentas a una persona de confianza y pides ayuda', 'Lo escondes para que nadie lo note', 'Te enfadas contigo mismo/a en silencio'], correct: 0 },
          { pictogram: '🏫', situation: 'El primer día en un sitio nuevo no sabes qué hacer.', options: ['Preguntas a alguien qué toca hacer', 'Te quedas parado/a sin decir nada', 'Finges que ya sabías todo'], correct: 0 },
          { pictogram: '💻', situation: 'No sabes cómo abrir un archivo o programa en el ordenador.', options: ['Preguntas a alguien cómo se hace', 'Aprietas botones al azar y te frustras', 'Dices que la tecnología no es para ti'], correct: 0 },
          { pictogram: '🍳', situation: 'No sabes cómo seguir una receta para cocinar algo.', options: ['Pides que te expliquen el paso que no entiendes', 'Improvisas sin preguntar y sale mal', 'Dices que nunca vas a saber cocinar'], correct: 0 },
          { pictogram: '🩹', situation: 'Te haces daño y no sabes qué hacer.', options: ['Buscas a una persona de confianza para que te ayude', 'Te aguantas el dolor en silencio', 'Dices que no ha pasado nada aunque duela'], correct: 0 },
          { pictogram: '📝', situation: 'No entiendes las instrucciones de un examen o ejercicio.', options: ['Levantas la mano y preguntas', 'Dejas el ejercicio en blanco sin decir nada', 'Copias a otro compañero sin entender'], correct: 0 }
        ]
      },
      {
        id: 4,
        name: 'Nivel 4',
        description: 'Mostrar cómo me siento de verdad',
        stars: 4,
        items: [
          { pictogram: '😢', situation: 'Tienes ganas de llorar delante de otras personas.', options: ['Sabes que llorar está bien, no es debilidad', 'Te escondes para que nadie te vea nunca', 'Finges que no pasa nada aunque te sientas mal'], correct: 0 },
          { pictogram: '😨', situation: 'Tienes miedo de algo y no sabes cómo decirlo.', options: ['Le cuentas a alguien de confianza que tienes miedo', 'Finges que no tienes miedo de nada', 'Te lo guardas y te sientes cada vez peor'], correct: 0 },
          { pictogram: '🤝', situation: 'Alguien te hizo daño antes y ahora te cuesta confiar.', options: ['Vas confiando poco a poco, a tu ritmo', 'Decides no confiar en nadie nunca más', 'Te enfadas con todo el mundo por lo que pasó'], correct: 0 },
          { pictogram: '🙅', situation: 'Te piden hacer algo que sabes que no puedes hacer todavía.', options: ['Dices con calma que todavía no puedes', 'Lo intentas y finges que te sale bien', 'Te enfadas y dices que no quieres hacer nada'], correct: 0 },
          { pictogram: '💬', situation: 'Necesitas contarle a alguien que lo estás pasando mal.', options: ['Buscas el momento y se lo cuentas a alguien de confianza', 'Te lo callas para no molestar a nadie', 'Finges que todo va perfecto siempre'], correct: 0 },
          { pictogram: '🫂', situation: 'Alguien te ofrece ayuda cuando estás pasándolo mal.', options: ['Aceptas la ayuda, eso también es de valientes', 'Dices que no necesitas nada aunque sí lo necesites', 'Te alejas de esa persona'], correct: 0 },
          { pictogram: '🎭', situation: 'Sientes que tienes que aparentar que todo va bien siempre.', options: ['Sabes que puedes mostrar cómo te sientes de verdad', 'Sigues aparentando aunque te canses', 'Te enfadas contigo mismo/a por sentirte así'], correct: 0 },
          { pictogram: '🌧️', situation: 'Tienes un mal día y no te apetece hacer nada.', options: ['Está bien tener días así, y lo dices sin esconderlo', 'Finges estar bien para que nadie pregunte', 'Te enfadas contigo mismo/a por sentirte así'], correct: 0 },
          { pictogram: '😔', situation: 'Te sientes triste sin saber muy bien por qué.', options: ['Le pones nombre a lo que sientes y lo compartes', 'Te aíslas sin contarle a nadie', 'Dices que estás bien aunque no lo estés'], correct: 0 },
          { pictogram: '😡', situation: 'Sientes mucha rabia y quieres gritar o pegar algo.', options: ['Buscas una forma segura de calmarte, como respirar', 'Golpeas lo primero que tienes cerca', 'Te guardas la rabia hasta explotar más tarde'], correct: 0 },
          { pictogram: '🥺', situation: 'Necesitas un abrazo pero te da vergüenza pedirlo.', options: ['Se lo pides a alguien de confianza', 'Te quedas con las ganas y te sientes peor', 'Finges que no necesitas cariño nunca'], correct: 0 },
          { pictogram: '🫥', situation: 'Te sientes diferente a los demás y eso te preocupa.', options: ['Hablas de ello con alguien que te escuche', 'Te escondes para que nadie lo note', 'Finges ser alguien que no eres'], correct: 0 }
        ]
      }
    ]
  },
  en: {
    porRound: 6,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: "When something doesn't work out",
        stars: 1,
        items: [
          { pictogram: '🎮', situation: 'You lose a round of a game.', options: ['You breathe and think about trying again', 'You throw the controller on the floor', 'You stop playing forever'], correct: 0 },
          { pictogram: '🧱', situation: 'The block tower you were building falls down.', options: ['You calmly build it again', 'You kick the blocks', 'You get angry at whoever is nearby'], correct: 0 },
          { pictogram: '✏️', situation: 'You get the same exercise wrong several times.', options: ['You think making mistakes is part of learning', 'You tear up the page', 'You say you will never know how to do it'], correct: 0 },
          { pictogram: '🚪', situation: 'You have to wait your turn in a line.', options: ['You wait calmly, even if it is a bit hard', 'You push to go first', 'You get angry at the people in line'], correct: 0 },
          { pictogram: '🧦', situation: 'You cannot find something you need and have been looking for a while.', options: ['You keep looking calmly or ask for help', 'You throw things on the floor', 'You shout at whoever is nearby'], correct: 0 },
          { pictogram: '🖍️', situation: 'A drawing does not come out the way you wanted.', options: ['You think you can try it a different way', 'You tear up the drawing', 'You say you will always be bad at drawing'], correct: 0 },
          { pictogram: '🍽️', situation: 'The food is not the way you like it.', options: ['You say so calmly or eat it anyway', 'You push the plate away roughly', 'You shout that you will never eat'], correct: 0 },
          { pictogram: '🚲', situation: 'Learning something new, like riding a bike, is hard for you.', options: ['You know learning takes time', 'You give up after the first try', 'You get angry at the bike'], correct: 0 },
          { pictogram: '🏃', situation: 'You lose a race against a friend.', options: ['You congratulate them and keep playing', 'You say the race did not count', 'You refuse to keep playing'], correct: 0 },
          { pictogram: '🎲', situation: 'You roll badly in a board game and lose your turn.', options: ['You accept that sometimes you lose', 'You throw the dice away', 'You say the game is silly'], correct: 0 },
          { pictogram: '🚌', situation: 'You miss the bus by a few seconds.', options: ['You breathe and calmly wait for the next one', 'You kick the bus stop', 'You shout at the driver'], correct: 0 },
          { pictogram: '🌱', situation: 'Your plant is not growing as fast as you wanted.', options: ['You know plants need time', 'You pull out the plant, angry', 'You say you will never know how to care for plants'], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'When frustration gets bigger',
        stars: 2,
        items: [
          { pictogram: '📱', situation: 'The tablet freezes right when you were about to finish something.', options: ['You take a deep breath and try again', 'You hit the screen', 'You throw the tablet'], correct: 0 },
          { pictogram: '🔁', situation: 'You have been practising something for days and it still is not working.', options: ['You keep practising at your own pace, without giving up', 'You think you will never manage it', 'You stop trying completely'], correct: 0 },
          { pictogram: '⚖️', situation: 'Something feels unfair, like someone else getting more time than you.', options: ['You calmly tell a trusted person', 'You keep shouting that it is not fair', 'You break something to let it out'], correct: 0 },
          { pictogram: '⏳', situation: 'You have to wait a long time for something important to you.', options: ['You find something calm to do while you wait', 'You start shouting', 'You bother others to distract yourself'], correct: 0 },
          { pictogram: '🧩', situation: 'A puzzle or game is much harder than you thought.', options: ['You set it aside and try again later', 'You throw it on the floor, angry', 'You say you are stupid for not knowing how to do it'], correct: 0 },
          { pictogram: '🚗', situation: 'A plan you were looking forward to gets cancelled.', options: ['You accept that plans sometimes change', 'You shout and stomp your feet', 'You get angry at whoever tells you'], correct: 0 },
          { pictogram: '🎯', situation: 'You miss several times in a row at something you are usually good at.', options: ['You think today is not your best day, and that is fine', 'You think you are no good at it anymore', 'You blame others for your mistake'], correct: 0 },
          { pictogram: '🔧', situation: 'Something breaks right when you needed it most.', options: ['You look for help fixing it or another way to do it', 'You throw it down in anger', 'You shout that everything always goes wrong for you'], correct: 0 },
          { pictogram: '📶', situation: 'The internet cuts out right when you were playing online with friends.', options: ['You let your friends know and wait calmly', 'You hit the router', 'You shout that the internet is useless'], correct: 0 },
          { pictogram: '🏆', situation: 'You do not win a prize you were hoping for.', options: ['You think you can try again next time', 'You say the contest was rigged', 'You get angry at whoever won'], correct: 0 },
          { pictogram: '🚦', situation: 'You are late for something important because of traffic or a delay.', options: ['You accept that some things are out of your control', 'You shout inside the car or bus', 'You blame the driver'], correct: 0 },
          { pictogram: '📅', situation: 'An event you were really looking forward to gets rescheduled.', options: ['You find something else to do meanwhile', 'You get angry at the organisers', 'You say you no longer care about anything'], correct: 0 }
        ]
      },
      {
        id: 3,
        name: 'Level 3',
        description: 'Asking for help is okay',
        stars: 3,
        items: [
          { pictogram: '📖', situation: 'You do not understand a word in something you are reading.', options: ['You ask what that word means', 'You keep reading without understanding anything', 'You say you will never like reading'], correct: 0 },
          { pictogram: '🧮', situation: 'You do not know how to do a class exercise.', options: ['You ask a trusted person or classmate for help', 'You stay quiet and hand in nothing', 'You say you will never do it'], correct: 0 },
          { pictogram: '🥾', situation: 'Tying your own shoelaces is hard for you.', options: ['You ask for help without feeling ashamed', 'You hide so nobody sees', 'You say you do not care about shoes'], correct: 0 },
          { pictogram: '🧭', situation: 'You are lost and do not know which way to go.', options: ['You ask a trusted person for help', 'You keep walking without saying anything', 'You get angry with yourself'], correct: 0 },
          { pictogram: '🗣️', situation: 'You do not understand what someone is explaining to you.', options: ['You ask them to explain it again', "You say you understand even though you don't", 'You go quiet and walk away, frustrated'], correct: 0 },
          { pictogram: '🧴', situation: 'You do not know how to use something new, like a tool or a device.', options: ['You ask how it works', 'You try it randomly without asking', 'You say you are no good at anything new'], correct: 0 },
          { pictogram: '🎒', situation: 'You forget something important and do not know what to do.', options: ['You tell a trusted person about it', 'You hide it so nobody notices', 'You get angry with yourself in silence'], correct: 0 },
          { pictogram: '🏫', situation: 'On your first day somewhere new, you do not know what to do.', options: ['You ask someone what you are supposed to do', 'You freeze and say nothing', 'You pretend you already knew everything'], correct: 0 },
          { pictogram: '💻', situation: 'You do not know how to open a file or program on the computer.', options: ['You ask someone how to do it', 'You press buttons at random and get frustrated', 'You say technology is not for you'], correct: 0 },
          { pictogram: '🍳', situation: 'You do not know how to follow a recipe to cook something.', options: ['You ask about the step you do not understand', 'You improvise without asking and it goes wrong', 'You say you will never know how to cook'], correct: 0 },
          { pictogram: '🩹', situation: 'You hurt yourself and do not know what to do.', options: ['You find a trusted person to help you', 'You bear the pain in silence', 'You say nothing happened even though it hurts'], correct: 0 },
          { pictogram: '📝', situation: 'You do not understand the instructions for a test or exercise.', options: ['You raise your hand and ask', 'You leave the exercise blank without saying anything', 'You copy a classmate without understanding'], correct: 0 }
        ]
      },
      {
        id: 4,
        name: 'Level 4',
        description: 'Showing how I truly feel',
        stars: 4,
        items: [
          { pictogram: '😢', situation: 'You feel like crying in front of other people.', options: ['You know crying is okay, it is not weakness', 'You hide so nobody ever sees you', 'You pretend nothing is wrong even though you feel bad'], correct: 0 },
          { pictogram: '😨', situation: 'You are scared of something and do not know how to say it.', options: ['You tell someone you trust that you are scared', 'You pretend you are not scared of anything', 'You keep it to yourself and feel worse and worse'], correct: 0 },
          { pictogram: '🤝', situation: 'Someone hurt you before and now it is hard to trust.', options: ['You trust little by little, at your own pace', 'You decide never to trust anyone again', 'You get angry at everyone because of what happened'], correct: 0 },
          { pictogram: '🙅', situation: 'Someone asks you to do something you know you cannot do yet.', options: ['You calmly say you cannot do it yet', 'You try it and pretend it is going well', "You get angry and say you don't want to do anything"], correct: 0 },
          { pictogram: '💬', situation: 'You need to tell someone you are having a hard time.', options: ['You find the moment and tell someone you trust', 'You keep it to yourself so as not to bother anyone', 'You pretend everything is always perfect'], correct: 0 },
          { pictogram: '🫂', situation: 'Someone offers to help you when you are struggling.', options: ['You accept the help, that takes courage too', 'You say you need nothing even though you do', 'You pull away from that person'], correct: 0 },
          { pictogram: '🎭', situation: 'You feel like you have to pretend everything is fine all the time.', options: ['You know you can show how you truly feel', 'You keep pretending even though it tires you', 'You get angry with yourself for feeling this way'], correct: 0 },
          { pictogram: '🌧️', situation: 'You are having a bad day and do not feel like doing anything.', options: ['It is okay to have days like this, and you say so without hiding it', 'You pretend to be fine so nobody asks', 'You get angry with yourself for feeling this way'], correct: 0 },
          { pictogram: '😔', situation: 'You feel sad without really knowing why.', options: ['You name what you feel and share it', 'You isolate yourself without telling anyone', 'You say you are fine even though you are not'], correct: 0 },
          { pictogram: '😡', situation: 'You feel a lot of anger and want to shout or hit something.', options: ['You look for a safe way to calm down, like breathing', 'You hit whatever is nearby', 'You keep the anger in until you explode later'], correct: 0 },
          { pictogram: '🥺', situation: 'You need a hug but feel too embarrassed to ask.', options: ['You ask someone you trust for one', 'You keep the feeling inside and feel worse', 'You pretend you never need affection'], correct: 0 },
          { pictogram: '🫥', situation: 'You feel different from everyone else and it worries you.', options: ['You talk about it with someone who will listen', 'You hide so nobody notices', 'You pretend to be someone you are not'], correct: 0 }
        ]
      }
    ]
  }
};
