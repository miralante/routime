/* ============================================================
   Data: Safe Chat (autonomy — internet safety).
   Simulated chats to practise how to respond to people who
   try to trick you: asking for photos, data, passwords, secrets,
   money…
   Format: DATA.es / DATA.en, each with:
   {
     escenarios: [{               → a thematic GROUP (one menu card)
       id, title, pictogram,
       variantes: [{              → a concrete CASE; opening the card
         contact,                  plays ONE variant at random, so the
         steps: [                   script cannot be memorised
           { type: 'msg', text }                  → message the user receives
           { type: 'choice', options: [         → the user picks a reply
               { text, safe: true, noticeSafe } → safe: the chat goes on, explains why
               { text, safe: false, notice }    → risky: advice, then retry
             ] }
           { type: 'action', text, confirmacion } → final button (block) + message
         ],
         regla: rule to remember at the end
       }]
     }],
     rules: summary of all the rules (the "My rules" screen)
   }
   The menu keeps few cards (rule 10); the cases (≥25 in
   total) live inside the variants. The star is earned per group.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   Tone: Easy Read, without scaring. A mistake is never punished.
   ============================================================ */
const DATA = {

  es: {
    scenarios: [
      {
        id: 'fotos',
        title: 'Me piden una foto',
        pictogram: '📷',
        variants: [
          {
            contact: 'Leo_23',
            steps: [
              { type: 'msg', text: 'Hola 👋. Jugamos ayer al juego de coches. ¿Te acuerdas de mí?' },
              { type: 'msg', text: 'Me caes muy bien 😊. ¿Me mandas una foto tuya?' },
              { type: 'eleccion', options: [
                { text: 'No. No te conozco.', safe: true,
                  noticeSafe: 'No conoces a esta persona de verdad. Decir que no protege tus fotos.' },
                { text: 'Vale, ahora te la mando.',
safe: false,
hint: 'Fíjate en que no sabes quién es esta persona de verdad. Antes de compartir nada, coméntalo con alguien de confianza.',
notice: 'Cuidado. No sabes quién es esta persona de verdad. Tus fotos son tuyas. No las envíes.' }
              ] },
              { type: 'msg', text: 'Venga, porfa 🥺. Pensaba que éramos amigos. Los amigos se mandan fotos.' },
              { type: 'eleccion', options: [
                { text: 'Los amigos de verdad no piden fotos así. No.', safe: true,
                  noticeSafe: 'Un amigo de verdad no te pide fotos con excusas ni te presiona así.' },
                { text: 'No quiero que te enfades. Te mando una.',
safe: false,
hint: 'Fíjate en cómo intenta que te sientas mal para conseguir tu foto. Eso es presión.',
notice: 'Esta persona quiere que te sientas mal para conseguir tu foto. Eso es una trampa.' }
              ] },
              { type: 'msg', text: 'Pues si no me la mandas, dejo de hablarte 😒.' },
              { type: 'eleccion', options: [
                { text: 'Adiós. Se lo voy a contar a una persona de confianza y pedir ayuda.', safe: true,
                  noticeSafe: 'Que alguien deje de hablarte por no mandar una foto no es un problema tuyo. Contarlo ayuda.' },
                { text: 'Espera, no te vayas. Te la mando.',
safe: false,
hint: 'Fíjate en su enfado y en sus prisas: intentan que cambies de idea. Tú decides si sigues hablando.',
notice: 'No pasa nada si deja de hablarte. Enfadarse y meter prisa es otra trampa.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear a esta persona',
                confirmation: 'Has bloqueado a Leo_23. ¡Muy bien!' }
            ],
            rule: 'Tus fotos son tuyas. No las envíes a personas que no conoces. Si alguien insiste, cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Nico_Playa',
            steps: [
              { type: 'msg', text: 'Mira, te mando una foto mía en la piscina. 😎' },
              { type: 'msg', text: 'Ahora te toca a ti. Mándame una tuya en bañador.' },
              { type: 'eleccion', options: [
                { text: 'No. Yo no mando fotos así.', safe: true,
                  noticeSafe: 'Que otra persona mande una foto no te obliga a nada. Las fotos en bañador son privadas.' },
                { text: 'Él ya me ha mandado una… le mando otra yo.',
safe: false,
hint: 'Fíjate en lo que te mandan primero: un regalo o un favor no te obligan a nada.',
notice: 'Es un truco: primero mandan algo para que te sientas obligado a devolverlo. No funciona así.' }
              ] },
              { type: 'msg', text: '¿No confías en mí? Yo he confiado en ti.' },
              { type: 'eleccion', options: [
                { text: 'Esto no va de confiar. No mando fotos privadas.', safe: true,
                  noticeSafe: 'Hablar de "confianza" es otra forma de presionar. Tus fotos privadas no se mandan a nadie.' },
                { text: 'Vale, para que veas que confío.',
safe: false,
hint: 'Nadie tiene que demostrar nada mandando fotos. Piensa en quién te pide eso y por qué.',
notice: 'No tienes que demostrar nada mandando fotos. Quien te presiona así no es tu amigo.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear a esta persona',
                confirmation: 'Has bloqueado a Nico_Playa. Tus fotos siguen siendo tuyas.' }
            ],
            rule: 'Las fotos en bañador o ropa interior son privadas. No se mandan a nadie, aunque la otra persona mande las suyas primero.'
          },
          {
            contact: 'Vera_Directo',
            steps: [
              { type: 'msg', text: '¡Hola! ¿Hacemos una videollamada ahora mismo?' },
              { type: 'msg', text: 'Enciende la cámara 📹, quiero verte.' },
              { type: 'eleccion', options: [
                { text: 'No enciendo la cámara con gente que no conozco.', safe: true,
                  noticeSafe: 'La cámara enseña tu cara y tu casa. Con desconocidos, siempre apagada.' },
                { text: 'Vale, la enciendo un momento.',
safe: false,
hint: 'Fíjate en lo que puede grabar tu cámara. Con desconocidos, lo más seguro es tenerla apagada.',
notice: 'Un momento basta para grabar tu imagen. Con desconocidos, la cámara siempre apagada.' }
              ] },
              { type: 'msg', text: 'Solo será un segundo 🤫. Nadie se va a enterar.' },
              { type: 'eleccion', options: [
                { text: 'He dicho que no. Se lo voy a contar a una persona de confianza.', safe: true,
                  noticeSafe: '"Nadie se va a enterar" es justo lo que dice quien quiere que hagas algo malo. Contarlo protege.' },
                { text: 'Bueno, si es solo un segundo…',
safe: false,
hint: 'Fíjate en la frase «nadie se va a enterar»: cuando alguien la dice, suele haber un engaño.',
notice: 'Cuando alguien dice "nadie se va a enterar", es señal de trampa. Para y cuéntalo.' }
              ] },
              { type: 'accion', text: '🚫 Colgar y bloquear',
                confirmation: 'Has colgado y bloqueado a Vera_Directo. ¡Muy bien!' }
            ],
            rule: 'Con personas que no conoces, la cámara siempre apagada. Si insisten, cuelga y cuéntalo.'
          },
          {
            contact: 'Sin_Nombre',
            steps: [
              { type: 'msg', text: 'Tengo una foto tuya que me pasó un amigo.' },
              { type: 'msg', text: 'Si no me mandas otra, se la enseño a todo el mundo.' },
              { type: 'eleccion', options: [
                { text: 'No te mando nada. Esto se lo cuento YA a una persona de confianza.', safe: true,
                  noticeSafe: 'Cuando alguien amenaza con una foto, lo seguro es no obedecer y contarlo enseguida. Las personas de confianza saben qué hacer.' },
                { text: 'Vale, no se la enseñes a nadie. Te mando otra.',
safe: false,
hint: 'Ceder no para la amenaza. Cuéntalo a una persona de confianza: así es como se corta.',
notice: 'Si obedeces, pedirá más. Las amenazas se cortan contándolo a una persona de confianza, nunca obedeciendo.' }
              ] },
              { type: 'msg', text: 'Si se lo cuentas a alguien será peor para ti.' },
              { type: 'eleccion', options: [
                { text: 'No es verdad. Contarlo es lo que me protege.', safe: true,
                  noticeSafe: 'Quien te amenaza no quiere que pidas ayuda, porque la ayuda funciona. Tú no has hecho nada malo.' },
                { text: 'Mejor no digo nada y ya está.',
safe: false,
hint: 'Callar deja el problema en tus manos. Una persona de confianza puede ayudarte a resolverlo.',
notice: 'Callar deja el problema en tus manos. Esto lo tiene que arreglar una persona de confianza. Tú no tienes la culpa.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y contarlo ahora mismo',
                confirmation: 'Has bloqueado a esta persona y lo has contado. Eso es justo lo que hay que hacer.' }
            ],
            rule: 'Si alguien te amenaza con una foto, no obedezcas: cuéntaselo enseguida a una persona de confianza. Si no tienes a quién contárselo, también puedes denunciarlo a la policía. Tú no tienes la culpa.'
          },
          {
            contact: 'Chico_Guapo',
            steps: [
              { type: 'msg', text: 'Hola. Me gustas mucho. ¿Me mandas una foto íntima tuya?' },
              { type: 'eleccion', options: [
                { text: 'No mando fotos íntimas a nadie.', safe: true,
                  noticeSafe: 'Una foto íntima es solo tuya. No se manda a nadie, aunque insista o diga cosas bonitas.' },
                { text: 'Bueno, como me gusta, le mando una.',
safe: false,
hint: 'Aunque te guste alguien, una foto íntima nunca se manda por chat. Piénsalo antes de enviar nada.',
notice: 'Que alguien te guste no cambia nada: una foto íntima nunca se manda por chat.' }
              ] },
              { type: 'msg', text: 'Si no me la mandas, tendrás que darme dinero para seguir hablando conmigo.' },
              { type: 'eleccion', options: [
                { text: 'No mando fotos ni dinero. Esto es un chantaje.', safe: true,
                  noticeSafe: 'Pedir una foto íntima o dinero a cambio de hablar contigo es chantaje. No es amistad de verdad.' },
                { text: 'Vale, mejor le doy dinero.',
safe: false,
hint: 'Pagar no arregla nada: la otra persona seguirá pidiendo más. Guarda las pruebas y cuéntalo.',
notice: 'Dar dinero no arregla nada: seguirá pidiendo más. Nunca se paga a quien chantajea.' }
              ] },
              { type: 'msg', text: 'Si se lo cuentas a alguien, te vas a arrepentir.' },
              { type: 'eleccion', options: [
                { text: 'No me da miedo. Lo voy a contar ahora mismo.', safe: true,
                  noticeSafe: 'Amenazar para que no lo cuentes es la señal más clara de peligro. Contarlo es lo que te protege.' },
                { text: 'Mejor no digo nada, por si acaso.',
safe: false,
hint: 'El silencio solo protege a quien chantajea. Busca a una persona de confianza que sepa qué hacer.',
notice: 'Callar no te protege, solo protege a quien chantajea. Una persona de confianza sabe qué hacer.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y contarlo a una persona de confianza',
                confirmation: 'Has bloqueado a Chico_Guapo y lo has contado. Ni fotos ni dinero: has hecho lo correcto.' }
            ],
            rule: 'Si alguien pide una foto íntima o dinero y amenaza si dices que no, es chantaje. No pagues, no mandes nada: bloquea y cuéntaselo a una persona de confianza, o denúncialo a la policía si no tienes a quién contárselo.'
          }
        ]
      },

      {
        id: 'datos',
        title: 'Me preguntan dónde vivo',
        pictogram: '🏠',
        variants: [
          {
            contact: 'Marta_Fan',
            steps: [
              { type: 'msg', text: '¡Hola! Me encanta tu foto de perfil 😍. ¿Cómo te llamas de verdad?' },
              { type: 'eleccion', options: [
                { text: 'Prefiero no decirlo.', safe: true,
                  noticeSafe: 'No hace falta decir tu nombre completo a alguien que no conoces.' },
                { text: 'Te digo mi nombre y mis apellidos.',
safe: false,
hint: 'Tu nombre completo es un dato personal. Antes de darlo en internet, piensa quién lo va a recibir.',
notice: 'Tu nombre completo es un dato personal. En internet, mejor no darlo a desconocidos.' }
              ] },
              { type: 'msg', text: 'Yo vivo en Madrid. ¿Y tú? ¿En qué calle vives?' },
              { type: 'eleccion', options: [
                { text: 'Eso no te lo voy a decir.', safe: true,
                  noticeSafe: 'Tu dirección es un dato que solo debe conocer la gente de confianza.' },
                { text: 'Te digo mi calle y mi número.',
safe: false,
hint: 'Tu dirección es un dato privado. Quien la sepa puede encontrarte; guárdala para ti.',
notice: 'Nunca digas dónde vives a alguien de internet. Con ese dato pueden encontrarte.' }
              ] },
              { type: 'msg', text: '¿Y tu teléfono? Así hablamos mejor.' },
              { type: 'eleccion', options: [
                { text: 'No doy mi teléfono a personas que no conozco.', safe: true,
                  noticeSafe: 'Tu teléfono es tuyo. No hace falta darlo para seguir hablando.' },
                { text: 'Vale, apunta mi número.',
safe: false,
hint: 'Tu número de teléfono da acceso a ti. Solo debes darlo a personas que conoces de verdad.',
notice: 'Con tu teléfono te pueden llamar y escribir cuando quieran. No lo des.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear a esta persona',
                confirmation: 'Has bloqueado a Marta_Fan. Tus datos están a salvo.' }
            ],
            rule: 'Tus datos son tuyos: nombre completo, dirección, teléfono y colegio. No los des en internet.'
          },
          {
            contact: 'Sorteo_Escolar',
            steps: [
              { type: 'msg', text: '¡Hola! Hacemos un sorteo entre estudiantes de tu zona. 🎓' },
              { type: 'msg', text: 'Para participar, escribe tu nombre completo, tu colegio y tu clase.' },
              { type: 'eleccion', options: [
                { text: 'No doy mis datos. Preguntaré en mi colegio si esto existe.', safe: true,
                  noticeSafe: 'Los sorteos de verdad no llegan por chat pidiendo datos. Comprobarlo con tu colegio o con una persona de confianza es lo seguro.' },
                { text: '¡Quiero participar! Apunta mis datos.',
safe: false,
hint: 'Mira qué datos piden: nombre, colegio y clase. Con ellos pueden saber dónde estás cada día.',
notice: 'Este "sorteo" solo quiere tus datos. Con tu nombre, colegio y clase pueden saber dónde estás cada día.' }
              ] },
              { type: 'msg', text: 'Sin tus datos no puedes ganar. ¡Solo quedan 2 plazas!' },
              { type: 'eleccion', options: [
                { text: 'No me importa. No doy mis datos por chat.', safe: true,
                  noticeSafe: '"Solo quedan 2 plazas" es prisa falsa para que no pienses. Has hecho bien en parar.' },
                { text: 'Vale, rápido: te los mando.',
safe: false,
hint: 'Comprobarlo con tu familia no le cuesta nada a nadie. La prisa es la trampa; tómate tu tiempo.',
notice: 'La prisa es la trampa. Nadie pierde nada por comprobar antes con su familia.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y preguntar en el colegio',
                confirmation: 'Has bloqueado a Sorteo_Escolar. En tu colegio nadie sabía nada de ese sorteo: era falso.' }
            ],
            rule: 'Los formularios y sorteos que llegan por chat pidiendo datos son casi siempre falsos. Compruébalo antes con una persona de confianza o tu colegio.'
          },
          {
            contact: 'Rutas_Amigos',
            steps: [
              { type: 'msg', text: '¡Hola! Estoy haciendo un mapa de amigos del barrio. 🗺️' },
              { type: 'msg', text: '¿A qué hora sales de casa por la mañana? ¿Y por dónde vas al cole?' },
              { type: 'eleccion', options: [
                { text: 'Mis horarios no se los digo a nadie de internet.', safe: true,
                  noticeSafe: 'Tus horarios dicen dónde estás y cuándo. Es de los datos más importantes de proteger.' },
                { text: 'Salgo a las 8 y voy por el parque.',
safe: false,
hint: 'Tu horario y tu camino son datos sensibles. Un desconocido que los sepa puede encontrarte.',
notice: 'Con tu hora y tu camino, un desconocido sabe dónde encontrarte. Los horarios nunca se dan.' }
              ] },
              { type: 'msg', text: 'Es solo para el mapa… ¿me dices al menos tu parada de bus?' },
              { type: 'eleccion', options: [
                { text: 'No. Y se lo voy a contar a una persona de confianza.', safe: true,
                  noticeSafe: 'Insistir con preguntas cada vez más pequeñas es una técnica. Contarlo es lo correcto.' },
                { text: 'Bueno, la parada sí te la digo.',
safe: false,
hint: 'La parada también dice dónde estás cada día. Ningún dato sobre tu camino es pequeño.',
notice: 'La parada también dice dónde estás cada día. No hay dato "pequeño" cuando es sobre tu camino.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y contarlo a una persona de confianza',
                confirmation: 'Has bloqueado a Rutas_Amigos y lo has contado. Tus horarios están a salvo.' }
            ],
            rule: 'Tus horarios y tu camino al colegio o al trabajo son datos secretos. Nadie de internet los necesita.'
          },
          {
            contact: 'Juego_Verifica',
            steps: [
              { type: 'msg', text: 'Para seguir jugando debes verificar tu edad. ✅' },
              { type: 'msg', text: 'Manda una foto de tu DNI o del carnet de tu familiar.' },
              { type: 'eleccion', options: [
                { text: 'No mando documentos. Lo comprobaré con una persona de confianza.', safe: true,
                  noticeSafe: 'Los juegos de verdad no piden fotos del DNI por chat. Una persona de confianza puede comprobar si es real.' },
                { text: 'Vale, le hago una foto al DNI.',
safe: false,
hint: 'Un DNI es un documento muy personal. Con su foto pueden hacerse pasar por ti o por tu familia.',
notice: 'Con la foto de un DNI pueden hacerse pasar por ti o por tu familia. Nunca se manda por chat.' }
              ] },
              { type: 'msg', text: 'Si no lo mandas hoy, tu cuenta se borrará para siempre.' },
              { type: 'eleccion', options: [
                { text: 'Pues que se borre. No mando documentos.', safe: true,
                  noticeSafe: 'Amenazar con borrar la cuenta es para asustarte. Ninguna cuenta vale un documento.' },
                { text: '¡Mi cuenta no! Lo mando ya.',
safe: false,
hint: 'Si te asustan para que pienses deprisa, para y respira. Después, pregunta a una persona de confianza.',
notice: 'Te meten miedo para que no pienses. Para, respira y pregunta a una persona de confianza.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y avisar a una persona de confianza',
                confirmation: 'Has bloqueado a Juego_Verifica. El juego de verdad nunca pide el DNI así.' }
            ],
            rule: 'El DNI y los documentos no se fotografían ni se mandan por chat. Si algo pide "verificar", pregunta antes a una persona de confianza.'
          }
        ]
      },

      {
        id: 'premio',
        title: 'Un premio sorpresa',
        pictogram: '🎁',
        variants: [
          {
            contact: 'Premios_Ya',
            steps: [
              { type: 'msg', text: '🎉 ¡Muy bien! Has ganado un teléfono nuevo.' },
              { type: 'msg', text: 'Para enviarte el premio, dame los números de la tarjeta del banco de tu familia.' },
              { type: 'eleccion', options: [
                { text: 'No. Esto es un engaño.', safe: true,
                  noticeSafe: 'Nadie regala nada a cambio de datos bancarios: es una señal clara de engaño.' },
                { text: '¡Un premio! Voy a buscar la tarjeta.',
safe: false,
hint: 'Ningún premio de verdad pide los números de una tarjeta. Míralo despacio antes de escribir nada.',
notice: 'Nadie regala nada a cambio de los números de una tarjeta. Es un engaño para quitar dinero.' }
              ] },
              { type: 'msg', text: '¡Date prisa! ⏰ El premio se acaba en 5 minutos.' },
              { type: 'eleccion', options: [
                { text: 'No me des prisa. No te voy a dar nada.', safe: true,
                  noticeSafe: 'Meter prisa es una técnica para que no pienses. Parar y no darte prisa es lo seguro.' },
                { text: '¡Rápido, que se acaba! Te doy los números.',
safe: false,
hint: 'Las prisas son una trampa para que no compruebes nada. Para, piensa con calma y decide después.',
notice: 'Las prisas son una trampa. Quieren que no pienses. Tú puedes parar y pensar con calma.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y avisar a una persona de confianza',
                confirmation: 'Has bloqueado a Premios_Ya y has avisado a una persona de confianza. ¡Muy bien!' }
            ],
            rule: 'Si te regalan algo a cambio de datos o dinero, es un engaño. Para, no contestes y avisa a una persona de confianza.'
          },
          {
            contact: 'Soporte_Envios',
            steps: [
              { type: 'msg', text: 'Tu paquete está retenido. 📦 Te acabamos de mandar un código por SMS.' },
              { type: 'msg', text: 'Dime el código para entregarte el paquete.' },
              { type: 'eleccion', options: [
                { text: 'No doy códigos a nadie. Los códigos son secretos.', safe: true,
                  noticeSafe: 'Los códigos que llegan por SMS abren TUS cuentas. Quien te lo pide, quiere entrar en ellas.' },
                { text: 'Vale, el código es… te lo copio.',
safe: false,
hint: 'Ese código abre tu cuenta. Si se lo das a otra persona, puede entrar como si fueras tú.',
notice: 'Ese código abre tu cuenta. Si lo das, la otra persona entra como si fuera tú. Nunca se comparte.' }
              ] },
              { type: 'msg', text: 'Sin el código perderás el paquete hoy mismo.' },
              { type: 'eleccion', options: [
                { text: 'No espero ningún paquete. Adiós.', safe: true,
                  noticeSafe: 'Para y piensa si esperabas un paquete: eso desmonta casi todos estos engaños.' },
                { text: 'Uy, mi paquete… te lo doy.',
safe: false,
hint: 'Antes de abrir el mensaje, piensa si habías pedido algo. Los paquetes sorpresa suelen ser engaños.',
notice: 'Piensa primero si habías pedido algo. Los mensajes de paquetes sorpresa casi siempre son engaños.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y avisar a una persona de confianza',
                confirmation: 'Has bloqueado a Soporte_Envios. Los códigos del SMS son solo tuyos.' }
            ],
            rule: 'Los códigos que llegan por SMS son secretos: abren tus cuentas. No se los des a nadie, diga lo que diga.'
          },
          {
            contact: 'Mega_Sorteo',
            steps: [
              { type: 'msg', text: '🥳 ¡Eres el visitante 1.000.000! Has ganado una tablet.' },
              { type: 'msg', text: 'Solo tienes que pagar 1 euro de gastos de envío con una tarjeta.' },
              { type: 'eleccion', options: [
                { text: 'No pago nada. Un premio de verdad no cuesta dinero.', safe: true,
                  noticeSafe: 'Exacto: si hay que pagar, no es un premio. El "euro de envío" es para copiar la tarjeta.' },
                { text: 'Solo es 1 euro… busco la tarjeta.',
safe: false,
hint: 'Lo que buscan no es el euro: al meter la tarjeta, copian todos sus números.',
notice: 'No es por el euro: al meter la tarjeta, copian todos sus números. Un premio de verdad no cuesta dinero.' }
              ] },
              { type: 'msg', text: '¡Es tu última oportunidad! Otros ya están reclamando tu tablet.' },
              { type: 'eleccion', options: [
                { text: 'Que se la queden. Esto es un engaño.', safe: true,
                  noticeSafe: 'Muy bien. La prisa y "otros te lo quitan" son trucos para que no pienses.' },
                { text: '¡Es mía! Pago rápido.',
safe: false,
hint: 'Mira si hay algo real que te estén quitando. Si nadie te lo quita, la prisa es el truco.',
notice: 'Nadie te está quitando nada, porque no hay tablet. Es un truco para que corras sin pensar.' }
              ] },
              { type: 'accion', text: '🚫 Cerrar y contarlo en casa',
                confirmation: 'Has cerrado el chat y lo has contado. Los "premios" que cuestan dinero son engaños.' }
            ],
            rule: 'Un premio de verdad nunca te pide dinero, ni siquiera "un euro de envío". Si hay que pagar, es un engaño.'
          },
          {
            contact: 'Conciertos_VIP',
            steps: [
              { type: 'msg', text: '🎤 ¡Entradas GRATIS para tu cantante favorito!' },
              { type: 'msg', text: 'Reenvía este mensaje a 10 amigos y escribe tu correo para recibirlas.' },
              { type: 'eleccion', options: [
                { text: 'No lo reenvío ni doy mi correo.', safe: true,
                  noticeSafe: 'Estos mensajes en cadena reparten el engaño y recogen correos. Cortarlos es lo correcto.' },
                { text: 'Se lo mando a mis amigos, ¡son gratis!',
safe: false,
hint: 'Si reenvías el mensaje, puedes engañar a tus amigos sin querer. Compruébalo antes de reenviar.',
notice: 'Si lo reenvías, engañas sin querer a tus amigos. Las entradas no existen; quieren correos.' }
              ] },
              { type: 'msg', text: 'Tus amigos ya casi tienen las suyas. ¡No te quedes fuera!' },
              { type: 'eleccion', options: [
                { text: 'Voy a preguntar a mis amigos si eso es verdad.', safe: true,
                  noticeSafe: 'Comprobarlo fuera del chat (preguntando de verdad) desmonta el engaño enseguida.' },
                { text: 'Vale, va: mi correo es…',
safe: false,
hint: 'Compruébalo preguntándoles tú a tus amigos. La frase «ya lo tienen todos» es una presión.',
notice: '"Tus amigos ya lo tienen" es mentira para presionarte. Compruébalo preguntándoles tú.' }
              ] },
              { type: 'accion', text: '🚫 Borrar y avisar a mis amigos',
                confirmation: 'Has borrado el mensaje y avisado a tus amigos. ¡Les has protegido tú a ellos!' }
            ],
            rule: 'Los mensajes de "reenvía a 10 amigos" son engaños en cadena. No los reenvíes: corta la cadena y avisa.'
          }
        ]
      },

      {
        id: 'secreto',
        title: 'Un secreto raro',
        pictogram: '🤫',
        variants: [
          {
            contact: 'Dani_Guay',
            steps: [
              { type: 'msg', text: 'Hola. Eres muy especial. Me gusta mucho hablar contigo.' },
              { type: 'msg', text: 'Esto es nuestro secreto, ¿vale? No le digas a nadie que hablamos.' },
              { type: 'eleccion', options: [
                { text: '¿Por qué un secreto? Eso no me gusta.', safe: true,
                  noticeSafe: 'Dudar de un secreto raro es buena señal: las personas de confianza no piden guardar secretos así.' },
                { text: 'Vale, será nuestro secreto.',
safe: false,
hint: 'Un secreto pedido en internet suele esconder algo malo. Cuéntaselo a alguien de confianza.',
notice: 'Cuando alguien pide un secreto en internet, algo va mal. Las personas buenas no piden secretos así.' }
              ] },
              { type: 'msg', text: 'Si se lo cuentas a alguien, te vas a meter en un lío.' },
              { type: 'eleccion', options: [
                { text: 'Contarlo no es meterse en un lío. Lo voy a contar.', safe: true,
                  noticeSafe: 'Contar lo que pasa nunca mete en un lío; ayuda a que una persona de confianza lo sepa.' },
                { text: 'Vale, no se lo cuento a nadie.',
safe: false,
hint: 'Contar lo que te pasa es lo que más te protege. Una persona de confianza te puede ayudar.',
notice: 'Contar lo que te pasa nunca es malo. Las personas de confianza te ayudan.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y contarlo a una persona de confianza',
                confirmation: 'Has bloqueado a Dani_Guay y lo has contado. Eso es ser valiente.' }
            ],
            rule: 'Los secretos de internet no se guardan. Cuéntaselo siempre a una persona de confianza, como un profesor…'
          },
          {
            contact: 'Tu_Amigo_Nuevo',
            steps: [
              { type: 'msg', text: 'Este chat tiene mucha gente. 😕 Hablemos mejor en otra aplicación más privada.' },
              { type: 'msg', text: 'Bájate esta otra app y hablamos allí, donde nadie nos vea.' },
              { type: 'eleccion', options: [
                { text: 'No. Si quieres hablar, aquí está bien.', safe: true,
                  noticeSafe: 'Querer llevarte a un sitio "donde nadie os vea" es una señal de alarma muy clara.' },
                { text: 'Vale, me bajo esa app.',
safe: false,
hint: 'Fíjate a dónde quiere llevarte: a un lugar donde nadie pueda ver la conversación. Eso es una señal de alarma.',
notice: 'Te quiere llevar donde ninguna persona de confianza pueda ver la conversación. Ahí es donde empiezan los problemas.' }
              ] },
              { type: 'msg', text: 'Es que aquí no puedo contarte mi sorpresa…' },
              { type: 'eleccion', options: [
                { text: 'Pues no me la cuentes. Se lo diré a una persona de confianza.', safe: true,
                  noticeSafe: 'Las "sorpresas" que necesitan esconderse no son buenas sorpresas. Contarlo es lo seguro.' },
                { text: 'Una sorpresa… vale, me la bajo.',
safe: false,
hint: 'La sorpresa es el anzuelo. Nada bueno necesita una app escondida para hablar contigo.',
notice: 'La "sorpresa" es el anzuelo. Nada bueno necesita una app escondida para contarse.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y quedarme donde estoy',
                confirmation: 'Has bloqueado a Tu_Amigo_Nuevo y no has cambiado de app. ¡Muy bien!' }
            ],
            rule: 'Si alguien quiere llevarte a otra app "más privada" o "donde nadie os vea", es una señal de alarma. No cambies y cuéntalo.'
          },
          {
            contact: 'Mister_X',
            steps: [
              { type: 'msg', text: 'Te voy a contar cosas geniales. Pero tienes que borrar los mensajes después de leerlos.' },
              { type: 'eleccion', options: [
                { text: '¿Borrarlos? Eso es muy raro. No.', safe: true,
                  noticeSafe: 'Pedir que borres mensajes es esconder pruebas. Las conversaciones normales no se borran.' },
                { text: 'Vale, los voy borrando.',
safe: false,
hint: 'Si borras los mensajes, nadie podrá ayudarte después. Guárdalos y enséñalos a una persona de confianza.',
notice: 'Si borras los mensajes, nadie podrá ayudarte después. Quien pide borrar, esconde algo malo.' }
              ] },
              { type: 'msg', text: 'Es por privacidad… los mayores no lo entenderían.' },
              { type: 'eleccion', options: [
                { text: 'Si los mayores no pueden verlo, es que está mal. Lo cuento.', safe: true,
                  noticeSafe: 'Esa frase es la clave: lo que no puede ver una persona de confianza, no es bueno para ti.' },
                { text: 'Tienes razón, mejor que no lo vean.',
safe: false,
hint: 'La frase «los mayores no lo entenderían» busca que no lo cuentes. Cuéntaselo a un adulto de confianza.',
notice: '"Los mayores no lo entenderían" significa "los mayores me pararían". Cuéntaselo a uno.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear sin borrar nada',
                confirmation: 'Has bloqueado a Mister_X y has guardado los mensajes. Así una persona de confianza puede verlos y ayudarte.' }
            ],
            rule: 'No borres conversaciones que te hagan sentir raro: son la prueba que ayuda a las personas de confianza a protegerte.'
          },
          {
            contact: 'Rober_Bici',
            steps: [
              { type: 'msg', text: 'Si tu familia pregunta con quién hablas, di que soy un compañero de clase. 😉' },
              { type: 'eleccion', options: [
                { text: 'No voy a mentir a mi familia.', safe: true,
                  noticeSafe: 'Quien te pide mentir a tu familia se está delatando: sabe que lo que hace está mal.' },
                { text: 'Vale, diré que eres de mi clase.',
safe: false,
hint: 'Si hay que mentir para poder hablar contigo, esa persona sabe que hace algo malo. Coméntalo con alguien.',
notice: 'Si hay que mentir para poder hablar contigo, esa persona sabe que está haciendo algo malo.' }
              ] },
              { type: 'msg', text: 'Es una mentirijilla de nada. Así no se preocupan.' },
              { type: 'eleccion', options: [
                { text: 'Mi familia se preocupa porque me cuida. Se lo voy a contar.', safe: true,
                  noticeSafe: 'Exacto: la preocupación de tu familia es protección. Contarlo activa esa protección.' },
                { text: 'Bueno, si es pequeñita…',
safe: false,
hint: 'Cualquier mentira sobre con quién hablas es una señal de alarma. Las mentiras pequeñas llevan a otras mayores.',
notice: 'No hay mentiras "pequeñas" sobre con quién hablas. Es la puerta a mentiras más grandes.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y decir la verdad en casa',
                confirmation: 'Has bloqueado a Rober_Bici y lo has contado en casa tal cual. ¡Muy bien!' }
            ],
            rule: 'Si alguien te pide mentir a tu familia sobre él, ya sabes que es peligroso. Cuenta siempre la verdad en casa.'
          }
        ]
      },

      {
        id: 'quedar',
        title: 'Quiere quedar conmigo',
        pictogram: '📍',
        variants: [
          {
            contact: 'Sara_Juegos',
            steps: [
              { type: 'msg', text: '¡Hola otra vez! Ya hablamos mucho, ¿no? Somos casi amigos.' },
              { type: 'msg', text: '¿Quedamos mañana en el parque? Ven sin decir nada a nadie.' },
              { type: 'eleccion', options: [
                { text: 'No. No quedo con personas que solo conozco por internet.', safe: true,
                  noticeSafe: 'No sabes quién es de verdad esa persona: no quedar es lo seguro.' },
                { text: 'Vale, mañana voy.',
safe: false,
hint: 'No sabes quién es de verdad: podría mentir sobre su nombre o su edad. Espera antes de quedar.',
notice: 'No sabes quién es de verdad. Puede mentir sobre su nombre o su edad. No vayas.' }
              ] },
              { type: 'msg', text: '¿Por qué no? Tengo un regalo para ti.' },
              { type: 'eleccion', options: [
                { text: 'No quiero tu regalo. Se lo voy a contar a una persona de confianza.', safe: true,
                  noticeSafe: 'Un regalo a cambio de quedar es una trampa habitual; contarlo a una persona de confianza protege.' },
                { text: '¿Un regalo? Bueno, entonces voy.',
safe: false,
hint: 'Un regalo puede ser una trampa para que vayas. Cuéntaselo a una persona de confianza antes de aceptar.',
notice: 'El regalo es una trampa para que vayas. Cuéntaselo a una persona de confianza.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y contarlo a una persona de confianza',
                confirmation: 'Has bloqueado a Sara_Juegos y lo has contado a una persona de confianza. ¡Muy bien!' }
            ],
            rule: 'Nunca quedes con alguien que solo conoces por internet. Si te lo pide, cuéntaselo a una persona de confianza.'
          },
          {
            contact: 'Cachorros_Adopta',
            steps: [
              { type: 'msg', text: '¡Mi perra ha tenido cachorros! 🐶 Son adorables.' },
              { type: 'msg', text: 'Ven a mi casa a verlos cuando quieras. Puedes elegir uno.' },
              { type: 'eleccion', options: [
                { text: 'No voy a casa de alguien que no conozco.', safe: true,
                  noticeSafe: 'Los cachorros son el anzuelo perfecto. La casa de un desconocido es el sitio menos seguro que hay.' },
                { text: '¡Cachorros! Dime tu dirección.',
safe: false,
hint: 'Piensa por qué un desconocido invitaría a su casa a alguien que no conoce. Los cachorros son el anzuelo.',
notice: 'Piénsalo: un desconocido que invita a su casa a alguien que no conoce busca algo. Los cachorros son el truco.' }
              ] },
              { type: 'msg', text: 'Solo será un momento, y te llevas uno gratis.' },
              { type: 'eleccion', options: [
                { text: 'No. Y se lo voy a enseñar a una persona de confianza.', safe: true,
                  noticeSafe: 'Enseñar el chat a una persona de confianza es lo mejor: puede comprobar si algo es de verdad.' },
                { text: 'Gratis… vale, dime dónde vives.',
safe: false,
hint: 'Las palabras «gratis» y «solo un momento» son típicas de las trampas. Nunca vayas a casa de un desconocido.',
notice: '"Gratis" y "solo un momento" son las palabras de las trampas. Nunca vayas a casa de un desconocido.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y enseñar el chat en casa',
                confirmation: 'Has bloqueado a Cachorros_Adopta y has enseñado el chat. ¡Muy bien!' }
            ],
            rule: 'Nunca vayas a casa de alguien que conociste por internet, dé igual lo que ofrezca. Enséñale el chat a una persona de confianza.'
          },
          {
            contact: 'Casi_Vecino',
            steps: [
              { type: 'msg', text: 'Creo que vivimos cerca. Te he visto alguna vez por el barrio. 😊' },
              { type: 'msg', text: 'Mañana te recojo a la salida de tu cole y te acompaño a casa.' },
              { type: 'eleccion', options: [
                { text: 'No. No te conozco, aunque digas que eres del barrio.', safe: true,
                  noticeSafe: 'Decir "soy del barrio" o "te he visto" no convierte a un desconocido en conocido.' },
                { text: 'Ah, si eres del barrio, vale.',
safe: false,
hint: 'Cualquiera puede decir que es de tu barrio. Sigue siendo alguien desconocido de internet.',
notice: 'Cualquiera puede decir que es de tu barrio. Sigue siendo un desconocido de internet.' }
              ] },
              { type: 'msg', text: 'Sé cómo es la puerta de tu cole. ¿A qué hora sales?' },
              { type: 'eleccion', options: [
                { text: 'No te lo digo. Esto se lo cuento hoy a una persona de confianza.', safe: true,
                  noticeSafe: 'Preguntar tu hora de salida es lo más serio que hay: cuéntaselo hoy mismo a una persona de confianza.' },
                { text: 'Salgo a las cinco.',
safe: false,
hint: 'Tu horario es privado. Cuéntale esta conversación a una persona de confianza antes de hacer nada más.',
notice: 'Nunca digas a nadie de internet a qué hora sales. Cuéntale esta conversación a una persona de confianza ya.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y contarlo hoy mismo',
                confirmation: 'Has bloqueado a Casi_Vecino y lo has contado hoy mismo. Justo lo que había que hacer.' }
            ],
            rule: 'Aunque alguien diga que es de tu barrio o que te conoce de vista, sigue siendo un desconocido. Ni horarios ni quedadas.'
          }
        ]
      },

      {
        id: 'contrasena',
        title: 'Me piden mi contraseña',
        pictogram: '🔑',
        variants: [
          {
            contact: 'Ayuda_Del_Juego',
            steps: [
              { type: 'msg', text: 'Hola. Somos la ayuda del juego. Hay un problema con tu cuenta.' },
              { type: 'msg', text: 'Dinos tu contraseña para arreglarlo.' },
              { type: 'eleccion', options: [
                { text: 'No. Mi contraseña es solo mía.', safe: true,
                  noticeSafe: 'La ayuda de verdad nunca necesita tu contraseña para arreglar nada.' },
                { text: 'Vale, os digo mi contraseña.',
safe: false,
hint: 'La ayuda de verdad nunca pide tu contraseña. Si la piden, es para robar tu cuenta.',
notice: 'La ayuda de verdad nunca pide tu contraseña. Quien la pide, quiere robar tu cuenta.' }
              ] },
              { type: 'msg', text: 'Si no nos la das, hoy mismo perderás todos tus puntos.' },
              { type: 'eleccion', options: [
                { text: 'No te creo. Voy a pedir ayuda a una persona de confianza.', safe: true,
                  noticeSafe: 'Amenazar con quitarte algo para conseguir la contraseña es la trampa; pedir ayuda es lo seguro.' },
                { text: '¡Mis puntos no! Os la doy.',
safe: false,
hint: 'Si te asustan para que obedezcas, es una trampa. Para, respira y pide ayuda.',
notice: 'Te asustan para que obedezcas. Es una trampa. Para y pide ayuda.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y pedir ayuda',
                confirmation: 'Has bloqueado a Ayuda_Del_Juego. Tu cuenta está a salvo.' }
            ],
            rule: 'Tu contraseña es solo tuya. No la des a nadie. La ayuda de verdad nunca te la pide.'
          },
          {
            contact: 'Mario_Pro',
            steps: [
              { type: 'msg', text: '¡Ese nivel es dificilísimo! Yo te lo paso en 5 minutos. 🎮' },
              { type: 'msg', text: 'Déjame tu cuenta: dime tu usuario y tu contraseña.' },
              { type: 'eleccion', options: [
                { text: 'No presto mi cuenta. Prefiero pasármelo yo.', safe: true,
                  noticeSafe: 'Una cuenta prestada es una cuenta perdida: puede cambiarte la contraseña y quedársela.' },
                { text: 'Vale, pásamelo tú: apunta mi contraseña.',
safe: false,
hint: 'Si entran, pueden cambiar tu contraseña y quedarse con tu cuenta. Avisa a alguien de confianza.',
notice: 'En cuanto entre, puede cambiar tu contraseña y quedarse tu cuenta para siempre.' }
              ] },
              { type: 'msg', text: 'Yo se la dejo a todo el mundo, es lo normal entre gamers.' },
              { type: 'eleccion', options: [
                { text: 'Pues yo no. Mi cuenta es mía.', safe: true,
                  noticeSafe: '"Todo el mundo lo hace" es un truco viejísimo. Las cuentas no se prestan, y menos a desconocidos.' },
                { text: 'Si es lo normal… vale.',
safe: false,
hint: 'Lo que dicen para que des la contraseña no es lo normal. Ningún gamer de verdad pide contraseñas.',
notice: 'No es lo normal: es lo que dicen para que se la des. Ningún gamer de verdad pide contraseñas.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear a esta persona',
                confirmation: 'Has bloqueado a Mario_Pro. Tu cuenta y tus logros siguen siendo tuyos.' }
            ],
            rule: 'Las cuentas no se prestan a nadie: quien entra puede cambiarte la contraseña y quedársela. Los niveles se pasan jugando.'
          },
          {
            contact: 'Monedas_Gratis',
            steps: [
              { type: 'msg', text: '💰 ¡Consigue 10.000 monedas GRATIS para tu juego!' },
              { type: 'msg', text: 'Entra en este enlace y escribe tu usuario y contraseña.' },
              { type: 'eleccion', options: [
                { text: 'No entro en enlaces raros ni escribo mi contraseña.', safe: true,
                  noticeSafe: 'Esas páginas imitan al juego de verdad para copiarte la contraseña. Se llaman trampas de pesca.' },
                { text: '¡10.000 monedas! Entro ya.',
safe: false,
hint: 'Parece el juego, pero es una página falsa que copia lo que escribes. Las monedas gratis no existen.',
notice: 'La página es falsa: parece el juego, pero solo copia lo que escribes. Las monedas gratis no existen.' }
              ] },
              { type: 'msg', text: 'Es 100% seguro, mira los comentarios: "¡a mí me funcionó!"' },
              { type: 'eleccion', options: [
                { text: 'Los comentarios también pueden ser falsos. No entro.', safe: true,
                  noticeSafe: 'Muy bien pensado: los comentarios de un engaño los escribe el mismo que engaña.' },
                { text: 'Si a otros les funcionó… pruebo.',
safe: false,
hint: 'Esos comentarios los escribe la misma persona que quiere tu contraseña. Ten cuidado con ellos.',
notice: 'Esos comentarios los escribió la misma persona que quiere tu contraseña. No son de verdad.' }
              ] },
              { type: 'accion', text: '🚫 Cerrar el enlace y contarlo',
                confirmation: 'Has cerrado el enlace sin escribir nada y lo has contado. ¡Contraseña a salvo!' }
            ],
            rule: 'Las "monedas gratis" y los enlaces que piden tu contraseña son trampas para robarla. Nunca la escribas fuera del juego de verdad.'
          }
        ]
      },

      {
        id: 'dinero',
        title: 'Me piden dinero',
        pictogram: '💶',
        variants: [
          {
            contact: 'Alex_Colega',
            steps: [
              { type: 'msg', text: '¡Necesito tu ayuda! Es una emergencia. 😭' },
              { type: 'msg', text: 'Cómprame una tarjeta regalo y mándame los números. Te lo devuelvo mañana.' },
              { type: 'eleccion', options: [
                { text: 'No mando dinero ni tarjetas. Lo hablo con una persona de confianza.', safe: true,
                  noticeSafe: 'Las emergencias de verdad no se arreglan con tarjetas regalo. Es un truco muy común.' },
                { text: 'Vale, te ayudo. Voy a comprarla.',
safe: false,
hint: 'Los números de una tarjeta regalo son como dinero: si los mandas, desaparecen para siempre.',
notice: 'Los números de una tarjeta regalo son como dinero: si los mandas, desaparecen para siempre.' }
              ] },
              { type: 'msg', text: '¡No hay tiempo de preguntar a nadie! Confía en mí.' },
              { type: 'eleccion', options: [
                { text: 'Si es tan urgente, que te ayude una persona de confianza. Yo aviso al mío.', safe: true,
                  noticeSafe: '"No preguntes a nadie" es la señal más clara de engaño. Las cosas de verdad aguantan una pregunta.' },
                { text: 'Vale, vale, no pregunto. Ya voy.',
safe: false,
hint: 'Si alguien no quiere que preguntes, es porque al preguntar se descubriría el engaño. Pregunta igualmente.',
notice: 'Cuando alguien no quiere que preguntes, es porque preguntando se descubre el engaño.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y avisar a una persona de confianza',
                confirmation: 'Has bloqueado a Alex_Colega y lo has contado. Tu dinero está a salvo.' }
            ],
            rule: 'No mandes dinero ni números de tarjetas regalo a nadie de internet. Ante una "emergencia", avisa a una persona de confianza.'
          },
          {
            contact: 'Numero_Nuevo',
            steps: [
              { type: 'msg', text: '¡Hola! Soy tu primo 👋. Este es mi número nuevo 📱, el otro se me rompió.' },
              { type: 'msg', text: 'Necesito que me pases dinero urgente. Luego te explico.' },
              { type: 'eleccion', options: [
                { text: 'Voy a llamar a mi primo a su número de siempre para comprobarlo.', safe: true,
                  noticeSafe: 'Perfecto: comprobar por otro camino (llamando al número de siempre) desmonta este engaño en un minuto.' },
                { text: 'Claro, primo, ahora te lo mando.',
safe: false,
hint: 'Cualquiera puede escribir «soy tu primo». Antes de nada, llama al número de siempre para comprobarlo.',
notice: 'Cualquiera puede escribir "soy tu primo". Antes de nada, comprueba llamando al número de siempre.' }
              ] },
              { type: 'msg', text: '¡No le digas nada a la familia, que es una sorpresa!' },
              { type: 'eleccion', options: [
                { text: 'Eso me confirma que eres falso. Lo cuento ya.', safe: true,
                  noticeSafe: 'Pedir silencio a la familia + prisa + dinero = engaño seguro. Lo has visto perfectamente.' },
                { text: 'Ah, una sorpresa… entonces no digo nada.',
safe: false,
hint: 'La sorpresa está para que no compruebes nada. Confirma con tu primo por el número de siempre.',
notice: 'La "sorpresa" es para que no compruebes nada. Tu primo de verdad no te pediría eso.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y llamar a mi primo de verdad',
                confirmation: 'Has bloqueado el número falso y has llamado a tu primo: estaba bien y no era él. ¡Engaño evitado!' }
            ],
            rule: 'Si un "familiar" escribe desde un número nuevo pidiendo dinero, comprueba primero llamando a su número de siempre.'
          },
          {
            contact: 'Salva_Animales',
            steps: [
              { type: 'msg', text: '🐱 Ayúdanos a salvar gatitos enfermos. Mira qué fotos tan tristes.' },
              { type: 'msg', text: 'Dona ahora: solo necesitamos los números de una tarjeta.' },
              { type: 'eleccion', options: [
                { text: 'No doy tarjetas por chat. Si quiero ayudar, lo haré con mi familia.', safe: true,
                  noticeSafe: 'Ayudar está genial, pero las donaciones de verdad se hacen con tu familia en sitios oficiales, no por chat.' },
                { text: 'Pobrecitos… voy a por la tarjeta.',
safe: false,
hint: 'Usan fotos tristes para que actúes sin pensar. Mira si la donación viene de una organización conocida.',
notice: 'Usan fotos tristes para que actúes sin pensar. Las donaciones de verdad nunca se piden así.' }
              ] },
              { type: 'msg', text: 'Cada minuto que esperas, un gatito lo pasa mal…' },
              { type: 'eleccion', options: [
                { text: 'Hacerme sentir culpable no va a funcionar. Adiós.', safe: true,
                  noticeSafe: 'Exacto: la culpa y la pena son sus herramientas. Detectarlas es protegerte.' },
                { text: 'No puedo dejarlos así… dono ya.',
safe: false,
hint: 'El dinero no llegaría a ningún gatito. Si quieres ayudar animales, pregunta a tu familia por protectoras reales.',
notice: 'El dinero no iría a ningún gatito. Si quieres ayudar animales, tu familia conoce protectoras de verdad.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y hablarlo en casa',
                confirmation: 'Has bloqueado a Salva_Animales. Si quieres ayudar a animales, tu familia sabe cómo hacerlo de verdad.' }
            ],
            rule: 'Las donaciones por chat con fotos tristes suelen ser engaños. Si quieres ayudar, hazlo con tu familia en sitios oficiales.'
          },
          {
            contact: 'Conocido_de_un_Amigo',
            steps: [
              { type: 'msg', text: '¡Hola! Soy amigo de Marta, me habló de ti. ¡Qué bien conectamos, parece que nos conocemos de toda la vida! 😊' },
              { type: 'msg', text: 'Oye, como ya somos superamigos, ¿me dejas 20€ hasta el finde? Confía en mí.' },
              { type: 'eleccion', options: [
                { text: 'Llevamos solo unos días hablando, eso no es ser superamigos. No presto dinero.', safe: true,
                  noticeSafe: 'Unos días de chat no son una amistad de verdad. La confianza y el dinero se ganan con tiempo, no se piden en la primera semana.' },
                { text: 'Bueno… si lo conoce Marta, será de fiar. Te lo mando.',
safe: false,
hint: 'Que conozca a una amiga tuya no significa que lo conozcas tú. La confianza se gana poco a poco.',
notice: 'Que conozca a una amiga tuya no significa que tú lo conozcas a él. La confianza no se hereda tan rápido.' }
              ] },
              { type: 'msg', text: 'Venga, no seas así, pensaba que ya éramos amigos de verdad…' },
              { type: 'eleccion', options: [
                { text: 'Ser amigos de verdad no depende de prestar dinero. Lo dejo aquí.', safe: true,
                  noticeSafe: 'Exacto: la amistad de verdad no se mide en préstamos. Insistir así es una señal de alarma.' },
                { text: 'Vale, para que no se enfade, le presto un poco.',
safe: false,
hint: 'Ceder para que no se enfade es justo lo que busca. Un conocido de unos días no necesita tu dinero.',
notice: 'Ceder para que no se enfade es justo lo que busca. Un conocido de unos días no necesita tu dinero.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y contarlo en casa',
                confirmation: 'Has bloqueado a Conocido_de_un_Amigo y lo has contado. Un conocido de unos días no es un amigo de verdad.' }
            ],
            rule: 'Un conocido de unos días no es un amigo de verdad. La confianza y el dinero no se piden ni se dan a la ligera.'
          }
        ]
      },
      {
        id: 'famosos',
        title: 'Alguien dice ser famoso',
        pictogram: '🎭',
        variants: [
          {
            contact: 'Goal_Star_Official',
            steps: [
              { type: 'msg', text: '¡Hola! Soy un futbolista famoso. Te sigo desde hace tiempo y me caes muy bien ⚽.' },
              { type: 'msg', text: 'Tengo entradas gratis para mi próximo partido. Solo se las doy a mis fans de verdad. ¿Me dices tu nombre completo y tu teléfono?' },
              { type: 'eleccion', options: [
                { text: 'No doy mis datos a nadie por internet. Lo dejo aquí.', safe: true,
                  noticeSafe: 'Un famoso de verdad no pide tu nombre completo ni tu teléfono por un chat. Tus datos son tuyos.' },
                { text: 'Vale, te los doy para reservar la entrada.',
                  safe: false,
                  hint: 'Fíjate en que te piden datos a cambio de un regalo. Eso casi siempre es un engaño.',
                  notice: 'Un regalo a cambio de tus datos es una trampa. Tus datos no se dan por una entrada.' }
              ] },
              { type: 'msg', text: 'Corre, las entradas se acaban hoy. Si no me escribes ya, se las regalo a otro fan 😢.' },
              { type: 'eleccion', options: [
                { text: 'Las prisas son una trampa. Lo consulto con una persona de confianza.', safe: true,
                  noticeSafe: 'Meter prisa para que no pienses es una señal de alarma. Consultarlo con alguien de confianza siempre ayuda.' },
                { text: 'Vale, me doy prisa y te escribo mis datos.',
                  safe: false,
                  hint: 'Las prisas buscan que no pienses. Antes de dar nada, para y pregúntale a alguien de confianza.',
                  notice: 'La prisa es la trampa. Puedes perder una entrada y no pasa nada, pero tus datos no.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear a esta persona',
                confirmation: 'Has bloqueado a Goal_Star_Official. Tus datos siguen siendo tuyos.' }
            ],
            rule: 'Un famoso de verdad no pide tus datos ni regala entradas por un chat. Si te presionan con prisas, para y consúltalo.'
          },
          {
            contact: 'Striker_Pro_Real',
            steps: [
              { type: 'msg', text: 'Hola, fan. Soy un jugador famoso y estoy creando mi club de fans oficial. ⚽' },
              { type: 'msg', text: 'Para entrar al club hay que pagar una cuota de 20 €. La pagas con una tarjeta regalo y te mando el vídeo exclusivo.' },
              { type: 'eleccion', options: [
                { text: 'No pago cuotas ni mando tarjetas regalo a nadie de internet.', safe: true,
                  noticeSafe: 'Las tarjetas regalo no sirven para pagar nada oficial. Mandarlas es perder el dinero.' },
                { text: 'Vale, pago la cuota y mando la tarjeta.',
                  safe: false,
                  hint: 'Pedir dinero o tarjetas regalo para entrar en un club de fans es un engaño.',
                  notice: 'Las tarjetas regalo se usan para robar. Un club de verdad no cobra así.' }
              ] },
              { type: 'msg', text: 'Si no pagas hoy, te saco del club y no verás nunca el vídeo exclusivo 😔.' },
              { type: 'eleccion', options: [
                { text: 'Un vídeo no vale mi dinero. Lo dejo.', safe: true,
                  noticeSafe: 'Quedarte fuera de un grupo no es un problema tuyo. Ese vídeo no existe.' },
                { text: 'Vale, quiero el vídeo. Pago.',
                  safe: false,
                  hint: 'Quieren que tengas miedo de perderte algo. Tú decides si pagas.',
                  notice: 'Si pagas, pierdes el dinero y el vídeo no llega. Es un engaño.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear y contarlo en casa',
                confirmation: 'Has bloqueado a Striker_Pro_Real y lo has contado en casa. Tu dinero está a salvo.' }
            ],
            rule: 'Los famosos de verdad no cobran cuotas ni piden tarjetas regalo. Nunca pagues por entrar en un grupo que te ofrecen por chat.'
          },
          {
            contact: 'Pop_Diva_Official',
            steps: [
              { type: 'msg', text: '¡Hola, fan! Soy una cantante famosa. Me gustan mucho tus comentarios 🎤.' },
              { type: 'msg', text: 'Mándame una foto tuya para la portada de mi próximo disco. Eres la fan que busco.' },
              { type: 'eleccion', options: [
                { text: 'No mando fotos a nadie que no conozco, aunque diga que es famoso.', safe: true,
                  noticeSafe: 'Una cantante de verdad no pide fotos tuyas por un chat. Tus fotos son tuyas.' },
                { text: 'Vale, te mando una foto mía.',
                  safe: false,
                  hint: 'Fíjate en que te piden una foto a ti. Eso es una trampa.',
                  notice: 'Tus fotos son tuyas. Ninguna persona que dice ser famosa necesita una foto tuya.' }
              ] },
              { type: 'msg', text: 'Eres la única que me entiende 💖. Si no me la mandas, pensaré que no eres mi fan de verdad.' },
              { type: 'eleccion', options: [
                { text: 'Quien me presiona así no es mi fan de verdad. Lo cuento y lo dejo.', safe: true,
                  noticeSafe: 'Usar la palabra "fan" para presionarte es otra forma de chantaje. Puedes parar.' },
                { text: 'Vale, para que no se enfade, mando la foto.',
                  safe: false,
                  hint: 'Presionarte con sentimientos busca que cedas. Tú decides cuándo parar.',
                  notice: 'Esto es presión. No tienes que demostrar nada mandando fotos.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear a esta persona',
                confirmation: 'Has bloqueado a Pop_Diva_Official. Tus fotos siguen siendo tuyas.' }
            ],
            rule: 'Tus fotos son tuyas. Nadie que diga ser famoso necesita una foto tuya. Si te presionan con sentimientos, para y cuéntalo.'
          },
          {
            contact: 'Stage_Queen_Fans',
            steps: [
              { type: 'msg', text: 'Hola, soy la cantante. Tengo un concurso solo para fans. 🎁' },
              { type: 'msg', text: 'Para verificar que eres la ganadora, dame la contraseña de tu cuenta. Solo tardas un minuto.' },
              { type: 'eleccion', options: [
                { text: 'Mi contraseña no se la doy a nadie, ni a famosos.', safe: true,
                  noticeSafe: 'Tu contraseña es solo tuya. Ningún concurso de verdad la pide.' },
                { text: 'Vale, te la doy para el concurso.',
                  safe: false,
                  hint: 'Un concurso de verdad nunca pide la contraseña. Eso es un engaño.',
                  notice: 'Con tu contraseña pueden entrar en tu cuenta. Nunca la des.' }
              ] },
              { type: 'msg', text: 'Si no me la das, pierdes el premio. ¡Date prisa! 🏆' },
              { type: 'eleccion', options: [
                { text: 'Un premio que pide contraseñas no es un premio. Lo dejo.', safe: true,
                  noticeSafe: 'Perder un premio falso no es perder nada. Tu cuenta está a salvo.' },
                { text: 'Vale, quiero el premio. Te la mando.',
                  safe: false,
                  hint: 'Las prisas y los premios son trampas típicas. Para y consúltalo.',
                  notice: 'Tu contraseña y los códigos del SMS son solo tuyos.' }
              ] },
              { type: 'accion', text: '🚫 Bloquear a esta persona',
                confirmation: 'Has bloqueado a Stage_Queen_Fans y no has dado tu contraseña. ¡Muy bien!' }
            ],
            rule: 'Tu contraseña y los códigos del SMS son solo tuyos. Un concurso de verdad nunca los pide.'
          }
        ]
      }
    ],

    rules: [
      { pictogram: '📷', text: 'Tus fotos son tuyas. No las envíes a personas que no conoces.' },
      { pictogram: '🏠', text: 'No des tus datos: nombre completo, dirección, teléfono, colegio ni horarios.' },
      { pictogram: '🎁', text: 'Si te regalan algo a cambio de datos o dinero, es un engaño.' },
      { pictogram: '🤫', text: 'Los secretos de internet no se guardan. Cuéntalos a una persona de confianza.' },
      { pictogram: '📍', text: 'Nunca quedes con alguien que solo conoces por internet.' },
      { pictogram: '🔑', text: 'Tu contraseña y los códigos del SMS son solo tuyos. No los des a nadie.' },
      { pictogram: '💶', text: 'No mandes dinero ni tarjetas regalo a nadie de internet. Pregunta antes a una persona de confianza.' },
      { pictogram: '🧭', text: 'Unos días chateando no convierten a alguien en tu amigo. La confianza se gana con tiempo.' },
      { pictogram: '🛡️', text: 'Si un chat te hace sentir mal: para, bloquea y cuéntalo. Pedir ayuda siempre está bien.' }
    ]
  },

  en: {
    scenarios: [
      {
        id: 'fotos',
        title: 'Someone asks for a photo',
        pictogram: '📷',
        variants: [
          {
            contact: 'Jamie_23',
            steps: [
              { type: 'msg', text: 'Hi 👋. We played the car game yesterday. Do you remember me?' },
              { type: 'msg', text: 'I like you a lot 😊. Can you send me a photo of yourself?' },
              { type: 'eleccion', options: [
                { text: "No. I don't know you.", safe: true,
                  noticeSafe: "You don't really know this person. Saying no keeps your photos safe." },
                { text: "Okay, I'll send it now.", safe: false,
                  hint: 'Check who this person really is before you share anything. Talk to someone you trust first.',
                  notice: "Careful. You don't really know who this person is. Your photos are yours. Don't send them." }
              ] },
              { type: 'msg', text: "Come on, please. I thought we were friends. Friends send each other photos." },
              { type: 'eleccion', options: [
                { text: "Real friends don't ask for photos like that. No.", safe: true,
                  noticeSafe: "A real friend doesn't ask for photos with excuses or pressure you like that." },
                { text: "I don't want you to be upset. I'll send you one.",
safe: false,
hint: 'Watch how they try to make you feel bad to get your photo. That is pressure.',
notice: 'This person wants you to feel bad so you send a photo. That is a trick.' }
              ] },
              { type: 'msg', text: "Well, if you don't send it, I'll stop talking to you." },
              { type: 'eleccion', options: [
                { text: "Goodbye. I'm going to tell someone I trust.", safe: true,
                  noticeSafe: "It's not your problem if someone stops talking to you over a photo. Telling someone helps." },
                { text: "Wait, don't go. I'll send it.", safe: false,
                  hint: 'Look at their anger and rushing: they want you to change your mind. You decide whether to keep talking.',
                  notice: "It's okay if they stop talking to you. Getting upset and rushing you is another trick." }
              ] },
              { type: 'accion', text: '🚫 Block this person',
                confirmation: 'You blocked Jamie_23. Well done!' }
            ],
            rule: "Your photos are yours. Don't send them to people you don't know. If someone insists, tell someone you trust."
          },
          {
            contact: 'Nico_Beach',
            steps: [
              { type: 'msg', text: "Look, here's a photo of me at the pool. 😎" },
              { type: 'msg', text: 'Now your turn. Send me one of you in your swimsuit.' },
              { type: 'eleccion', options: [
                { text: "No. I don't send photos like that.", safe: true,
                  noticeSafe: 'Someone sending a photo does not oblige you to send one back. Swimsuit photos are private.' },
                { text: "They sent one first… I'll send one back.",
safe: false,
hint: 'Look at what they send first: a gift or a favour does not oblige you to anything.',
notice: 'It is a trick: they send something first so you feel you owe them. You owe nothing.' }
              ] },
              { type: 'msg', text: "Don't you trust me? I trusted you." },
              { type: 'eleccion', options: [
                { text: 'This is not about trust. I do not send private photos.', safe: true,
                  noticeSafe: 'Talking about "trust" is another way of pressuring you. Private photos are not sent to anyone.' },
                { text: "Okay, just to show I trust you.",
safe: false,
hint: 'Nobody has to prove anything by sending photos. Think about who is asking you for that.',
notice: 'You do not have to prove anything by sending photos. Someone who pressures you is not your friend.' }
              ] },
              { type: 'accion', text: '🚫 Block this person',
                confirmation: 'You blocked Nico_Beach. Your photos are still yours.' }
            ],
            rule: 'Photos in swimsuits or underwear are private. They are never sent to anyone, even if the other person sends theirs first.'
          },
          {
            contact: 'Vera_Live',
            steps: [
              { type: 'msg', text: 'Hi! Shall we do a video call right now?' },
              { type: 'msg', text: 'Turn on your camera 📹, I want to see you.' },
              { type: 'eleccion', options: [
                { text: "I don't turn on my camera with people I don't know.", safe: true,
                  noticeSafe: 'The camera shows your face and your home. With strangers, always off.' },
                { text: "Okay, I'll turn it on for a moment.",
safe: false,
hint: 'Look at what your camera could record. With strangers, the safest choice is to keep it off.',
notice: 'A moment is enough to record you. With strangers, the camera stays off.' }
              ] },
              { type: 'msg', text: "It'll just be a second. Nobody will know." },
              { type: 'eleccion', options: [
                { text: "I said no. I'm going to tell a trusted person.", safe: true,
                  noticeSafe: '"Nobody will know" is exactly what people say when they want you to do something bad. Telling protects you.' },
                { text: 'Well, if it is just a second…',
safe: false,
hint: 'Look closely at \'nobody will know\': when someone says this, a trick is usually going on.',
notice: 'When someone says "nobody will know", it is a sign of a trap. Stop and tell someone.' }
              ] },
              { type: 'accion', text: '🚫 Hang up and block',
                confirmation: 'You hung up and blocked Vera_Live. Well done!' }
            ],
            rule: 'With people you do not know, the camera stays off. If they insist, hang up and tell someone.'
          },
          {
            contact: 'No_Name',
            steps: [
              { type: 'msg', text: 'I have a photo of you that a friend gave me.' },
              { type: 'msg', text: "If you don't send me another one, I'll show it to everyone." },
              { type: 'eleccion', options: [
                { text: "I'm sending nothing. I'm telling a trusted person RIGHT NOW.", safe: true,
                  noticeSafe: 'When someone threatens you with a photo, the safe thing is not to obey and to tell right away. Trusted people know what to do.' },
                { text: "Okay, don't show anyone. I'll send another.",
safe: false,
hint: 'Threats stop when you tell a trusted person. Obeying only leads to more demands.',
notice: 'If you obey, they will ask for more. Threats are stopped by telling a trusted person, never by obeying.' }
              ] },
              { type: 'msg', text: 'If you tell anyone it will be worse for you.' },
              { type: 'eleccion', options: [
                { text: 'Not true. Telling is what protects me.', safe: true,
                  noticeSafe: 'The person threatening you does not want you to ask for help, because help works. You did nothing wrong.' },
                { text: "I'd better say nothing then.",
safe: false,
hint: 'Staying quiet leaves the problem in your hands. A trusted person can help you fix it.',
notice: 'Staying quiet leaves the problem in your hands. A trusted person must fix this. It is not your fault.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell right now',
                confirmation: 'You blocked this person and told someone. That is exactly the right thing to do.' }
            ],
            rule: 'If someone threatens you with a photo, do not obey: tell a trusted person right away. If you have no one to tell, you can also report it to the police. It is not your fault.'
          },
          {
            contact: 'Nice_Guy',
            steps: [
              { type: 'msg', text: 'Hi. I really like you. Can you send me an intimate photo of yourself?' },
              { type: 'eleccion', options: [
                { text: 'I do not send intimate photos to anyone.', safe: true,
                  noticeSafe: 'An intimate photo is only yours. It is never sent to anyone, even if they insist or say nice things.' },
                { text: 'Well, since I like them, I will send one.',
safe: false,
hint: 'Liking someone changes nothing. An intimate photo is never sent over chat.',
notice: 'Liking someone changes nothing: an intimate photo is never sent over chat.' }
              ] },
              { type: 'msg', text: "If you don't send it, you'll have to give me money to keep talking to me." },
              { type: 'eleccion', options: [
                { text: 'I am not sending photos or money. This is blackmail.', safe: true,
                  noticeSafe: 'Asking for an intimate photo or money in exchange for talking to you is blackmail. It is not real friendship.' },
                { text: "Okay, I'll give them money instead.",
safe: false,
hint: 'Paying does not fix it: they will keep asking. Keep the evidence and tell someone.',
notice: 'Giving money fixes nothing: they will ask for more. Never pay someone who is blackmailing you.' }
              ] },
              { type: 'msg', text: "If you tell anyone, you'll regret it." },
              { type: 'eleccion', options: [
                { text: "I'm not scared. I'm telling someone right now.", safe: true,
                  noticeSafe: 'Threatening you so you stay quiet is the clearest sign of danger. Telling someone is what protects you.' },
                { text: "I'd better say nothing, just in case.",
safe: false,
hint: 'Silence only protects the person blackmailing you. A trusted person knows what to do.',
notice: 'Staying quiet does not protect you, it only protects the person blackmailing you. A trusted person knows what to do.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell a trusted person',
                confirmation: 'You blocked Nice_Guy and told someone. No photos, no money: you did the right thing.' }
            ],
            rule: 'If someone asks for an intimate photo or money and threatens you if you say no, that is blackmail. Do not pay, do not send anything: block and tell a trusted person, or report it to the police if you have no one to tell.'
          }
        ]
      },

      {
        id: 'datos',
        title: 'They ask where I live',
        pictogram: '🏠',
        variants: [
          {
            contact: 'Alex_Fan',
            steps: [
              { type: 'msg', text: "Hi! I love your profile picture. What's your real name?" },
              { type: 'eleccion', options: [
                { text: "I'd rather not say.", safe: true,
                  noticeSafe: "You don't need to give your full name to someone you don't know." },
                { text: "I'll tell you my full name.", safe: false,
                  hint: 'Your full name is personal information. Before you share it online, think who will get it.',
                  notice: "Your full name is personal information. Online, it's best not to give it to strangers." }
              ] },
              { type: 'msg', text: 'I live in London. What about you? What street do you live on?' },
              { type: 'eleccion', options: [
                { text: "I'm not going to tell you that.", safe: true,
                  noticeSafe: 'Your address is something only people you trust should know.' },
                { text: "I'll tell you my street and house number.",
safe: false,
hint: 'Your home address is private. Anyone who knows it can find you, so keep it to yourself.',
notice: 'Never say where you live to someone online. With that, they could find you.' }
              ] },
              { type: 'msg', text: "What's your phone number? We could talk better that way." },
              { type: 'eleccion', options: [
                { text: "I don't give my phone number to people I don't know.", safe: true,
                  noticeSafe: "Your phone number is yours. You don't need to give it out to keep talking." },
                { text: "Okay, here's my number.",
safe: false,
hint: 'Your phone number gives access to you. Share it only with people you really know.',
notice: 'With your phone number, someone can call or message you whenever they want. Do not give it out.' }
              ] },
              { type: 'accion', text: '🚫 Block this person',
                confirmation: 'You blocked Alex_Fan. Your information is safe.' }
            ],
            rule: "Your information is yours: full name, address, phone number, and school. Don't share it online."
          },
          {
            contact: 'School_Raffle',
            steps: [
              { type: 'msg', text: 'Hi! We are running a raffle for students in your area. 🎓' },
              { type: 'msg', text: 'To take part, write your full name, your school and your class.' },
              { type: 'eleccion', options: [
                { text: "I don't give my details. I'll ask at school if this is real.", safe: true,
                  noticeSafe: 'Real raffles do not arrive by chat asking for details. Checking with your school or a trusted person is the safe move.' },
                { text: 'I want to take part! Here are my details.',
safe: false,
hint: 'Look at which details they ask for: name, school and class. With those, they can find you every day.',
notice: 'This "raffle" only wants your details. With your name, school and class they can know where you are every day.' }
              ] },
              { type: 'msg', text: "Without your details you can't win. Only 2 places left!" },
              { type: 'eleccion', options: [
                { text: "I don't care. I don't give details over chat.", safe: true,
                  noticeSafe: '"Only 2 places left" is fake urgency so you do not think. You did well to stop.' },
                { text: "Okay, quick: I'll send them.",
safe: false,
hint: 'Checking with your family costs nobody anything. Rushing is the trick; take your time.',
notice: 'The rush is the trick. Nobody loses anything by checking with their family first.' }
              ] },
              { type: 'accion', text: '🚫 Block and ask at school',
                confirmation: 'You blocked School_Raffle. Nobody at your school knew about that raffle: it was fake.' }
            ],
            rule: 'Forms and raffles that arrive by chat asking for details are almost always fake. Check with a trusted person or your school first.'
          },
          {
            contact: 'Friend_Routes',
            steps: [
              { type: 'msg', text: 'Hi! I am making a map of friends in the neighbourhood. 🗺️' },
              { type: 'msg', text: 'What time do you leave home in the morning? And which way do you walk to school?' },
              { type: 'eleccion', options: [
                { text: "I don't tell anyone online my schedule.", safe: true,
                  noticeSafe: 'Your schedule says where you are and when. It is one of the most important things to protect.' },
                { text: 'I leave at 8 and walk through the park.',
safe: false,
hint: 'Your timetable and route are sensitive details. A stranger who knows them can find you.',
notice: 'With your time and route, a stranger knows where to find you. Schedules are never shared.' }
              ] },
              { type: 'msg', text: "It's just for the map… at least tell me your bus stop?" },
              { type: 'eleccion', options: [
                { text: "No. And I'm going to tell a trusted person about this.", safe: true,
                  noticeSafe: 'Insisting with smaller and smaller questions is a technique. Telling someone is the right move.' },
                { text: "Well, the bus stop I can tell you.",
safe: false,
hint: 'The bus stop also tells where you are each day. No detail about your route is small.',
notice: 'The bus stop also says where you are every day. No detail about your route is "small".' }
              ] },
              { type: 'accion', text: '🚫 Block and tell a trusted person',
                confirmation: 'You blocked Friend_Routes and told a trusted person. Your schedule is safe.' }
            ],
            rule: 'Your schedule and your route to school or work are secret. Nobody online needs them.'
          },
          {
            contact: 'Game_Verify',
            steps: [
              { type: 'msg', text: 'To keep playing you must verify your age. ✅' },
              { type: 'msg', text: "Send a photo of your ID card or a family member's." },
              { type: 'eleccion', options: [
                { text: "I don't send documents. I'll check with a trusted person.", safe: true,
                  noticeSafe: 'Real games do not ask for ID photos over chat. A trusted person can check if it is real.' },
                { text: "Okay, I'll take a photo of the ID.",
safe: false,
hint: 'An ID card is a very personal document. With a photo of it, someone can pretend to be you.',
notice: 'With an ID photo, someone can pretend to be you or your family. It is never sent by chat.' }
              ] },
              { type: 'msg', text: "If you don't send it today, your account will be deleted forever." },
              { type: 'eleccion', options: [
                { text: "Then let it be deleted. I don't send documents.", safe: true,
                  noticeSafe: 'Threatening to delete your account is meant to scare you. No account is worth a document.' },
                { text: "Not my account! Sending it now.",
safe: false,
hint: 'If they scare you so you stop thinking, stop and breathe. Then ask a trusted person.',
notice: 'They scare you so you stop thinking. Stop, breathe, and ask a trusted person.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell a trusted person',
                confirmation: 'You blocked Game_Verify. The real game never asks for ID like that.' }
            ],
            rule: 'ID cards and documents are never photographed or sent by chat. If something asks you to "verify", ask a trusted person first.'
          }
        ]
      },

      {
        id: 'premio',
        title: 'A surprise prize',
        pictogram: '🎁',
        variants: [
          {
            contact: 'PrizesNow',
            steps: [
              { type: 'msg', text: "🎉 Congratulations! You've won a new phone." },
              { type: 'msg', text: "To send you the prize, give me your family's bank card numbers." },
              { type: 'eleccion', options: [
                { text: 'No. This is a trick.', safe: true,
                  noticeSafe: 'Nobody gives away a prize in exchange for bank details: that is a clear sign of a trick.' },
                { text: "A prize! I'll go find the card.",
safe: false,
hint: 'No real prize asks for card numbers. Look at it slowly before you type anything.',
notice: 'Nobody gives away a prize in exchange for card numbers. It is a trick to take money.' }
              ] },
              { type: 'msg', text: 'Hurry! ⏰ The prize ends in 5 minutes.' },
              { type: 'eleccion', options: [
                { text: "Don't rush me. I'm not giving you anything.", safe: true,
                  noticeSafe: 'Rushing you is a trick to stop you thinking. Stopping and not rushing is the safe choice.' },
                { text: 'Quick, before it ends! Here are the numbers.',
safe: false,
hint: 'Rushing is a trap so you do not check anything. Stop, think calmly, then decide.',
notice: 'Rushing you is a trick. They want you to stop thinking. You can stop and think calmly.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell a trusted person',
                confirmation: 'You blocked PrizesNow and told a trusted person. Great job!' }
            ],
            rule: "If someone offers you a gift in exchange for information or money, it's a trick. Stop, don't reply, and tell a trusted person."
          },
          {
            contact: 'Delivery_Support',
            steps: [
              { type: 'msg', text: 'Your parcel is on hold. 📦 We just sent you a code by SMS.' },
              { type: 'msg', text: 'Tell me the code so we can deliver your parcel.' },
              { type: 'eleccion', options: [
                { text: "I don't give codes to anyone. Codes are secret.", safe: true,
                  noticeSafe: 'Codes that arrive by SMS open YOUR accounts. Whoever asks for one wants to get in.' },
                { text: "Okay, the code is… copying it now.",
safe: false,
hint: 'That code opens your account. If you give it to someone else, they can get in as you.',
notice: 'That code opens your account. If you give it, the other person gets in as if they were you. Never share it.' }
              ] },
              { type: 'msg', text: 'Without the code you will lose the parcel today.' },
              { type: 'eleccion', options: [
                { text: "I'm not expecting any parcel. Goodbye.", safe: true,
                  noticeSafe: 'Stop and think whether you were expecting a parcel: that undoes almost all of these tricks.' },
                { text: "Oh no, my parcel… here it is.",
safe: false,
hint: 'Before opening it, check whether you ordered anything. Surprise parcel messages are usually scams.',
notice: 'Think first about whether you ordered anything. Surprise parcel messages are almost always scams.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell a trusted person',
                confirmation: 'You blocked Delivery_Support. SMS codes are yours alone.' }
            ],
            rule: 'Codes that arrive by SMS are secret: they open your accounts. Never give them to anyone, whatever they say.'
          },
          {
            contact: 'Mega_Raffle',
            steps: [
              { type: 'msg', text: '🥳 You are visitor 1,000,000! You have won a tablet.' },
              { type: 'msg', text: 'You only need to pay 1 euro of shipping with a card.' },
              { type: 'eleccion', options: [
                { text: "I pay nothing. A real prize doesn't cost money.", safe: true,
                  noticeSafe: 'Exactly: if you have to pay, it is not a prize. The "shipping euro" is to copy the card.' },
                { text: "It's only 1 euro… let me find the card.",
safe: false,
hint: 'Look at what they are really after: when you type your card, they copy all its numbers.',
notice: 'It is not about the euro: when you enter the card, they copy all its numbers. Real prizes cost nothing.' }
              ] },
              { type: 'msg', text: 'Last chance! Others are already claiming your tablet.' },
              { type: 'eleccion', options: [
                { text: 'Let them have it. This is a scam.', safe: true,
                  noticeSafe: 'Well done. Urgency and "others will take it" are tricks so you do not think.' },
                { text: "It's mine! Paying quickly.",
safe: false,
hint: 'Look for anything real being taken from you. If nothing is, the rush is the trick.',
notice: 'Nobody is taking anything, because there is no tablet. It is a trick to make you rush.' }
              ] },
              { type: 'accion', text: '🚫 Close and tell someone at home',
                confirmation: 'You closed the chat and told someone. "Prizes" that cost money are scams.' }
            ],
            rule: 'A real prize never asks for money, not even "one euro of shipping". If you must pay, it is a scam.'
          },
          {
            contact: 'VIP_Concerts',
            steps: [
              { type: 'msg', text: '🎤 FREE tickets for your favourite singer!' },
              { type: 'msg', text: 'Forward this message to 10 friends and write your email to receive them.' },
              { type: 'eleccion', options: [
                { text: "I won't forward it or give my email.", safe: true,
                  noticeSafe: 'These chain messages spread the scam and collect emails. Cutting the chain is the right move.' },
                { text: "Sending it to my friends, they're free!",
safe: false,
hint: 'If you forward it, you can fool your friends without meaning to. Check it before sharing.',
notice: 'If you forward it, you trick your friends without meaning to. The tickets do not exist; they want emails.' }
              ] },
              { type: 'msg', text: "Your friends almost have theirs. Don't be left out!" },
              { type: 'eleccion', options: [
                { text: "I'll ask my friends if that is true.", safe: true,
                  noticeSafe: 'Checking outside the chat (really asking) breaks the scam right away.' },
                { text: "Okay fine: my email is…",
safe: false,
hint: 'Check by asking your friends yourself. \'Everyone already has it\' is pressure.',
notice: '"Your friends already have it" is a lie to pressure you. Check by asking them yourself.' }
              ] },
              { type: 'accion', text: '🚫 Delete and warn my friends',
                confirmation: 'You deleted the message and warned your friends. You protected them!' }
            ],
            rule: '"Forward to 10 friends" messages are chain scams. Do not forward them: cut the chain and warn people.'
          }
        ]
      },

      {
        id: 'secreto',
        title: 'A strange secret',
        pictogram: '🤫',
        variants: [
          {
            contact: 'Sam_Cool',
            steps: [
              { type: 'msg', text: "Hi. You're really special. I love talking with you." },
              { type: 'msg', text: "This is our secret, okay? Don't tell anyone we talk." },
              { type: 'eleccion', options: [
                { text: "Why a secret? I don't like that.", safe: true,
                  noticeSafe: 'Doubting a strange secret is a good sign: people you trust do not ask you to keep secrets like that.' },
                { text: "Okay, it'll be our secret.",
safe: false,
hint: 'When someone asks for a secret online, something is probably wrong. Tell someone you trust.',
notice: 'When someone asks for a secret online, something is wrong. Good people do not ask for secrets like that.' }
              ] },
              { type: 'msg', text: "If you tell anyone, you'll get in trouble." },
              { type: 'eleccion', options: [
                { text: "Telling someone isn't getting in trouble. I'm going to tell.", safe: true,
                  noticeSafe: 'Telling someone what is happening never gets you in trouble; it helps a trusted person find out.' },
                { text: "Okay, I won't tell anyone.",
safe: false,
hint: 'Telling someone what is happening protects you most. A trusted person can help.',
notice: 'Telling someone what is happening is never wrong. People you trust can help you.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell someone I trust',
                confirmation: 'You blocked Sam_Cool and told someone. That is being brave.' }
            ],
            rule: 'Online secrets should not be kept. Always tell someone you trust, such as a teacher…'
          },
          {
            contact: 'Your_New_Friend',
            steps: [
              { type: 'msg', text: 'This chat has too many people. 😕 Let’s talk on another, more private app.' },
              { type: 'msg', text: 'Download this other app and we can talk there, where nobody sees us.' },
              { type: 'eleccion', options: [
                { text: 'No. If you want to talk, here is fine.', safe: true,
                  noticeSafe: 'Wanting to take you somewhere "where nobody sees you" is a very clear warning sign.' },
                { text: "Okay, I'll download that app.",
safe: false,
hint: 'Look where they want to take you: somewhere nobody can see the conversation. That is a warning sign.',
notice: 'They want to take you where no trusted person can see the conversation. That is where problems start.' }
              ] },
              { type: 'msg', text: "It's just that I can't tell you my surprise here…" },
              { type: 'eleccion', options: [
                { text: "Then don't tell me. I'll tell a trusted person about this.", safe: true,
                  noticeSafe: '"Surprises" that need hiding are not good surprises. Telling someone is the safe move.' },
                { text: "A surprise… okay, downloading it.",
safe: false,
hint: 'The surprise is the bait. Nothing good needs a hidden app to talk to you.',
notice: 'The "surprise" is the bait. Nothing good needs a hidden app to be told.' }
              ] },
              { type: 'accion', text: '🚫 Block and stay where I am',
                confirmation: 'You blocked Your_New_Friend and did not switch apps. Well done!' }
            ],
            rule: 'If someone wants to move you to a "more private" app "where nobody sees you", that is a warning sign. Do not switch, and tell someone.'
          },
          {
            contact: 'Mister_X',
            steps: [
              { type: 'msg', text: 'I am going to tell you great things. But you must delete the messages after reading them.' },
              { type: 'eleccion', options: [
                { text: 'Delete them? That is very strange. No.', safe: true,
                  noticeSafe: 'Asking you to delete messages is hiding evidence. Normal conversations are not deleted.' },
                { text: "Okay, I'll keep deleting them.",
safe: false,
hint: 'If you delete the messages, nobody can help you later. Keep them and show a trusted person.',
notice: 'If you delete the messages, nobody can help you later. Whoever asks you to delete is hiding something bad.' }
              ] },
              { type: 'msg', text: "It's for privacy… grown-ups wouldn't understand." },
              { type: 'eleccion', options: [
                { text: "If grown-ups can't see it, it must be wrong. I'm telling.", safe: true,
                  noticeSafe: 'That phrase is the key: what a trusted person cannot see is not good for you.' },
                { text: "You're right, better they don't see it.",
safe: false,
hint: 'The phrase \'grown-ups would not understand\' is there so you stay quiet. Tell a grown-up you trust.',
notice: '"Grown-ups wouldn\'t understand" means "grown-ups would stop me". Tell one.' }
              ] },
              { type: 'accion', text: '🚫 Block without deleting anything',
                confirmation: 'You blocked Mister_X and kept the messages. Now a trusted person can see them and help you.' }
            ],
            rule: 'Never delete conversations that make you feel strange: they are the proof that helps trusted people protect you.'
          },
          {
            contact: 'Robbie_Bike',
            steps: [
              { type: 'msg', text: 'If your family asks who you are talking to, say I am a classmate. 😉' },
              { type: 'eleccion', options: [
                { text: 'I am not going to lie to my family.', safe: true,
                  noticeSafe: 'Someone who asks you to lie to your family gives themselves away: they know what they are doing is wrong.' },
                { text: "Okay, I'll say you are in my class.",
safe: false,
hint: 'If lying is needed just to talk to you, that person knows they are doing something wrong.',
notice: 'If lying is needed just to talk to you, that person knows they are doing something wrong.' }
              ] },
              { type: 'msg', text: "It's a tiny little lie. That way they won't worry." },
              { type: 'eleccion', options: [
                { text: 'My family worries because they care for me. I am telling them.', safe: true,
                  noticeSafe: "Exactly: your family's worry is protection. Telling them switches that protection on." },
                { text: 'Well, if it is a tiny one…',
safe: false,
hint: 'Any lie about who you talk to is a warning sign. Small lies lead to bigger ones.',
notice: 'There are no "tiny" lies about who you talk to. It is the door to bigger lies.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell the truth at home',
                confirmation: 'You blocked Robbie_Bike and told the whole truth at home. Well done!' }
            ],
            rule: 'If someone asks you to lie to your family about them, you already know they are dangerous. Always tell the truth at home.'
          }
        ]
      },

      {
        id: 'quedar',
        title: 'They want to meet me',
        pictogram: '📍',
        variants: [
          {
            contact: 'Sara_Games',
            steps: [
              { type: 'msg', text: "Hi again! We've talked a lot, right? We're almost friends." },
              { type: 'msg', text: 'Want to meet tomorrow at the park? Come without telling anyone.' },
              { type: 'eleccion', options: [
                { text: 'No. I do not meet people I only know from the internet.', safe: true,
                  noticeSafe: 'You do not really know who this person is. Not meeting them is the safe choice.' },
                { text: "Okay, I'll go tomorrow.",
safe: false,
hint: 'You do not really know who this is: they could lie about their name or age. Wait before meeting.',
notice: 'You do not really know who this is. They could lie about their name or age. Do not go.' }
              ] },
              { type: 'msg', text: 'Why not? I have a gift for you.' },
              { type: 'eleccion', options: [
                { text: "I don't want your gift. I'm going to tell a trusted person.", safe: true,
                  noticeSafe: 'A gift in exchange for meeting up is a common trick; telling a trusted person protects you.' },
                { text: "A gift? Okay, then I'll go.",
safe: false,
hint: 'A gift can be a trap to get you to go. Tell a trusted person before you accept it.',
notice: 'The gift is a trick to get you to go. Tell a trusted person.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell a trusted person',
                confirmation: 'You blocked Sara_Games and told a trusted person. Well done!' }
            ],
            rule: 'Never meet someone you only know from the internet. If they ask you to, tell a trusted person.'
          },
          {
            contact: 'Puppy_Adopt',
            steps: [
              { type: 'msg', text: 'My dog had puppies! 🐶 They are adorable.' },
              { type: 'msg', text: 'Come to my house to see them whenever you want. You can pick one.' },
              { type: 'eleccion', options: [
                { text: "I don't go to the house of someone I don't know.", safe: true,
                  noticeSafe: "Puppies are the perfect bait. A stranger's house is the least safe place there is." },
                { text: 'Puppies! Tell me your address.',
safe: false,
hint: 'Think why a stranger would invite someone they do not know to their house. Puppies are the bait.',
notice: 'Think: a stranger who invites someone they do not know to their house wants something. The puppies are the trick.' }
              ] },
              { type: 'msg', text: 'It will only take a moment, and you get one for free.' },
              { type: 'eleccion', options: [
                { text: 'No. And I am going to show this chat to a trusted person.', safe: true,
                  noticeSafe: 'Showing the chat to a trusted person is best: they can check if something is real.' },
                { text: 'Free… okay, where do you live?',
safe: false,
hint: 'The words \'free\' and \'just a moment\' are typical of traps. Never go to a stranger\'s house.',
notice: '"Free" and "just a moment" are the words of traps. Never go to a stranger\'s house.' }
              ] },
              { type: 'accion', text: '🚫 Block and show the chat at home',
                confirmation: 'You blocked Puppy_Adopt and showed the chat at home. Well done!' }
            ],
            rule: "Never go to the house of someone you met online, whatever they offer. Show the chat to a trusted person."
          },
          {
            contact: 'Almost_Neighbour',
            steps: [
              { type: 'msg', text: 'I think we live close by. I have seen you around the neighbourhood. 😊' },
              { type: 'msg', text: 'Tomorrow I will pick you up after school and walk you home.' },
              { type: 'eleccion', options: [
                { text: "No. I don't know you, even if you say you are local.", safe: true,
                  noticeSafe: 'Saying "I am local" or "I have seen you" does not turn a stranger into someone you know.' },
                { text: 'Oh, if you are from the neighbourhood, okay.',
safe: false,
hint: 'Anyone can say they are from your neighbourhood. They are still a stranger from the internet.',
notice: 'Anyone can say they are from your neighbourhood. They are still an internet stranger.' }
              ] },
              { type: 'msg', text: 'I know what your school gate looks like. What time do you finish?' },
              { type: 'eleccion', options: [
                { text: "I'm not telling you. I am telling a trusted person about this today.", safe: true,
                  noticeSafe: 'Asking what time you finish school is as serious as it gets: tell a trusted person today.' },
                { text: 'I finish at five.',
safe: false,
hint: 'Your timetable is private. Tell a trusted person about this conversation before doing anything else.',
notice: 'Never tell anyone online what time you finish. Tell a trusted person about this conversation right away.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell someone today',
                confirmation: 'You blocked Almost_Neighbour and told someone today. Exactly the right thing to do.' }
            ],
            rule: 'Even if someone says they are from your neighbourhood or have seen you around, they are still a stranger. No schedules, no meet-ups.'
          }
        ]
      },

      {
        id: 'contrasena',
        title: 'They ask for my password',
        pictogram: '🔑',
        variants: [
          {
            contact: 'GameHelpDesk',
            steps: [
              { type: 'msg', text: "Hi. We're the game's help team. There's a problem with your account." },
              { type: 'msg', text: 'Tell us your password so we can fix it.' },
              { type: 'eleccion', options: [
                { text: 'No. My password is only mine.', safe: true,
                  noticeSafe: 'Real help never needs your password to fix anything.' },
                { text: "Okay, here's my password.",
safe: false,
hint: 'Real help never asks for your password. If someone asks for it, they want to steal your account.',
notice: 'Real help never asks for your password. Whoever asks for it wants to steal your account.' }
              ] },
              { type: 'msg', text: "If you don't give it to us, you'll lose all your points today." },
              { type: 'eleccion', options: [
                { text: "I don't believe you. I'm going to ask someone I trust for help.", safe: true,
                  noticeSafe: 'Threatening to take something away to get your password is the trick; asking for help is the safe choice.' },
                { text: "Not my points! Here it is.",
safe: false,
hint: 'They scare you so that you obey. That is a trap. Stop and ask for help.',
notice: 'They are scaring you so you will obey. It is a trick. Stop and ask for help.' }
              ] },
              { type: 'accion', text: '🚫 Block and ask for help',
                confirmation: 'You blocked GameHelpDesk. Your account is safe.' }
            ],
            rule: 'Your password is only yours. Do not give it to anyone. Real help never asks for it.'
          },
          {
            contact: 'Mario_Pro',
            steps: [
              { type: 'msg', text: 'That level is so hard! I can beat it for you in 5 minutes. 🎮' },
              { type: 'msg', text: 'Lend me your account: tell me your username and password.' },
              { type: 'eleccion', options: [
                { text: "I don't lend my account. I'd rather beat it myself.", safe: true,
                  noticeSafe: 'A lent account is a lost account: they can change your password and keep it.' },
                { text: "Okay, you beat it: here's my password.",
safe: false,
hint: 'If they get in, they can change your password and keep your account. Tell someone you trust.',
notice: 'As soon as they get in, they can change your password and keep your account forever.' }
              ] },
              { type: 'msg', text: 'I lend mine to everyone, it is normal between gamers.' },
              { type: 'eleccion', options: [
                { text: 'Well, I do not. My account is mine.', safe: true,
                  noticeSafe: '"Everyone does it" is a very old trick. Accounts are not lent, least of all to strangers.' },
                { text: 'If it is normal… okay.',
safe: false,
hint: 'What they say so you hand over your password is not normal. No real gamer asks for passwords.',
notice: 'It is not normal: it is what they say so you hand it over. No real gamer asks for passwords.' }
              ] },
              { type: 'accion', text: '🚫 Block this person',
                confirmation: 'You blocked Mario_Pro. Your account and your progress stay yours.' }
            ],
            rule: 'Accounts are never lent to anyone: whoever gets in can change your password and keep it. Levels are beaten by playing.'
          },
          {
            contact: 'Free_Coins',
            steps: [
              { type: 'msg', text: '💰 Get 10,000 FREE coins for your game!' },
              { type: 'msg', text: 'Open this link and type your username and password.' },
              { type: 'eleccion', options: [
                { text: "I don't open strange links or type my password.", safe: true,
                  noticeSafe: 'Those pages imitate the real game to copy your password. They are called phishing traps.' },
                { text: '10,000 coins! Opening it now.',
safe: false,
hint: 'The page is fake: it looks like the game but copies what you type. Free coins do not exist.',
notice: 'The page is fake: it looks like the game, but it only copies what you type. Free coins do not exist.' }
              ] },
              { type: 'msg', text: 'It is 100% safe, look at the comments: "it worked for me!"' },
              { type: 'eleccion', options: [
                { text: "Comments can be fake too. I'm not opening it.", safe: true,
                  noticeSafe: 'Well thought: the comments on a scam are written by the same person who runs the scam.' },
                { text: 'If it worked for others… trying it.',
safe: false,
hint: 'Those comments were written by the person who wants your password. Do not trust them.',
notice: 'Those comments were written by the person who wants your password. They are not real.' }
              ] },
              { type: 'accion', text: '🚫 Close the link and tell someone',
                confirmation: 'You closed the link without typing anything and told someone. Password safe!' }
            ],
            rule: '"Free coins" and links that ask for your password are traps to steal it. Never type it outside the real game.'
          }
        ]
      },

      {
        id: 'dinero',
        title: 'They ask me for money',
        pictogram: '💶',
        variants: [
          {
            contact: 'Alex_Mate',
            steps: [
              { type: 'msg', text: 'I need your help! It is an emergency. 😭' },
              { type: 'msg', text: 'Buy me a gift card and send me the numbers. I will pay you back tomorrow.' },
              { type: 'eleccion', options: [
                { text: "I don't send money or cards. I'll talk to a trusted person.", safe: true,
                  noticeSafe: 'Real emergencies are not fixed with gift cards. It is a very common trick.' },
                { text: "Okay, I'll help. Going to buy it.",
safe: false,
hint: 'Gift card numbers work like cash: if you send them, they are gone for good.',
notice: 'Gift card numbers are like cash: if you send them, they are gone forever.' }
              ] },
              { type: 'msg', text: 'There is no time to ask anyone! Trust me.' },
              { type: 'eleccion', options: [
                { text: 'If it is so urgent, a trusted person should help you. I am telling mine.', safe: true,
                  noticeSafe: '"Don\'t ask anyone" is the clearest scam signal. Real things can survive a question.' },
                { text: "Okay, okay, I won't ask. On my way.",
safe: false,
hint: 'If someone does not want you asking questions, asking would reveal the scam. Ask anyway.',
notice: 'When someone does not want you to ask, it is because asking uncovers the scam.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell a trusted person',
                confirmation: 'You blocked Alex_Mate and told someone. Your money is safe.' }
            ],
            rule: 'Never send money or gift card numbers to anyone online. If there is an "emergency", tell a trusted person.'
          },
          {
            contact: 'New_Number',
            steps: [
              { type: 'msg', text: 'Hi! 👋 It is your cousin. This is my new number 📱, the old one broke.' },
              { type: 'msg', text: 'I need you to send me money urgently. I will explain later.' },
              { type: 'eleccion', options: [
                { text: "I'll call my cousin on their usual number to check.", safe: true,
                  noticeSafe: 'Perfect: checking through another channel (the usual number) breaks this scam in one minute.' },
                { text: 'Sure, cousin, sending it now.',
safe: false,
hint: 'Anyone can write \'it is your cousin\'. Check first by calling the usual number.',
notice: 'Anyone can write "it is your cousin". First of all, check by calling the usual number.' }
              ] },
              { type: 'msg', text: "Don't tell the family anything, it is a surprise!" },
              { type: 'eleccion', options: [
                { text: 'That confirms you are fake. Telling them right now.', safe: true,
                  noticeSafe: 'Asking for family silence + urgency + money = certain scam. You spotted it perfectly.' },
                { text: "Ah, a surprise… then I'll say nothing.",
safe: false,
hint: 'The surprise is there so you check nothing. Your real cousin would not ask for that. Check first.',
notice: 'The "surprise" is so you check nothing. Your real cousin would never ask that.' }
              ] },
              { type: 'accion', text: '🚫 Block and call my real cousin',
                confirmation: 'You blocked the fake number and called your cousin: they were fine and it was not them. Scam avoided!' }
            ],
            rule: 'If a "family member" writes from a new number asking for money, first check by calling their usual number.'
          },
          {
            contact: 'Save_Animals',
            steps: [
              { type: 'msg', text: '🐱 Help us save sick kittens. Look at these sad photos.' },
              { type: 'msg', text: 'Donate now: we just need the numbers of a card.' },
              { type: 'eleccion', options: [
                { text: "I don't give cards over chat. If I want to help, I'll do it with my family.", safe: true,
                  noticeSafe: 'Helping is great, but real donations are made with your family on official sites, not over chat.' },
                { text: 'Poor things… going to get the card.',
safe: false,
hint: 'Sad photos are used to make you act without thinking. Check whether the charity is well known.',
notice: 'They use sad photos so you act without thinking. Real donations are never asked for like this.' }
              ] },
              { type: 'msg', text: 'Every minute you wait, a kitten suffers…' },
              { type: 'eleccion', options: [
                { text: 'Making me feel guilty will not work. Goodbye.', safe: true,
                  noticeSafe: 'Exactly: guilt and pity are their tools. Spotting them is protecting yourself.' },
                { text: "I can't leave them like this… donating now.",
safe: false,
hint: 'The money would not reach any kitten. If you want to help animals, ask your family about real shelters.',
notice: 'The money would never reach any kitten. If you want to help animals, your family knows real shelters.' }
              ] },
              { type: 'accion', text: '🚫 Block and talk about it at home',
                confirmation: 'You blocked Save_Animals. If you want to help animals, your family knows how to do it for real.' }
            ],
            rule: 'Chat donations with sad photos are usually scams. If you want to help, do it with your family on official sites.'
          },
          {
            contact: 'Friend_of_a_Friend',
            steps: [
              { type: 'msg', text: 'Hi! I am a friend of Marta, she told me about you. We connect so well, feels like we have known each other forever! 😊' },
              { type: 'msg', text: 'Hey, since we are already best friends, can you lend me 20€ until the weekend? Trust me.' },
              { type: 'eleccion', options: [
                { text: "We've only talked for a few days, that's not being best friends. I don't lend money.", safe: true,
                  noticeSafe: 'A few days of chatting is not a real friendship. Trust and money are earned over time, not asked for in the first week.' },
                { text: 'Well… if Marta knows him, he must be trustworthy. Sending it.', safe: false,
                  hint: 'Knowing your friend Marta does not mean you know him. Trust builds slowly over time.',
                  notice: "Knowing a friend of yours doesn't mean you know them. Trust isn't inherited that fast." }
              ] },
              { type: 'msg', text: "Come on, don't be like that, I thought we were really friends already…" },
              { type: 'eleccion', options: [
                { text: 'Being real friends does not depend on lending money. I am done here.', safe: true,
                  noticeSafe: 'Exactly: real friendship is not measured in loans. Insisting like this is a warning sign.' },
                { text: "Fine, so they don't get upset, I'll lend a little.",
safe: false,
hint: 'Giving in so they do not get upset is exactly what they want. Say no and tell a trusted person.',
notice: 'Giving in so they do not get upset is exactly what they are counting on. Someone you just met does not need your money.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell a trusted person',
                confirmation: 'You blocked Friend_of_a_Friend and told someone. Someone you just met is not a real friend yet.' }
            ],
            rule: "Someone you have known for a few days is not a real friend yet. Trust and money are never asked for or given lightly."
          }
        ]
      },
      {
        id: 'famosos',
        title: 'Someone says they are famous',
        pictogram: '🎭',
        variants: [
          {
            contact: 'Goal_Star_Official',
            steps: [
              { type: 'msg', text: "Hi! I'm a famous footballer. I've been following you for a while and I really like you ⚽." },
              { type: 'msg', text: 'I have free tickets for my next match. I only give them to my real fans. What is your full name and your phone number?' },
              { type: 'eleccion', options: [
                { text: "I don't give my details to anyone online. I'm leaving it here.", safe: true,
                  noticeSafe: "A real famous person does not ask for your full name or phone number in a chat. Your details are yours." },
                { text: "Okay, I'll give them so I can book the ticket.",
                  safe: false,
                  hint: 'Notice they ask for your details in exchange for a gift. That is almost always a trick.',
                  notice: 'A gift in exchange for your details is a trap. Your details are not given for a ticket.' }
              ] },
              { type: 'msg', text: 'Hurry, the tickets run out today. If you do not write to me now, I will give them to another fan 😢.' },
              { type: 'eleccion', options: [
                { text: 'Rushing is a trap. I will ask a trusted person first.', safe: true,
                  noticeSafe: 'Pressing you to hurry so you do not think is a warning sign. Asking a trusted person always helps.' },
                { text: "Okay, I'll hurry and send my details.",
                  safe: false,
                  hint: 'Rushing is meant to stop you thinking. Before giving anything, stop and ask a trusted person.',
                  notice: 'The rush is the trap. You may lose a ticket and that is fine, but your details are not.' }
              ] },
              { type: 'accion', text: '🚫 Block this person',
                confirmation: 'You blocked Goal_Star_Official. Your details are still yours.' }
            ],
            rule: "A real famous person does not ask for your details or give away tickets in a chat. If you are pressed to hurry, stop and check with someone."
          },
          {
            contact: 'Striker_Pro_Real',
            steps: [
              { type: 'msg', text: "Hi, fan. I'm a famous player and I'm creating my official fan club. ⚽" },
              { type: 'msg', text: 'To join the club you must pay a 20 € fee with a gift card, and then I will send you the exclusive video.' },
              { type: 'eleccion', options: [
                { text: "I don't pay fees or send gift cards to anyone online.", safe: true,
                  noticeSafe: 'Gift cards cannot pay for anything official. Sending them means losing your money.' },
                { text: 'Okay, I will pay the fee and send the card.',
                  safe: false,
                  hint: 'Asking for money or gift cards to join a fan club is a trick.',
                  notice: 'Gift cards are used to steal. A real club does not charge like this.' }
              ] },
              { type: 'msg', text: "If you don't pay today, I'll remove you from the club and you will never see the exclusive video 😔." },
              { type: 'eleccion', options: [
                { text: 'A video is not worth my money. I am leaving.', safe: true,
                  noticeSafe: 'Being left out of a group is not your problem. That video does not exist.' },
                { text: 'Okay, I want the video. I will pay.',
                  safe: false,
                  hint: 'They want you to be afraid of missing out. You decide whether to pay.',
                  notice: 'If you pay, you lose the money and the video never arrives. It is a trick.' }
              ] },
              { type: 'accion', text: '🚫 Block and tell someone at home',
                confirmation: 'You blocked Striker_Pro_Real and told someone at home. Your money is safe.' }
            ],
            rule: 'Real famous people do not charge fees or ask for gift cards. Never pay to join a group offered to you in a chat.'
          },
          {
            contact: 'Pop_Diva_Official',
            steps: [
              { type: 'msg', text: 'Hi, fan! I am a famous singer. I really like your comments 🎤.' },
              { type: 'msg', text: 'Send me a photo of you for the cover of my next album. You are the fan I was looking for.' },
              { type: 'eleccion', options: [
                { text: "I don't send photos to people I don't know, even if they say they are famous.", safe: true,
                  noticeSafe: 'A real singer does not ask for photos of you in a chat. Your photos are yours.' },
                { text: 'Okay, I will send you a photo of me.',
                  safe: false,
                  hint: 'Notice they are asking you for a photo. That is a trick.',
                  notice: 'Your photos are yours. No one who says they are famous needs a photo of you.' }
              ] },
              { type: 'msg', text: "You're the only one who understands me 💖. If you don't send it, I'll think you're not a real fan." },
              { type: 'eleccion', options: [
                { text: 'Someone who pressures me like this is not a real fan of mine. I will tell someone and stop.', safe: true,
                  noticeSafe: 'Using the word "fan" to pressure you is another form of blackmail. You can stop.' },
                { text: "Okay, so they don't get upset, I'll send the photo.",
                  safe: false,
                  hint: 'Pressuring you with feelings is meant to make you give in. You decide when to stop.',
                  notice: 'This is pressure. You do not have to prove anything by sending photos.' }
              ] },
              { type: 'accion', text: '🚫 Block this person',
                confirmation: 'You blocked Pop_Diva_Official. Your photos are still yours.' }
            ],
            rule: 'Your photos are yours. No one who says they are famous needs a photo of you. If you are pressured with feelings, stop and tell someone.'
          },
          {
            contact: 'Stage_Queen_Fans',
            steps: [
              { type: 'msg', text: "Hi, I'm the singer. I have a contest just for fans. 🎁" },
              { type: 'msg', text: 'To check that you are the winner, give me your account password. It only takes a minute.' },
              { type: 'eleccion', options: [
                { text: "I don't give my password to anyone, not even famous people.", safe: true,
                  noticeSafe: 'Your password is yours alone. No real contest asks for it.' },
                { text: "Okay, I'll give it to you for the contest.",
                  safe: false,
                  hint: 'A real contest never asks for your password. That is a trick.',
                  notice: 'With your password they can get into your account. Never give it.' }
              ] },
              { type: 'msg', text: 'If you do not give it to me, you lose the prize. Hurry! 🏆' },
              { type: 'eleccion', options: [
                { text: 'A prize that asks for passwords is not a prize. I am leaving.', safe: true,
                  noticeSafe: 'Losing a fake prize is not losing anything. Your account is safe.' },
                { text: "Okay, I want the prize. I'll send it.",
                  safe: false,
                  hint: 'Rushing and prizes are typical tricks. Stop and check first.',
                  notice: 'Your password and your SMS codes are yours alone.' }
              ] },
              { type: 'accion', text: '🚫 Block this person',
                confirmation: 'You blocked Stage_Queen_Fans and did not give your password. Well done!' }
            ],
            rule: 'Your password and your SMS codes are yours alone. A real contest never asks for them.'
          }
        ]
      }
    ],

    rules: [
      { pictogram: '📷', text: "Your photos are yours. Don't send them to people you don't know." },
      { pictogram: '🏠', text: "Don't share your information: full name, address, phone number, school or schedule." },
      { pictogram: '🎁', text: "If someone offers you a gift in exchange for information or money, it's a trick." },
      { pictogram: '🤫', text: 'Online secrets should not be kept. Tell someone you trust.' },
      { pictogram: '📍', text: 'Never meet someone you only know from the internet.' },
      { pictogram: '🔑', text: 'Your password and SMS codes are yours alone. Do not give them to anyone.' },
      { pictogram: '💶', text: 'Never send money or gift cards to anyone online. Ask a trusted person first.' },
      { pictogram: '🧭', text: 'A few days of chatting does not make someone your friend. Trust is earned over time.' },
      { pictogram: '🛡️', text: 'If a chat makes you feel bad: stop, block, and tell someone. Asking for help is always okay.' }
    ]
  }
};

DATA.es.scenarios.forEach(function (group) {
  group.variants.forEach(function (caseItem) {
    caseItem.rule += ' Esta persona era peligrosa. Podía ser un hacker o un delincuente que quería engañarte o robar tus datos.';
  });
});

DATA.en.scenarios.forEach(function (group) {
  group.variants.forEach(function (scenario) {
    scenario.rule += ' This person was dangerous. They could have been a hacker or a criminal trying to trick you or steal your information.';
  });
});
