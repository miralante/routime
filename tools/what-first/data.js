/* ============================================================
   Data: What Do I Do First? (autonomy — prioritising tasks).
   Format: DATA.es / DATA.en, each with:
   { perRound, niveles: [{ id, nombre, descripcion, estrellas,
     items: [{ picto, situacion, opciones: string[3], orden, correcta }] }] }
   Each situation presents three things that could be done. `orden` says
   in which order the person would do them: they are indexes of `opciones`,
   from first to last (for example [0, 2, 1]). `correcta` is the
   first of `orden`: the most urgent or necessary option (safety,
   deadline, helping someone), never the most appealing one. The last two
   positions are the reasonable order of a real day, so that each step
   has an answer. The English version uses the same positions.
   Progression (rule 13, one change per level): level 1 uses very
   obvious urgency contrasts (something that cannot wait versus
   leisure); level 2 keeps the same format of 3 options and only makes
   the contrast subtler (two legitimate tasks, but one with a real
   deadline).
   To extend: add items to the array of the matching level.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 8,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Urgencias claras',
        stars: 1,
        items: [
          { pictogram: '📚', situation: 'Tienes deberes para entregar mañana. También te apetece ver la tele.', options: ['Hacer los deberes', 'Ver la tele', 'Merendar'], order: [0, 2, 1], correct: 0 },
          { pictogram: '🦷', situation: 'Se te ha acabado la pasta de dientes y tienes que lavarte los dientes. También quieres seguir jugando.', options: ['Decírselo a una persona de confianza para comprar más', 'Seguir jugando', 'Esperar a mañana'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🚌', situation: 'El autobús del colegio llega en cinco minutos. Todavía no te has puesto los zapatos.', options: ['Ponerte los zapatos ya', 'Terminar de desayunar tranquilo', 'Buscar un juguete'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🩹', situation: 'Te has hecho una herida jugando. También quieres seguir jugando con tus amigos.', options: ['Decírselo a una persona de confianza para curarte', 'Seguir jugando', 'Esperar a que deje de doler'], order: [0, 2, 1], correct: 0 },
          { pictogram: '🍲', situation: 'La comida se está quemando en el fuego. Estás viendo tu programa favorito.', options: ['Avisar a una persona de confianza de que se quema', 'Terminar de ver el programa', 'Cambiar de canal'], order: [0, 1, 2], correct: 0 },
          { pictogram: '⏰', situation: 'Suena la alarma del colegio y llegas tarde. Quieres seguir en la cama un rato más.', options: ['Levantarte ya', 'Quedarte cinco minutos más', 'Apagar la alarma y dormir'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧸', situation: 'Tu hermano pequeño se ha caído y llora. Estás jugando a un videojuego.', options: ['Ir a ver si está bien', 'Terminar la partida primero', 'Subir el volumen'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🚿', situation: 'Se ha caído agua en el suelo de la cocina y alguien puede resbalar. Quieres seguir merendando.', options: ['Limpiarlo o avisar a una persona de confianza', 'Terminar de merendar', 'Dejarlo para luego'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📱', situation: 'Un familiar te llama porque necesita ayuda. Estás viendo un vídeo.', options: ['Contestar y ayudar', 'Terminar el vídeo primero', 'Llamar luego'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🐶', situation: 'Tu perro necesita salir a hacer sus necesidades. Quieres seguir dibujando.', options: ['Sacarlo ahora', 'Terminar el dibujo', 'Esperar a que aguante'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🔔', situation: 'Llaman al timbre de casa y hay alguien en casa. Estás jugando.', options: ['Miro con cuidado. No abro. Pido ayuda si hace falta.', 'Abro la puerta a cualquiera sin mirar', 'Seguir jugando sin hacer nada'], order: [0, 2, 1], correct: 0 },
          { pictogram: '🔥', situation: 'Notas olor a quemado en casa. Estás a punto de empezar tu juego favorito.', options: ['Avisar enseguida a una persona de confianza', 'Empezar el juego primero', 'Abrir la ventana y no decir nada'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧃', situation: 'Se te ha caído zumo en el sofá. Quieres seguir viendo la película.', options: ['Limpiarlo o avisar ahora', 'Taparlo con un cojín', 'Seguir viendo la película'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🚽', situation: 'Tienes muchas ganas de ir al baño. Están a punto de dar tu dibujo favorito en la tele.', options: ['Ir al baño primero', 'Aguantar hasta que acabe', 'Cruzar las piernas y esperar'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🩸', situation: 'Tu hermana se ha hecho un corte y sangra un poco. Tú estás terminando un dibujo.', options: ['Ir a ayudarla ahora', 'Terminar el dibujo primero', 'Decirle que espere'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧯', situation: 'Ves humo saliendo de un enchufe. Estás jugando con la consola.', options: ['Avisar ya a una persona de confianza', 'Terminar la partida', 'Acercarte a mirar de cerca'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🐾', situation: 'Tu gato se ha quedado encerrado fuera y araña la puerta. Estás merendando.', options: ['Dejarlo entrar ahora', 'Terminar de merendar', 'Decir que entre solo'], order: [0, 1, 2], correct: 0 },
          { pictogram: '💧', situation: 'Se está desbordando la bañera y tú estás viendo dibujos.', options: ['Cerrar el grifo ahora', 'Terminar los dibujos', 'Esperar a que se desborde del todo'], order: [0, 1, 2], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Urgencias menos claras',
        stars: 2,
        items: [
          { pictogram: '🎒', situation: 'Tienes que preparar la mochila para una excursión de mañana temprano y hoy te queda poco tiempo libre. También te apetece leer un rato.', options: ['Preparar la mochila primero', 'Leer un rato primero', 'Dejarlo todo para mañana por la mañana'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧺', situation: 'Es tu turno de poner la lavadora antes de las ocho para que esté seca a tiempo. Todavía te queda tiempo libre hoy.', options: ['Poner la lavadora ahora', 'Esperar a más tarde', 'Pedir a otro que la ponga'], order: [0, 2, 1], correct: 0 },
          { pictogram: '📅', situation: 'Tienes una cita médica en media hora. Un amigo te invita a jugar ahora mismo.', options: ['Prepararte para la cita', 'Jugar un rato antes', 'Llegar tarde a la cita'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🌱', situation: 'Las plantas llevan varios días sin agua y hoy hace mucho calor. También quieres terminar un juego.', options: ['Regarlas ahora', 'Terminar el juego primero', 'Regarlas mañana'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📖', situation: 'Tienes un examen importante pasado mañana y aún no has empezado a estudiar. Hoy también podrías adelantar tu tiempo libre.', options: ['Empezar a estudiar hoy', 'Dejarlo todo para mañana', 'Ver la tele todo el día'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧹', situation: 'Vienen visitas a casa en una hora y tu habitación está desordenada. Preferirías seguir jugando.', options: ['Ordenar la habitación ahora', 'Seguir jugando y ordenar luego', 'Dejarlo para otro día'], order: [0, 1, 2], correct: 0 },
          { pictogram: '💊', situation: 'Tienes que tomar una medicina a una hora concreta y ya casi es la hora. Estás en medio de un juego.', options: ['Tomar la medicina a su hora', 'Terminar el juego primero', 'Tomarla más tarde si se te olvida'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🚗', situation: 'Salís de viaje en diez minutos y aún no has recogido tus cosas. Quieres terminar de dibujar.', options: ['Recoger tus cosas ya', 'Terminar el dibujo', 'Dejar tus cosas sin recoger'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🥶', situation: 'La ventana se ha quedado abierta y entra frío; tu abuela está sentada al lado. Estás entretenido con un puzle.', options: ['Cerrar la ventana primero', 'Terminar el puzle primero', 'Dejar la ventana abierta'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📦', situation: 'Esperas un paquete importante y el mensajero llama a la puerta. Estás merendando.', options: ['Atender al mensajero ahora', 'Terminar la merienda primero', 'Dejar que se vaya y ya volverá'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧊', situation: 'La compra con congelados lleva un rato en la entrada. Quieres ver un capítulo de tu serie.', options: ['Guardar los congelados primero', 'Ver el capítulo primero', 'Dejar la compra para la noche'], order: [0, 1, 2], correct: 0 },
          { pictogram: '☔', situation: 'Hay ropa tendida fuera y empieza a llover. Estabas descansando en el sofá.', options: ['Recoger la ropa ahora', 'Esperar a ver si para de llover', 'Dejar que se moje'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📮', situation: 'Tienes que echar una carta importante antes de que cierre correos, y también te apetece terminar un capítulo de tu libro.', options: ['Ir a echar la carta primero', 'Terminar el capítulo primero', 'Dejarlo para mañana'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🔋', situation: 'El móvil de un familiar se está quedando sin batería y lo necesita en media hora. Tú quieres terminar de jugar.', options: ['Ponerlo a cargar ahora', 'Terminar de jugar primero', 'Decir que ya se cargará solo'], order: [0, 2, 1], correct: 0 },
          { pictogram: '🧺', situation: 'Tienes ropa tendida y ves nubes de tormenta acercándose. Querías seguir leyendo.', options: ['Recoger la ropa ahora', 'Seguir leyendo un rato más', 'Esperar a ver si escampa'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📞', situation: 'Tienes que llamar para confirmar una cita importante antes de que cierren, y también quieres terminar de ver un vídeo.', options: ['Llamar ahora', 'Terminar el vídeo primero', 'Llamar mañana'], order: [0, 1, 2], correct: 0 }
        ]
      }
    ]
  },
  en: {
    porRound: 8,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Clear urgencies',
        stars: 1,
        items: [
          { pictogram: '📚', situation: 'You have homework due tomorrow. You also feel like watching TV.', options: ['Do your homework', 'Watch TV', 'Have a snack'], order: [0, 2, 1], correct: 0 },
          { pictogram: '🦷', situation: 'You have run out of toothpaste and need to brush your teeth. You also want to keep playing.', options: ['Tell a trusted person so they can buy more', 'Keep playing', 'Wait until tomorrow'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🚌', situation: "The school bus arrives in five minutes. You still haven't put your shoes on.", options: ['Put your shoes on now', 'Finish breakfast slowly', 'Look for a toy'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🩹', situation: 'You hurt yourself while playing. You also want to keep playing with your friends.', options: ['Tell a trusted person so they can help you', 'Keep playing', 'Wait until it stops hurting'], order: [0, 2, 1], correct: 0 },
          { pictogram: '🍲', situation: 'The food is burning on the stove. You are watching your favorite show.', options: ['Tell a trusted person it is burning', 'Finish watching the show', 'Change the channel'], order: [0, 1, 2], correct: 0 },
          { pictogram: '⏰', situation: 'Your school alarm goes off and you are running late. You want to stay in bed a bit longer.', options: ['Get up now', 'Stay five more minutes', 'Turn off the alarm and sleep'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧸', situation: 'Your little brother fell and is crying. You are playing a video game.', options: ['Go check if he is okay', 'Finish the round first', 'Turn up the volume'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🚿', situation: 'Water has spilled on the kitchen floor and someone could slip. You want to keep having your snack.', options: ['Clean it up or tell a trusted person', 'Finish your snack', 'Leave it for later'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📱', situation: 'A family member calls you because they need help. You are watching a video.', options: ['Answer and help', 'Finish the video first', 'Call back later'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🐶', situation: 'Your dog needs to go outside for the toilet. You want to keep drawing.', options: ['Take him out now', 'Finish the drawing', 'Wait until he can hold it'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🔔', situation: 'The doorbell rings and there is someone at home. You are playing.', options: ['I look carefully. I do not open. I ask for help if needed.', 'I open the door to anyone without looking', 'Keep playing and do nothing'], order: [0, 2, 1], correct: 0 },
          { pictogram: '🔥', situation: 'You smell something burning at home. You are about to start your favorite game.', options: ['Tell a trusted person right away', 'Start the game first', 'Open the window and say nothing'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧃', situation: 'You spilled juice on the sofa. You want to keep watching the movie.', options: ['Clean it up or tell someone now', 'Cover it with a cushion', 'Keep watching the movie'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🚽', situation: 'You really need the toilet. Your favorite cartoon is about to start on TV.', options: ['Go to the toilet first', 'Hold it until it ends', 'Cross your legs and wait'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🩸', situation: 'Your sister has a small cut and it is bleeding a little. You are finishing a drawing.', options: ['Go help her now', 'Finish the drawing first', 'Tell her to wait'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧯', situation: 'You see smoke coming from a socket. You are playing a video game.', options: ['Tell a trusted person right away', 'Finish the round', 'Go closer to look'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🐾', situation: 'Your cat got locked outside and is scratching the door. You are having a snack.', options: ['Let it in now', 'Finish your snack', 'Say it can come in by itself'], order: [0, 1, 2], correct: 0 },
          { pictogram: '💧', situation: 'The bathtub is overflowing and you are watching cartoons.', options: ['Turn off the tap now', 'Finish watching cartoons', 'Wait until it overflows completely'], order: [0, 1, 2], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Less clear urgencies',
        stars: 2,
        items: [
          { pictogram: '🎒', situation: "You need to pack your bag for an early trip tomorrow and you don't have much free time today. You also feel like reading for a while.", options: ['Pack your bag first', 'Read for a while first', 'Leave it all for tomorrow morning'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧺', situation: "It's your turn to put the washing machine on before eight so it dries in time. You still have free time today.", options: ['Put the washing machine on now', 'Wait until later', 'Ask someone else to do it'], order: [0, 2, 1], correct: 0 },
          { pictogram: '📅', situation: "You have a doctor's appointment in half an hour. A friend invites you to play right now.", options: ['Get ready for the appointment', 'Play for a while first', 'Be late for the appointment'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🌱', situation: "The plants haven't been watered for days and it's very hot today. You also want to finish a game.", options: ['Water them now', 'Finish the game first', 'Water them tomorrow'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📖', situation: "You have an important exam the day after tomorrow and haven't started studying yet. Today you could also start your free time earlier.", options: ['Start studying today', 'Leave it all for tomorrow', 'Watch TV all day'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧹', situation: 'Visitors are coming to your house in an hour and your room is messy. You would rather keep playing.', options: ['Tidy your room now', 'Keep playing and tidy later', 'Leave it for another day'], order: [0, 1, 2], correct: 0 },
          { pictogram: '💊', situation: "You need to take medicine at a specific time and it's almost time. You are in the middle of a game.", options: ['Take the medicine on time', 'Finish the game first', 'Take it later if you remember'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🚗', situation: "You are leaving on a trip in ten minutes and haven't packed your things yet. You want to finish drawing.", options: ['Pack your things now', 'Finish the drawing', 'Leave your things unpacked'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🥶', situation: 'The window was left open and cold air is coming in; your grandma is sitting next to it. You are busy with a puzzle.', options: ['Close the window first', 'Finish the puzzle first', 'Leave the window open'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📦', situation: 'You are expecting an important parcel and the courier rings the bell. You are having a snack.', options: ['Answer the courier now', 'Finish your snack first', 'Let them leave and come back another day'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🧊', situation: 'The shopping with frozen food has been sitting by the door for a while. You want to watch an episode of your show.', options: ['Put the frozen food away first', 'Watch the episode first', 'Leave the shopping until tonight'], order: [0, 1, 2], correct: 0 },
          { pictogram: '☔', situation: 'There are clothes drying outside and it starts to rain. You were resting on the sofa.', options: ['Bring the clothes in now', 'Wait to see if the rain stops', 'Let them get wet'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📮', situation: 'You need to post an important letter before the post office closes, and you also feel like finishing a chapter of your book.', options: ['Go post the letter first', 'Finish the chapter first', 'Leave it for tomorrow'], order: [0, 1, 2], correct: 0 },
          { pictogram: '🔋', situation: "A family member's phone is running low on battery and they need it in half an hour. You want to keep playing.", options: ['Put it to charge now', 'Finish playing first', 'Say it will charge on its own'], order: [0, 2, 1], correct: 0 },
          { pictogram: '🧺', situation: 'You have clothes drying outside and you see storm clouds approaching. You wanted to keep reading.', options: ['Bring the clothes in now', 'Keep reading a while longer', 'Wait to see if it clears up'], order: [0, 1, 2], correct: 0 },
          { pictogram: '📞', situation: 'You need to call to confirm an important appointment before they close, and you also want to finish watching a video.', options: ['Call now', 'Finish the video first', 'Call tomorrow'], order: [0, 1, 2], correct: 0 }
        ]
      }
    ]
  }
};
