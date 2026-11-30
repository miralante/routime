/* ============================================================
   Data: Bullying Chat (autonomy — recognizing peer bullying and
   knowing how to react).
   Chat simulator to practice how to respond when someone you know
   (classmates, class group, workshop) bullies over chat: insults,
   exclusion, rumors, photos to laugh at, threats, or pressure to
   join in on bothering someone else. The correct answer ALWAYS
   includes telling a trusted person — never fighting back, never
   just ignoring it, never keeping the secret if asked to.
   Format: DATA.es / DATA.en, each with:
   {
     escenarios: [{               → a thematic GROUP (one menu card)
       id, titulo, picto,
       variantes: [{              → a concrete CASE; opening the card
         contacto,                  plays ONE variant at random, so the
         relacion,                  script can't be memorized
         steps: [
           { tipo: 'msg', text }                  → message the user receives
           { tipo: 'eleccion', options: [         → the user picks a reply
               { text, segura: true, avisoSeguro } → safe: explains why, the chat continues
               { text, segura: false, aviso }     → risky: advice, then retry
             ] }
           { tipo: 'accion', text, confirmacion } → final button (tell someone) + message
         ],
         regla: rule to remember at the end
       }]
     }],
     normas: summary of every rule (the "My rules" screen)
   }
   The menu stays with few cards (rule 10); the cases (≥25 total)
   live inside the variants. The star is earned per group. app.js
   uses DATA[App.i18n.locale()] || DATA.es.
   Tone: Easy Read, without scaring, never blaming whoever is
   suffering it.
   ============================================================ */
