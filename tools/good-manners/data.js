// Activity data: "Good Manners"
// Behavioral norms and social courtesy training
// 
// Structure: { niveles, situaciones }
// - niveles: difficulty progression (changes one variable per level)
// - situaciones: 30+ training scenarios to avoid memorization
//
// NO UI logic or text here. Text goes in strings.es.js and strings.en.js

var DATA = {
  levels: [
    { name: 'level.nivel1', maxSituations: 3 },  // Easy: 3 scenarios, all different contexts
    { name: 'level.nivel2', maxSituations: 4 },  // Medium: 4 scenarios, more options per scenario
    { name: 'level.nivel3', maxSituations: 5 }   // Hard: 5 scenarios, more complex contexts
  ],

  // 30+ diverse scenarios to practice behavioral norms
  // Each scenario has: context, speaker, message, correctAnswer, distractors
  // Progresses from isolated formulas to integrated social situations
  
  situations: [
    // NIVEL 1: Basic gratitude and politeness (alone, clear contexts)
    {
      context: 'situation.dentista',          // At the dentist's office
      personaje: 'dentista',                    // The dentist character
      mensaje: 'message.medicamento',          // "I'm giving you medicine for pain"
      options: ['option.gracias', 'option.hola', 'option.adios'],
      correct: 'option.gracias',              // Thank you
      level: 1
    },
    {
      context: 'situation.lunch',            // At dinner table
      personaje: 'madre',                       // Mother
      mensaje: 'message.lunch',               // "Here's your food"
      options: ['option.gracias', 'option.buenos_dias', 'option.hasta_luego'],
      correct: 'option.gracias',
      level: 1
    },
    {
      context: 'situation.regalo',            // Receiving a gift
      personaje: 'abuela',                      // Grandmother
      mensaje: 'message.regalo',               // "This is for you, a gift"
      options: ['option.gracias', 'option.ceder_paso', 'option.no_gracias'],
      correct: 'option.gracias',
      level: 1
    },
    {
      context: 'situation.shop',            // In a shop
      personaje: 'vendedor',                    // Shop assistant
      mensaje: 'message.ayuda_tienda',         // "Can I help you find something?"
      options: ['option.por_favor', 'option.gracias', 'option.silencio'],
      correct: 'option.por_favor',            // Please
      level: 1
    },
    {
      context: 'situation.door',            // Door passage
      personaje: 'companero',                   // Peer/classmate
      mensaje: 'message.step',                 // "I need to pass"
      options: ['option.por_favor', 'option.hola', 'option.buenos_dias'],
      correct: 'option.por_favor',
      level: 1
    },
    {
      context: 'situation.parada_bus',        // Bus stop
      personaje: 'persona_mayor',              // Elderly person
      mensaje: 'message.acerca',               // "Excuse me, can I get by?"
      options: ['option.ceder_paso', 'option.gracias', 'option.no'],
      correct: 'option.ceder_paso',          // Give way
      level: 1
    },

    // NIVEL 2: Greetings and goodbyes in context
    {
      context: 'situation.manana_casa',       // Morning at home
      personaje: 'padre',                       // Father
      mensaje: 'message.morning',               // "Good morning, it's time to get up"
      options: ['option.buenos_dias', 'option.buenas_noches', 'option.hasta_luego'],
      correct: 'option.buenos_dias',         // Good morning
      level: 2
    },
    {
      context: 'situation.colegio_llegada',   // School arrival
      personaje: 'profesor',                    // Teacher
      mensaje: 'message.saludar',              // "Good morning, class!"
      options: ['option.buenos_dias', 'option.adios', 'option.gracias'],
      correct: 'option.buenos_dias',
      level: 2
    },
    {
      context: 'situation.tarde_jugando',     // Afternoon playing
      personaje: 'amigo',                       // Friend
      mensaje: 'message.despedida_tarde',      // "I have to go home now"
      options: ['option.hasta_luego', 'option.buenos_dias', 'option.por_favor'],
      correct: 'option.hasta_luego',         // See you later
      level: 2
    },
    {
      context: 'situation.noche_dormir',      // Evening bedtime
      personaje: 'madre',                       // Mother
      mensaje: 'message.sleep',               // "It's time to sleep"
      options: ['option.buenas_noches', 'option.buenos_dias', 'option.gracias'],
      correct: 'option.buenas_noches',       // Good night
      level: 2
    },
    {
      context: 'situation.visita',            // Someone visits
      personaje: 'tio',                         // Uncle
      mensaje: 'message.llegada_visita',       // "I've come to visit!"
      options: ['option.hola', 'option.adios', 'option.gracias'],
      correct: 'option.hola',                 // Hello
      level: 2
    },
    {
      context: 'situation.despedida_viaje',   // Saying goodbye for a trip
      personaje: 'abuelo',                      // Grandfather
      mensaje: 'message.viaje',                // "I'm going on a trip, goodbye!"
      options: ['option.adios', 'option.buenos_dias', 'option.por_favor'],
      correct: 'option.adios',                // Goodbye
      level: 2
    },

    // NIVEL 3: Complex scenarios combining formulas and social awareness
    {
      context: 'situation.cafe_ayuda',        // Café scenario
      personaje: 'camarero',                    // Waiter
      mensaje: 'message.pedido',               // "What would you like to order?"
      options: ['option.por_favor', 'option.gracias', 'option.buenos_dias'],
      correct: 'option.por_favor',            // Should use "please" for polite order
      level: 3
    },
    {
      context: 'situation.ayuda_escaleras',   // Helping someone on stairs
      personaje: 'persona_mayor',              // Elderly person
      mensaje: 'message.escaleras',            // "These stairs are difficult"
      options: ['option.help', 'option.gracias', 'option.adios'],
      correct: 'option.help',                // Offer help
      level: 3
    },
    {
      context: 'situation.biblioteca',        // Library scenario
      personaje: 'bibliotecaria',              // Librarian
      mensaje: 'message.libro',                // "I can help you find a book"
      options: ['option.por_favor', 'option.gracias', 'option.buenos_dias'],
      correct: 'option.por_favor',
      level: 3
    },
    {
      context: 'situation.juego_grupo',       // Playing in a group
      personaje: 'amigos',                      // Friends
      mensaje: 'message.game',                // "We're playing together"
      options: ['option.puedo_jugar', 'option.gracias', 'option.adios'],
      correct: 'option.puedo_jugar',         // Ask politely to join
      level: 3
    },
    {
      context: 'situation.comida_familia',    // Family meal
      personaje: 'hermano',                     // Brother/sister
      mensaje: 'message.pass',                 // "Can you pass me the bread?"
      options: ['option.por_favor', 'option.gracias', 'option.buenos_dias'],
      correct: 'option.por_favor',
      level: 3
    },
    {
      context: 'situation.parque_banco',      // Park bench
      personaje: 'abuelo',                      // Grandfather
      mensaje: 'message.banco',                // "Can I sit here?"
      options: ['option.por_favor', 'option.gracias', 'option.hola'],
      correct: 'option.por_favor',
      level: 3
    },
    {
      context: 'situation.hospital',          // Hospital visit
      personaje: 'enfermero',                   // Nurse
      mensaje: 'message.medicina',             // "Here's your medication"
      options: ['option.gracias', 'option.por_favor', 'option.buenos_dias'],
      correct: 'option.gracias',
      level: 3
    },
    {
      context: 'situation.supermercado',      // Supermarket
      personaje: 'reponedor',                   // Stock person
      mensaje: 'message.producto',             // "I'm restocking shelves"
      options: ['option.disculpa', 'option.gracias', 'option.adios'],
      correct: 'option.disculpa',             // Excuse me (polite interruption)
      level: 3
    },
    {
      context: 'situacion.teléfono',          // Phone conversation
      personaje: 'abuela',                      // Grandmother
      mensaje: 'message.llamada',              // "I'm calling you!"
      options: ['option.hola', 'option.buenos_dias', 'option.gracias'],
      correct: 'option.hola',
      level: 3
    },

    // Additional scenarios for variety (total > 25)
    {
      context: 'situation.ropa_tienda',       // Clothing store
      personaje: 'vendedor',                    // Shop assistant
      mensaje: 'message.talla',                // "What size do you need?"
      options: ['option.por_favor', 'option.gracias', 'option.hola'],
      correct: 'option.por_favor',
      level: 1
    },
    {
      context: 'situation.paseo_perro',       // Walking a dog
      personaje: 'nino',                        // Child
      mensaje: 'message.perro',                // "Can I pet your dog?"
      options: ['option.por_favor', 'option.gracias', 'option.adios'],
      correct: 'option.por_favor',
      level: 2
    },
    {
      context: 'situation.ascensor',          // In an elevator
      personaje: 'persona',                     // Another person
      mensaje: 'message.piso',                 // "What floor do you need?"
      options: ['option.por_favor', 'option.gracias', 'option.buenos_dias'],
      correct: 'option.por_favor',
      level: 2
    },
    {
      context: 'situation.fiesta',            // Birthday party
      personaje: 'anfitrion',                   // Host
      mensaje: 'message.pastel',               // "Here's cake for everyone!"
      options: ['option.gracias', 'option.por_favor', 'option.adios'],
      correct: 'option.gracias',
      level: 2
    },
    {
      context: 'situation.escuela_despedida', // School dismissal
      personaje: 'profesor',                    // Teacher
      mensaje: 'message.hasta_manana',         // "See you tomorrow!"
      options: ['option.hasta_luego', 'option.buenos_dias', 'option.por_favor'],
      correct: 'option.hasta_luego',
      level: 2
    },
    {
      context: 'situation.calle_parada',      // Street corner
      personaje: 'persona',                     // Another person
      mensaje: 'message.paso_calle',           // "Excuse me, I need to pass"
      options: ['option.disculpa', 'option.ceder_paso', 'option.gracias'],
      correct: 'option.ceder_paso',
      level: 3
    },
    {
      context: 'situation.piscina',           // Swimming pool
      personaje: 'monitor',                     // Lifeguard/instructor
      mensaje: 'message.turn',                // "Wait your turn, please"
      options: ['option.entendido', 'option.gracias', 'option.adios'],
      correct: 'option.entendido',            // Understood / OK
      level: 3
    }
  ]
};
