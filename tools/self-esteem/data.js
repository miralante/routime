/* ============================================================
   Data: This Is Me (self-esteem, self-acceptance, response to
   people who exclude, mock or compare).
   Format: DATA.es / DATA.en, each with:
   { porRonda, levels: [{ id, name, description, stars,
     items: [{ pictogram, situation, options: string[3], correct }] }] }
   Progression (rule 13, one change per level): the task never
   changes (choose the response that reflects healthy self-esteem);
   only the social difficulty of the situation escalates. Level 1
   is your own mistakes and strengths/weaknesses. Level 2 is a
   difference observed in someone else. Level 3 is an insensitive
   person who insults, mocks or excludes. Level 4 is subtler
   pressure: comparison and the wish for recognition.
   Per accessibility.md §2 the UI must never label the reader with clinical
   terms such as "disability". Level 2 and Level 3 situations are
   framed in everyday life so the reader can practise the same
   healthy self-esteem without being put in a clinical box.
   To extend: add items to the matching level's array, in both
   languages. app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    perRound: 6,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Me acepto como soy',
        stars: 1,
        items: [
          { pictogram: '🎨', situation: 'Dibujas fatal, pero cantas muy bien.', options: ['Cada persona es buena en cosas distintas', 'Eso significa que no sirves para nada', 'Dejas de intentar cosas nuevas'], correct: 0 },
          { pictogram: '🧮', situation: 'Te cuesta hacer cuentas, pero se te da genial ayudar a los demás.', options: ['Tienes tus propias fortalezas', 'Eres tonto/a por no saber cuentas', 'Te escondes para que nadie te vea'], correct: 0 },
          { pictogram: '🏃', situation: 'Corres más despacio que tus amigos en la carrera.', options: ['Vas a tu ritmo y eso está bien', 'Dejas de correr para siempre', 'Te enfadas con quien llega antes'], correct: 0 },
          { pictogram: '👏', situation: 'Un profesor te felicita por tu dibujo.', options: ['Le das las gracias y te alegras', 'Dices que seguro que está mal', 'Le dices que no te importa'], correct: 0 },
          { pictogram: '✏️', situation: 'Te equivocas al escribir una palabra difícil.', options: ['Piensas que equivocarse es parte de aprender', 'Piensas que eres tonto/a por fallar', 'Rompes el papel y lo dejas'], correct: 0 },
          { pictogram: '🎵', situation: 'No sabes tocar ningún instrumento, pero cocinas muy bien.', options: ['Cada persona destaca en algo distinto', 'Te sientes menos que los demás', 'Dices que la música no sirve para nada'], correct: 0 },
          { pictogram: '🧩', situation: 'Tardas más que otros en montar un puzle.', options: ['Terminarlo a tu ritmo también cuenta', 'Dejas el puzle a medias, enfadado/a', 'Piensas que nunca haces nada bien'], correct: 0 },
          { pictogram: '🌟', situation: 'Hoy no te ha salido bien algo que intentabas.', options: ['Recuerdas otras cosas que sí te salen bien', 'Piensas que no vales para nada', 'Decides no volver a intentarlo nunca'], correct: 0 },
          { pictogram: '⚽', situation: 'Se te da fatal el fútbol, pero bailas genial.', options: ['Cada persona tiene su punto fuerte', 'Piensas que no vales para el deporte', 'Dejas de jugar con tus amigos para siempre'], correct: 0 },
          { pictogram: '🧵', situation: 'No sabes coser un botón, pero se te da genial arreglar cosas con las manos.', options: ['Sabes que nadie es bueno en todo', 'Piensas que eres un desastre', 'Te enfadas contigo mismo/a'], correct: 0 },
          { pictogram: '📐', situation: 'Te cuesta mucho la geometría, pero escribes historias preciosas.', options: ['Valoras lo que sí se te da bien', 'Piensas que no sirves para estudiar', 'Dejas de intentarlo en todas las asignaturas'], correct: 0 },
          { pictogram: '🎤', situation: 'Cantas fatal, pero cuentas los mejores chistes de tu grupo.', options: ['Cada persona destaca en algo diferente', 'Dejas de hablar en el grupo por vergüenza', 'Piensas que no vales para hacer reír a nadie'], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Cada persona es diferente',
        stars: 2,
        items: [
          { pictogram: '🦽', situation: 'Un compañero del barrio se mueve en silla de ruedas y no puede subir unos escalones.', options: ['Buscáis juntos un camino sin escalones', 'Le dices que no puede venir con vosotros', 'Os reís de cómo se mueve'], correct: 0 },
          { pictogram: '👂', situation: 'Una amiga te pide que le hables más despacio para entenderte mejor.', options: ['Le hablas más despacio sin problema', 'Dejas de hablar con ella', 'Te enfadas porque tarda en entender'], correct: 0 },
          { pictogram: '📖', situation: 'A un compañero le cuesta leer y necesita más tiempo en el examen.', options: ['Es normal, cada persona aprende a su ritmo', 'Piensas que es menos inteligente', 'Le dices que se dé prisa'], correct: 0 },
          { pictogram: '🗣️', situation: 'Alguien habla de forma distinta y cuesta un poco entenderle al principio.', options: ['Escuchas con paciencia y le entiendes bien', 'Te ríes de cómo habla', 'Dejas de escucharle'], correct: 0 },
          { pictogram: '🧠', situation: 'Hay una tarea nueva que te cuesta mucho y necesitas que te la expliquen otra vez.', options: ['Pedir que te la expliquen otra vez está bien', 'Piensas que eso te hace menos que los demás', 'Te escondes para que nadie te vea'], correct: 0 },
          { pictogram: '🚸', situation: 'Un niño se queda mirando fijamente a un compañero que viste de forma muy distinta.', options: ['Le explicas con calma que todos somos distintos', 'Te ríes también del compañero', 'Apartas la mirada y no dices nada'], correct: 0 },
          { pictogram: '🖊️', situation: 'Necesitas gafas para leer la pizarra desde tu sitio.', options: ['Usar las gafas que necesitas está bien', 'Te avergüenzas de ponértelas', 'Finges que no las necesitas'], correct: 0 },
          { pictogram: '🤝', situation: 'Un compañero al que no conocéis bien quiere jugar con vosotros al mismo juego.', options: ['Le explicáis las reglas y jugáis juntos', 'Le decís que ese juego no es para él', 'Os vais a jugar a otro sitio'], correct: 0 },
          { pictogram: '🍽️', situation: 'Un compañero no puede comer algunos alimentos y pide un menú distinto.', options: ['Es normal, cada persona tiene sus necesidades', 'Te burlas de lo que come', 'Le dices que coma lo mismo que todos'], correct: 0 },
          { pictogram: '🌍', situation: 'Un compañero nuevo habla otro idioma y todavía no entiende bien el tuyo.', options: ['Le ayudas con paciencia a entenderte', 'Te ríes de cómo habla', 'Dejas de hablar con él'], correct: 0 },
          { pictogram: '🎧', situation: 'A un compañero le molestan mucho los ruidos fuertes y se tapa los oídos.', options: ['Respetas lo que necesita sin hacer burla', 'Le dices que exagera', 'Haces ruido a propósito para molestarle'], correct: 0 },
          { pictogram: '🧑‍🦰', situation: 'Un compañero tiene una manera de vestir muy distinta a la de los demás.', options: ['Piensas que cada persona puede vestir como quiera', 'Te ríes de su ropa', 'Le dices que se vista como los demás'], correct: 0 }
        ]
      },
      {
        id: 3,
        name: 'Nivel 3',
        description: 'Gente que no sabe aceptar a los demás',
        stars: 3,
        items: [
          { pictogram: '😠', situation: "Un compañero te llama 'tonto/a' porque te has equivocado.", options: ['Sabes que equivocarte no te hace tonto/a', 'Piensas que tiene razón', 'Le insultas también más fuerte'], correct: 0 },
          { pictogram: '🚫', situation: 'Un grupo no te deja jugar porque haces las cosas de forma distinta.', options: ['Buscas otro grupo o se lo cuentas a una persona de confianza y pides ayuda', 'Piensas que no vales para jugar con nadie', 'Te enfadas y empujas a alguien'], correct: 0 },
          { pictogram: '😏', situation: 'Alguien se ríe de ti porque necesitas ayuda para algo.', options: ['Sabes que pedir ayuda no es motivo de burla', 'Dejas de pedir ayuda aunque la necesites', 'Te ríes tú también de esa persona'], correct: 0 },
          { pictogram: '🗯️', situation: "Un compañero repite varias veces que 'no sirves para nada'.", options: ['Sabes que eso no es verdad y se lo cuentas a una persona de confianza y pides ayuda', 'Empiezas a creer que es verdad', 'Le gritas delante de todos'], correct: 0 },
          { pictogram: '🙅', situation: 'Te excluyen de un grupo de trabajo porque dicen que eres muy diferente.', options: ['Pides ayuda a una persona de confianza', 'Piensas que es normal que te excluyan', 'Dejas de ir a clase'], correct: 0 },
          { pictogram: '🤳', situation: 'Alguien hace una broma sobre cómo hablas o te mueves.', options: ['Sabes que esa broma no dice nada de tu valor', 'Te sientes avergonzado/a para siempre', 'Le devuelves la broma con un insulto'], correct: 0 },
          { pictogram: '📣', situation: "Un compañero dice delante de todos que eres 'diferente' para burlarse.", options: ['Sabes que ser diferente no es malo', 'Te escondes en el recreo a partir de ahora', 'Le insultas para defenderte'], correct: 0 },
          { pictogram: '🧍', situation: 'Nadie te elige para el equipo por ser más lento/a.', options: ['Se lo cuentas a una persona de confianza, pides ayuda y sigues participando', 'Piensas que nunca vas a valer para nada', 'Dejas de intentarlo en cualquier equipo'], correct: 0 },
          { pictogram: '🚷', situation: 'Un grupo se aleja de ti cada vez que te acercas, sin explicar por qué.', options: ['Se lo cuento a una persona de confianza, pido ayuda y busco otro grupo', 'Pienso que hago algo mal siempre', 'Dejo de acercarme a nadie nunca más'], correct: 0 },
          { pictogram: '📵', situation: 'Alguien te pone motes feos delante de otras personas.', options: ['Sé que un mote feo no dice quién soy', 'Empiezo a creer que es verdad', 'Le pongo un mote feo también'], correct: 0 },
          { pictogram: '🖍️', situation: 'Se ríen de tu forma de dibujar o de hacer algo a tu manera.', options: ['Sé que hacerlo a mi manera también vale', 'Dejo de dibujar para siempre', 'Rompo el dibujo de quien se ríe'], correct: 0 },
          { pictogram: '🎒', situation: 'Un compañero esconde tus cosas para reírse de ti.', options: ['Se lo cuento a una persona de confianza y pido ayuda', 'Pienso que me lo merezco', 'Escondo también las cosas de otros'], correct: 0 }
        ]
      },
      {
        id: 4,
        name: 'Nivel 4',
        description: 'Sigo mi propio camino',
        stars: 4,
        items: [
          { pictogram: '🏆', situation: 'Terminas una tarea difícil pero nadie te felicita por ello.', options: ['Te sientes orgulloso/a de tu propio esfuerzo', 'Piensas que no ha servido de nada', 'Dejas de esforzarte la próxima vez'], correct: 0 },
          { pictogram: '👀', situation: 'Un familiar compara tus notas con las de otro niño.', options: ['Sabes que tu camino no tiene que ser igual al de otros', 'Piensas que vales menos que el otro niño', 'Te enfadas con el otro niño'], correct: 0 },
          { pictogram: '🎯', situation: 'Eliges una afición que a tu familia no le entusiasma.', options: ['Sigues con lo que a ti te gusta de verdad', 'Dejas esa afición para que estén contentos', 'Te escondes para practicarla a solas'], correct: 0 },
          { pictogram: '📱', situation: "En redes ves que otros reciben muchos más 'me gusta' que tú.", options: ['Sabes que tu valor no depende de eso', 'Piensas que eso significa que no vales', 'Dejas de publicar nada nunca más'], correct: 0 },
          { pictogram: '🐢', situation: 'Avanzas más despacio que otros en un curso o taller.', options: ['Sigues a tu ritmo, sin compararte', 'Piensas que deberías dejarlo por ir lento/a', 'Te enfadas con quien va más rápido'], correct: 0 },
          { pictogram: '🎨', situation: 'Haces algo de una forma distinta a como lo hacen los demás.', options: ['Tu forma también es una forma válida', 'Cambias todo para parecerte a los demás', 'Piensas que tu forma está mal'], correct: 0 },
          { pictogram: '🌈', situation: 'Nadie aplaude tu esfuerzo, pero tú sabes que lo has dado todo.', options: ['Eso ya es motivo suficiente para sentirte bien', 'Piensas que esforzarte no sirve de nada', 'Dejas de esforzarte si nadie lo ve'], correct: 0 },
          { pictogram: '🧭', situation: 'Tienes que decidir algo importante y no todos están de acuerdo contigo.', options: ['Confías en lo que tú sientes que es mejor', 'Cambias de idea solo para que te acepten', 'Te enfadas con quien no está de acuerdo'], correct: 0 },
          { pictogram: '📚', situation: 'Un familiar dice que deberías estudiar algo distinto a lo que te gusta.', options: ['Sigo lo que de verdad me interesa a mí', 'Cambio de idea solo para no discutir', 'Dejo de contar lo que me gusta a mi familia'], correct: 0 },
          { pictogram: '🕺', situation: 'Te apetece bailar de una forma diferente a como bailan los demás.', options: ['Bailo a mi manera y disfruto', 'Copio exactamente a los demás para encajar', 'Dejo de bailar para que no me miren'], correct: 0 },
          { pictogram: '🥗', situation: 'Eliges una afición o costumbre que a tus amigos les parece rara.', options: ['Sigo con lo que a mí me gusta de verdad', 'Lo dejo para que no piensen que soy raro/a', 'Me enfado con quien opina distinto'], correct: 0 },
          { pictogram: '🏅', situation: 'Consigues algo importante para ti, pero nadie más le da valor.', options: ['Yo sé el esfuerzo que me ha costado, y eso vale', 'Pienso que entonces no ha valido para nada', 'Dejo de esforzarme la próxima vez'], correct: 0 }
        ]
      }
    ]
  },
  en: {
    perRound: 6,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: 'I accept myself as I am',
        stars: 1,
        items: [
          { pictogram: '🎨', situation: 'You draw badly, but you sing really well.', options: ['Everyone is good at different things', 'That means you are no good at all', 'You give up trying new things'], correct: 0 },
          { pictogram: '🧮', situation: 'Maths is hard for you, but you are great at helping others.', options: ['You have your own strengths', 'You are stupid for not knowing maths', 'You hide so nobody sees you'], correct: 0 },
          { pictogram: '🏃', situation: 'You run slower than your friends in the race.', options: ['You go at your own pace, and that is fine', 'You stop running forever', 'You get angry with whoever finishes first'], correct: 0 },
          { pictogram: '👏', situation: 'A teacher praises your drawing.', options: ['You say thank you and feel happy', 'You say it is probably wrong', 'You tell them you do not care'], correct: 0 },
          { pictogram: '✏️', situation: 'You misspell a difficult word.', options: ['You think making mistakes is part of learning', 'You think you are stupid for getting it wrong', 'You tear up the paper and give up'], correct: 0 },
          { pictogram: '🎵', situation: 'You cannot play any instrument, but you cook really well.', options: ['Everyone is good at different things', 'You feel less than everyone else', 'You say music is useless'], correct: 0 },
          { pictogram: '🧩', situation: 'You take longer than others to finish a puzzle.', options: ['Finishing at your own pace counts too', 'You leave the puzzle unfinished, upset', 'You think you never do anything right'], correct: 0 },
          { pictogram: '🌟', situation: 'Something you tried today did not work out.', options: ['You remember other things you are good at', 'You think you are worthless', 'You decide never to try again'], correct: 0 },
          { pictogram: '⚽', situation: 'You are terrible at football, but you dance great.', options: ['Everyone has their own strengths', 'You think you are no good at sports', 'You stop playing with your friends forever'], correct: 0 },
          { pictogram: '🧵', situation: 'You cannot sew a button, but you are great at fixing things with your hands.', options: ['You know nobody is good at everything', 'You think you are hopeless', 'You get angry at yourself'], correct: 0 },
          { pictogram: '📐', situation: 'Geometry is really hard for you, but you write beautiful stories.', options: ['You value what you are good at', 'You think you are no good at studying', 'You give up trying in every subject'], correct: 0 },
          { pictogram: '🎤', situation: 'You sing badly, but you tell the best jokes in your group.', options: ['Everyone stands out at something different', 'You stop talking in the group out of embarrassment', 'You think you cannot make anyone laugh'], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Everyone is different',
        stars: 2,
        items: [
          { pictogram: '🦽', situation: 'A neighbour moves in a wheelchair and cannot climb a few steps.', options: ['You look together for a path without steps', 'You tell them they cannot come with you', 'You laugh at how they move'], correct: 0 },
          { pictogram: '👂', situation: 'A friend asks you to speak more slowly to understand you better.', options: ['You speak more slowly, no problem', 'You stop talking to her', 'You get annoyed that she takes time to understand'], correct: 0 },
          { pictogram: '📖', situation: 'A classmate finds reading hard and needs more time in the exam.', options: ['That is normal, everyone learns at their own pace', 'You think they are less intelligent', 'You tell them to hurry up'], correct: 0 },
          { pictogram: '🗣️', situation: 'Someone speaks differently and it takes a moment to understand them.', options: ['You listen patiently and understand them well', 'You laugh at how they speak', 'You stop listening to them'], correct: 0 },
          { pictogram: '🧠', situation: 'There is a new task that is hard for you and you need it explained again.', options: ['Asking for an explanation again is fine', 'You think that makes you less than the others', 'You hide so nobody sees you'], correct: 0 },
          { pictogram: '🚸', situation: 'A child stares at a classmate who dresses in a very different way.', options: ['You calmly explain that everyone is different', 'You laugh at the classmate too', 'You look away and say nothing'], correct: 0 },
          { pictogram: '🖊️', situation: 'You need glasses to read the board from your seat.', options: ['Wearing the glasses you need is fine', 'You feel ashamed to wear them', 'You pretend you do not need them'], correct: 0 },
          { pictogram: '🤝', situation: 'A classmate you do not know well wants to play the same game with you.', options: ['You explain the rules and play together', 'You tell them that game is not for them', 'You go and play somewhere else'], correct: 0 },
          { pictogram: '🍽️', situation: 'A classmate cannot eat certain foods and asks for a different menu.', options: ["That is normal, everyone has their own needs", 'You make fun of what they eat', 'You tell them to eat the same as everyone'], correct: 0 },
          { pictogram: '🌍', situation: 'A new classmate speaks another language and does not understand yours well yet.', options: ['You patiently help them understand you', 'You laugh at how they speak', 'You stop talking to them'], correct: 0 },
          { pictogram: '🎧', situation: 'Loud noises really bother a classmate and they cover their ears.', options: ['You respect what they need without mocking them', 'You tell them they are overreacting', 'You make noise on purpose to bother them'], correct: 0 },
          { pictogram: '🧑‍🦰', situation: 'A classmate dresses very differently from everyone else.', options: ['You think everyone can dress how they want', 'You laugh at their clothes', 'You tell them to dress like everyone else'], correct: 0 }
        ]
      },
      {
        id: 3,
        name: 'Level 3',
        description: 'People who cannot accept others',
        stars: 3,
        items: [
          { pictogram: '😠', situation: "A classmate calls you 'stupid' because you made a mistake.", options: ['You know a mistake does not make you stupid', 'You think they are right', 'You insult them back even harder'], correct: 0 },
          { pictogram: '🚫', situation: 'A group will not let you play because you do things differently.', options: ['You find another group or tell a trusted person', 'You think you are not fit to play with anyone', 'You get angry and push someone'], correct: 0 },
          { pictogram: '😏', situation: 'Someone laughs at you because you need help with something.', options: ['You know asking for help is not something to mock', 'You stop asking for help even when you need it', 'You laugh at that person too'], correct: 0 },
          { pictogram: '🗯️', situation: "A classmate keeps saying you are 'no good at anything'.", options: ['You know that is not true and tell a trusted person', 'You start believing it is true', 'You shout at them in front of everyone'], correct: 0 },
          { pictogram: '🙅', situation: 'You are left out of a group project because they say you are too different.', options: ['You ask a trusted person for help', 'You think it is normal to be left out', 'You stop going to class'], correct: 0 },
          { pictogram: '🤳', situation: 'Someone jokes about how you talk or move.', options: ['You know that joke says nothing about your worth', 'You feel ashamed forever', 'You mock them back with an insult'], correct: 0 },
          { pictogram: '📣', situation: "A classmate calls you 'different' in front of everyone to mock you.", options: ['You know being different is not a bad thing', 'You start hiding at break time from now on', 'You insult them to defend yourself'], correct: 0 },
          { pictogram: '🧍', situation: 'Nobody picks you for the team because you are slower.', options: ['You tell a trusted person and keep taking part', 'You think you will never be good enough', 'You stop trying in any team'], correct: 0 },
          { pictogram: '🚷', situation: 'A group moves away every time you come closer, without explaining why.', options: ['I tell a trusted person and look for another group', 'I think I always do something wrong', 'I stop approaching anyone ever again'], correct: 0 },
          { pictogram: '📵', situation: 'Someone calls you ugly nicknames in front of others.', options: ['I know an ugly nickname does not say who I am', 'I start believing it is true', 'I call them an ugly nickname too'], correct: 0 },
          { pictogram: '🖍️', situation: 'People laugh at your way of drawing or doing something your own way.', options: ['I know doing it my own way is fine too', 'I stop drawing forever', 'I tear up the drawing of whoever laughs'], correct: 0 },
          { pictogram: '🎒', situation: 'A classmate hides your things to laugh at you.', options: ['I tell a trusted person', 'I think I deserve it', "I hide other people's things too"], correct: 0 }
        ]
      },
      {
        id: 4,
        name: 'Level 4',
        description: 'I follow my own path',
        stars: 4,
        items: [
          { pictogram: '🏆', situation: 'You finish a hard task but nobody congratulates you.', options: ['You feel proud of your own effort', 'You think it was pointless', 'You stop trying hard next time'], correct: 0 },
          { pictogram: '👀', situation: "A family member compares your grades to another child's.", options: ['You know your path does not have to match theirs', 'You think you are worth less than the other child', 'You get angry with the other child'], correct: 0 },
          { pictogram: '🎯', situation: 'You choose a hobby your family is not excited about.', options: ['You keep doing what you truly enjoy', 'You give up the hobby to keep them happy', 'You hide to practise it alone'], correct: 0 },
          { pictogram: '📱', situation: 'Online you see others get many more likes than you.', options: ['You know your worth does not depend on that', 'You think that means you are worthless', 'You stop posting anything ever again'], correct: 0 },
          { pictogram: '🐢', situation: 'You progress more slowly than others in a class or workshop.', options: ['You keep going at your own pace, without comparing', 'You think you should quit for being slow', 'You get angry with whoever is faster'], correct: 0 },
          { pictogram: '🎨', situation: 'You do something in a different way from everyone else.', options: ['Your way is a valid way too', 'You change everything to be like the others', 'You think your way is wrong'], correct: 0 },
          { pictogram: '🌈', situation: 'Nobody applauds your effort, but you know you gave it your all.', options: ['That is already reason enough to feel good', 'You think trying hard is pointless', 'You stop trying if nobody sees it'], correct: 0 },
          { pictogram: '🧭', situation: 'You have to decide something important and not everyone agrees with you.', options: ['You trust what you feel is best', 'You change your mind just to be accepted', 'You get angry with whoever disagrees'], correct: 0 },
          { pictogram: '📚', situation: 'A family member says you should study something different from what you like.', options: ['I follow what truly interests me', 'I change my mind just to avoid arguing', 'I stop telling my family what I like'], correct: 0 },
          { pictogram: '🕺', situation: 'You feel like dancing differently from how everyone else dances.', options: ['I dance my own way and enjoy it', 'I copy everyone else exactly to fit in', 'I stop dancing so nobody looks at me'], correct: 0 },
          { pictogram: '🥗', situation: 'You choose a hobby or habit your friends find strange.', options: ['I keep doing what I truly enjoy', 'I give it up so they do not think I am strange', 'I get angry with whoever disagrees'], correct: 0 },
          { pictogram: '🏅', situation: 'You achieve something important to you, but nobody else values it.', options: ['I know the effort it took me, and that counts', 'I think it was pointless then', 'I stop trying hard next time'], correct: 0 }
        ]
      }
    ]
  }
};