const DATA = {

  es: {
    escenarios: [
      {
        id: 'insultos',
        title: 'Me insultan en el chat',
        pictogram: '😞',
        variantes: [
          {
            contact: 'Grupo 5ºB',
            relacion: 'Grupo de tu clase',
            steps: [
              { type: 'msg', text: 'Alguien del grupo escribe: "Eres tonto 🙄, no sabes hacer nada bien."' },
              { type: 'msg', text: 'Otro compañero se ríe y escribe: "Jajaja 😂 es verdad."' },
              { type: 'eleccion', options: [
                { text: 'No contesto. Se lo voy a contar a una persona de confianza y pedir ayuda.', safe: true,
                  noticeSafe: 'Contárselo a una persona de confianza es lo mejor. Los insultos repetidos son acoso, no es tu culpa.' },
                { text: 'Les insulto también, para que vean lo que se siente.',
safe: false,
hint: 'Devolver el insulto suele alargar la pelea. Piensa en lo que quieres que pase después.',
notice: 'Devolver el insulto no hace que pare, y puede empeorar las cosas. Mejor cuéntaselo a una persona de confianza.' }
              ] },
              { type: 'context', text: 'El grupo sigue escribiendo cosas feas sobre ti, día tras día.' },
              { type: 'eleccion', options: [
                { text: 'Guardo los mensajes (una captura de pantalla) y se los enseño a una persona de confianza.', safe: true,
                  noticeSafe: 'Guardar las pruebas ayuda a que la persona de confianza entienda lo que pasa y pueda ayudarte mejor.' },
                { text: 'Borro el chat para no verlo más.',
safe: false,
hint: 'Borrarlo no detiene a quien lo hizo. Guárdalo y cuéntaselo a una persona de confianza.',
notice: 'Borrarlo no hace que pare. Es mejor guardarlo y contarlo, para que una persona de confianza pueda ayudar.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Se lo has contado a una persona de confianza. Eso es lo correcto. Acosar no está bien y tú no tienes la culpa.' }
            ],
            regla: 'Si alguien te insulta muchas veces en un chat, no es una broma: es acoso. Cuéntaselo siempre a una persona de confianza. Nunca es tu culpa.'
          },
          {
            contact: 'Compañeros del taller',
            relacion: 'Compañeros de tu taller',
            steps: [
              { type: 'msg', text: 'En el grupo del taller alguien escribe: "Ya llegó el lento 🐢. ¿Hoy también vas a tardar mil horas?"' },
              { type: 'eleccion', options: [
                { text: 'No respondo al mote. Se lo voy a contar a una persona de confianza y pedir ayuda.', safe: true,
                  noticeSafe: 'Un mote que hace daño y se repite no es una broma: es acoso. Contarlo es lo correcto.' },
                { text: 'Le pongo yo un mote peor, a ver si le gusta.',
safe: false,
hint: 'Responder con otro mote alarga la pelea. Busca una forma de parar que te proteja a ti.',
notice: 'Responder con otro mote alarga la pelea y no arregla nada. Mejor cuéntaselo a alguien de confianza.' }
              ] },
              { type: 'context', text: 'Cada día te llaman por ese mote, aunque ya has pedido que paren.' },
              { type: 'eleccion', options: [
                { text: 'Guardo los mensajes y se los enseño al encargado o a una persona de confianza.', safe: true,
                  noticeSafe: 'Cuando pides que paren y no paran, toca contarlo con pruebas. El encargado está para ayudarte.' },
                { text: 'Dejo de mirar el grupo del taller para siempre.',
safe: false,
hint: 'Si dejas de mirar el grupo te quedas sin el trabajo, y la burla sigue igual. Pide ayuda a tu profe.',
notice: 'Dejar de mirar el grupo te aísla del trabajo, y la burla sigue. Contarlo puede pararla de verdad.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Muy bien. En el taller, el encargado y una persona de confianza pueden hacer que esto pare.' }
            ],
            regla: 'Un mote que te hace daño y se repite es acoso, aunque digan que es broma. Pide que paren y cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Chat de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'msg', text: 'Escribes un mensaje en el grupo y alguien contesta: "Jajaja mirad cómo escribe 😂, no sabe ni hacer una frase."' },
              { type: 'context', text: 'Copian tu mensaje y lo repiten varias veces con risas.' },
              { type: 'eleccion', options: [
                { text: 'No contesto a la burla y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Reírse de cómo escribe alguien es acoso. Cada persona aprende a su ritmo, y eso está bien.' },
                { text: 'No vuelvo a escribir nunca en el grupo.',
safe: false,
hint: 'Callar por miedo a la burla te quita tu sitio. Habla con alguien de confianza sobre lo que pasa.',
notice: 'Dejar de hablar por miedo a la burla te quita tu sitio. El problema es de quien se burla, no tuyo.' }
              ] },
              { type: 'context', text: 'Al día siguiente siguen con lo mismo cada vez que escribes.' },
              { type: 'eleccion', options: [
                { text: 'Escribo con calma que no está bien reírse, y lo cuento con capturas.', safe: true,
                  noticeSafe: 'Decirlo con calma y contarlo con pruebas es la mejor combinación. No estás solo con esto.' },
                { text: 'Les pido perdón por escribir mal.',
safe: false,
hint: 'Aprender a tu ritmo es normal. No tienes que pedir perdón por eso.',
notice: 'No tienes que pedir perdón por aprender a tu ritmo. Quien se burla es quien actúa mal.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Bien hecho. Escribir con faltas no es motivo de burla; burlarse sí es un problema.' }
            ],
            regla: 'Reírse de cómo habla o escribe una persona es acoso. Cada persona aprende a su ritmo, y eso está bien. Cuéntalo.'
          },
          {
            contact: 'Iker_Clase',
            relacion: 'Un compañero de tu clase',
            steps: [
              { type: 'msg', text: 'Cada vez que jugáis online te escribe: "Eres malísimo. Vete del juego, nadie te quiere aquí."' },
              { type: 'eleccion', options: [
                { text: 'Silencio su chat en el juego y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Silenciar y contar es la jugada perfecta: dejas de leer los insultos y una persona de confianza puede pararlos.' },
                { text: 'Le insulto yo cada vez que pierde.',
safe: false,
hint: 'Devolver insultos convierte el juego en una pelea. Piensa cómo parar sin entrar en eso.',
notice: 'Devolver insultos convierte el juego en una pelea. Silenciar y contarlo funciona mejor.' }
              ] },
              { type: 'msg', text: 'Te escribe: "Si no te vas del juego, mañana se lo digo a todos en clase."' },
              { type: 'eleccion', options: [
                { text: 'Guardo su mensaje y se lo enseño hoy a una persona de confianza.', safe: true,
                  noticeSafe: 'Esa amenaza es la prueba perfecta para que una persona de confianza actúe. Contarlo hoy es lo mejor.' },
                { text: 'Me voy del juego para que no diga nada.',
safe: false,
            hint: 'Si obedeces, vendrán más. Contarlo a una persona de confianza es lo que las corta.',
notice: 'Si obedeces a una amenaza, vendrán más. Contarlo es lo que las corta.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Muy bien. El acoso en los juegos online también es acoso, y también se puede parar.' }
            ],
            regla: 'El acoso en los juegos online también es acoso. Silencia el chat, guarda los mensajes y cuéntaselo a una persona de confianza.'
          }
        ]
      },

      {
        id: 'exclusion',
        title: 'Me echan del grupo',
        pictogram: '🚫',
        variantes: [
          {
            contact: 'Amigos del cole',
            relacion: 'Amigos de tu clase',
            steps: [
              { type: 'msg', text: 'Ves un mensaje: "Hemos hecho un grupo nuevo sin ti, no le digáis nada."' },
              { type: 'eleccion', options: [
                { text: 'Me siento mal. Se lo cuento a alguien de confianza.', safe: true,
                  noticeSafe: 'Contarlo ayuda. Que te excluyan a propósito y a escondidas duele, y mereces que alguien te ayude.' },
                { text: 'Hago yo también un grupo para dejar fuera a otro.',
safe: false,
hint: 'Dejar a otra persona fuera no arregla que te dejen fuera a ti. Busca juntos una solución justa.',
notice: 'Excluir a otra persona no arregla que te hayan excluido a ti. Mejor cuéntaselo a una persona de confianza.' }
              ] },
              { type: 'msg', text: 'Un compañero te escribe directamente: "Nadie te quiere en el grupo, mejor no insistas 😒."' },
              { type: 'eleccion', options: [
                { text: 'Le respondo con calma que eso no está bien, y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Puedes responder con calma y también contarlo. Las dos cosas ayudan a que la situación mejore.' },
                { text: 'Le suplico que me dejen entrar en el grupo.',
safe: false,
hint: 'Tratarte bien es un derecho. No tienes que rogar para que te traten con respeto.',
notice: 'No tienes que rogar para que te traten bien. Cuéntaselo a alguien de confianza.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Muy bien. Una persona de confianza puede ayudarte a que la situación cambie.' }
            ],
            regla: 'Que te excluyan a propósito de un grupo también es una forma de acoso. Cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Grupo Cumple',
            relacion: 'Amigas de tu clase',
            steps: [
              { type: 'msg', text: 'En el grupo hablan de un cumpleaños: "Vamos todas el sábado a la fiesta de Sara 🎂. Bueno, todas menos una… ya sabéis quién 😏"' },
              { type: 'eleccion', options: [
                { text: 'Me duele. Se lo voy a contar a una persona de confianza y pedir ayuda.', safe: true,
                  noticeSafe: 'Dejarte fuera a propósito y con burla no es un despiste: es exclusión. Contarlo ayuda.' },
                { text: 'Pregunto mil veces si puedo ir, porfa, porfa.',
safe: false,
hint: 'Que te inviten no se suplica. Puedes buscar otro grupo donde te traten bien.',
notice: 'No tienes que suplicar para que te inviten. Mereces amigas que quieran que estés.' }
              ] },
              { type: 'msg', text: 'El sábado suben fotos de la fiesta y te etiquetan: "¡Qué pena que no vinieras! 😂"' },
              { type: 'eleccion', options: [
                { text: 'Guardo los mensajes y se los enseño a una persona de confianza.', safe: true,
                  noticeSafe: 'Burlarse encima de la exclusión lo hace aún más claro. Con las pruebas, una persona de confianza puede actuar.' },
                { text: 'Contesto que la fiesta seguro que fue aburridísima.',
safe: false,
hint: 'Responder con desprecio alarga la pelea. Contarlo a una persona de confianza sí puede cambiarlo.',
notice: 'Responder con desprecio alarga la pelea. Contarlo a una persona de confianza sí puede cambiarlo.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Bien hecho. Nadie merece que le dejen fuera para reírse. Una persona de confianza puede ayudar.' }
            ],
            regla: 'Dejar fuera a alguien a propósito y reírse encima es acoso. No supliques: cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Compañeros del taller',
            relacion: 'Compañeros de tu taller',
            steps: [
              { type: 'context', text: 'Descubres que hay un grupo del taller donde avisan de los descansos y los planes… y nunca te han metido.' },
              { type: 'eleccion', options: [
                { text: 'Pregunto con calma por qué no estoy, y se lo cuento al encargado.', safe: true,
                  noticeSafe: 'Preguntar con calma está bien, y el encargado debe saber que te dejan fuera de los avisos del trabajo.' },
                { text: 'No digo nada, será que no hay sitio en el grupo.',
safe: false,
hint: 'En los grupos siempre hay sitio para ti. Pide que te incluyan en los avisos del trabajo.',
notice: 'En los grupos siempre hay sitio. Dejarte fuera de los avisos del trabajo no está bien.' }
              ] },
              { type: 'msg', text: 'Un compañero te dice: "Es que en ese grupo estamos los de siempre, tú no pintas nada."' },
              { type: 'eleccion', options: [
                { text: 'Se lo cuento al encargado o a una persona de confianza. Es mi trabajo también.', safe: true,
                  noticeSafe: 'Los avisos del taller son de todos. Excluirte a propósito es un problema que el encargado debe arreglar.' },
                { text: 'Le pido perdón por haber preguntado.',
safe: false,
hint: 'Preguntar no es hacer nada malo. Quien excluye a alguien es quien actúa mal.',
notice: 'No has hecho nada malo al preguntar. Quien excluye es quien actúa mal.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo al encargado o a una persona de confianza',
                confirmacion: 'Muy bien. Los avisos del trabajo son para todos, y tú formas parte del equipo.' }
            ],
            regla: 'Dejarte fuera de los grupos donde se avisan las cosas del trabajo o la clase también es exclusión. Cuéntalo.'
          },
          {
            contact: 'Equipo del juego',
            relacion: 'Compañeros que conoces del cole',
            steps: [
              { type: 'msg', text: 'Cada vez que entras a jugar, te expulsan de la partida: "Uy, se ha vuelto a caer. 😂"' },
              { type: 'eleccion', options: [
                { text: 'Capto que es a propósito. Se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Expulsarte siempre "de broma" es exclusión a propósito. Contarlo es lo correcto.' },
                { text: 'Sigo entrando una y otra vez sin decir nada.',
safe: false,
hint: 'Si te echan a propósito, insistir en silencio no lo arregla. Cuéntaselo a un adulto de confianza.',
notice: 'Si te echan a propósito, insistir en silencio no lo arregla. Cuéntaselo a alguien.' }
              ] },
              { type: 'msg', text: 'En clase se ríen: "¿Qué pasa, que no sabes ni entrar a la partida? 😂"' },
              { type: 'eleccion', options: [
                { text: 'Respondo con calma que sé lo que hacen, y lo cuento.', safe: true,
                  noticeSafe: 'Nombrar lo que hacen, con calma y sin pelear, les quita el juego. Y contarlo lo para.' },
                { text: 'Me aguanto la rabia y no se lo digo a nadie.',
safe: false,
hint: 'Aguantar en silencio no hace que pare. Mereces jugar como los demás.',
notice: 'Aguantar en silencio no hace que pare. Mereces jugar como todos los demás.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Bien hecho. Echarte del juego a propósito una y otra vez no es una broma.' }
            ],
            regla: 'Expulsarte siempre del juego "de broma" es exclusión a propósito. No es cosa tuya: cuéntaselo a una persona de confianza.'
          }
        ]
      },

      {
        id: 'rumores',
        title: 'Están contando mentiras de mí',
        pictogram: '🗯️',
        variantes: [
          {
            contact: 'Grupo de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'msg', text: 'Una compañera escribe: "He oído que hizo algo horrible 😱. ¿Os lo cuento?"' },
              { type: 'msg', text: 'Varios compañeros responden: "¡Cuéntalo! ¡Cuéntalo! 👀"' },
              { type: 'eleccion', options: [
                { text: 'Escribo con calma que eso no es verdad, y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Está bien aclarar la verdad con calma. Y contarlo a una persona de confianza ayuda a que pare.' },
                { text: 'Empiezo a contar cosas falsas de ella también.',
safe: false,
hint: 'Contar mentiras de otra persona le hace daño. Busca una salida que no lo haga.',
notice: 'Contar mentiras de otra persona no soluciona nada, y hace más daño. Mejor cuéntaselo a una persona de confianza.' }
              ] },
              { type: 'context', text: 'El rumor sigue circulando y algunos compañeros te miran raro.' },
              { type: 'eleccion', options: [
                { text: 'Se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Un rumor que se extiende necesita la ayuda de una persona de confianza para pararlo bien.' },
                { text: 'Dejo de ir a clase para no verlos.',
safe: false,
hint: 'Evitar la clase no resuelve el problema. Cuéntale a alguien de confianza lo que te pasa.',
notice: 'Evitar ir a clase no resuelve el problema. Una persona de confianza puede ayudar a que el rumor pare.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Bien hecho. Una persona de confianza puede ayudar a aclarar la verdad y a que paren los rumores.' }
            ],
            regla: 'Los rumores falsos también hacen daño. No es tu culpa que los cuenten. Cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Grupo de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'msg', text: 'Alguien escribe en el grupo: "Chicos, ¿sabéis quién está colado por alguien de clase? 👀 ¡Lo digo yo para que se rían todos! 😂"' },
              { type: 'eleccion', options: [
                { text: 'Escribo que eso es privado, y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Tus sentimientos son tuyos. Airearlos para reírse es una forma de acoso.' },
                { text: 'Digo que le gusta alguien a otra persona, para desviar la atención.',
safe: false,
hint: 'Pasarle el foco a otro le hace el mismo daño. Piensa en cómo se sentiría esa persona.',
notice: 'Pasarle el foco a otro le hace a él el mismo daño. Mejor contarlo a una persona de confianza.' }
              ] },
              { type: 'context', text: 'Empiezan a escribir tu nombre con corazones y risas por todo el grupo.' },
              { type: 'eleccion', options: [
                { text: 'No respondo a las risas y lo cuento con capturas.', safe: true,
                  noticeSafe: 'Sin tu reacción, la "gracia" se les acaba antes. Y las capturas ayudan a la persona de confianza a actuar.' },
                { text: 'Salgo del grupo de clase para siempre sin contarlo.',
safe: false,
hint: 'Salir sin contarlo te deja fuera del grupo y el problema sigue. Coméntalo antes con alguien de confianza.',
notice: 'Salir sin contarlo te deja fuera de tu grupo y el problema sigue. Contarlo puede pararlo.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Muy bien. Reírse de los sentimientos de alguien no está bien nunca.' }
            ],
            regla: 'Tus sentimientos son privados. Airearlos en un grupo para reírse es acoso. Cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Antiguo amigo',
            relacion: 'Un amigo de tu clase',
            steps: [
              { type: 'context', text: 'Le contaste un secreto a un amigo. Hoy ves que lo ha contado en el grupo grande, con risas.' },
              { type: 'eleccion', options: [
                { text: 'Le digo con calma que eso me ha dolido, y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Decir cómo te sientes está bien, y una persona de confianza puede ayudar a que el secreto deje de circular.' },
                { text: 'Cuento yo un secreto suyo aún peor.',
safe: false,
hint: 'Traicionar su secreto te haría parecido a quien te dolió. Si te preocupa, cuéntaselo a un adulto de confianza.',
notice: 'Traicionar su secreto te convierte en lo mismo que te ha dolido. No entres en esa rueda.' }
              ] },
              { type: 'msg', text: 'Te escribe: "Era solo una broma, no te enfades. No se lo digas a nadie, ¿eh?"' },
              { type: 'eleccion', options: [
                { text: 'Lo cuento igualmente. Pedir silencio después de hacer daño no vale.', safe: true,
                  noticeSafe: 'Exacto: quien hace daño y pide silencio sabe que hizo mal. Contarlo es lo correcto.' },
                { text: 'Vale, no se lo digo a nadie para que no se enfade él.',
safe: false,
hint: 'Proteger a quien te ha hecho daño no te protege a ti. Piensa en tu propia seguridad primero.',
notice: 'Proteger a quien te ha hecho daño no te protege a ti. Cuéntaselo a una persona de confianza.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Bien hecho. Contar un secreto ajeno para reírse no es una broma.' }
            ],
            regla: 'Contar el secreto de otra persona para reírse es una traición, no una broma. Si te lo hacen, cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Grupo 6ºA',
            relacion: 'Compañeros de otra clase',
            steps: [
              { type: 'msg', text: 'En un grupo escriben: "Fue él quien rompió la ventana del gimnasio 🪟. Mañana se lo decimos al profe."' },
              { type: 'context', text: 'Tú ni siquiera estabas allí ese día.' },
              { type: 'eleccion', options: [
                { text: 'Me adelanto: se lo cuento yo primero a una persona de confianza, con la verdad.', safe: true,
                  noticeSafe: 'Adelantarte a contar la verdad es la mejor defensa contra una acusación falsa.' },
                { text: 'Espero a ver si se les olvida.',
safe: false,
hint: 'Esperar deja que la mentira crezca. Contar la verdad tú primero te protege.',
notice: 'Esperar deja que la mentira crezca. Contar la verdad tú primero te protege.' }
              ] },
              { type: 'msg', text: 'Te escriben a ti: "Como digas que no fuiste tú, será peor."' },
              { type: 'eleccion', options: [
                { text: 'Guardo ese mensaje: es la prueba de que me quieren culpar. Lo cuento ya.', safe: true,
                  noticeSafe: 'Ese mensaje demuestra la trampa. Con él, la persona de confianza verá clarísimo lo que pasa.' },
                { text: 'Me callo y acepto la culpa para que me dejen en paz.',
safe: false,
hint: 'Aceptar una culpa que no es tuya no trae paz, y piden más. Cuéntalo tal como pasó.',
notice: 'Aceptar una culpa que no es tuya no te dará paz: pedirán más. La verdad te protege.' }
              ] },
              { type: 'accion', text: '🗣️ Contar la verdad a una persona de confianza ahora mismo',
                confirmacion: 'Muy bien. Contaste la verdad primero y el mensaje guardado lo demostró todo.' }
            ],
            regla: 'Si te acusan de algo que no has hecho, no esperes: cuenta tú primero la verdad a una persona de confianza y guarda los mensajes.'
          }
        ]
      },

      {
        id: 'foto',
        title: 'Se ríen de una foto mía',
        pictogram: '📸',
        variantes: [
          {
            contact: 'Grupo de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'msg', text: 'Alguien comparte una foto tuya en la que sales mal, y escribe: "Mirad qué cara 😂😂"' },
              { type: 'context', text: 'Varios compañeros ponen emoticonos de risa.' },
              { type: 'eleccion', options: [
                { text: 'Pido que la borren, y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Puedes pedir que la borren y también contarlo a una persona de confianza. Reírse así de una foto tuya no está bien.' },
                { text: 'Comparto una foto suya para reírme también.',
safe: false,
hint: 'Hacer lo mismo solo multiplica el daño. Busca una forma de parar que no te haga daño a ti.',
notice: 'Hacer lo mismo no soluciona nada y hace más daño. Mejor cuéntaselo a una persona de confianza.' }
              ] },
              { type: 'context', text: 'La foto se sigue compartiendo con más gente.' },
              { type: 'eleccion', options: [
                { text: 'Guardo el mensaje y se lo enseño a una persona de confianza.', safe: true,
                  noticeSafe: 'Guardar lo que ha pasado ayuda a que la persona de confianza pueda actuar mejor.' },
                { text: 'Borro mi cuenta para que no me encuentren.',
safe: false,
hint: 'No tienes que desaparecer tú. Una persona de confianza puede ayudar a quitar la foto y parar la burla.',
notice: 'No tienes que desaparecer tú. Una persona de confianza puede ayudar a que quiten la foto y pare la burla.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Muy bien hecho. Una persona de confianza puede ayudar a que quiten la foto y a hablar con quien la compartió.' }
            ],
            regla: 'Compartir una foto tuya para reírse de ti no está bien, aunque digan que es broma. Cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Grupo del comedor',
            relacion: 'Compañeros de tu cole',
            steps: [
              { type: 'context', text: 'Alguien te hizo una foto en el comedor sin que te dieras cuenta, comiendo con la boca llena.' },
              { type: 'msg', text: 'La ha mandado al grupo: "Mirad el hambre que tenía. 😂"' },
              { type: 'eleccion', options: [
                { text: 'Escribo que no di permiso para esa foto, y lo cuento.', safe: true,
                  noticeSafe: 'Hacerte fotos sin permiso ya está mal; compartirlas para reírse, mucho más. Contarlo es lo correcto.' },
                { text: 'Les hago yo fotos comiendo, a ver qué tal les sienta.',
safe: false,
hint: 'Hacer lo mismo multiplica el problema. Es mejor pedir que la borren y contarlo a alguien de confianza.',
notice: 'Hacer lo mismo multiplica el problema. Mejor pedir que la borren y contarlo.' }
              ] },
              { type: 'context', text: 'Alguien la convierte en un montaje y la vuelve a mandar.' },
              { type: 'eleccion', options: [
                { text: 'Guardo el montaje como prueba y se lo enseño a una persona de confianza hoy.', safe: true,
                  noticeSafe: 'Cada reenvío es una prueba más. Una persona de confianza puede pedir que se borre todo y hablar con quien lo hizo.' },
                { text: 'Pido por privado a cada uno que la borre, sin contárselo a nadie más.',
safe: false,
hint: 'Pedirlo tú solo a cada uno es agotador. Pide ayuda a un adulto para que lo gestione.',
notice: 'Pedirlo tú solo a cada uno es agotador y no suele funcionar. Una persona de confianza tiene más fuerza para pararlo.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Bien hecho. Nadie puede hacerte fotos sin permiso y compartirlas para reírse.' }
            ],
            regla: 'Nadie puede hacerte fotos sin permiso ni compartirlas para reírse de ti. Guarda las pruebas y cuéntalo.'
          },
          {
            contact: 'Grupo de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'context', text: 'Han hecho un sticker con tu cara y lo usan en el grupo para burlarse cada día.' },
              { type: 'eleccion', options: [
                { text: 'Pido que dejen de usarlo, y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Un montaje con tu cara para burlarse es acoso, aunque parezca "solo un sticker". Contarlo ayuda.' },
                { text: 'Hago yo stickers de ellos para vengarme.',
safe: false,
hint: 'Responder con más montajes alarga la burla para todos. Cuéntalo a un adulto de confianza.',
notice: 'Responder con más montajes alarga la burla para todos. Mejor cuéntaselo a una persona de confianza.' }
              ] },
              { type: 'msg', text: 'Dicen: "Es un homenaje, ¿no te hace gracia? Qué poco humor tienes."' },
              { type: 'eleccion', options: [
                { text: 'Digo con calma: si a mí no me hace gracia, no es una broma. Y lo cuento.', safe: true,
                  noticeSafe: 'Exacto: las bromas hacen gracia a TODOS, incluido tú. Si no, es burla, y se cuenta.' },
                { text: 'A lo mejor tienen razón y tengo poco humor…',
safe: false,
hint: 'Fíjate en que se ríen de ti, no contigo. Esa diferencia es importante.',
notice: 'No es falta de humor: es que se ríen DE ti, no CONTIGO. Esa diferencia lo es todo.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Muy bien. Una broma que no le hace gracia a todos no es una broma.' }
            ],
            regla: 'Si una "broma" con tu imagen no te hace gracia a ti, no es una broma: es burla. Cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Compañero de clase',
            relacion: 'Un compañero de tu clase',
            steps: [
              { type: 'msg', text: 'Te manda una foto vergonzosa de otra compañera: "Pásala al grupo grande, ¡es buenísima! 😂"' },
              { type: 'eleccion', options: [
                { text: 'No la reenvío. Reenviar burlas también es acosar.', safe: true,
                  noticeSafe: 'Exacto: quien reenvía una burla se convierte en parte del acoso. Cortarlo en tu mano protege a tu compañera.' },
                { text: 'La reenvío, total, ya la tiene todo el mundo.',
safe: false,
hint: 'La frase «ya la tiene todo el mundo» es una excusa de presión. Comprueba si es verdad antes de ceder.',
notice: '"Ya la tiene todo el mundo" es la excusa de siempre. Cada reenvío hace más daño.' }
              ] },
              { type: 'msg', text: 'Insiste: "¿La has pasado ya? No seas soso."' },
              { type: 'eleccion', options: [
                { text: 'Le digo que no, aviso a la compañera y lo cuento a una persona de confianza.', safe: true,
                  noticeSafe: 'Avisar a la persona afectada y a una persona de confianza es proteger de verdad. "Soso" es un precio pequeñísimo.' },
                { text: 'La paso para que deje de insistir.',
safe: false,
hint: 'Ceder a la insistencia hace daño a otra persona. Decir que no ya la protege.',
notice: 'Ceder a la insistencia hace daño a otra persona. Decir que no ya es ayudarla.' }
              ] },
              { type: 'accion', text: '🗣️ Avisar a mi compañera y contarlo',
                confirmacion: 'Muy bien hecho. Has cortado la cadena y has protegido a tu compañera.' }
            ],
            regla: 'No reenvíes fotos que se burlan de alguien: reenviar también es acosar. Avisa a la persona y cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Grupo del cole',
            relacion: 'Compañeros de tu cole',
            steps: [
              { type: 'msg', text: '"Mándanos una foto tuya con caras raras 📸, es para un meme del grupo. Todos lo han hecho."' },
              { type: 'eleccion', options: [
                { text: 'No mando fotos para memes. Luego no se pueden recuperar.', safe: true,
                  noticeSafe: 'Una foto "graciosa" tuya puede acabar donde no imaginas. Una vez enviada, ya no la controlas tú.' },
                { text: 'Si todos lo han hecho, la mando yo también.',
safe: false,
hint: 'Casi nunca es verdad que «todos lo han hecho». Aunque lo fuera, tu foto es tuya.',
notice: '"Todos lo han hecho" casi nunca es verdad, y aunque lo fuera: tu foto es tuya. No la mandes.' }
              ] },
              { type: 'msg', text: '"Venga, no seas aburrido. Es solo para reírnos un rato."' },
              { type: 'eleccion', options: [
                { text: 'Que se rían con otra cosa. Mi cara no es un meme.', safe: true,
                  noticeSafe: 'Muy bien dicho. Puedes reírte CON ellos sin regalar tu imagen para siempre.' },
                { text: 'Bueno, una tonta y ya está.',
safe: false,
hint: 'Esa «tontería» puede reaparecer dentro de años. Piénsalo antes de hacerla.',
notice: 'Esa "una tonta" puede reaparecer dentro de años. Las fotos enviadas no se pueden borrar de verdad.' }
              ] },
              { type: 'accion', text: '🚫 No mandar la foto y contarlo si insisten',
                confirmacion: 'Bien hecho. Tu imagen es tuya, y no hace falta regalarla para caer bien.' }
            ],
            regla: 'No mandes fotos tuyas "para memes": una vez enviadas ya no las controlas. Si insisten, cuéntaselo a una persona de confianza.'
          }
        ]
      },

      {
        id: 'amenaza',
        title: 'Me amenazan en un chat',
        pictogram: '😨',
        variantes: [
          {
            contact: 'Compañero de clase',
            relacion: 'Un compañero de tu clase',
            steps: [
              { type: 'msg', text: '"Mañana en el patio vas a ver lo que te espera 😠."' },
              { type: 'eleccion', options: [
                { text: 'Se lo cuento enseguida a una persona de confianza.', safe: true,
                  noticeSafe: 'Una amenaza hay que contarla siempre y cuanto antes, a una persona de confianza.' },
                { text: 'Le respondo con otra amenaza.',
safe: false,
hint: 'Responder con otra amenaza puede empeorar las cosas. Cuéntaselo a alguien de confianza ahora.',
notice: 'Responder con otra amenaza puede empeorar las cosas. Cuéntaselo a una persona de confianza ahora mismo.' }
              ] },
              { type: 'msg', text: '"Y no se te ocurra contarlo a nadie."' },
              { type: 'eleccion', options: [
                { text: 'Se lo cuento a una persona de confianza y pido ayuda de todas formas. Es lo más importante.', safe: true,
                  noticeSafe: 'Que te pidan guardar el secreto es otra señal de que hay que contarlo. Una persona de confianza puede protegerte.' },
                { text: 'No se lo cuento a nadie, como me dice.',
safe: false,
hint: 'Si alguien te pide guardar en secreto algo que te asusta, cuéntaselo a una persona de confianza.',
notice: 'Cuando alguien te pide guardar en secreto algo que te asusta, siempre hay que contarlo a una persona de confianza.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza ahora mismo',
                confirmacion: 'Muy bien. Ante una amenaza, contarlo enseguida a una persona de confianza es lo más importante y lo más valiente.' }
            ],
            regla: 'Si alguien te amenaza, cuéntaselo enseguida a una persona de confianza, aunque te pidan que no lo hagas. Si no tienes a quién contárselo, también puedes denunciarlo en tu centro o en la policía.'
          },
          {
            contact: 'Compañero de clase',
            relacion: 'Un compañero de tu clase',
            steps: [
              { type: 'msg', text: '"Pásame los deberes hechos todos los días. Si no, ya sabes lo que te pasará."' },
              { type: 'eleccion', options: [
                { text: 'No se los paso y lo cuento hoy a una persona de confianza.', safe: true,
                  noticeSafe: 'Obligarte con amenazas a hacer su trabajo es abuso. Contarlo cuanto antes lo para.' },
                { text: 'Se los paso, así me deja en paz.',
safe: false,
hint: 'Si cedes hoy, mañana pedirá más. Las amenazas solo paran cuando las conoce una persona de confianza.',
notice: 'Si cedes hoy, mañana pedirá más. Las amenazas solo paran cuando las conoce una persona de confianza.' }
              ] },
              { type: 'msg', text: '"Y rapidito, que los necesito antes de las seis."' },
              { type: 'eleccion', options: [
                { text: 'Guardo sus mensajes como prueba y se los enseño a una persona de confianza.', safe: true,
                  noticeSafe: 'Sus propios mensajes son la mejor prueba. Con ellas, la persona de confianza puede actuar enseguida.' },
                { text: 'Los borro para olvidarme del tema.',
safe: false,
hint: 'Si los borras, será tu palabra contra la suya. Guárdalos y enséñalos a alguien de confianza.',
notice: 'Si los borras, será tu palabra contra la suya. Guárdalos y cuéntalo.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Muy bien. Nadie puede obligarte a hacer su trabajo con amenazas.' }
            ],
            regla: 'Obligarte con amenazas a hacer los deberes de otro es abuso. No cedas: guarda los mensajes y cuéntalo hoy. Si no tienes a quién contárselo, también puedes denunciarlo en tu centro.'
          },
          {
            contact: 'Chico de otra clase',
            relacion: 'Un chico de otra clase',
            steps: [
              { type: 'msg', text: '"Mañana me traes tu dinero del recreo. Si no, te espero a la salida."' },
              { type: 'eleccion', options: [
                { text: 'No le doy nada y se lo cuento hoy mismo a una persona de confianza.', safe: true,
                  noticeSafe: 'Pedir dinero con amenazas es muy grave. Contarlo hoy es la forma de estar protegido mañana.' },
                { text: 'Le llevo el dinero para evitar problemas.',
safe: false,
hint: 'Si pagas una vez, pedirá siempre. La protección de verdad es que lo sepa una persona de confianza.',
notice: 'Si pagas una vez, pedirá siempre. La protección de verdad es que lo sepa una persona de confianza.' }
              ] },
              { type: 'msg', text: '"Ni se te ocurra decírselo a un profe. Te estaré vigilando."' },
              { type: 'eleccion', options: [
                { text: 'Precisamente por eso se lo digo ya: a un profesor y a una persona de confianza.', safe: true,
                  noticeSafe: 'Cuanto más insiste en el silencio, más claro está que contarlo le detiene. Bien visto.' },
                { text: 'Mejor me callo, no quiero que me vigile.',
safe: false,
hint: 'El silencio te deja solo con el miedo. Contarlo a alguien de confianza te quita parte de esa carga.',
notice: 'El silencio te deja solo con el miedo. Contarlo pone a las personas de confianza de tu lado, que es donde deben estar.' }
              ] },
              { type: 'accion', text: '🗣️ Contarlo hoy a un profesor y a una persona de confianza',
                confirmacion: 'Muy bien. Pedir dinero con amenazas es de las cosas más importantes de contar enseguida.' }
            ],
            regla: 'Si alguien te pide dinero con amenazas, no pagues: cuéntaselo hoy mismo a un profesor y a una persona de confianza.'
          },
          {
            contact: 'Grupo de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'msg', text: 'Viste cómo unos compañeros se metían con otro. Ahora te escriben: "Como cuentes lo que viste, serás el siguiente."' },
              { type: 'eleccion', options: [
                { text: 'Lo cuento igualmente a una persona de confianza: por él y por mí.', safe: true,
                  noticeSafe: 'Contarlo os protege a los dos. Las personas de confianza saben cómo hacerlo sin señalarte.' },
                { text: 'Me callo, no quiero ser el siguiente.',
safe: false,
hint: 'El silencio es lo que necesitan para seguir. Hablarlo con alguien de confianza lo puede parar.',
notice: 'El silencio es justo lo que necesitan para seguir. Contarlo a una persona de confianza os protege a ti y al compañero.' }
              ] },
              { type: 'msg', text: '"¿Entendido? Ni una palabra."' },
              { type: 'eleccion', options: [
                { text: 'Guardo el mensaje y voy a hablar con una persona de confianza ahora.', safe: true,
                  noticeSafe: 'Esa amenaza escrita es la prueba que lo desmonta todo. Ahora es cosa de las personas de confianza, no tuya.' },
                { text: 'Respondo "entendido" y trago con todo.',
safe: false,
hint: 'No tienes que tragar con esto. Hay personas cuyo trabajo es ayudar en situaciones así.',
notice: 'No tienes que tragar con nada. Hay personas cuyo trabajo es exactamente ayudar con esto.' }
              ] },
              { type: 'accion', text: '🗣️ Contarlo todo a una persona de confianza',
                confirmacion: 'Muy valiente. Contar lo que viste protege a tu compañero y también a ti.' }
            ],
            regla: 'Si te amenazan para que calles lo que viste, cuéntalo igualmente: el silencio solo protege a quien acosa.'
          }
        ]
      },

      {
        id: 'testigo',
        title: 'Me piden que moleste a otro',
        pictogram: '👀',
        variantes: [
          {
            contact: 'Grupo de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'msg', text: 'Un compañero escribe en el grupo: "Vamos a meternos todos con él 😈. Escribidle algo feo."' },
              { type: 'eleccion', options: [
                { text: 'No participo, y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'No unirte y contarlo ayuda a proteger a tu compañero. Eso es ser un buen amigo.' },
                { text: 'Escribo algo feo también, para no quedar mal con el grupo.',
safe: false,
hint: 'Unirte para no quedar mal hace daño a otra persona. Puedes decir que no y alejarte del grupo.',
notice: 'Unirte para no quedar mal hace daño a otra persona. Mejor no participar, y contarlo.' }
              ] },
              { type: 'context', text: 'Varios compañeros ya han escrito cosas feas y esperan que tú también lo hagas.' },
              { type: 'eleccion', options: [
                { text: 'Le escribo en privado para decirle que no está solo, y se lo cuento a una persona de confianza y pido ayuda.', safe: true,
                  noticeSafe: 'Apoyar a quien lo está pasando mal, y contarlo a una persona de confianza, es la mejor forma de ayudar.' },
                { text: 'Sigo la corriente del grupo para que no se metan conmigo.',
safe: false,
hint: 'Seguir la corriente hace daño a otra persona. Puedes elegir no sumarte.',
notice: 'Seguir la corriente hace daño a otra persona. Puedes no participar y contarlo a una persona de confianza.' }
              ] },
              { type: 'accion', text: '🗣️ Contárselo a una persona de confianza',
                confirmacion: 'Muy bien hecho. Contarlo ayuda a proteger a tu compañero, y a ti también.' }
            ],
            regla: 'Si ves que están acosando a alguien, no participes. Contárselo a una persona de confianza ayuda a proteger a esa persona.'
          },
          {
            contact: 'Grupo de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'msg', text: 'En el grupo se están riendo de una compañera con mensajes crueles. Te escriben: "Tú también, pon un emoji de risa por lo menos."' },
              { type: 'eleccion', options: [
                { text: 'No pongo nada. Un emoji de risa también hace daño.', safe: true,
                  noticeSafe: 'Exacto: cada emoji de risa le dice a ella que todos están en su contra. No participar ya la ayuda.' },
                { text: 'Pongo el emoji, total, es solo un emoji.',
safe: false,
hint: 'Para quien lo sufre, cada risa cuenta, aunque sea un emoji. Piensa en cómo se siente.',
notice: 'Para quien lo sufre, cada risa cuenta, aunque sea un emoji. No hay burla "pequeña".' }
              ] },
              { type: 'msg', text: 'La compañera se desconecta del grupo. Alguien escribe: "Ya se ha ido la llorona."' },
              { type: 'eleccion', options: [
                { text: 'Le escribo a ella en privado para apoyarla, y lo cuento a una persona de confianza.', safe: true,
                  noticeSafe: 'Tu mensaje privado puede ser lo más importante que reciba hoy. Y contarlo hace que esto pare.' },
                { text: 'No hago nada, ya se le pasará.',
safe: false,
hint: 'Puede que no se le pase sola. Un mensaje tuyo y avisar a una persona de confianza pueden cambiar mucho.',
notice: 'Puede que no se le pase sola. Un mensaje tuyo y avisar a una persona de confianza cambian mucho las cosas.' }
              ] },
              { type: 'accion', text: '🗣️ Apoyarla y contárselo a una persona de confianza',
                confirmacion: 'Muy bien. Apoyar a quien lo sufre y avisar a una persona de confianza es exactamente lo que hay que hacer.' }
            ],
            regla: 'Un emoji de risa en una burla también es participar. Apoya en privado a quien lo sufre y cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Tu mejor amigo',
            relacion: 'Tu mejor amigo',
            steps: [
              { type: 'msg', text: 'Tu mejor amigo te escribe: "Unos de clase se meten conmigo todos los días. No se lo digas a nadie, me da vergüenza."' },
              { type: 'eleccion', options: [
                { text: 'Le digo que contarlo no es de débiles, y que le acompaño a hacerlo.', safe: true,
                  noticeSafe: 'Acompañarle a contarlo es la mejor ayuda. El acoso no se arregla en secreto.' },
                { text: 'Le prometo guardar el secreto para siempre.',
safe: false,
hint: 'Este secreto le hace daño cada día. Ayudarle de verdad es que una persona de confianza lo sepa.',
notice: 'Este secreto le hace daño cada día. Ayudarle de verdad es que una persona de confianza lo sepa.' }
              ] },
              { type: 'msg', text: 'Te contesta: "¿Y si se enteran de que lo he contado y es peor?"' },
              { type: 'eleccion', options: [
                { text: 'Le explico que las personas de confianza saben protegerle, y que no está solo.', safe: true,
                  noticeSafe: 'Así es: las personas de confianza saben actuar sin señalarle. Y si él no puede, puedes contarlo tú por él.' },
                { text: 'Le doy la razón y lo dejamos estar.',
safe: false,
hint: 'Dejarlo estar significa que siga sufriendo cada día. Busca ayuda para él.',
notice: 'Dejarlo estar significa que siga sufriendo cada día. Contarlo es la salida, no el peligro.' }
              ] },
              { type: 'accion', text: '🗣️ Acompañarle a contárselo a una persona de confianza',
                confirmacion: 'Eres un amigo de verdad. Contarlo juntos es mucho más fácil que sufrirlo solo.' }
            ],
            regla: 'Si un amigo te cuenta que le acosan y te pide secreto, ayudarle es acompañarle a contarlo. Ese secreto no se guarda.'
          },
          {
            contact: 'Grupo de clase',
            relacion: 'Compañeros de tu clase',
            steps: [
              { type: 'msg', text: 'Llega una encuesta al grupo: "Vota: ¿quién es el más feo de la clase? 😂"' },
              { type: 'eleccion', options: [
                { text: 'No voto y digo que esa encuesta no tiene gracia.', safe: true,
                  noticeSafe: 'Esas encuestas siempre terminan con alguien pasándolo fatal. No votar y decirlo es pararlo a tiempo.' },
                { text: 'Voto a alguien que me cae mal, es solo una encuesta.',
safe: false,
hint: 'No es solo una encuesta: alguien va a leer el resultado y le va a doler. Pide que la quiten cuanto antes.',
notice: 'No es "solo una encuesta": alguien va a leer que su clase le votó como el más feo. Eso deja marca.' }
              ] },
              { type: 'msg', text: 'Los votos van subiendo y ya hay un "ganador" señalado.' },
              { type: 'eleccion', options: [
                { text: 'Aviso a una persona de confianza antes de que el resultado haga más daño.', safe: true,
                  noticeSafe: 'Avisar rápido puede cortar la encuesta antes de que el "ganador" la vea. Eso es proteger.' },
                { text: 'Espero a ver en qué queda la cosa.',
safe: false,
hint: 'Cada hora que pasa, más gente vota y más daño hace. Pide que la quiten cuanto antes.',
notice: 'Cada hora que pasa, más gente vota y más daño hace. Avisar pronto lo corta.' }
              ] },
              { type: 'accion', text: '🗣️ Avisar a una persona de confianza',
                confirmacion: 'Muy bien. Has cortado una burla colectiva antes de que hiciera más daño.' }
            ],
            regla: 'Las encuestas para burlarse ("el más feo", "el más tonto") son acoso en grupo. No votes y avisa a una persona de confianza.'
          }
        ]
      }
    ],

    rules: [
      { pictogram: '😞', text: 'Si te insultan muchas veces en un chat, no es una broma: es acoso. Cuéntaselo a una persona de confianza.' },
      { pictogram: '🚫', text: 'Que te excluyan a propósito de un grupo también es acoso. Cuéntaselo a una persona de confianza.' },
      { pictogram: '🗯️', text: 'Los rumores falsos hacen daño. No es tu culpa. Cuéntaselo a una persona de confianza.' },
      { pictogram: '📸', text: 'Compartir una foto tuya para reírse no está bien, aunque digan que es broma. Y reenviar burlas también es acosar.' },
      { pictogram: '😨', text: 'Si alguien te amenaza, cuéntaselo enseguida a una persona de confianza, aunque te pidan que no lo hagas.' },
      { pictogram: '👀', text: 'Si ves que acosan a alguien, no participes. Contarlo ayuda a proteger a esa persona.' },
      { pictogram: '🛡️', text: 'Si un chat te hace sentir mal: para, guarda los mensajes y cuéntaselo a una persona de confianza. Pedir ayuda siempre está bien.' }
    ]
  },

  en: {
    escenarios: [
      {
        id: 'insultos',
        title: "I'm being insulted in the chat",
        pictogram: '😞',
        variantes: [
          {
            contact: 'Class Group 5B',
            relacion: 'Your class group chat',
            steps: [
              { type: 'msg', text: 'Someone in the group writes: "You\'re stupid 🙄, you can\'t do anything right."' },
              { type: 'msg', text: 'Another classmate laughs and writes: "Haha 😂, it\'s true."' },
              { type: 'eleccion', options: [
                { text: "I don't reply. I'm going to tell a trusted person.", safe: true,
                  noticeSafe: "Telling a trusted person is the best thing to do. Being insulted again and again is bullying, and it is not your fault." },
                { text: 'I insult them back, so they know how it feels.', safe: false,
                  hint: 'Insulting them back will not make it stop, and it could make things worse. Think about what you want to happen next.',
                  notice: "Insulting them back doesn't make it stop, and can make things worse. It's better to tell a trusted person." }
              ] },
              { type: 'context', text: 'The group keeps writing mean things about you, day after day.' },
              { type: 'eleccion', options: [
                { text: 'I save the messages (a screenshot) and show them to a trusted person.', safe: true,
                  noticeSafe: 'Saving the evidence helps the trusted person understand what is happening and help you better.' },
                { text: 'I delete the chat so I don\'t see it anymore.', safe: false,
                  hint: 'Deleting it will not stop it. Save it and tell a trusted person so they can help.',
                  notice: "Deleting it doesn't make it stop. It's better to save it and tell someone, so a trusted person can help." }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: "You told a trusted person. That's the right thing to do. Bullying is not okay, and it is not your fault." }
            ],
            regla: "If someone insults you many times in a chat, it's not a joke: it's bullying. Always tell a trusted person. It is never your fault."
          },
          {
            contact: 'Workshop mates',
            relacion: 'Colleagues from your workshop',
            steps: [
              { type: 'msg', text: 'In the workshop group someone writes: "Here comes the slow one 🐢. Going to take a thousand hours again today?"' },
              { type: 'eleccion', options: [
                { text: "I don't answer the nickname. I'm going to tell someone I trust.", safe: true,
                  noticeSafe: 'A nickname that hurts and gets repeated is not a joke: it is bullying. Telling someone is the right move.' },
                { text: "I'll give him a worse nickname, see how he likes it.",
safe: false,
hint: 'Answering with another nickname stretches the fight and fixes nothing. Look for a way out that protects you.',
notice: 'Answering with another nickname stretches the fight and fixes nothing. Better tell someone you trust.' }
              ] },
              { type: 'context', text: 'Every day they call you that nickname, even though you asked them to stop.' },
              { type: 'eleccion', options: [
                { text: 'I save the messages and show them to the supervisor or a trusted person.', safe: true,
                  noticeSafe: 'When you ask them to stop and they do not, it is time to tell with proof. The supervisor is there to help you.' },
                { text: 'I stop looking at the workshop group forever.',
safe: false,
hint: 'Stopping looking at the group cuts you off from your work, and the mocking goes on. Ask your teacher for help.',
notice: 'Not looking at the group cuts you off from work, and the mocking continues. Telling someone can really stop it.' }
              ] },
              { type: 'accion', text: '🗣️ Tell someone I trust',
                confirmacion: 'Well done. At the workshop, the supervisor and a trusted person can make this stop.' }
            ],
            regla: 'A nickname that hurts you and gets repeated is bullying, even if they call it a joke. Ask them to stop and tell someone you trust.'
          },
          {
            contact: 'Class chat',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'msg', text: 'You write a message in the group and someone replies: "Haha look how he writes 😂, he can\'t even make a sentence."' },
              { type: 'context', text: 'They copy your message and repeat it several times with laughter.' },
              { type: 'eleccion', options: [
                { text: "I don't answer the mocking and I tell a trusted person.", safe: true,
                  noticeSafe: 'Laughing at how someone writes is bullying. Everyone learns at their own pace, and that is okay.' },
                { text: 'I never write in the group again.',
safe: false,
hint: 'Going quiet out of fear takes away your place. Talk to someone you trust about what is happening.',
notice: 'Going quiet out of fear takes away your place. The problem belongs to whoever mocks, not to you.' }
              ] },
              { type: 'context', text: 'The next day they do the same every time you write.' },
              { type: 'eleccion', options: [
                { text: 'I calmly write that mocking is not okay, and I report it with screenshots.', safe: true,
                  noticeSafe: 'Saying it calmly and reporting it with proof is the best combination. You are not alone with this.' },
                { text: 'I apologise for writing badly.',
safe: false,
hint: 'Learning at your own pace is normal. You do not have to apologise for that.',
notice: 'You do not have to apologise for learning at your own pace. Whoever mocks is the one acting wrong.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. Writing with mistakes is no reason for mockery; mocking is the real problem.' }
            ],
            regla: 'Laughing at how a person speaks or writes is bullying. Everyone learns at their own pace, and that is okay. Tell someone.'
          },
          {
            contact: 'Iker_Class',
            relacion: 'A classmate of yours',
            steps: [
              { type: 'msg', text: 'Every time you play online he writes: "You\'re terrible. Leave the game, nobody wants you here."' },
              { type: 'eleccion', options: [
                { text: 'I mute his chat in the game and tell a trusted person.', safe: true,
                  noticeSafe: 'Muting and telling is the perfect play: you stop reading the insults and a trusted person can stop them.' },
                { text: 'I insult him every time he loses.',
safe: false,
hint: 'Trading insults turns the game into a fight. Think about how to stop without joining in.',
notice: 'Trading insults turns the game into a fight. Muting and telling works better.' }
              ] },
              { type: 'msg', text: 'He writes: "If you don\'t leave the game, tomorrow I\'ll tell everyone in class."' },
              { type: 'eleccion', options: [
                { text: 'I save his message and show it to a trusted person today.', safe: true,
                  noticeSafe: 'That threat is the perfect proof for a trusted person to act. Telling today is best.' },
                { text: 'I leave the game so he says nothing.',
safe: false,
hint: 'If you obey, more threats will follow. Telling someone is what stops them.',
notice: 'If you obey a threat, more will come. Telling is what cuts them short.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. Bullying in online games is still bullying, and it can be stopped too.' }
            ],
            regla: 'Bullying in online games is still bullying. Mute the chat, save the messages and tell a trusted person.'
          }
        ]
      },

      {
        id: 'exclusion',
        title: "I'm being left out of the group",
        pictogram: '🚫',
        variantes: [
          {
            contact: 'School friends',
            relacion: 'Friends from your class',
            steps: [
              { type: 'msg', text: 'You see a message: "We made a new group without you, don\'t tell them anything."' },
              { type: 'eleccion', options: [
                { text: 'I feel bad. I tell someone I trust.', safe: true,
                  noticeSafe: 'Telling someone helps. Being left out on purpose and secretly hurts, and you deserve help.' },
                { text: 'I make a group too, to leave someone else out.', safe: false,
                  hint: 'Leaving someone else out does not fix you being left out. Look together for a fair solution.',
                  notice: "Excluding someone else doesn't fix being excluded yourself. It's better to tell a trusted person." }
              ] },
              { type: 'msg', text: 'A classmate messages you directly: "Nobody wants you in the group, better stop trying."' },
              { type: 'eleccion', options: [
                { text: 'I calmly reply that this is not okay, and I tell a trusted person.', safe: true,
                  noticeSafe: 'You can reply calmly and also tell someone. Both things help the situation get better.' },
                { text: 'I beg them to let me into the group.',
safe: false,
hint: 'Being treated well is a right. You do not have to beg for respect.',
notice: 'You do not have to beg to be treated well. Tell someone you trust.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. A trusted person can help the situation change.' }
            ],
            regla: 'Being deliberately left out of a group is also a form of bullying. Tell a trusted person.'
          },
          {
            contact: 'Birthday Group',
            relacion: 'Girls from your class',
            steps: [
              { type: 'msg', text: 'In the group they discuss a birthday: "We\'re all going on Saturday. Well, all except one… you know who. 😏"' },
              { type: 'eleccion', options: [
                { text: "It hurts. I'm going to tell someone I trust.", safe: true,
                  noticeSafe: 'Leaving you out on purpose and mocking it is not an accident: it is exclusion. Telling helps.' },
                { text: 'I ask a thousand times if I can come, please, please.',
safe: false,
hint: 'Being invited is not something you have to beg for. You can find another group where you are treated well.',
notice: 'You do not have to beg to be invited. You deserve friends who want you there.' }
              ] },
              { type: 'msg', text: 'On Saturday they post photos of the party and tag you: "Shame you didn\'t come! 😂"' },
              { type: 'eleccion', options: [
                { text: 'I save the messages and show them to a trusted person.', safe: true,
                  noticeSafe: 'Mocking on top of excluding makes it even clearer. With proof, a trusted person can act.' },
                { text: 'I reply that the party was surely super boring.',
safe: false,
hint: 'Replying with scorn stretches the fight. Telling a trusted person can really change things.',
notice: 'Replying with scorn stretches the fight. Telling a trusted person can actually change things.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. Nobody deserves to be left out for laughs. A trusted person can help.' }
            ],
            regla: 'Leaving someone out on purpose and laughing about it is bullying. Do not beg: tell someone you trust.'
          },
          {
            contact: 'Workshop mates',
            relacion: 'Colleagues from your workshop',
            steps: [
              { type: 'context', text: 'You discover there is a workshop group where they announce breaks and plans… and you were never added.' },
              { type: 'eleccion', options: [
                { text: 'I calmly ask why I am not in it, and I tell the supervisor.', safe: true,
                  noticeSafe: 'Asking calmly is fine, and the supervisor should know you are being left out of work announcements.' },
                { text: "I say nothing, maybe there is no room in the group.",
safe: false,
hint: 'There is always room for you in a group. Ask to be included in the work notices.',
notice: 'There is always room in a group. Leaving you out of work announcements is not okay.' }
              ] },
              { type: 'msg', text: 'A colleague says: "That group is just for the usual crowd, you don\'t belong there."' },
              { type: 'eleccion', options: [
                { text: 'I tell the supervisor or a trusted person. It is my work too.', safe: true,
                  noticeSafe: 'Workshop announcements belong to everyone. Excluding you on purpose is a problem the supervisor must fix.' },
                { text: 'I apologise for having asked.',
safe: false,
hint: 'Asking is not doing anything wrong. The one who excludes someone is the one acting wrongly.',
notice: 'You did nothing wrong by asking. Whoever excludes is the one acting wrong.' }
              ] },
              { type: 'accion', text: '🗣️ Tell the supervisor or a trusted person',
                confirmacion: 'Well done. Work announcements are for everyone, and you are part of the team.' }
            ],
            regla: 'Being left out of the groups where class or work news is shared is also exclusion. Tell someone.'
          },
          {
            contact: 'Game team',
            relacion: 'Schoolmates you know',
            steps: [
              { type: 'msg', text: 'Every time you join the game, they kick you out of the match: "Oops, he crashed again. 😂"' },
              { type: 'eleccion', options: [
                { text: 'I realise it is on purpose. I tell a trusted person.', safe: true,
                  noticeSafe: 'Kicking you out every time "as a joke" is exclusion on purpose. Telling is the right move.' },
                { text: 'I keep joining over and over without saying anything.',
safe: false,
hint: 'If they kick you out on purpose, staying silent will not fix it. Tell a grown-up you trust.',
notice: 'If they kick you on purpose, insisting in silence does not fix it. Tell someone.' }
              ] },
              { type: 'msg', text: 'In class they laugh: "What\'s wrong, can\'t even join a match?"' },
              { type: 'eleccion', options: [
                { text: 'I calmly reply that I know what they are doing, and I tell someone.', safe: true,
                  noticeSafe: 'Naming what they do, calmly and without fighting, takes their fun away. And telling stops it.' },
                { text: 'I swallow my anger and tell nobody.',
safe: false,
hint: 'Holding it in silence does not make it stop. You deserve to play like everyone else.',
notice: 'Holding it in silence does not make it stop. You deserve to play like everyone else.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. Kicking you out of the game on purpose again and again is not a joke.' }
            ],
            regla: 'Always kicking you out of the game "as a joke" is exclusion on purpose. It is not on you: tell a trusted person.'
          }
        ]
      },

      {
        id: 'rumores',
        title: 'People are spreading lies about me',
        pictogram: '🗯️',
        variantes: [
          {
            contact: 'Class group',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'msg', text: 'A classmate writes: "I heard they did something awful 😱. Should I tell everyone?"' },
              { type: 'msg', text: 'Several classmates reply: "Tell us! Tell us! 👀"' },
              { type: 'eleccion', options: [
                { text: "I calmly write that it isn't true, and I tell a trusted person.", safe: true,
                  noticeSafe: "It's okay to calmly set the record straight. And telling a trusted person helps it stop." },
                { text: 'I start spreading lies about her too.', safe: false,
                  hint: 'Spreading lies about someone else hurts them. Look for a way out that does not cause more harm.',
                  notice: "Spreading lies about someone else doesn't fix anything, and causes more harm. It's better to tell a trusted person." }
              ] },
              { type: 'context', text: 'The rumor keeps spreading and some classmates give you strange looks.' },
              { type: 'eleccion', options: [
                { text: 'I tell a trusted person so they can help me.', safe: true,
                  noticeSafe: 'A rumor that keeps spreading needs a trusted person\'s help to stop it properly.' },
                { text: "I stop going to class so I don't see them.", safe: false,
                  hint: 'Avoiding class solves nothing. Tell someone you trust what is going on.',
                  notice: "Avoiding class doesn't solve the real problem. A trusted person can help the rumor stop." }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. A trusted person can help set the record straight and stop the rumors.' }
            ],
            regla: 'False rumors hurt too. It is not your fault that people spread them. Tell a trusted person.'
          },
          {
            contact: 'Class group',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'msg', text: 'Someone writes in the group: "Guys, do you know who has a crush on someone in class? 👀 I\'m going to say it so everyone can laugh! 😂"' },
              { type: 'eleccion', options: [
                { text: 'I write that this is private, and I tell a trusted person.', safe: true,
                  noticeSafe: 'Your feelings are yours. Airing them for laughs is a form of bullying.' },
                { text: "I say who someone else has a crush on, to move the spotlight.",
safe: false,
hint: 'Passing the spotlight to someone else hurts that person in the same way. Think about how they would feel.',
notice: 'Moving the spotlight hurts that person the same way. Better tell a trusted person.' }
              ] },
              { type: 'context', text: 'They start writing your name with hearts and laughter all over the group.' },
              { type: 'eleccion', options: [
                { text: "I don't react to the laughter and I report it with screenshots.", safe: true,
                  noticeSafe: 'Without your reaction, the "fun" runs out sooner. And screenshots help the trusted person act.' },
                { text: 'I leave the class group forever without telling anyone.',
safe: false,
hint: 'Leaving without telling anyone keeps you outside your group while the problem goes on. Talk to someone you trust first.',
notice: 'Leaving without telling puts you out of your own group and the problem continues. Telling can stop it.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. Laughing at someone\'s feelings is never okay.' }
            ],
            regla: 'Your feelings are private. Airing them in a group for laughs is bullying. Tell a trusted person.'
          },
          {
            contact: 'Former friend',
            relacion: 'A friend from your class',
            steps: [
              { type: 'context', text: 'You told a friend a secret. Today you see he shared it in the big group, with laughter.' },
              { type: 'eleccion', options: [
                { text: 'I calmly tell him that hurt me, and I tell a trusted person.', safe: true,
                  noticeSafe: 'Saying how you feel is right, and a trusted person can help stop the secret from spreading.' },
                { text: 'I share an even worse secret of his.',
safe: false,
hint: 'Betraying his secret would make you like the person who hurt you. If you are worried, tell a trusted adult.',
notice: 'Betraying his secret turns you into the very thing that hurt you. Do not enter that wheel.' }
              ] },
              { type: 'msg', text: 'He writes: "It was just a joke, don\'t be mad. Don\'t tell anyone, okay?"' },
              { type: 'eleccion', options: [
                { text: 'I tell anyway. Asking for silence after causing harm does not count.', safe: true,
                  noticeSafe: 'Exactly: whoever causes harm and asks for silence knows they did wrong. Telling is right.' },
                { text: "Okay, I won't tell anyone so he doesn't get angry.",
safe: false,
hint: 'Protecting the person who hurt you does not protect you. Think about your own safety first.',
notice: 'Protecting the person who hurt you does not protect you. Tell a trusted person.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: "Well done. Sharing someone's secret for laughs is not a joke." }
            ],
            regla: "Sharing another person's secret for laughs is a betrayal, not a joke. If it happens to you, tell a trusted person."
          },
          {
            contact: 'Group 6A',
            relacion: 'Students from another class',
            steps: [
              { type: 'msg', text: 'In a group they write: "He\'s the one who broke the gym window 🪟. Tomorrow we\'re telling the teacher."' },
              { type: 'context', text: 'You were not even there that day.' },
              { type: 'eleccion', options: [
                { text: 'I get ahead of it: I tell a trusted person first, with the truth.', safe: true,
                  noticeSafe: 'Getting ahead with the truth is the best defence against a false accusation.' },
                { text: 'I wait and hope they forget.',
safe: false,
hint: 'Waiting lets the lie grow. Telling the truth yourself first can protect you.',
notice: 'Waiting lets the lie grow. Telling the truth first protects you.' }
              ] },
              { type: 'msg', text: 'They message you: "If you say it wasn\'t you, it will be worse."' },
              { type: 'eleccion', options: [
                { text: 'I save that message: it proves they want to frame me. Telling now.', safe: true,
                  noticeSafe: 'That message exposes the trap. With it, the trusted person will see clearly what is going on.' },
                { text: 'I stay quiet and accept the blame so they leave me alone.',
safe: false,
hint: 'Accepting blame that is not yours does not bring peace, and they will ask for more. Tell what really happened.',
notice: 'Accepting blame that is not yours will not bring peace: they will ask for more. The truth protects you.' }
              ] },
              { type: 'accion', text: '🗣️ Tell the truth to a trusted person right now',
                confirmacion: 'Well done. You told the truth first and the saved message proved everything.' }
            ],
            regla: 'If you are accused of something you did not do, do not wait: tell a trusted person the truth first and save the messages.'
          }
        ]
      },

      {
        id: 'foto',
        title: "They're laughing at a photo of me",
        pictogram: '📸',
        variantes: [
          {
            contact: 'Class group',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'msg', text: 'Someone shares an unflattering photo of you and writes: "Look at this face 😂😂"' },
              { type: 'context', text: 'Several classmates add laughing emojis.' },
              { type: 'eleccion', options: [
                { text: 'I ask them to delete it, and I tell a trusted person.', safe: true,
                  noticeSafe: "You can ask them to delete it and also tell a trusted person. Laughing at a photo of you like that isn't okay." },
                { text: 'I share a photo of them to laugh too.', safe: false,
                  hint: 'Doing the same thing multiplies the harm. Look for a way to stop it that does not hurt you.',
                  notice: "Doing the same thing doesn't fix anything and causes more harm. It's better to tell a trusted person." }
              ] },
              { type: 'context', text: 'The photo keeps getting shared with more people.' },
              { type: 'eleccion', options: [
                { text: 'I save the message and show it to a trusted person.', safe: true,
                  noticeSafe: 'Saving what happened helps the trusted person act on it better.' },
                { text: 'I delete my account so they can\'t find me.',
safe: false,
hint: 'You do not have to disappear. A trusted person can help get the photo taken down.',
notice: 'You do not have to disappear. A trusted person can help get the photo taken down and stop the mocking.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. A trusted person can help get the photo removed and talk to whoever shared it.' }
            ],
            regla: "Sharing a photo of you to laugh at you is not okay, even if they call it a joke. Tell a trusted person."
          },
          {
            contact: 'Lunchroom group',
            relacion: 'Schoolmates of yours',
            steps: [
              { type: 'context', text: 'Someone took a photo of you in the lunchroom without you noticing, eating with your mouth full.' },
              { type: 'msg', text: 'They sent it to the group: "Look how hungry he was. 😂"' },
              { type: 'eleccion', options: [
                { text: "I write that I didn't give permission for that photo, and I tell someone.", safe: true,
                  noticeSafe: 'Taking photos of you without permission is already wrong; sharing them for laughs, much worse. Telling is right.' },
                { text: 'I take photos of them eating, see how they like it.',
safe: false,
hint: 'Doing the same multiplies the problem. Asking them to delete it and telling someone is the better way.',
notice: 'Doing the same multiplies the problem. Better ask them to delete it and tell someone.' }
              ] },
              { type: 'context', text: 'Someone turns it into a meme and sends it again.' },
              { type: 'eleccion', options: [
                { text: 'I save the meme as proof and show a trusted person today.', safe: true,
                  noticeSafe: 'Every re-send is one more proof. A trusted person can get it all deleted and talk to whoever did it.' },
                { text: 'I privately ask each person to delete it, telling nobody else.',
safe: false,
hint: 'Asking each one alone is exhausting. Ask a grown-up to help you handle it.',
notice: 'Asking each one alone is exhausting and rarely works. A trusted person has more power to stop it.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. Nobody may photograph you without permission and share it for laughs.' }
            ],
            regla: 'Nobody may take photos of you without permission or share them to mock you. Save the proof and tell someone.'
          },
          {
            contact: 'Class group',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'context', text: 'They made a sticker with your face and use it in the group to mock you every day.' },
              { type: 'eleccion', options: [
                { text: 'I ask them to stop using it, and I tell a trusted person.', safe: true,
                  noticeSafe: 'A montage of your face made for mocking is bullying, even if it seems like "just a sticker". Telling helps.' },
                { text: 'I make stickers of them to get my own back.',
safe: false,
hint: 'Answering with more edited pictures stretches the mocking for everyone. Tell a trusted adult.',
notice: 'Answering with more montages stretches the mocking for everyone. Better tell a trusted person.' }
              ] },
              { type: 'msg', text: 'They say: "It\'s a tribute, don\'t you find it funny? You have no sense of humour."' },
              { type: 'eleccion', options: [
                { text: "I calmly say: if it isn't funny to me, it isn't a joke. And I tell someone.", safe: true,
                  noticeSafe: 'Exactly: jokes are funny to EVERYONE, including you. Otherwise it is mockery, and you report it.' },
                { text: 'Maybe they are right and I have no humour…',
safe: false,
hint: 'They laugh AT you, not WITH you. Noticing that difference matters.',
notice: 'It is not a lack of humour: they laugh AT you, not WITH you. That difference is everything.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. A joke that is not funny to everyone is not a joke.' }
            ],
            regla: 'If a "joke" with your image is not funny to you, it is not a joke: it is mockery. Tell a trusted person.'
          },
          {
            contact: 'Classmate',
            relacion: 'A classmate of yours',
            steps: [
              { type: 'msg', text: 'He sends you an embarrassing photo of another classmate: "Send it to the big group, it\'s brilliant! 😂"' },
              { type: 'eleccion', options: [
                { text: "I don't forward it. Forwarding mockery is bullying too.", safe: true,
                  noticeSafe: 'Exactly: whoever forwards mockery becomes part of the bullying. Stopping it in your hands protects her.' },
                { text: 'I forward it, everyone has it already anyway.',
safe: false,
hint: 'Saying everyone has it already is the usual excuse. Check whether it is true before giving in.',
notice: '"Everyone has it already" is the usual excuse. Every forward causes more harm.' }
              ] },
              { type: 'msg', text: 'He insists: "Have you sent it yet? Don\'t be boring."' },
              { type: 'eleccion', options: [
                { text: 'I say no, warn my classmate and tell a trusted person.', safe: true,
                  noticeSafe: 'Warning the person affected and a trusted person is real protection. "Boring" is a tiny price.' },
                { text: 'I send it so he stops insisting.',
safe: false,
hint: 'Giving in to pressure hurts another person. Saying no helps them too.',
notice: 'Giving in to insistence hurts another person. Saying no already helps her.' }
              ] },
              { type: 'accion', text: '🗣️ Warn my classmate and tell someone',
                confirmacion: 'Very well done. You cut the chain and protected your classmate.' }
            ],
            regla: 'Never forward photos that mock someone: forwarding is bullying too. Warn the person and tell a trusted person.'
          },
          {
            contact: 'School group',
            relacion: 'Schoolmates of yours',
            steps: [
              { type: 'msg', text: '"Send us a photo of yourself making silly faces 📸, it\'s for a group meme. Everyone has done it."' },
              { type: 'eleccion', options: [
                { text: "I don't send photos for memes. You can never take them back.", safe: true,
                  noticeSafe: 'A "funny" photo of you can end up where you least imagine. Once sent, you no longer control it.' },
                { text: "If everyone has done it, I'll send one too.",
safe: false,
hint: 'Everyone doing it is rarely true. Even if it were, your photo is still yours.',
notice: '"Everyone has done it" is almost never true, and even if it were: your photo is yours. Do not send it.' }
              ] },
              { type: 'msg', text: '"Come on, don\'t be boring. It\'s just for a laugh."' },
              { type: 'eleccion', options: [
                { text: 'They can laugh at something else. My face is not a meme.', safe: true,
                  noticeSafe: 'Well said. You can laugh WITH them without giving away your image forever.' },
                { text: 'Fine, one silly one and that is it.',
safe: false,
hint: 'That one silly thing can come back years later. Think before you do it.',
notice: 'That "one silly one" can reappear years later. Sent photos can never truly be deleted.' }
              ] },
              { type: 'accion', text: '🚫 Not send the photo and tell someone if they insist',
                confirmacion: 'Well done. Your image is yours, and you do not have to give it away to be liked.' }
            ],
            regla: 'Do not send photos of yourself "for memes": once sent you no longer control them. If they insist, tell a trusted person.'
          }
        ]
      },

      {
        id: 'amenaza',
        title: "I'm being threatened in a chat",
        pictogram: '😨',
        variantes: [
          {
            contact: 'Classmate',
            relacion: 'A classmate of yours',
            steps: [
              { type: 'msg', text: '"Tomorrow at break you\'ll see what\'s coming to you 😠."' },
              { type: 'eleccion', options: [
                { text: 'I tell a trusted person right away.', safe: true,
                  noticeSafe: 'A threat should always be reported right away to a trusted person.' },
                { text: 'I threaten them back.',
safe: false,
hint: 'Threatening them back can make things worse. Tell a trusted person right now.',
notice: 'Threatening them back can make things worse. Tell a trusted person right now.' }
              ] },
              { type: 'msg', text: '"And don\'t you dare tell anyone."' },
              { type: 'eleccion', options: [
                { text: 'I tell a trusted person anyway. That is the most important thing.', safe: true,
                  noticeSafe: 'Being asked to keep it secret is another sign you should tell someone. A trusted person can protect you.' },
                { text: "I don't tell anyone, just like they said.", safe: false,
                  hint: 'If someone asks you to keep something that scares you secret, always tell a trusted person.',
                  notice: "When someone asks you to keep something scary secret, you should always tell a trusted person." }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person right now',
                confirmacion: 'Well done. Telling a trusted person right away about a threat is the most important and the bravest thing to do.' }
            ],
            regla: "If someone threatens you, tell a trusted person right away, even if they ask you not to. If you have no one to tell, you can also report it at school or to the police."
          },
          {
            contact: 'Classmate',
            relacion: 'A classmate of yours',
            steps: [
              { type: 'msg', text: '"Send me your finished homework every day. If not, you know what will happen to you."' },
              { type: 'eleccion', options: [
                { text: "I don't send it and I tell a trusted person today.", safe: true,
                  noticeSafe: 'Forcing you with threats to do their work is abuse. Telling right away stops it.' },
                { text: "I send it, so he leaves me alone.",
safe: false,
hint: 'If you give in today, tomorrow brings more demands. Threats only stop when a trusted person knows about them.',
notice: 'If you give in today, tomorrow he will ask for more. Threats only stop when a trusted person knows.' }
              ] },
              { type: 'msg', text: '"And quick, I need it before six."' },
              { type: 'eleccion', options: [
                { text: 'I save his messages as proof and show them to a trusted person.', safe: true,
                  noticeSafe: 'His own messages are the best proof. With them, the trusted person can act right away.' },
                { text: 'I delete them to forget about it.',
safe: false,
hint: 'If you delete them, it will be your word against theirs. Keep them and show a trusted person.',
notice: 'If you delete them, it will be your word against his. Save them and tell someone.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. Nobody can force you to do their work with threats.' }
            ],
            regla: "Forcing you with threats to do someone else's homework is abuse. Don't give in: save the messages and tell today. If you have no one to tell, you can also report it at school."
          },
          {
            contact: 'Boy from another class',
            relacion: 'A boy from another class',
            steps: [
              { type: 'msg', text: '"Tomorrow you bring me your break money. If not, I\'ll be waiting for you outside."' },
              { type: 'eleccion', options: [
                { text: "I don't give him anything and I tell a trusted person today.", safe: true,
                  noticeSafe: 'Demanding money with threats is very serious. Telling today is how you stay protected tomorrow.' },
                { text: 'I bring him the money to avoid trouble.',
safe: false,
hint: 'If you pay once, they will ask again and again. Real protection is telling a trusted person.',
notice: 'If you pay once, he will ask forever. Real protection is a trusted person knowing about it.' }
              ] },
              { type: 'msg', text: '"Don\'t even think of telling a teacher. I\'ll be watching you."' },
              { type: 'eleccion', options: [
                { text: 'That is exactly why I am telling now: a teacher and a trusted person.', safe: true,
                  noticeSafe: 'The more he insists on silence, the clearer it is that telling stops him. Well spotted.' },
                { text: "I'd better keep quiet, I don't want him watching me.",
safe: false,
hint: 'Silence leaves you alone with the fear. Telling a trusted person takes some of that weight off.',
notice: 'Silence leaves you alone with the fear. Telling puts the trusted people on your side, which is where they belong.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a teacher and a trusted person today',
                confirmacion: 'Well done. Demanding money with threats is one of the most important things to report right away.' }
            ],
            regla: 'If someone demands money with threats, do not pay: tell a teacher and a trusted person today.'
          },
          {
            contact: 'Class group',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'msg', text: 'You saw some classmates picking on another student. Now they message you: "If you tell what you saw, you\'ll be next."' },
              { type: 'eleccion', options: [
                { text: 'I tell a trusted person anyway: for him and for me.', safe: true,
                  noticeSafe: 'Telling protects you both. Trusted people know how to handle it without pointing at you.' },
                { text: "I keep quiet, I don't want to be next.",
safe: false,
hint: 'Silence is exactly what they need to carry on. Talking to a trusted person can stop it.',
notice: 'Silence is exactly what they need to continue. Telling a trusted person protects you and your classmate.' }
              ] },
              { type: 'msg', text: '"Understood? Not a word."' },
              { type: 'eleccion', options: [
                { text: 'I save the message and go talk to a trusted person now.', safe: true,
                  noticeSafe: 'That written threat is the proof that undoes everything. Now it is the trusted people\' job, not yours.' },
                { text: 'I reply "understood" and swallow it all.',
safe: false,
hint: 'You do not have to put up with this. There are people whose job is to help with exactly this.',
notice: 'You do not have to swallow anything. There are trusted people whose exact job is to help with this.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person everything',
                confirmacion: 'Very brave. Telling what you saw protects your classmate and you too.' }
            ],
            regla: 'If you are threatened into silence about what you saw, tell anyway: silence only protects the bully.'
          }
        ]
      },

      {
        id: 'testigo',
        title: "I'm asked to pick on someone else",
        pictogram: '👀',
        variantes: [
          {
            contact: 'Class group',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'msg', text: 'A classmate writes in the group: "Let\'s all pick on him 😈. Write something mean."' },
              { type: 'eleccion', options: [
                { text: "I don't join in, and I tell a trusted person.", safe: true,
                  noticeSafe: 'Not joining in and telling someone helps protect your classmate. That is being a good friend.' },
                { text: 'I write something mean too, so I don\'t look bad to the group.',
safe: false,
hint: 'Joining in to avoid looking bad still hurts another person. You can say no and step away.',
notice: 'Joining in so you don\'t look bad still hurts another person. Better not to join in, and tell someone.' }
              ] },
              { type: 'context', text: 'Several classmates have already written mean things and expect you to as well.' },
              { type: 'eleccion', options: [
                { text: "I message him privately to say he's not alone, and I tell a trusted person.", safe: true,
                  noticeSafe: 'Supporting someone who is struggling, and telling a trusted person, is the best way to help.' },
                { text: 'I go along with the group so they don\'t turn on me.',
safe: false,
hint: 'Going along with it hurts another person. You can choose not to join in.',
notice: 'Going along with it still hurts another person. You can choose not to join in, and tell a trusted person.' }
              ] },
              { type: 'accion', text: '🗣️ Tell a trusted person',
                confirmacion: 'Well done. Telling someone helps protect your classmate, and you too.' }
            ],
            regla: "If you see someone being bullied, don't join in. Telling a trusted person helps protect that person."
          },
          {
            contact: 'Class group',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'msg', text: 'The group is laughing at a girl with cruel messages. They write to you: "You too, at least add a laughing emoji."' },
              { type: 'eleccion', options: [
                { text: "I add nothing. A laughing emoji hurts too.", safe: true,
                  noticeSafe: 'Exactly: every laughing emoji tells her the whole group is against her. Not joining already helps her.' },
                { text: "I add the emoji, it's only an emoji.",
safe: false,
hint: 'For the person suffering, every laugh counts, even an emoji. Think how they feel.',
notice: 'For the person suffering, every laugh counts, even an emoji. There is no "small" mockery.' }
              ] },
              { type: 'msg', text: 'The girl leaves the group. Someone writes: "There goes the crybaby."' },
              { type: 'eleccion', options: [
                { text: 'I message her privately to support her, and I tell a trusted person.', safe: true,
                  noticeSafe: 'Your private message may be the most important thing she receives today. And telling makes it stop.' },
                { text: "I do nothing, she'll get over it.",
safe: false,
hint: 'She will not get over it on her own. A message from you and telling a trusted person can change a lot.',
notice: 'She may not get over it alone. A message from you and an informed trusted person change a lot.' }
              ] },
              { type: 'accion', text: '🗣️ Support her and tell a trusted person',
                confirmacion: 'Well done. Supporting the person suffering and alerting a trusted person is exactly right.' }
            ],
            regla: 'A laughing emoji on mockery is joining in too. Support the person privately and tell a trusted person.'
          },
          {
            contact: 'Your best friend',
            relacion: 'Your best friend',
            steps: [
              { type: 'msg', text: 'Your best friend writes: "Some kids from class pick on me every day. Don\'t tell anyone, I\'m embarrassed."' },
              { type: 'eleccion', options: [
                { text: "I tell him that reporting isn't weakness, and I'll go with him to do it.", safe: true,
                  noticeSafe: 'Going with him to tell is the best help. Bullying is not fixed in secret.' },
                { text: 'I promise to keep the secret forever.',
safe: false,
hint: 'This secret hurts him every day. Really helping him means a trusted person knows about it.',
notice: 'This secret hurts him every single day. Really helping means a trusted person finding out.' }
              ] },
              { type: 'msg', text: 'He replies: "What if they find out I told and it gets worse?"' },
              { type: 'eleccion', options: [
                { text: 'I explain that trusted people know how to protect him, and he is not alone.', safe: true,
                  noticeSafe: 'That is right: trusted people know how to act without exposing him. And if he cannot, you can tell for him.' },
                { text: 'I agree with him and we let it be.',
safe: false,
hint: 'Letting it be means he keeps suffering every day. Look for help for him.',
notice: 'Letting it be means he keeps suffering every day. Telling is the way out, not the danger.' }
              ] },
              { type: 'accion', text: '🗣️ Go with him to tell a trusted person',
                confirmacion: 'You are a true friend. Telling together is much easier than suffering alone.' }
            ],
            regla: 'If a friend tells you they are being bullied and asks for secrecy, helping means going with them to tell. That secret must not be kept.'
          },
          {
            contact: 'Class group',
            relacion: 'Classmates from your class',
            steps: [
              { type: 'msg', text: 'A poll arrives in the group: "Vote: who is the ugliest in class? 😂"' },
              { type: 'eleccion', options: [
                { text: "I don't vote and I say that poll isn't funny.", safe: true,
                  noticeSafe: 'Those polls always end with someone feeling awful. Not voting and saying so stops it in time.' },
                { text: "I vote for someone I don't like, it's just a poll.",
safe: false,
hint: 'This is not just a poll: someone will read that their class voted them the worst. Ask for it to be taken down.',
notice: 'It is not "just a poll": someone will read that their class voted them the ugliest. That leaves a mark.' }
              ] },
              { type: 'msg', text: 'The votes keep coming and there is already a "winner" being pointed at.' },
              { type: 'eleccion', options: [
                { text: 'I alert a trusted person before the result causes more harm.', safe: true,
                  noticeSafe: 'Alerting quickly can cut the poll before the "winner" sees it. That is protecting someone.' },
                { text: 'I wait to see how it ends.',
safe: false,
hint: 'Every hour that passes, more people vote and more harm is done. Ask for it to be removed as soon as possible.',
notice: 'Every hour that passes, more people vote and more harm is done. Alerting early cuts it short.' }
              ] },
              { type: 'accion', text: '🗣️ Alert a trusted person',
                confirmacion: 'Well done. You cut a group mockery short before it caused more harm.' }
            ],
            regla: 'Polls made to mock ("the ugliest", "the dumbest") are group bullying. Do not vote and alert a trusted person.'
          }
        ]
      }
    ],

    rules: [
      { pictogram: '😞', text: "If someone insults you many times in a chat, it's not a joke: it's bullying. Tell a trusted person." },
      { pictogram: '🚫', text: 'Being deliberately left out of a group is also bullying. Tell a trusted person.' },
      { pictogram: '🗯️', text: 'False rumors hurt too. It is not your fault. Tell a trusted person.' },
      { pictogram: '📸', text: "Sharing a photo of you to laugh at you is not okay, even if they call it a joke. Forwarding mockery is bullying too." },
      { pictogram: '😨', text: 'If someone threatens you, tell a trusted person right away, even if they ask you not to.' },
      { pictogram: '👀', text: "If you see someone being bullied, don't join in. Telling someone helps protect that person." },
      { pictogram: '🛡️', text: 'If a chat makes you feel bad: stop, save the messages and tell a trusted person. Asking for help is always okay.' }
    ]
  }
};
