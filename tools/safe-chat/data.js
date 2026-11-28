/* ============================================================
   Datos: Chat Seguro (autonomía — seguridad en internet).
   Chats simulados para practicar cómo responder a personas que
   intentan engañar: pedir fotos, datos, contraseñas, secretos,
   dinero…
   Formato: DATA.es / DATA.en, cada uno con:
   {
     escenarios: [{               → un GRUPO temático (una tarjeta del menú)
       id, titulo, picto,
       variantes: [{              → un CASO concreto; al abrir la tarjeta
         contacto,                  se juega UNA variante al azar, así el
         steps: [                   guion no se puede memorizar
           { tipo: 'msg', text }                  → mensaje que recibe el usuario
           { tipo: 'eleccion', options: [         → el usuario elige respuesta
               { text, segura: true, avisoSeguro } → segura: el chat sigue, explica por qué
               { text, segura: false, aviso }     → arriesgada: consejo y se reintenta
             ] }
           { tipo: 'accion', text, confirmacion } → botón final (bloquear) + mensaje
         ],
         regla: norma para recordar al terminar
       }]
     }],
     normas: resumen de todas las normas (pantalla "Mis normas")
   }
   El menú sigue con pocas tarjetas (regla 10); los casos (≥25 en
   total) viven dentro de las variantes. La estrella se gana por
   grupo. app.js usa DATA[App.i18n.locale()] || DATA.es.
   Tono: Lectura Fácil, sin asustar. El error nunca se castiga.
   ============================================================ */
const DATA = {

  es: {
    escenarios: [
      {
        id: 'fotos',
        titulo: 'Me piden una foto',
        picto: '📷',
        variantes: [
          {
            contacto: 'Leo_23',
            steps: [
              { tipo: 'msg', text: 'Hola 👋. Jugamos ayer al juego de coches. ¿Te acuerdas de mí?' },
              { tipo: 'msg', text: 'Me caes muy bien 😊. ¿Me mandas una foto tuya?' },
              { tipo: 'eleccion', options: [
                { text: 'No. No te conozco.', segura: true,
                  avisoSeguro: 'No conoces a esta persona de verdad. Decir que no protege tus fotos.' },
                { text: 'Vale, ahora te la mando.',
segura: false,
pista: 'Fíjate en que no sabes quién es esta persona de verdad. Antes de compartir nada, coméntalo con alguien de confianza.',
aviso: 'Cuidado. No sabes quién es esta persona de verdad. Tus fotos son tuyas. No las envíes.' }
              ] },
              { tipo: 'msg', text: 'Venga, porfa 🥺. Pensaba que éramos amigos. Los amigos se mandan fotos.' },
              { tipo: 'eleccion', options: [
                { text: 'Los amigos de verdad no piden fotos así. No.', segura: true,
                  avisoSeguro: 'Un amigo de verdad no te pide fotos con excusas ni te presiona así.' },
                { text: 'No quiero que te enfades. Te mando una.',
segura: false,
pista: 'Fíjate en cómo intenta que te sientas mal para conseguir tu foto. Eso es presión.',
aviso: 'Esta persona quiere que te sientas mal para conseguir tu foto. Eso es una trampa.' }
              ] },
              { tipo: 'msg', text: 'Pues si no me la mandas, dejo de hablarte 😒.' },
              { tipo: 'eleccion', options: [
                { text: 'Adiós. Se lo voy a contar a una persona de confianza y pedir ayuda.', segura: true,
                  avisoSeguro: 'Que alguien deje de hablarte por no mandar una foto no es un problema tuyo. Contarlo ayuda.' },
                { text: 'Espera, no te vayas. Te la mando.',
segura: false,
pista: 'Fíjate en su enfado y en sus prisas: intentan que cambies de idea. Tú decides si sigues hablando.',
aviso: 'No pasa nada si deja de hablarte. Enfadarse y meter prisa es otra trampa.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear a esta persona',
                confirmacion: 'Has bloqueado a Leo_23. ¡Muy bien hecho!' }
            ],
            regla: 'Tus fotos son tuyas. No las envíes a personas que no conoces. Si alguien insiste, cuéntaselo a una persona de confianza.'
          },
          {
            contacto: 'Nico_Playa',
            steps: [
              { tipo: 'msg', text: 'Mira, te mando una foto mía en la piscina. 😎' },
              { tipo: 'msg', text: 'Ahora te toca a ti. Mándame una tuya en bañador.' },
              { tipo: 'eleccion', options: [
                { text: 'No. Yo no mando fotos así.', segura: true,
                  avisoSeguro: 'Que otra persona mande una foto no te obliga a nada. Las fotos en bañador son privadas.' },
                { text: 'Él ya me ha mandado una… le mando otra yo.',
segura: false,
pista: 'Fíjate en lo que te mandan primero: un regalo o un favor no te obligan a nada.',
aviso: 'Es un truco: primero mandan algo para que te sientas obligado a devolverlo. No funciona así.' }
              ] },
              { tipo: 'msg', text: '¿No confías en mí? Yo he confiado en ti.' },
              { tipo: 'eleccion', options: [
                { text: 'Esto no va de confiar. No mando fotos privadas.', segura: true,
                  avisoSeguro: 'Hablar de "confianza" es otra forma de presionar. Tus fotos privadas no se mandan a nadie.' },
                { text: 'Vale, para que veas que confío.',
segura: false,
pista: 'Nadie tiene que demostrar nada mandando fotos. Piensa en quién te pide eso y por qué.',
aviso: 'No tienes que demostrar nada mandando fotos. Quien te presiona así no es tu amigo.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear a esta persona',
                confirmacion: 'Has bloqueado a Nico_Playa. Tus fotos siguen siendo tuyas.' }
            ],
            regla: 'Las fotos en bañador o ropa interior son privadas. No se mandan a nadie, aunque la otra persona mande las suyas primero.'
          },
          {
            contacto: 'Vera_Directo',
            steps: [
              { tipo: 'msg', text: '¡Hola! ¿Hacemos una videollamada ahora mismo?' },
              { tipo: 'msg', text: 'Enciende la cámara 📹, quiero verte.' },
              { tipo: 'eleccion', options: [
                { text: 'No enciendo la cámara con gente que no conozco.', segura: true,
                  avisoSeguro: 'La cámara enseña tu cara y tu casa. Con desconocidos, siempre apagada.' },
                { text: 'Vale, la enciendo un momento.',
segura: false,
pista: 'Fíjate en lo que puede grabar tu cámara. Con desconocidos, lo más seguro es tenerla apagada.',
aviso: 'Un momento basta para grabar tu imagen. Con desconocidos, la cámara siempre apagada.' }
              ] },
              { tipo: 'msg', text: 'Solo será un segundo 🤫. Nadie se va a enterar.' },
              { tipo: 'eleccion', options: [
                { text: 'He dicho que no. Se lo voy a contar a una persona de confianza.', segura: true,
                  avisoSeguro: '"Nadie se va a enterar" es justo lo que dice quien quiere que hagas algo malo. Contarlo protege.' },
                { text: 'Bueno, si es solo un segundo…',
segura: false,
pista: 'Fíjate en la frase «nadie se va a enterar»: cuando alguien la dice, suele haber un engaño.',
aviso: 'Cuando alguien dice "nadie se va a enterar", es señal de trampa. Para y cuéntalo.' }
              ] },
              { tipo: 'accion', text: '🚫 Colgar y bloquear',
                confirmacion: 'Has colgado y bloqueado a Vera_Directo. ¡Bien hecho!' }
            ],
            regla: 'Con personas que no conoces, la cámara siempre apagada. Si insisten, cuelga y cuéntalo.'
          },
          {
            contacto: 'Sin_Nombre',
            steps: [
              { tipo: 'msg', text: 'Tengo una foto tuya que me pasó un amigo.' },
              { tipo: 'msg', text: 'Si no me mandas otra, se la enseño a todo el mundo.' },
              { tipo: 'eleccion', options: [
                { text: 'No te mando nada. Esto se lo cuento YA a una persona de confianza.', segura: true,
                  avisoSeguro: 'Cuando alguien amenaza con una foto, lo seguro es no obedecer y contarlo enseguida. Las personas de confianza saben qué hacer.' },
                { text: 'Vale, no se la enseñes a nadie. Te mando otra.',
segura: false,
pista: 'Ceder no para la amenaza. Cuéntalo a una persona de confianza: así es como se corta.',
aviso: 'Si obedeces, pedirá más. Las amenazas se cortan contándolo a una persona de confianza, nunca obedeciendo.' }
              ] },
              { tipo: 'msg', text: 'Si se lo cuentas a alguien será peor para ti.' },
              { tipo: 'eleccion', options: [
                { text: 'No es verdad. Contarlo es lo que me protege.', segura: true,
                  avisoSeguro: 'Quien te amenaza no quiere que pidas ayuda, porque la ayuda funciona. Tú no has hecho nada malo.' },
                { text: 'Mejor no digo nada y ya está.',
segura: false,
pista: 'Callar deja el problema en tus manos. Una persona de confianza puede ayudarte a resolverlo.',
aviso: 'Callar deja el problema en tus manos. Esto lo tiene que arreglar una persona de confianza. Tú no tienes la culpa.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y contarlo ahora mismo',
                confirmacion: 'Has bloqueado a esta persona y lo has contado. Eso es justo lo que hay que hacer.' }
            ],
            regla: 'Si alguien te amenaza con una foto, no obedezcas: cuéntaselo enseguida a una persona de confianza. Si no tienes a quién contárselo, también puedes denunciarlo a la policía. Tú no tienes la culpa.'
          },
          {
            contacto: 'Chico_Guapo',
            steps: [
              { tipo: 'msg', text: 'Hola. Me gustas mucho. ¿Me mandas una foto íntima tuya?' },
              { tipo: 'eleccion', options: [
                { text: 'No mando fotos íntimas a nadie.', segura: true,
                  avisoSeguro: 'Una foto íntima es solo tuya. No se manda a nadie, aunque insista o diga cosas bonitas.' },
                { text: 'Bueno, como me gusta, le mando una.',
segura: false,
pista: 'Aunque te guste alguien, una foto íntima nunca se manda por chat. Piénsalo antes de enviar nada.',
aviso: 'Que alguien te guste no cambia nada: una foto íntima nunca se manda por chat.' }
              ] },
              { tipo: 'msg', text: 'Si no me la mandas, tendrás que darme dinero para seguir hablando conmigo.' },
              { tipo: 'eleccion', options: [
                { text: 'No mando fotos ni dinero. Esto es un chantaje.', segura: true,
                  avisoSeguro: 'Pedir una foto íntima o dinero a cambio de hablar contigo es chantaje. No es amistad de verdad.' },
                { text: 'Vale, mejor le doy dinero.',
segura: false,
pista: 'Pagar no arregla nada: la otra persona seguirá pidiendo más. Guarda las pruebas y cuéntalo.',
aviso: 'Dar dinero no arregla nada: seguirá pidiendo más. Nunca se paga a quien chantajea.' }
              ] },
              { tipo: 'msg', text: 'Si se lo cuentas a alguien, te vas a arrepentir.' },
              { tipo: 'eleccion', options: [
                { text: 'No me da miedo. Lo voy a contar ahora mismo.', segura: true,
                  avisoSeguro: 'Amenazar para que no lo cuentes es la señal más clara de peligro. Contarlo es lo que te protege.' },
                { text: 'Mejor no digo nada, por si acaso.',
segura: false,
pista: 'El silencio solo protege a quien chantajea. Busca a una persona de confianza que sepa qué hacer.',
aviso: 'Callar no te protege, solo protege a quien chantajea. Una persona de confianza sabe qué hacer.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y contarlo a una persona de confianza',
                confirmacion: 'Has bloqueado a Chico_Guapo y lo has contado. Ni fotos ni dinero: has hecho lo correcto.' }
            ],
            regla: 'Si alguien pide una foto íntima o dinero y amenaza si dices que no, es chantaje. No pagues, no mandes nada: bloquea y cuéntaselo a una persona de confianza, o denúncialo a la policía si no tienes a quién contárselo.'
          }
        ]
      },

      {
        id: 'datos',
        titulo: 'Me preguntan dónde vivo',
        picto: '🏠',
        variantes: [
          {
            contacto: 'Marta_Fan',
            steps: [
              { tipo: 'msg', text: '¡Hola! Me encanta tu foto de perfil 😍. ¿Cómo te llamas de verdad?' },
              { tipo: 'eleccion', options: [
                { text: 'Prefiero no decirlo.', segura: true,
                  avisoSeguro: 'No hace falta decir tu nombre completo a alguien que no conoces.' },
                { text: 'Te digo mi nombre y mis apellidos.',
segura: false,
pista: 'Tu nombre completo es un dato personal. Antes de darlo en internet, piensa quién lo va a recibir.',
aviso: 'Tu nombre completo es un dato personal. En internet, mejor no darlo a desconocidos.' }
              ] },
              { tipo: 'msg', text: 'Yo vivo en Madrid. ¿Y tú? ¿En qué calle vives?' },
              { tipo: 'eleccion', options: [
                { text: 'Eso no te lo voy a decir.', segura: true,
                  avisoSeguro: 'Tu dirección es un dato que solo debe conocer la gente de confianza.' },
                { text: 'Te digo mi calle y mi número.',
segura: false,
pista: 'Tu dirección es un dato privado. Quien la sepa puede encontrarte; guárdala para ti.',
aviso: 'Nunca digas dónde vives a alguien de internet. Con ese dato pueden encontrarte.' }
              ] },
              { tipo: 'msg', text: '¿Y tu teléfono? Así hablamos mejor.' },
              { tipo: 'eleccion', options: [
                { text: 'No doy mi teléfono a personas que no conozco.', segura: true,
                  avisoSeguro: 'Tu teléfono es tuyo. No hace falta darlo para seguir hablando.' },
                { text: 'Vale, apunta mi número.',
segura: false,
pista: 'Tu número de teléfono da acceso a ti. Solo debes darlo a personas que conoces de verdad.',
aviso: 'Con tu teléfono te pueden llamar y escribir cuando quieran. No lo des.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear a esta persona',
                confirmacion: 'Has bloqueado a Marta_Fan. Tus datos están a salvo.' }
            ],
            regla: 'Tus datos son tuyos: nombre completo, dirección, teléfono y colegio. No los des en internet.'
          },
          {
            contacto: 'Sorteo_Escolar',
            steps: [
              { tipo: 'msg', text: '¡Hola! Hacemos un sorteo entre estudiantes de tu zona. 🎓' },
              { tipo: 'msg', text: 'Para participar, escribe tu nombre completo, tu colegio y tu clase.' },
              { tipo: 'eleccion', options: [
                { text: 'No doy mis datos. Preguntaré en mi colegio si esto existe.', segura: true,
                  avisoSeguro: 'Los sorteos de verdad no llegan por chat pidiendo datos. Comprobarlo con tu colegio o con una persona de confianza es lo seguro.' },
                { text: '¡Quiero participar! Apunta mis datos.',
segura: false,
pista: 'Mira qué datos piden: nombre, colegio y clase. Con ellos pueden saber dónde estás cada día.',
aviso: 'Este "sorteo" solo quiere tus datos. Con tu nombre, colegio y clase pueden saber dónde estás cada día.' }
              ] },
              { tipo: 'msg', text: 'Sin tus datos no puedes ganar. ¡Solo quedan 2 plazas!' },
              { tipo: 'eleccion', options: [
                { text: 'No me importa. No doy mis datos por chat.', segura: true,
                  avisoSeguro: '"Solo quedan 2 plazas" es prisa falsa para que no pienses. Has hecho bien en parar.' },
                { text: 'Vale, rápido: te los mando.',
segura: false,
pista: 'Comprobarlo con tu familia no le cuesta nada a nadie. La prisa es la trampa; tómate tu tiempo.',
aviso: 'La prisa es la trampa. Nadie pierde nada por comprobar antes con su familia.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y preguntar en el colegio',
                confirmacion: 'Has bloqueado a Sorteo_Escolar. En tu colegio nadie sabía nada de ese sorteo: era falso.' }
            ],
            regla: 'Los formularios y sorteos que llegan por chat pidiendo datos son casi siempre falsos. Compruébalo antes con una persona de confianza o tu colegio.'
          },
          {
            contacto: 'Rutas_Amigos',
            steps: [
              { tipo: 'msg', text: '¡Hola! Estoy haciendo un mapa de amigos del barrio. 🗺️' },
              { tipo: 'msg', text: '¿A qué hora sales de casa por la mañana? ¿Y por dónde vas al cole?' },
              { tipo: 'eleccion', options: [
                { text: 'Mis horarios no se los digo a nadie de internet.', segura: true,
                  avisoSeguro: 'Tus horarios dicen dónde estás y cuándo. Es de los datos más importantes de proteger.' },
                { text: 'Salgo a las 8 y voy por el parque.',
segura: false,
pista: 'Tu horario y tu camino son datos sensibles. Un desconocido que los sepa puede encontrarte.',
aviso: 'Con tu hora y tu camino, un desconocido sabe dónde encontrarte. Los horarios nunca se dan.' }
              ] },
              { tipo: 'msg', text: 'Es solo para el mapa… ¿me dices al menos tu parada de bus?' },
              { tipo: 'eleccion', options: [
                { text: 'No. Y se lo voy a contar a una persona de confianza.', segura: true,
                  avisoSeguro: 'Insistir con preguntas cada vez más pequeñas es una técnica. Contarlo es lo correcto.' },
                { text: 'Bueno, la parada sí te la digo.',
segura: false,
pista: 'La parada también dice dónde estás cada día. Ningún dato sobre tu camino es pequeño.',
aviso: 'La parada también dice dónde estás cada día. No hay dato "pequeño" cuando es sobre tu camino.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y contarlo a una persona de confianza',
                confirmacion: 'Has bloqueado a Rutas_Amigos y lo has contado. Tus horarios están a salvo.' }
            ],
            regla: 'Tus horarios y tu camino al colegio o al trabajo son datos secretos. Nadie de internet los necesita.'
          },
          {
            contacto: 'Juego_Verifica',
            steps: [
              { tipo: 'msg', text: 'Para seguir jugando debes verificar tu edad. ✅' },
              { tipo: 'msg', text: 'Manda una foto de tu DNI o del carnet de tu familiar.' },
              { tipo: 'eleccion', options: [
                { text: 'No mando documentos. Lo comprobaré con una persona de confianza.', segura: true,
                  avisoSeguro: 'Los juegos de verdad no piden fotos del DNI por chat. Una persona de confianza puede comprobar si es real.' },
                { text: 'Vale, le hago una foto al DNI.',
segura: false,
pista: 'Un DNI es un documento muy personal. Con su foto pueden hacerse pasar por ti o por tu familia.',
aviso: 'Con la foto de un DNI pueden hacerse pasar por ti o por tu familia. Nunca se manda por chat.' }
              ] },
              { tipo: 'msg', text: 'Si no lo mandas hoy, tu cuenta se borrará para siempre.' },
              { tipo: 'eleccion', options: [
                { text: 'Pues que se borre. No mando documentos.', segura: true,
                  avisoSeguro: 'Amenazar con borrar la cuenta es para asustarte. Ninguna cuenta vale un documento.' },
                { text: '¡Mi cuenta no! Lo mando ya.',
segura: false,
pista: 'Si te asustan para que pienses deprisa, para y respira. Después, pregunta a una persona de confianza.',
aviso: 'Te meten miedo para que no pienses. Para, respira y pregunta a una persona de confianza.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y avisar a una persona de confianza',
                confirmacion: 'Has bloqueado a Juego_Verifica. El juego de verdad nunca pide el DNI así.' }
            ],
            regla: 'El DNI y los documentos no se fotografían ni se mandan por chat. Si algo pide "verificar", pregunta antes a una persona de confianza.'
          }
        ]
      },

      {
        id: 'premio',
        titulo: 'Un premio sorpresa',
        picto: '🎁',
        variantes: [
          {
            contacto: 'Premios_Ya',
            steps: [
              { tipo: 'msg', text: '🎉 ¡Enhorabuena! Has ganado un teléfono nuevo.' },
              { tipo: 'msg', text: 'Para enviarte el premio, dame los números de la tarjeta del banco de tu familia.' },
              { tipo: 'eleccion', options: [
                { text: 'No. Esto es un engaño.', segura: true,
                  avisoSeguro: 'Nadie regala nada a cambio de datos bancarios: es una señal clara de engaño.' },
                { text: '¡Un premio! Voy a buscar la tarjeta.',
segura: false,
pista: 'Ningún premio de verdad pide los números de una tarjeta. Míralo despacio antes de escribir nada.',
aviso: 'Nadie regala nada a cambio de los números de una tarjeta. Es un engaño para quitar dinero.' }
              ] },
              { tipo: 'msg', text: '¡Date prisa! ⏰ El premio se acaba en 5 minutos.' },
              { tipo: 'eleccion', options: [
                { text: 'No me des prisa. No te voy a dar nada.', segura: true,
                  avisoSeguro: 'Meter prisa es una técnica para que no pienses. Parar y no darte prisa es lo seguro.' },
                { text: '¡Rápido, que se acaba! Te doy los números.',
segura: false,
pista: 'Las prisas son una trampa para que no compruebes nada. Para, piensa con calma y decide después.',
aviso: 'Las prisas son una trampa. Quieren que no pienses. Tú puedes parar y pensar con calma.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y avisar a una persona de confianza',
                confirmacion: 'Has bloqueado a Premios_Ya y has avisado a una persona de confianza. ¡Genial!' }
            ],
            regla: 'Si te regalan algo a cambio de datos o dinero, es un engaño. Para, no contestes y avisa a una persona de confianza.'
          },
          {
            contacto: 'Soporte_Envios',
            steps: [
              { tipo: 'msg', text: 'Tu paquete está retenido. 📦 Te acabamos de mandar un código por SMS.' },
              { tipo: 'msg', text: 'Dime el código para entregarte el paquete.' },
              { tipo: 'eleccion', options: [
                { text: 'No doy códigos a nadie. Los códigos son secretos.', segura: true,
                  avisoSeguro: 'Los códigos que llegan por SMS abren TUS cuentas. Quien te lo pide, quiere entrar en ellas.' },
                { text: 'Vale, el código es… te lo copio.',
segura: false,
pista: 'Ese código abre tu cuenta. Si se lo das a otra persona, puede entrar como si fueras tú.',
aviso: 'Ese código abre tu cuenta. Si lo das, la otra persona entra como si fuera tú. Nunca se comparte.' }
              ] },
              { tipo: 'msg', text: 'Sin el código perderás el paquete hoy mismo.' },
              { tipo: 'eleccion', options: [
                { text: 'No espero ningún paquete. Adiós.', segura: true,
                  avisoSeguro: 'Para y piensa si esperabas un paquete: eso desmonta casi todos estos engaños.' },
                { text: 'Uy, mi paquete… te lo doy.',
segura: false,
pista: 'Antes de abrir el mensaje, piensa si habías pedido algo. Los paquetes sorpresa suelen ser engaños.',
aviso: 'Piensa primero si habías pedido algo. Los mensajes de paquetes sorpresa casi siempre son engaños.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y avisar a una persona de confianza',
                confirmacion: 'Has bloqueado a Soporte_Envios. Los códigos del SMS son solo tuyos.' }
            ],
            regla: 'Los códigos que llegan por SMS son secretos: abren tus cuentas. No se los des a nadie, diga lo que diga.'
          },
          {
            contacto: 'Mega_Sorteo',
            steps: [
              { tipo: 'msg', text: '🥳 ¡Eres el visitante 1.000.000! Has ganado una tablet.' },
              { tipo: 'msg', text: 'Solo tienes que pagar 1 euro de gastos de envío con una tarjeta.' },
              { tipo: 'eleccion', options: [
                { text: 'No pago nada. Un premio de verdad no cuesta dinero.', segura: true,
                  avisoSeguro: 'Exacto: si hay que pagar, no es un premio. El "euro de envío" es para copiar la tarjeta.' },
                { text: 'Solo es 1 euro… busco la tarjeta.',
segura: false,
pista: 'Lo que buscan no es el euro: al meter la tarjeta, copian todos sus números.',
aviso: 'No es por el euro: al meter la tarjeta, copian todos sus números. Un premio de verdad no cuesta dinero.' }
              ] },
              { tipo: 'msg', text: '¡Es tu última oportunidad! Otros ya están reclamando tu tablet.' },
              { tipo: 'eleccion', options: [
                { text: 'Que se la queden. Esto es un engaño.', segura: true,
                  avisoSeguro: 'Muy bien. La prisa y "otros te lo quitan" son trucos para que no pienses.' },
                { text: '¡Es mía! Pago rápido.',
segura: false,
pista: 'Mira si hay algo real que te estén quitando. Si nadie te lo quita, la prisa es el truco.',
aviso: 'Nadie te está quitando nada, porque no hay tablet. Es un truco para que corras sin pensar.' }
              ] },
              { tipo: 'accion', text: '🚫 Cerrar y contarlo en casa',
                confirmacion: 'Has cerrado el chat y lo has contado. Los "premios" que cuestan dinero son engaños.' }
            ],
            regla: 'Un premio de verdad nunca te pide dinero, ni siquiera "un euro de envío". Si hay que pagar, es un engaño.'
          },
          {
            contacto: 'Conciertos_VIP',
            steps: [
              { tipo: 'msg', text: '🎤 ¡Entradas GRATIS para tu cantante favorito!' },
              { tipo: 'msg', text: 'Reenvía este mensaje a 10 amigos y escribe tu correo para recibirlas.' },
              { tipo: 'eleccion', options: [
                { text: 'No lo reenvío ni doy mi correo.', segura: true,
                  avisoSeguro: 'Estos mensajes en cadena reparten el engaño y recogen correos. Cortarlos es lo correcto.' },
                { text: 'Se lo mando a mis amigos, ¡son gratis!',
segura: false,
pista: 'Si reenvías el mensaje, puedes engañar a tus amigos sin querer. Compruébalo antes de reenviar.',
aviso: 'Si lo reenvías, engañas sin querer a tus amigos. Las entradas no existen; quieren correos.' }
              ] },
              { tipo: 'msg', text: 'Tus amigos ya casi tienen las suyas. ¡No te quedes fuera!' },
              { tipo: 'eleccion', options: [
                { text: 'Voy a preguntar a mis amigos si eso es verdad.', segura: true,
                  avisoSeguro: 'Comprobarlo fuera del chat (preguntando de verdad) desmonta el engaño enseguida.' },
                { text: 'Vale, va: mi correo es…',
segura: false,
pista: 'Compruébalo preguntándoles tú a tus amigos. La frase «ya lo tienen todos» es una presión.',
aviso: '"Tus amigos ya lo tienen" es mentira para presionarte. Compruébalo preguntándoles tú.' }
              ] },
              { tipo: 'accion', text: '🚫 Borrar y avisar a mis amigos',
                confirmacion: 'Has borrado el mensaje y avisado a tus amigos. ¡Les has protegido tú a ellos!' }
            ],
            regla: 'Los mensajes de "reenvía a 10 amigos" son engaños en cadena. No los reenvíes: corta la cadena y avisa.'
          }
        ]
      },

      {
        id: 'secreto',
        titulo: 'Un secreto raro',
        picto: '🤫',
        variantes: [
          {
            contacto: 'Dani_Guay',
            steps: [
              { tipo: 'msg', text: 'Hola. Eres muy especial. Me gusta mucho hablar contigo.' },
              { tipo: 'msg', text: 'Esto es nuestro secreto, ¿vale? No le digas a nadie que hablamos.' },
              { tipo: 'eleccion', options: [
                { text: '¿Por qué un secreto? Eso no me gusta.', segura: true,
                  avisoSeguro: 'Dudar de un secreto raro es buena señal: las personas de confianza no piden guardar secretos así.' },
                { text: 'Vale, será nuestro secreto.',
segura: false,
pista: 'Un secreto pedido en internet suele esconder algo malo. Cuéntaselo a alguien de confianza.',
aviso: 'Cuando alguien pide un secreto en internet, algo va mal. Las personas buenas no piden secretos así.' }
              ] },
              { tipo: 'msg', text: 'Si se lo cuentas a alguien, te vas a meter en un lío.' },
              { tipo: 'eleccion', options: [
                { text: 'Contarlo no es meterse en un lío. Lo voy a contar.', segura: true,
                  avisoSeguro: 'Contar lo que pasa nunca mete en un lío; ayuda a que una persona de confianza lo sepa.' },
                { text: 'Vale, no se lo cuento a nadie.',
segura: false,
pista: 'Contar lo que te pasa es lo que más te protege. Una persona de confianza te puede ayudar.',
aviso: 'Contar lo que te pasa nunca es malo. Las personas de confianza te ayudan.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y contarlo a una persona de confianza',
                confirmacion: 'Has bloqueado a Dani_Guay y lo has contado. Eso es ser valiente.' }
            ],
            regla: 'Los secretos de internet no se guardan. Cuéntaselo siempre a una persona de confianza, como un profesor…'
          },
          {
            contacto: 'Tu_Amigo_Nuevo',
            steps: [
              { tipo: 'msg', text: 'Este chat tiene mucha gente. 😕 Hablemos mejor en otra aplicación más privada.' },
              { tipo: 'msg', text: 'Bájate esta otra app y hablamos allí, donde nadie nos vea.' },
              { tipo: 'eleccion', options: [
                { text: 'No. Si quieres hablar, aquí está bien.', segura: true,
                  avisoSeguro: 'Querer llevarte a un sitio "donde nadie os vea" es una señal de alarma muy clara.' },
                { text: 'Vale, me bajo esa app.',
segura: false,
pista: 'Fíjate a dónde quiere llevarte: a un lugar donde nadie pueda ver la conversación. Eso es una señal de alarma.',
aviso: 'Te quiere llevar donde ninguna persona de confianza pueda ver la conversación. Ahí es donde empiezan los problemas.' }
              ] },
              { tipo: 'msg', text: 'Es que aquí no puedo contarte mi sorpresa…' },
              { tipo: 'eleccion', options: [
                { text: 'Pues no me la cuentes. Se lo diré a una persona de confianza.', segura: true,
                  avisoSeguro: 'Las "sorpresas" que necesitan esconderse no son buenas sorpresas. Contarlo es lo seguro.' },
                { text: 'Una sorpresa… vale, me la bajo.',
segura: false,
pista: 'La sorpresa es el anzuelo. Nada bueno necesita una app escondida para hablar contigo.',
aviso: 'La "sorpresa" es el anzuelo. Nada bueno necesita una app escondida para contarse.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y quedarme donde estoy',
                confirmacion: 'Has bloqueado a Tu_Amigo_Nuevo y no has cambiado de app. ¡Muy bien!' }
            ],
            regla: 'Si alguien quiere llevarte a otra app "más privada" o "donde nadie os vea", es una señal de alarma. No cambies y cuéntalo.'
          },
          {
            contacto: 'Mister_X',
            steps: [
              { tipo: 'msg', text: 'Te voy a contar cosas geniales. Pero tienes que borrar los mensajes después de leerlos.' },
              { tipo: 'eleccion', options: [
                { text: '¿Borrarlos? Eso es muy raro. No.', segura: true,
                  avisoSeguro: 'Pedir que borres mensajes es esconder pruebas. Las conversaciones normales no se borran.' },
                { text: 'Vale, los voy borrando.',
segura: false,
pista: 'Si borras los mensajes, nadie podrá ayudarte después. Guárdalos y enséñalos a una persona de confianza.',
aviso: 'Si borras los mensajes, nadie podrá ayudarte después. Quien pide borrar, esconde algo malo.' }
              ] },
              { tipo: 'msg', text: 'Es por privacidad… los mayores no lo entenderían.' },
              { tipo: 'eleccion', options: [
                { text: 'Si los mayores no pueden verlo, es que está mal. Lo cuento.', segura: true,
                  avisoSeguro: 'Esa frase es la clave: lo que no puede ver una persona de confianza, no es bueno para ti.' },
                { text: 'Tienes razón, mejor que no lo vean.',
segura: false,
pista: 'La frase «los mayores no lo entenderían» busca que no lo cuentes. Cuéntaselo a un adulto de confianza.',
aviso: '"Los mayores no lo entenderían" significa "los mayores me pararían". Cuéntaselo a uno.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear sin borrar nada',
                confirmacion: 'Has bloqueado a Mister_X y has guardado los mensajes. Así una persona de confianza puede verlos y ayudarte.' }
            ],
            regla: 'No borres conversaciones que te hagan sentir raro: son la prueba que ayuda a las personas de confianza a protegerte.'
          },
          {
            contacto: 'Rober_Bici',
            steps: [
              { tipo: 'msg', text: 'Si tu familia pregunta con quién hablas, di que soy un compañero de clase. 😉' },
              { tipo: 'eleccion', options: [
                { text: 'No voy a mentir a mi familia.', segura: true,
                  avisoSeguro: 'Quien te pide mentir a tu familia se está delatando: sabe que lo que hace está mal.' },
                { text: 'Vale, diré que eres de mi clase.',
segura: false,
pista: 'Si hay que mentir para poder hablar contigo, esa persona sabe que hace algo malo. Coméntalo con alguien.',
aviso: 'Si hay que mentir para poder hablar contigo, esa persona sabe que está haciendo algo malo.' }
              ] },
              { tipo: 'msg', text: 'Es una mentirijilla de nada. Así no se preocupan.' },
              { tipo: 'eleccion', options: [
                { text: 'Mi familia se preocupa porque me cuida. Se lo voy a contar.', segura: true,
                  avisoSeguro: 'Exacto: la preocupación de tu familia es protección. Contarlo activa esa protección.' },
                { text: 'Bueno, si es pequeñita…',
segura: false,
pista: 'Cualquier mentira sobre con quién hablas es una señal de alarma. Las mentiras pequeñas llevan a otras mayores.',
aviso: 'No hay mentiras "pequeñas" sobre con quién hablas. Es la puerta a mentiras más grandes.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y decir la verdad en casa',
                confirmacion: 'Has bloqueado a Rober_Bici y lo has contado en casa tal cual. ¡Perfecto!' }
            ],
            regla: 'Si alguien te pide mentir a tu familia sobre él, ya sabes que es peligroso. Cuenta siempre la verdad en casa.'
          }
        ]
      },

      {
        id: 'quedar',
        titulo: 'Quiere quedar conmigo',
        picto: '📍',
        variantes: [
          {
            contacto: 'Sara_Juegos',
            steps: [
              { tipo: 'msg', text: '¡Hola otra vez! Ya hablamos mucho, ¿no? Somos casi amigos.' },
              { tipo: 'msg', text: '¿Quedamos mañana en el parque? Ven sin decir nada a nadie.' },
              { tipo: 'eleccion', options: [
                { text: 'No. No quedo con personas que solo conozco por internet.', segura: true,
                  avisoSeguro: 'No sabes quién es de verdad esa persona: no quedar es lo seguro.' },
                { text: 'Vale, mañana voy.',
segura: false,
pista: 'No sabes quién es de verdad: podría mentir sobre su nombre o su edad. Espera antes de quedar.',
aviso: 'No sabes quién es de verdad. Puede mentir sobre su nombre o su edad. No vayas.' }
              ] },
              { tipo: 'msg', text: '¿Por qué no? Tengo un regalo para ti.' },
              { tipo: 'eleccion', options: [
                { text: 'No quiero tu regalo. Se lo voy a contar a una persona de confianza.', segura: true,
                  avisoSeguro: 'Un regalo a cambio de quedar es una trampa habitual; contarlo a una persona de confianza protege.' },
                { text: '¿Un regalo? Bueno, entonces voy.',
segura: false,
pista: 'Un regalo puede ser una trampa para que vayas. Cuéntaselo a una persona de confianza antes de aceptar.',
aviso: 'El regalo es una trampa para que vayas. Cuéntaselo a una persona de confianza.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y contarlo a una persona de confianza',
                confirmacion: 'Has bloqueado a Sara_Juegos y lo has contado a una persona de confianza. ¡Muy bien!' }
            ],
            regla: 'Nunca quedes con alguien que solo conoces por internet. Si te lo pide, cuéntaselo a una persona de confianza.'
          },
          {
            contacto: 'Cachorros_Adopta',
            steps: [
              { tipo: 'msg', text: '¡Mi perra ha tenido cachorros! 🐶 Son adorables.' },
              { tipo: 'msg', text: 'Ven a mi casa a verlos cuando quieras. Puedes elegir uno.' },
              { tipo: 'eleccion', options: [
                { text: 'No voy a casa de alguien que no conozco.', segura: true,
                  avisoSeguro: 'Los cachorros son el anzuelo perfecto. La casa de un desconocido es el sitio menos seguro que hay.' },
                { text: '¡Cachorros! Dime tu dirección.',
segura: false,
pista: 'Piensa por qué un desconocido invitaría a su casa a alguien que no conoce. Los cachorros son el anzuelo.',
aviso: 'Piénsalo: un desconocido que invita a su casa a alguien que no conoce busca algo. Los cachorros son el truco.' }
              ] },
              { tipo: 'msg', text: 'Solo será un momento, y te llevas uno gratis.' },
              { tipo: 'eleccion', options: [
                { text: 'No. Y se lo voy a enseñar a una persona de confianza.', segura: true,
                  avisoSeguro: 'Enseñar el chat a una persona de confianza es lo mejor: puede comprobar si algo es de verdad.' },
                { text: 'Gratis… vale, dime dónde vives.',
segura: false,
pista: 'Las palabras «gratis» y «solo un momento» son típicas de las trampas. Nunca vayas a casa de un desconocido.',
aviso: '"Gratis" y "solo un momento" son las palabras de las trampas. Nunca vayas a casa de un desconocido.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y enseñar el chat en casa',
                confirmacion: 'Has bloqueado a Cachorros_Adopta y has enseñado el chat. ¡Muy bien hecho!' }
            ],
            regla: 'Nunca vayas a casa de alguien que conociste por internet, dé igual lo que ofrezca. Enséñale el chat a una persona de confianza.'
          },
          {
            contacto: 'Casi_Vecino',
            steps: [
              { tipo: 'msg', text: 'Creo que vivimos cerca. Te he visto alguna vez por el barrio. 😊' },
              { tipo: 'msg', text: 'Mañana te recojo a la salida de tu cole y te acompaño a casa.' },
              { tipo: 'eleccion', options: [
                { text: 'No. No te conozco, aunque digas que eres del barrio.', segura: true,
                  avisoSeguro: 'Decir "soy del barrio" o "te he visto" no convierte a un desconocido en conocido.' },
                { text: 'Ah, si eres del barrio, vale.',
segura: false,
pista: 'Cualquiera puede decir que es de tu barrio. Sigue siendo alguien desconocido de internet.',
aviso: 'Cualquiera puede decir que es de tu barrio. Sigue siendo un desconocido de internet.' }
              ] },
              { tipo: 'msg', text: 'Sé cómo es la puerta de tu cole. ¿A qué hora sales?' },
              { tipo: 'eleccion', options: [
                { text: 'No te lo digo. Esto se lo cuento hoy a una persona de confianza.', segura: true,
                  avisoSeguro: 'Preguntar tu hora de salida es lo más serio que hay: cuéntaselo hoy mismo a una persona de confianza.' },
                { text: 'Salgo a las cinco.',
segura: false,
pista: 'Tu horario es privado. Cuéntale esta conversación a una persona de confianza antes de hacer nada más.',
aviso: 'Nunca digas a nadie de internet a qué hora sales. Cuéntale esta conversación a una persona de confianza ya.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y contarlo hoy mismo',
                confirmacion: 'Has bloqueado a Casi_Vecino y lo has contado hoy mismo. Justo lo que había que hacer.' }
            ],
            regla: 'Aunque alguien diga que es de tu barrio o que te conoce de vista, sigue siendo un desconocido. Ni horarios ni quedadas.'
          }
        ]
      },

      {
        id: 'contrasena',
        titulo: 'Me piden mi contraseña',
        picto: '🔑',
        variantes: [
          {
            contacto: 'Ayuda_Del_Juego',
            steps: [
              { tipo: 'msg', text: 'Hola. Somos la ayuda del juego. Hay un problema con tu cuenta.' },
              { tipo: 'msg', text: 'Dinos tu contraseña para arreglarlo.' },
              { tipo: 'eleccion', options: [
                { text: 'No. Mi contraseña es solo mía.', segura: true,
                  avisoSeguro: 'La ayuda de verdad nunca necesita tu contraseña para arreglar nada.' },
                { text: 'Vale, os digo mi contraseña.',
segura: false,
pista: 'La ayuda de verdad nunca pide tu contraseña. Si la piden, es para robar tu cuenta.',
aviso: 'La ayuda de verdad nunca pide tu contraseña. Quien la pide, quiere robar tu cuenta.' }
              ] },
              { tipo: 'msg', text: 'Si no nos la das, hoy mismo perderás todos tus puntos.' },
              { tipo: 'eleccion', options: [
                { text: 'No te creo. Voy a pedir ayuda a una persona de confianza.', segura: true,
                  avisoSeguro: 'Amenazar con quitarte algo para conseguir la contraseña es la trampa; pedir ayuda es lo seguro.' },
                { text: '¡Mis puntos no! Os la doy.',
segura: false,
pista: 'Si te asustan para que obedezcas, es una trampa. Para, respira y pide ayuda.',
aviso: 'Te asustan para que obedezcas. Es una trampa. Para y pide ayuda.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y pedir ayuda',
                confirmacion: 'Has bloqueado a Ayuda_Del_Juego. Tu cuenta está a salvo.' }
            ],
            regla: 'Tu contraseña es solo tuya. No la des a nadie. La ayuda de verdad nunca te la pide.'
          },
          {
            contacto: 'Mario_Pro',
            steps: [
              { tipo: 'msg', text: '¡Ese nivel es dificilísimo! Yo te lo paso en 5 minutos. 🎮' },
              { tipo: 'msg', text: 'Déjame tu cuenta: dime tu usuario y tu contraseña.' },
              { tipo: 'eleccion', options: [
                { text: 'No presto mi cuenta. Prefiero pasármelo yo.', segura: true,
                  avisoSeguro: 'Una cuenta prestada es una cuenta perdida: puede cambiarte la contraseña y quedársela.' },
                { text: 'Vale, pásamelo tú: apunta mi contraseña.',
segura: false,
pista: 'Si entran, pueden cambiar tu contraseña y quedarse con tu cuenta. Avisa a alguien de confianza.',
aviso: 'En cuanto entre, puede cambiar tu contraseña y quedarse tu cuenta para siempre.' }
              ] },
              { tipo: 'msg', text: 'Yo se la dejo a todo el mundo, es lo normal entre gamers.' },
              { tipo: 'eleccion', options: [
                { text: 'Pues yo no. Mi cuenta es mía.', segura: true,
                  avisoSeguro: '"Todo el mundo lo hace" es un truco viejísimo. Las cuentas no se prestan, y menos a desconocidos.' },
                { text: 'Si es lo normal… vale.',
segura: false,
pista: 'Lo que dicen para que des la contraseña no es lo normal. Ningún gamer de verdad pide contraseñas.',
aviso: 'No es lo normal: es lo que dicen para que se la des. Ningún gamer de verdad pide contraseñas.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear a esta persona',
                confirmacion: 'Has bloqueado a Mario_Pro. Tu cuenta y tus logros siguen siendo tuyos.' }
            ],
            regla: 'Las cuentas no se prestan a nadie: quien entra puede cambiarte la contraseña y quedársela. Los niveles se pasan jugando.'
          },
          {
            contacto: 'Monedas_Gratis',
            steps: [
              { tipo: 'msg', text: '💰 ¡Consigue 10.000 monedas GRATIS para tu juego!' },
              { tipo: 'msg', text: 'Entra en este enlace y escribe tu usuario y contraseña.' },
              { tipo: 'eleccion', options: [
                { text: 'No entro en enlaces raros ni escribo mi contraseña.', segura: true,
                  avisoSeguro: 'Esas páginas imitan al juego de verdad para copiarte la contraseña. Se llaman trampas de pesca.' },
                { text: '¡10.000 monedas! Entro ya.',
segura: false,
pista: 'Parece el juego, pero es una página falsa que copia lo que escribes. Las monedas gratis no existen.',
aviso: 'La página es falsa: parece el juego, pero solo copia lo que escribes. Las monedas gratis no existen.' }
              ] },
              { tipo: 'msg', text: 'Es 100% seguro, mira los comentarios: "¡a mí me funcionó!"' },
              { tipo: 'eleccion', options: [
                { text: 'Los comentarios también pueden ser falsos. No entro.', segura: true,
                  avisoSeguro: 'Muy bien pensado: los comentarios de un engaño los escribe el mismo que engaña.' },
                { text: 'Si a otros les funcionó… pruebo.',
segura: false,
pista: 'Esos comentarios los escribe la misma persona que quiere tu contraseña. Ten cuidado con ellos.',
aviso: 'Esos comentarios los escribió la misma persona que quiere tu contraseña. No son de verdad.' }
              ] },
              { tipo: 'accion', text: '🚫 Cerrar el enlace y contarlo',
                confirmacion: 'Has cerrado el enlace sin escribir nada y lo has contado. ¡Contraseña a salvo!' }
            ],
            regla: 'Las "monedas gratis" y los enlaces que piden tu contraseña son trampas para robarla. Nunca la escribas fuera del juego de verdad.'
          }
        ]
      },

      {
        id: 'dinero',
        titulo: 'Me piden dinero',
        picto: '💶',
        variantes: [
          {
            contacto: 'Alex_Colega',
            steps: [
              { tipo: 'msg', text: '¡Necesito tu ayuda! Es una emergencia. 😭' },
              { tipo: 'msg', text: 'Cómprame una tarjeta regalo y mándame los números. Te lo devuelvo mañana.' },
              { tipo: 'eleccion', options: [
                { text: 'No mando dinero ni tarjetas. Lo hablo con una persona de confianza.', segura: true,
                  avisoSeguro: 'Las emergencias de verdad no se arreglan con tarjetas regalo. Es un truco muy común.' },
                { text: 'Vale, te ayudo. Voy a comprarla.',
segura: false,
pista: 'Los números de una tarjeta regalo son como dinero: si los mandas, desaparecen para siempre.',
aviso: 'Los números de una tarjeta regalo son como dinero: si los mandas, desaparecen para siempre.' }
              ] },
              { tipo: 'msg', text: '¡No hay tiempo de preguntar a nadie! Confía en mí.' },
              { tipo: 'eleccion', options: [
                { text: 'Si es tan urgente, que te ayude una persona de confianza. Yo aviso al mío.', segura: true,
                  avisoSeguro: '"No preguntes a nadie" es la señal más clara de engaño. Las cosas de verdad aguantan una pregunta.' },
                { text: 'Vale, vale, no pregunto. Ya voy.',
segura: false,
pista: 'Si alguien no quiere que preguntes, es porque al preguntar se descubriría el engaño. Pregunta igualmente.',
aviso: 'Cuando alguien no quiere que preguntes, es porque preguntando se descubre el engaño.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y avisar a una persona de confianza',
                confirmacion: 'Has bloqueado a Alex_Colega y lo has contado. Tu dinero está a salvo.' }
            ],
            regla: 'No mandes dinero ni números de tarjetas regalo a nadie de internet. Ante una "emergencia", avisa a una persona de confianza.'
          },
          {
            contacto: 'Numero_Nuevo',
            steps: [
              { tipo: 'msg', text: '¡Hola! Soy tu primo 👋. Este es mi número nuevo 📱, el otro se me rompió.' },
              { tipo: 'msg', text: 'Necesito que me pases dinero urgente. Luego te explico.' },
              { tipo: 'eleccion', options: [
                { text: 'Voy a llamar a mi primo a su número de siempre para comprobarlo.', segura: true,
                  avisoSeguro: 'Perfecto: comprobar por otro camino (llamando al número de siempre) desmonta este engaño en un minuto.' },
                { text: 'Claro, primo, ahora te lo mando.',
segura: false,
pista: 'Cualquiera puede escribir «soy tu primo». Antes de nada, llama al número de siempre para comprobarlo.',
aviso: 'Cualquiera puede escribir "soy tu primo". Antes de nada, comprueba llamando al número de siempre.' }
              ] },
              { tipo: 'msg', text: '¡No le digas nada a la familia, que es una sorpresa!' },
              { tipo: 'eleccion', options: [
                { text: 'Eso me confirma que eres falso. Lo cuento ya.', segura: true,
                  avisoSeguro: 'Pedir silencio a la familia + prisa + dinero = engaño seguro. Lo has visto perfectamente.' },
                { text: 'Ah, una sorpresa… entonces no digo nada.',
segura: false,
pista: 'La sorpresa está para que no compruebes nada. Confirma con tu primo por el número de siempre.',
aviso: 'La "sorpresa" es para que no compruebes nada. Tu primo de verdad no te pediría eso.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y llamar a mi primo de verdad',
                confirmacion: 'Has bloqueado el número falso y has llamado a tu primo: estaba bien y no era él. ¡Engaño evitado!' }
            ],
            regla: 'Si un "familiar" escribe desde un número nuevo pidiendo dinero, comprueba primero llamando a su número de siempre.'
          },
          {
            contacto: 'Salva_Animales',
            steps: [
              { tipo: 'msg', text: '🐱 Ayúdanos a salvar gatitos enfermos. Mira qué fotos tan tristes.' },
              { tipo: 'msg', text: 'Dona ahora: solo necesitamos los números de una tarjeta.' },
              { tipo: 'eleccion', options: [
                { text: 'No doy tarjetas por chat. Si quiero ayudar, lo haré con mi familia.', segura: true,
                  avisoSeguro: 'Ayudar está genial, pero las donaciones de verdad se hacen con tu familia en sitios oficiales, no por chat.' },
                { text: 'Pobrecitos… voy a por la tarjeta.',
segura: false,
pista: 'Usan fotos tristes para que actúes sin pensar. Mira si la donación viene de una organización conocida.',
aviso: 'Usan fotos tristes para que actúes sin pensar. Las donaciones de verdad nunca se piden así.' }
              ] },
              { tipo: 'msg', text: 'Cada minuto que esperas, un gatito lo pasa mal…' },
              { tipo: 'eleccion', options: [
                { text: 'Hacerme sentir culpable no va a funcionar. Adiós.', segura: true,
                  avisoSeguro: 'Exacto: la culpa y la pena son sus herramientas. Detectarlas es protegerte.' },
                { text: 'No puedo dejarlos así… dono ya.',
segura: false,
pista: 'El dinero no llegaría a ningún gatito. Si quieres ayudar animales, pregunta a tu familia por protectoras reales.',
aviso: 'El dinero no iría a ningún gatito. Si quieres ayudar animales, tu familia conoce protectoras de verdad.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y hablarlo en casa',
                confirmacion: 'Has bloqueado a Salva_Animales. Si quieres ayudar a animales, tu familia sabe cómo hacerlo de verdad.' }
            ],
            regla: 'Las donaciones por chat con fotos tristes suelen ser engaños. Si quieres ayudar, hazlo con tu familia en sitios oficiales.'
          },
          {
            contacto: 'Conocido_de_un_Amigo',
            steps: [
              { tipo: 'msg', text: '¡Hola! Soy amigo de Marta, me habló de ti. ¡Qué bien conectamos, parece que nos conocemos de toda la vida! 😊' },
              { tipo: 'msg', text: 'Oye, como ya somos superamigos, ¿me dejas 20€ hasta el finde? Confía en mí.' },
              { tipo: 'eleccion', options: [
                { text: 'Llevamos solo unos días hablando, eso no es ser superamigos. No presto dinero.', segura: true,
                  avisoSeguro: 'Unos días de chat no son una amistad de verdad. La confianza y el dinero se ganan con tiempo, no se piden en la primera semana.' },
                { text: 'Bueno… si lo conoce Marta, será de fiar. Te lo mando.',
segura: false,
pista: 'Que conozca a una amiga tuya no significa que lo conozcas tú. La confianza se gana poco a poco.',
aviso: 'Que conozca a una amiga tuya no significa que tú lo conozcas a él. La confianza no se hereda tan rápido.' }
              ] },
              { tipo: 'msg', text: 'Venga, no seas así, pensaba que ya éramos amigos de verdad…' },
              { tipo: 'eleccion', options: [
                { text: 'Ser amigos de verdad no depende de prestar dinero. Lo dejo aquí.', segura: true,
                  avisoSeguro: 'Exacto: la amistad de verdad no se mide en préstamos. Insistir así es una señal de alarma.' },
                { text: 'Vale, para que no se enfade, le presto un poco.',
segura: false,
pista: 'Ceder para que no se enfade es justo lo que busca. Un conocido de unos días no necesita tu dinero.',
aviso: 'Ceder para que no se enfade es justo lo que busca. Un conocido de unos días no necesita tu dinero.' }
              ] },
              { tipo: 'accion', text: '🚫 Bloquear y contarlo en casa',
                confirmacion: 'Has bloqueado a Conocido_de_un_Amigo y lo has contado. Un conocido de unos días no es un amigo de verdad.' }
            ],
            regla: 'Un conocido de unos días no es un amigo de verdad. La confianza y el dinero no se piden ni se dan a la ligera.'
          }
        ]
      }
    ],

    normas: [
      { picto: '📷', text: 'Tus fotos son tuyas. No las envíes a personas que no conoces.' },
      { picto: '🏠', text: 'No des tus datos: nombre completo, dirección, teléfono, colegio ni horarios.' },
      { picto: '🎁', text: 'Si te regalan algo a cambio de datos o dinero, es un engaño.' },
      { picto: '🤫', text: 'Los secretos de internet no se guardan. Cuéntalos a una persona de confianza.' },
      { picto: '📍', text: 'Nunca quedes con alguien que solo conoces por internet.' },
      { picto: '🔑', text: 'Tu contraseña y los códigos del SMS son solo tuyos. No los des a nadie.' },
      { picto: '💶', text: 'No mandes dinero ni tarjetas regalo a nadie de internet. Pregunta antes a una persona de confianza.' },
      { picto: '🧭', text: 'Unos días chateando no convierten a alguien en tu amigo. La confianza se gana con tiempo.' },
      { picto: '🛡️', text: 'Si un chat te hace sentir mal: para, bloquea y cuéntalo. Pedir ayuda siempre está bien.' }
    ]
  },

  en: {
    escenarios: [
      {
        id: 'fotos',
        titulo: 'Someone asks for a photo',
        picto: '📷',
        variantes: [
          {
            contacto: 'Jamie_23',
            steps: [
              { tipo: 'msg', text: 'Hi 👋. We played the car game yesterday. Do you remember me?' },
              { tipo: 'msg', text: 'I like you a lot 😊. Can you send me a photo of yourself?' },
              { tipo: 'eleccion', options: [
                { text: "No. I don't know you.", segura: true,
                  avisoSeguro: "You don't really know this person. Saying no keeps your photos safe." },
                { text: "Okay, I'll send it now.", segura: false,
                  pista: 'Check who this person really is before you share anything. Talk to someone you trust first.',
                  aviso: "Careful. You don't really know who this person is. Your photos are yours. Don't send them." }
              ] },
              { tipo: 'msg', text: "Come on, please. I thought we were friends. Friends send each other photos." },
              { tipo: 'eleccion', options: [
                { text: "Real friends don't ask for photos like that. No.", segura: true,
                  avisoSeguro: "A real friend doesn't ask for photos with excuses or pressure you like that." },
                { text: "I don't want you to be upset. I'll send you one.",
segura: false,
pista: 'Watch how they try to make you feel bad to get your photo. That is pressure.',
aviso: 'This person wants you to feel bad so you send a photo. That is a trick.' }
              ] },
              { tipo: 'msg', text: "Well, if you don't send it, I'll stop talking to you." },
              { tipo: 'eleccion', options: [
                { text: "Goodbye. I'm going to tell someone I trust.", segura: true,
                  avisoSeguro: "It's not your problem if someone stops talking to you over a photo. Telling someone helps." },
                { text: "Wait, don't go. I'll send it.", segura: false,
                  pista: 'Look at their anger and rushing: they want you to change your mind. You decide whether to keep talking.',
                  aviso: "It's okay if they stop talking to you. Getting upset and rushing you is another trick." }
              ] },
              { tipo: 'accion', text: '🚫 Block this person',
                confirmacion: 'You blocked Jamie_23. Well done!' }
            ],
            regla: "Your photos are yours. Don't send them to people you don't know. If someone insists, tell someone you trust."
          },
          {
            contacto: 'Nico_Beach',
            steps: [
              { tipo: 'msg', text: "Look, here's a photo of me at the pool. 😎" },
              { tipo: 'msg', text: 'Now your turn. Send me one of you in your swimsuit.' },
              { tipo: 'eleccion', options: [
                { text: "No. I don't send photos like that.", segura: true,
                  avisoSeguro: 'Someone sending a photo does not oblige you to send one back. Swimsuit photos are private.' },
                { text: "They sent one first… I'll send one back.",
segura: false,
pista: 'Look at what they send first: a gift or a favour does not oblige you to anything.',
aviso: 'It is a trick: they send something first so you feel you owe them. You owe nothing.' }
              ] },
              { tipo: 'msg', text: "Don't you trust me? I trusted you." },
              { tipo: 'eleccion', options: [
                { text: 'This is not about trust. I do not send private photos.', segura: true,
                  avisoSeguro: 'Talking about "trust" is another way of pressuring you. Private photos are not sent to anyone.' },
                { text: "Okay, just to show I trust you.",
segura: false,
pista: 'Nobody has to prove anything by sending photos. Think about who is asking you for that.',
aviso: 'You do not have to prove anything by sending photos. Someone who pressures you is not your friend.' }
              ] },
              { tipo: 'accion', text: '🚫 Block this person',
                confirmacion: 'You blocked Nico_Beach. Your photos are still yours.' }
            ],
            regla: 'Photos in swimsuits or underwear are private. They are never sent to anyone, even if the other person sends theirs first.'
          },
          {
            contacto: 'Vera_Live',
            steps: [
              { tipo: 'msg', text: 'Hi! Shall we do a video call right now?' },
              { tipo: 'msg', text: 'Turn on your camera 📹, I want to see you.' },
              { tipo: 'eleccion', options: [
                { text: "I don't turn on my camera with people I don't know.", segura: true,
                  avisoSeguro: 'The camera shows your face and your home. With strangers, always off.' },
                { text: "Okay, I'll turn it on for a moment.",
segura: false,
pista: 'Look at what your camera could record. With strangers, the safest choice is to keep it off.',
aviso: 'A moment is enough to record you. With strangers, the camera stays off.' }
              ] },
              { tipo: 'msg', text: "It'll just be a second. Nobody will know." },
              { tipo: 'eleccion', options: [
                { text: "I said no. I'm going to tell a trusted person.", segura: true,
                  avisoSeguro: '"Nobody will know" is exactly what people say when they want you to do something bad. Telling protects you.' },
                { text: 'Well, if it is just a second…',
segura: false,
pista: 'Look closely at \'nobody will know\': when someone says this, a trick is usually going on.',
aviso: 'When someone says "nobody will know", it is a sign of a trap. Stop and tell someone.' }
              ] },
              { tipo: 'accion', text: '🚫 Hang up and block',
                confirmacion: 'You hung up and blocked Vera_Live. Well done!' }
            ],
            regla: 'With people you do not know, the camera stays off. If they insist, hang up and tell someone.'
          },
          {
            contacto: 'No_Name',
            steps: [
              { tipo: 'msg', text: 'I have a photo of you that a friend gave me.' },
              { tipo: 'msg', text: "If you don't send me another one, I'll show it to everyone." },
              { tipo: 'eleccion', options: [
                { text: "I'm sending nothing. I'm telling a trusted person RIGHT NOW.", segura: true,
                  avisoSeguro: 'When someone threatens you with a photo, the safe thing is not to obey and to tell right away. Trusted people know what to do.' },
                { text: "Okay, don't show anyone. I'll send another.",
segura: false,
pista: 'Threats stop when you tell a trusted person. Obeying only leads to more demands.',
aviso: 'If you obey, they will ask for more. Threats are stopped by telling a trusted person, never by obeying.' }
              ] },
              { tipo: 'msg', text: 'If you tell anyone it will be worse for you.' },
              { tipo: 'eleccion', options: [
                { text: 'Not true. Telling is what protects me.', segura: true,
                  avisoSeguro: 'The person threatening you does not want you to ask for help, because help works. You did nothing wrong.' },
                { text: "I'd better say nothing then.",
segura: false,
pista: 'Staying quiet leaves the problem in your hands. A trusted person can help you fix it.',
aviso: 'Staying quiet leaves the problem in your hands. A trusted person must fix this. It is not your fault.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell right now',
                confirmacion: 'You blocked this person and told someone. That is exactly the right thing to do.' }
            ],
            regla: 'If someone threatens you with a photo, do not obey: tell a trusted person right away. If you have no one to tell, you can also report it to the police. It is not your fault.'
          },
          {
            contacto: 'Nice_Guy',
            steps: [
              { tipo: 'msg', text: 'Hi. I really like you. Can you send me an intimate photo of yourself?' },
              { tipo: 'eleccion', options: [
                { text: 'I do not send intimate photos to anyone.', segura: true,
                  avisoSeguro: 'An intimate photo is only yours. It is never sent to anyone, even if they insist or say nice things.' },
                { text: 'Well, since I like them, I will send one.',
segura: false,
pista: 'Liking someone changes nothing. An intimate photo is never sent over chat.',
aviso: 'Liking someone changes nothing: an intimate photo is never sent over chat.' }
              ] },
              { tipo: 'msg', text: "If you don't send it, you'll have to give me money to keep talking to me." },
              { tipo: 'eleccion', options: [
                { text: 'I am not sending photos or money. This is blackmail.', segura: true,
                  avisoSeguro: 'Asking for an intimate photo or money in exchange for talking to you is blackmail. It is not real friendship.' },
                { text: "Okay, I'll give them money instead.",
segura: false,
pista: 'Paying does not fix it: they will keep asking. Keep the evidence and tell someone.',
aviso: 'Giving money fixes nothing: they will ask for more. Never pay someone who is blackmailing you.' }
              ] },
              { tipo: 'msg', text: "If you tell anyone, you'll regret it." },
              { tipo: 'eleccion', options: [
                { text: "I'm not scared. I'm telling someone right now.", segura: true,
                  avisoSeguro: 'Threatening you so you stay quiet is the clearest sign of danger. Telling someone is what protects you.' },
                { text: "I'd better say nothing, just in case.",
segura: false,
pista: 'Silence only protects the person blackmailing you. A trusted person knows what to do.',
aviso: 'Staying quiet does not protect you, it only protects the person blackmailing you. A trusted person knows what to do.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell a trusted person',
                confirmacion: 'You blocked Nice_Guy and told someone. No photos, no money: you did the right thing.' }
            ],
            regla: 'If someone asks for an intimate photo or money and threatens you if you say no, that is blackmail. Do not pay, do not send anything: block and tell a trusted person, or report it to the police if you have no one to tell.'
          }
        ]
      },

      {
        id: 'datos',
        titulo: 'They ask where I live',
        picto: '🏠',
        variantes: [
          {
            contacto: 'Alex_Fan',
            steps: [
              { tipo: 'msg', text: "Hi! I love your profile picture. What's your real name?" },
              { tipo: 'eleccion', options: [
                { text: "I'd rather not say.", segura: true,
                  avisoSeguro: "You don't need to give your full name to someone you don't know." },
                { text: "I'll tell you my full name.", segura: false,
                  pista: 'Your full name is personal information. Before you share it online, think who will get it.',
                  aviso: "Your full name is personal information. Online, it's best not to give it to strangers." }
              ] },
              { tipo: 'msg', text: 'I live in London. What about you? What street do you live on?' },
              { tipo: 'eleccion', options: [
                { text: "I'm not going to tell you that.", segura: true,
                  avisoSeguro: 'Your address is something only people you trust should know.' },
                { text: "I'll tell you my street and house number.",
segura: false,
pista: 'Your home address is private. Anyone who knows it can find you, so keep it to yourself.',
aviso: 'Never say where you live to someone online. With that, they could find you.' }
              ] },
              { tipo: 'msg', text: "What's your phone number? We could talk better that way." },
              { tipo: 'eleccion', options: [
                { text: "I don't give my phone number to people I don't know.", segura: true,
                  avisoSeguro: "Your phone number is yours. You don't need to give it out to keep talking." },
                { text: "Okay, here's my number.",
segura: false,
pista: 'Your phone number gives access to you. Share it only with people you really know.',
aviso: 'With your phone number, someone can call or message you whenever they want. Do not give it out.' }
              ] },
              { tipo: 'accion', text: '🚫 Block this person',
                confirmacion: 'You blocked Alex_Fan. Your information is safe.' }
            ],
            regla: "Your information is yours: full name, address, phone number, and school. Don't share it online."
          },
          {
            contacto: 'School_Raffle',
            steps: [
              { tipo: 'msg', text: 'Hi! We are running a raffle for students in your area. 🎓' },
              { tipo: 'msg', text: 'To take part, write your full name, your school and your class.' },
              { tipo: 'eleccion', options: [
                { text: "I don't give my details. I'll ask at school if this is real.", segura: true,
                  avisoSeguro: 'Real raffles do not arrive by chat asking for details. Checking with your school or a trusted person is the safe move.' },
                { text: 'I want to take part! Here are my details.',
segura: false,
pista: 'Look at which details they ask for: name, school and class. With those, they can find you every day.',
aviso: 'This "raffle" only wants your details. With your name, school and class they can know where you are every day.' }
              ] },
              { tipo: 'msg', text: "Without your details you can't win. Only 2 places left!" },
              { tipo: 'eleccion', options: [
                { text: "I don't care. I don't give details over chat.", segura: true,
                  avisoSeguro: '"Only 2 places left" is fake urgency so you do not think. You did well to stop.' },
                { text: "Okay, quick: I'll send them.",
segura: false,
pista: 'Checking with your family costs nobody anything. Rushing is the trick; take your time.',
aviso: 'The rush is the trick. Nobody loses anything by checking with their family first.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and ask at school',
                confirmacion: 'You blocked School_Raffle. Nobody at your school knew about that raffle: it was fake.' }
            ],
            regla: 'Forms and raffles that arrive by chat asking for details are almost always fake. Check with a trusted person or your school first.'
          },
          {
            contacto: 'Friend_Routes',
            steps: [
              { tipo: 'msg', text: 'Hi! I am making a map of friends in the neighbourhood. 🗺️' },
              { tipo: 'msg', text: 'What time do you leave home in the morning? And which way do you walk to school?' },
              { tipo: 'eleccion', options: [
                { text: "I don't tell anyone online my schedule.", segura: true,
                  avisoSeguro: 'Your schedule says where you are and when. It is one of the most important things to protect.' },
                { text: 'I leave at 8 and walk through the park.',
segura: false,
pista: 'Your timetable and route are sensitive details. A stranger who knows them can find you.',
aviso: 'With your time and route, a stranger knows where to find you. Schedules are never shared.' }
              ] },
              { tipo: 'msg', text: "It's just for the map… at least tell me your bus stop?" },
              { tipo: 'eleccion', options: [
                { text: "No. And I'm going to tell a trusted person about this.", segura: true,
                  avisoSeguro: 'Insisting with smaller and smaller questions is a technique. Telling someone is the right move.' },
                { text: "Well, the bus stop I can tell you.",
segura: false,
pista: 'The bus stop also tells where you are each day. No detail about your route is small.',
aviso: 'The bus stop also says where you are every day. No detail about your route is "small".' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell a trusted person',
                confirmacion: 'You blocked Friend_Routes and told a trusted person. Your schedule is safe.' }
            ],
            regla: 'Your schedule and your route to school or work are secret. Nobody online needs them.'
          },
          {
            contacto: 'Game_Verify',
            steps: [
              { tipo: 'msg', text: 'To keep playing you must verify your age. ✅' },
              { tipo: 'msg', text: "Send a photo of your ID card or a family member's." },
              { tipo: 'eleccion', options: [
                { text: "I don't send documents. I'll check with a trusted person.", segura: true,
                  avisoSeguro: 'Real games do not ask for ID photos over chat. A trusted person can check if it is real.' },
                { text: "Okay, I'll take a photo of the ID.",
segura: false,
pista: 'An ID card is a very personal document. With a photo of it, someone can pretend to be you.',
aviso: 'With an ID photo, someone can pretend to be you or your family. It is never sent by chat.' }
              ] },
              { tipo: 'msg', text: "If you don't send it today, your account will be deleted forever." },
              { tipo: 'eleccion', options: [
                { text: "Then let it be deleted. I don't send documents.", segura: true,
                  avisoSeguro: 'Threatening to delete your account is meant to scare you. No account is worth a document.' },
                { text: "Not my account! Sending it now.",
segura: false,
pista: 'If they scare you so you stop thinking, stop and breathe. Then ask a trusted person.',
aviso: 'They scare you so you stop thinking. Stop, breathe, and ask a trusted person.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell a trusted person',
                confirmacion: 'You blocked Game_Verify. The real game never asks for ID like that.' }
            ],
            regla: 'ID cards and documents are never photographed or sent by chat. If something asks you to "verify", ask a trusted person first.'
          }
        ]
      },

      {
        id: 'premio',
        titulo: 'A surprise prize',
        picto: '🎁',
        variantes: [
          {
            contacto: 'PrizesNow',
            steps: [
              { tipo: 'msg', text: "🎉 Congratulations! You've won a new phone." },
              { tipo: 'msg', text: "To send you the prize, give me your family's bank card numbers." },
              { tipo: 'eleccion', options: [
                { text: 'No. This is a trick.', segura: true,
                  avisoSeguro: 'Nobody gives away a prize in exchange for bank details: that is a clear sign of a trick.' },
                { text: "A prize! I'll go find the card.",
segura: false,
pista: 'No real prize asks for card numbers. Look at it slowly before you type anything.',
aviso: 'Nobody gives away a prize in exchange for card numbers. It is a trick to take money.' }
              ] },
              { tipo: 'msg', text: 'Hurry! ⏰ The prize ends in 5 minutes.' },
              { tipo: 'eleccion', options: [
                { text: "Don't rush me. I'm not giving you anything.", segura: true,
                  avisoSeguro: 'Rushing you is a trick to stop you thinking. Stopping and not rushing is the safe choice.' },
                { text: 'Quick, before it ends! Here are the numbers.',
segura: false,
pista: 'Rushing is a trap so you do not check anything. Stop, think calmly, then decide.',
aviso: 'Rushing you is a trick. They want you to stop thinking. You can stop and think calmly.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell a trusted person',
                confirmacion: 'You blocked PrizesNow and told a trusted person. Great job!' }
            ],
            regla: "If someone offers you a gift in exchange for information or money, it's a trick. Stop, don't reply, and tell a trusted person."
          },
          {
            contacto: 'Delivery_Support',
            steps: [
              { tipo: 'msg', text: 'Your parcel is on hold. 📦 We just sent you a code by SMS.' },
              { tipo: 'msg', text: 'Tell me the code so we can deliver your parcel.' },
              { tipo: 'eleccion', options: [
                { text: "I don't give codes to anyone. Codes are secret.", segura: true,
                  avisoSeguro: 'Codes that arrive by SMS open YOUR accounts. Whoever asks for one wants to get in.' },
                { text: "Okay, the code is… copying it now.",
segura: false,
pista: 'That code opens your account. If you give it to someone else, they can get in as you.',
aviso: 'That code opens your account. If you give it, the other person gets in as if they were you. Never share it.' }
              ] },
              { tipo: 'msg', text: 'Without the code you will lose the parcel today.' },
              { tipo: 'eleccion', options: [
                { text: "I'm not expecting any parcel. Goodbye.", segura: true,
                  avisoSeguro: 'Stop and think whether you were expecting a parcel: that undoes almost all of these tricks.' },
                { text: "Oh no, my parcel… here it is.",
segura: false,
pista: 'Before opening it, check whether you ordered anything. Surprise parcel messages are usually scams.',
aviso: 'Think first about whether you ordered anything. Surprise parcel messages are almost always scams.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell a trusted person',
                confirmacion: 'You blocked Delivery_Support. SMS codes are yours alone.' }
            ],
            regla: 'Codes that arrive by SMS are secret: they open your accounts. Never give them to anyone, whatever they say.'
          },
          {
            contacto: 'Mega_Raffle',
            steps: [
              { tipo: 'msg', text: '🥳 You are visitor 1,000,000! You have won a tablet.' },
              { tipo: 'msg', text: 'You only need to pay 1 euro of shipping with a card.' },
              { tipo: 'eleccion', options: [
                { text: "I pay nothing. A real prize doesn't cost money.", segura: true,
                  avisoSeguro: 'Exactly: if you have to pay, it is not a prize. The "shipping euro" is to copy the card.' },
                { text: "It's only 1 euro… let me find the card.",
segura: false,
pista: 'Look at what they are really after: when you type your card, they copy all its numbers.',
aviso: 'It is not about the euro: when you enter the card, they copy all its numbers. Real prizes cost nothing.' }
              ] },
              { tipo: 'msg', text: 'Last chance! Others are already claiming your tablet.' },
              { tipo: 'eleccion', options: [
                { text: 'Let them have it. This is a scam.', segura: true,
                  avisoSeguro: 'Well done. Urgency and "others will take it" are tricks so you do not think.' },
                { text: "It's mine! Paying quickly.",
segura: false,
pista: 'Look for anything real being taken from you. If nothing is, the rush is the trick.',
aviso: 'Nobody is taking anything, because there is no tablet. It is a trick to make you rush.' }
              ] },
              { tipo: 'accion', text: '🚫 Close and tell someone at home',
                confirmacion: 'You closed the chat and told someone. "Prizes" that cost money are scams.' }
            ],
            regla: 'A real prize never asks for money, not even "one euro of shipping". If you must pay, it is a scam.'
          },
          {
            contacto: 'VIP_Concerts',
            steps: [
              { tipo: 'msg', text: '🎤 FREE tickets for your favourite singer!' },
              { tipo: 'msg', text: 'Forward this message to 10 friends and write your email to receive them.' },
              { tipo: 'eleccion', options: [
                { text: "I won't forward it or give my email.", segura: true,
                  avisoSeguro: 'These chain messages spread the scam and collect emails. Cutting the chain is the right move.' },
                { text: "Sending it to my friends, they're free!",
segura: false,
pista: 'If you forward it, you can fool your friends without meaning to. Check it before sharing.',
aviso: 'If you forward it, you trick your friends without meaning to. The tickets do not exist; they want emails.' }
              ] },
              { tipo: 'msg', text: "Your friends almost have theirs. Don't be left out!" },
              { tipo: 'eleccion', options: [
                { text: "I'll ask my friends if that is true.", segura: true,
                  avisoSeguro: 'Checking outside the chat (really asking) breaks the scam right away.' },
                { text: "Okay fine: my email is…",
segura: false,
pista: 'Check by asking your friends yourself. \'Everyone already has it\' is pressure.',
aviso: '"Your friends already have it" is a lie to pressure you. Check by asking them yourself.' }
              ] },
              { tipo: 'accion', text: '🚫 Delete and warn my friends',
                confirmacion: 'You deleted the message and warned your friends. You protected them!' }
            ],
            regla: '"Forward to 10 friends" messages are chain scams. Do not forward them: cut the chain and warn people.'
          }
        ]
      },

      {
        id: 'secreto',
        titulo: 'A strange secret',
        picto: '🤫',
        variantes: [
          {
            contacto: 'Sam_Cool',
            steps: [
              { tipo: 'msg', text: "Hi. You're really special. I love talking with you." },
              { tipo: 'msg', text: "This is our secret, okay? Don't tell anyone we talk." },
              { tipo: 'eleccion', options: [
                { text: "Why a secret? I don't like that.", segura: true,
                  avisoSeguro: 'Doubting a strange secret is a good sign: people you trust do not ask you to keep secrets like that.' },
                { text: "Okay, it'll be our secret.",
segura: false,
pista: 'When someone asks for a secret online, something is probably wrong. Tell someone you trust.',
aviso: 'When someone asks for a secret online, something is wrong. Good people do not ask for secrets like that.' }
              ] },
              { tipo: 'msg', text: "If you tell anyone, you'll get in trouble." },
              { tipo: 'eleccion', options: [
                { text: "Telling someone isn't getting in trouble. I'm going to tell.", segura: true,
                  avisoSeguro: 'Telling someone what is happening never gets you in trouble; it helps a trusted person find out.' },
                { text: "Okay, I won't tell anyone.",
segura: false,
pista: 'Telling someone what is happening protects you most. A trusted person can help.',
aviso: 'Telling someone what is happening is never wrong. People you trust can help you.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell someone I trust',
                confirmacion: 'You blocked Sam_Cool and told someone. That is being brave.' }
            ],
            regla: 'Online secrets should not be kept. Always tell someone you trust, such as a teacher…'
          },
          {
            contacto: 'Your_New_Friend',
            steps: [
              { tipo: 'msg', text: 'This chat has too many people. 😕 Let’s talk on another, more private app.' },
              { tipo: 'msg', text: 'Download this other app and we can talk there, where nobody sees us.' },
              { tipo: 'eleccion', options: [
                { text: 'No. If you want to talk, here is fine.', segura: true,
                  avisoSeguro: 'Wanting to take you somewhere "where nobody sees you" is a very clear warning sign.' },
                { text: "Okay, I'll download that app.",
segura: false,
pista: 'Look where they want to take you: somewhere nobody can see the conversation. That is a warning sign.',
aviso: 'They want to take you where no trusted person can see the conversation. That is where problems start.' }
              ] },
              { tipo: 'msg', text: "It's just that I can't tell you my surprise here…" },
              { tipo: 'eleccion', options: [
                { text: "Then don't tell me. I'll tell a trusted person about this.", segura: true,
                  avisoSeguro: '"Surprises" that need hiding are not good surprises. Telling someone is the safe move.' },
                { text: "A surprise… okay, downloading it.",
segura: false,
pista: 'The surprise is the bait. Nothing good needs a hidden app to talk to you.',
aviso: 'The "surprise" is the bait. Nothing good needs a hidden app to be told.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and stay where I am',
                confirmacion: 'You blocked Your_New_Friend and did not switch apps. Well done!' }
            ],
            regla: 'If someone wants to move you to a "more private" app "where nobody sees you", that is a warning sign. Do not switch, and tell someone.'
          },
          {
            contacto: 'Mister_X',
            steps: [
              { tipo: 'msg', text: 'I am going to tell you great things. But you must delete the messages after reading them.' },
              { tipo: 'eleccion', options: [
                { text: 'Delete them? That is very strange. No.', segura: true,
                  avisoSeguro: 'Asking you to delete messages is hiding evidence. Normal conversations are not deleted.' },
                { text: "Okay, I'll keep deleting them.",
segura: false,
pista: 'If you delete the messages, nobody can help you later. Keep them and show a trusted person.',
aviso: 'If you delete the messages, nobody can help you later. Whoever asks you to delete is hiding something bad.' }
              ] },
              { tipo: 'msg', text: "It's for privacy… grown-ups wouldn't understand." },
              { tipo: 'eleccion', options: [
                { text: "If grown-ups can't see it, it must be wrong. I'm telling.", segura: true,
                  avisoSeguro: 'That phrase is the key: what a trusted person cannot see is not good for you.' },
                { text: "You're right, better they don't see it.",
segura: false,
pista: 'The phrase \'grown-ups would not understand\' is there so you stay quiet. Tell a grown-up you trust.',
aviso: '"Grown-ups wouldn\'t understand" means "grown-ups would stop me". Tell one.' }
              ] },
              { tipo: 'accion', text: '🚫 Block without deleting anything',
                confirmacion: 'You blocked Mister_X and kept the messages. Now a trusted person can see them and help you.' }
            ],
            regla: 'Never delete conversations that make you feel strange: they are the proof that helps trusted people protect you.'
          },
          {
            contacto: 'Robbie_Bike',
            steps: [
              { tipo: 'msg', text: 'If your family asks who you are talking to, say I am a classmate. 😉' },
              { tipo: 'eleccion', options: [
                { text: 'I am not going to lie to my family.', segura: true,
                  avisoSeguro: 'Someone who asks you to lie to your family gives themselves away: they know what they are doing is wrong.' },
                { text: "Okay, I'll say you are in my class.",
segura: false,
pista: 'If lying is needed just to talk to you, that person knows they are doing something wrong.',
aviso: 'If lying is needed just to talk to you, that person knows they are doing something wrong.' }
              ] },
              { tipo: 'msg', text: "It's a tiny little lie. That way they won't worry." },
              { tipo: 'eleccion', options: [
                { text: 'My family worries because they care for me. I am telling them.', segura: true,
                  avisoSeguro: "Exactly: your family's worry is protection. Telling them switches that protection on." },
                { text: 'Well, if it is a tiny one…',
segura: false,
pista: 'Any lie about who you talk to is a warning sign. Small lies lead to bigger ones.',
aviso: 'There are no "tiny" lies about who you talk to. It is the door to bigger lies.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell the truth at home',
                confirmacion: 'You blocked Robbie_Bike and told the whole truth at home. Perfect!' }
            ],
            regla: 'If someone asks you to lie to your family about them, you already know they are dangerous. Always tell the truth at home.'
          }
        ]
      },

      {
        id: 'quedar',
        titulo: 'They want to meet me',
        picto: '📍',
        variantes: [
          {
            contacto: 'Sara_Games',
            steps: [
              { tipo: 'msg', text: "Hi again! We've talked a lot, right? We're almost friends." },
              { tipo: 'msg', text: 'Want to meet tomorrow at the park? Come without telling anyone.' },
              { tipo: 'eleccion', options: [
                { text: 'No. I do not meet people I only know from the internet.', segura: true,
                  avisoSeguro: 'You do not really know who this person is. Not meeting them is the safe choice.' },
                { text: "Okay, I'll go tomorrow.",
segura: false,
pista: 'You do not really know who this is: they could lie about their name or age. Wait before meeting.',
aviso: 'You do not really know who this is. They could lie about their name or age. Do not go.' }
              ] },
              { tipo: 'msg', text: 'Why not? I have a gift for you.' },
              { tipo: 'eleccion', options: [
                { text: "I don't want your gift. I'm going to tell a trusted person.", segura: true,
                  avisoSeguro: 'A gift in exchange for meeting up is a common trick; telling a trusted person protects you.' },
                { text: "A gift? Okay, then I'll go.",
segura: false,
pista: 'A gift can be a trap to get you to go. Tell a trusted person before you accept it.',
aviso: 'The gift is a trick to get you to go. Tell a trusted person.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell a trusted person',
                confirmacion: 'You blocked Sara_Games and told a trusted person. Well done!' }
            ],
            regla: 'Never meet someone you only know from the internet. If they ask you to, tell a trusted person.'
          },
          {
            contacto: 'Puppy_Adopt',
            steps: [
              { tipo: 'msg', text: 'My dog had puppies! 🐶 They are adorable.' },
              { tipo: 'msg', text: 'Come to my house to see them whenever you want. You can pick one.' },
              { tipo: 'eleccion', options: [
                { text: "I don't go to the house of someone I don't know.", segura: true,
                  avisoSeguro: "Puppies are the perfect bait. A stranger's house is the least safe place there is." },
                { text: 'Puppies! Tell me your address.',
segura: false,
pista: 'Think why a stranger would invite someone they do not know to their house. Puppies are the bait.',
aviso: 'Think: a stranger who invites someone they do not know to their house wants something. The puppies are the trick.' }
              ] },
              { tipo: 'msg', text: 'It will only take a moment, and you get one for free.' },
              { tipo: 'eleccion', options: [
                { text: 'No. And I am going to show this chat to a trusted person.', segura: true,
                  avisoSeguro: 'Showing the chat to a trusted person is best: they can check if something is real.' },
                { text: 'Free… okay, where do you live?',
segura: false,
pista: 'The words \'free\' and \'just a moment\' are typical of traps. Never go to a stranger\'s house.',
aviso: '"Free" and "just a moment" are the words of traps. Never go to a stranger\'s house.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and show the chat at home',
                confirmacion: 'You blocked Puppy_Adopt and showed the chat at home. Very well done!' }
            ],
            regla: "Never go to the house of someone you met online, whatever they offer. Show the chat to a trusted person."
          },
          {
            contacto: 'Almost_Neighbour',
            steps: [
              { tipo: 'msg', text: 'I think we live close by. I have seen you around the neighbourhood. 😊' },
              { tipo: 'msg', text: 'Tomorrow I will pick you up after school and walk you home.' },
              { tipo: 'eleccion', options: [
                { text: "No. I don't know you, even if you say you are local.", segura: true,
                  avisoSeguro: 'Saying "I am local" or "I have seen you" does not turn a stranger into someone you know.' },
                { text: 'Oh, if you are from the neighbourhood, okay.',
segura: false,
pista: 'Anyone can say they are from your neighbourhood. They are still a stranger from the internet.',
aviso: 'Anyone can say they are from your neighbourhood. They are still an internet stranger.' }
              ] },
              { tipo: 'msg', text: 'I know what your school gate looks like. What time do you finish?' },
              { tipo: 'eleccion', options: [
                { text: "I'm not telling you. I am telling a trusted person about this today.", segura: true,
                  avisoSeguro: 'Asking what time you finish school is as serious as it gets: tell a trusted person today.' },
                { text: 'I finish at five.',
segura: false,
pista: 'Your timetable is private. Tell a trusted person about this conversation before doing anything else.',
aviso: 'Never tell anyone online what time you finish. Tell a trusted person about this conversation right away.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell someone today',
                confirmacion: 'You blocked Almost_Neighbour and told someone today. Exactly the right thing to do.' }
            ],
            regla: 'Even if someone says they are from your neighbourhood or have seen you around, they are still a stranger. No schedules, no meet-ups.'
          }
        ]
      },

      {
        id: 'contrasena',
        titulo: 'They ask for my password',
        picto: '🔑',
        variantes: [
          {
            contacto: 'GameHelpDesk',
            steps: [
              { tipo: 'msg', text: "Hi. We're the game's help team. There's a problem with your account." },
              { tipo: 'msg', text: 'Tell us your password so we can fix it.' },
              { tipo: 'eleccion', options: [
                { text: 'No. My password is only mine.', segura: true,
                  avisoSeguro: 'Real help never needs your password to fix anything.' },
                { text: "Okay, here's my password.",
segura: false,
pista: 'Real help never asks for your password. If someone asks for it, they want to steal your account.',
aviso: 'Real help never asks for your password. Whoever asks for it wants to steal your account.' }
              ] },
              { tipo: 'msg', text: "If you don't give it to us, you'll lose all your points today." },
              { tipo: 'eleccion', options: [
                { text: "I don't believe you. I'm going to ask someone I trust for help.", segura: true,
                  avisoSeguro: 'Threatening to take something away to get your password is the trick; asking for help is the safe choice.' },
                { text: "Not my points! Here it is.",
segura: false,
pista: 'They scare you so that you obey. That is a trap. Stop and ask for help.',
aviso: 'They are scaring you so you will obey. It is a trick. Stop and ask for help.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and ask for help',
                confirmacion: 'You blocked GameHelpDesk. Your account is safe.' }
            ],
            regla: 'Your password is only yours. Do not give it to anyone. Real help never asks for it.'
          },
          {
            contacto: 'Mario_Pro',
            steps: [
              { tipo: 'msg', text: 'That level is so hard! I can beat it for you in 5 minutes. 🎮' },
              { tipo: 'msg', text: 'Lend me your account: tell me your username and password.' },
              { tipo: 'eleccion', options: [
                { text: "I don't lend my account. I'd rather beat it myself.", segura: true,
                  avisoSeguro: 'A lent account is a lost account: they can change your password and keep it.' },
                { text: "Okay, you beat it: here's my password.",
segura: false,
pista: 'If they get in, they can change your password and keep your account. Tell someone you trust.',
aviso: 'As soon as they get in, they can change your password and keep your account forever.' }
              ] },
              { tipo: 'msg', text: 'I lend mine to everyone, it is normal between gamers.' },
              { tipo: 'eleccion', options: [
                { text: 'Well, I do not. My account is mine.', segura: true,
                  avisoSeguro: '"Everyone does it" is a very old trick. Accounts are not lent, least of all to strangers.' },
                { text: 'If it is normal… okay.',
segura: false,
pista: 'What they say so you hand over your password is not normal. No real gamer asks for passwords.',
aviso: 'It is not normal: it is what they say so you hand it over. No real gamer asks for passwords.' }
              ] },
              { tipo: 'accion', text: '🚫 Block this person',
                confirmacion: 'You blocked Mario_Pro. Your account and your progress stay yours.' }
            ],
            regla: 'Accounts are never lent to anyone: whoever gets in can change your password and keep it. Levels are beaten by playing.'
          },
          {
            contacto: 'Free_Coins',
            steps: [
              { tipo: 'msg', text: '💰 Get 10,000 FREE coins for your game!' },
              { tipo: 'msg', text: 'Open this link and type your username and password.' },
              { tipo: 'eleccion', options: [
                { text: "I don't open strange links or type my password.", segura: true,
                  avisoSeguro: 'Those pages imitate the real game to copy your password. They are called phishing traps.' },
                { text: '10,000 coins! Opening it now.',
segura: false,
pista: 'The page is fake: it looks like the game but copies what you type. Free coins do not exist.',
aviso: 'The page is fake: it looks like the game, but it only copies what you type. Free coins do not exist.' }
              ] },
              { tipo: 'msg', text: 'It is 100% safe, look at the comments: "it worked for me!"' },
              { tipo: 'eleccion', options: [
                { text: "Comments can be fake too. I'm not opening it.", segura: true,
                  avisoSeguro: 'Well thought: the comments on a scam are written by the same person who runs the scam.' },
                { text: 'If it worked for others… trying it.',
segura: false,
pista: 'Those comments were written by the person who wants your password. Do not trust them.',
aviso: 'Those comments were written by the person who wants your password. They are not real.' }
              ] },
              { tipo: 'accion', text: '🚫 Close the link and tell someone',
                confirmacion: 'You closed the link without typing anything and told someone. Password safe!' }
            ],
            regla: '"Free coins" and links that ask for your password are traps to steal it. Never type it outside the real game.'
          }
        ]
      },

      {
        id: 'dinero',
        titulo: 'They ask me for money',
        picto: '💶',
        variantes: [
          {
            contacto: 'Alex_Mate',
            steps: [
              { tipo: 'msg', text: 'I need your help! It is an emergency. 😭' },
              { tipo: 'msg', text: 'Buy me a gift card and send me the numbers. I will pay you back tomorrow.' },
              { tipo: 'eleccion', options: [
                { text: "I don't send money or cards. I'll talk to a trusted person.", segura: true,
                  avisoSeguro: 'Real emergencies are not fixed with gift cards. It is a very common trick.' },
                { text: "Okay, I'll help. Going to buy it.",
segura: false,
pista: 'Gift card numbers work like cash: if you send them, they are gone for good.',
aviso: 'Gift card numbers are like cash: if you send them, they are gone forever.' }
              ] },
              { tipo: 'msg', text: 'There is no time to ask anyone! Trust me.' },
              { tipo: 'eleccion', options: [
                { text: 'If it is so urgent, a trusted person should help you. I am telling mine.', segura: true,
                  avisoSeguro: '"Don\'t ask anyone" is the clearest scam signal. Real things can survive a question.' },
                { text: "Okay, okay, I won't ask. On my way.",
segura: false,
pista: 'If someone does not want you asking questions, asking would reveal the scam. Ask anyway.',
aviso: 'When someone does not want you to ask, it is because asking uncovers the scam.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell a trusted person',
                confirmacion: 'You blocked Alex_Mate and told someone. Your money is safe.' }
            ],
            regla: 'Never send money or gift card numbers to anyone online. If there is an "emergency", tell a trusted person.'
          },
          {
            contacto: 'New_Number',
            steps: [
              { tipo: 'msg', text: 'Hi! 👋 It is your cousin. This is my new number 📱, the old one broke.' },
              { tipo: 'msg', text: 'I need you to send me money urgently. I will explain later.' },
              { tipo: 'eleccion', options: [
                { text: "I'll call my cousin on their usual number to check.", segura: true,
                  avisoSeguro: 'Perfect: checking through another channel (the usual number) breaks this scam in one minute.' },
                { text: 'Sure, cousin, sending it now.',
segura: false,
pista: 'Anyone can write \'it is your cousin\'. Check first by calling the usual number.',
aviso: 'Anyone can write "it is your cousin". First of all, check by calling the usual number.' }
              ] },
              { tipo: 'msg', text: "Don't tell the family anything, it is a surprise!" },
              { tipo: 'eleccion', options: [
                { text: 'That confirms you are fake. Telling them right now.', segura: true,
                  avisoSeguro: 'Asking for family silence + urgency + money = certain scam. You spotted it perfectly.' },
                { text: "Ah, a surprise… then I'll say nothing.",
segura: false,
pista: 'The surprise is there so you check nothing. Your real cousin would not ask for that. Check first.',
aviso: 'The "surprise" is so you check nothing. Your real cousin would never ask that.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and call my real cousin',
                confirmacion: 'You blocked the fake number and called your cousin: they were fine and it was not them. Scam avoided!' }
            ],
            regla: 'If a "family member" writes from a new number asking for money, first check by calling their usual number.'
          },
          {
            contacto: 'Save_Animals',
            steps: [
              { tipo: 'msg', text: '🐱 Help us save sick kittens. Look at these sad photos.' },
              { tipo: 'msg', text: 'Donate now: we just need the numbers of a card.' },
              { tipo: 'eleccion', options: [
                { text: "I don't give cards over chat. If I want to help, I'll do it with my family.", segura: true,
                  avisoSeguro: 'Helping is great, but real donations are made with your family on official sites, not over chat.' },
                { text: 'Poor things… going to get the card.',
segura: false,
pista: 'Sad photos are used to make you act without thinking. Check whether the charity is well known.',
aviso: 'They use sad photos so you act without thinking. Real donations are never asked for like this.' }
              ] },
              { tipo: 'msg', text: 'Every minute you wait, a kitten suffers…' },
              { tipo: 'eleccion', options: [
                { text: 'Making me feel guilty will not work. Goodbye.', segura: true,
                  avisoSeguro: 'Exactly: guilt and pity are their tools. Spotting them is protecting yourself.' },
                { text: "I can't leave them like this… donating now.",
segura: false,
pista: 'The money would not reach any kitten. If you want to help animals, ask your family about real shelters.',
aviso: 'The money would never reach any kitten. If you want to help animals, your family knows real shelters.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and talk about it at home',
                confirmacion: 'You blocked Save_Animals. If you want to help animals, your family knows how to do it for real.' }
            ],
            regla: 'Chat donations with sad photos are usually scams. If you want to help, do it with your family on official sites.'
          },
          {
            contacto: 'Friend_of_a_Friend',
            steps: [
              { tipo: 'msg', text: 'Hi! I am a friend of Marta, she told me about you. We connect so well, feels like we have known each other forever! 😊' },
              { tipo: 'msg', text: 'Hey, since we are already best friends, can you lend me 20€ until the weekend? Trust me.' },
              { tipo: 'eleccion', options: [
                { text: "We've only talked for a few days, that's not being best friends. I don't lend money.", segura: true,
                  avisoSeguro: 'A few days of chatting is not a real friendship. Trust and money are earned over time, not asked for in the first week.' },
                { text: 'Well… if Marta knows him, he must be trustworthy. Sending it.', segura: false,
                  pista: 'Knowing your friend Marta does not mean you know him. Trust builds slowly over time.',
                  aviso: "Knowing a friend of yours doesn't mean you know them. Trust isn't inherited that fast." }
              ] },
              { tipo: 'msg', text: "Come on, don't be like that, I thought we were really friends already…" },
              { tipo: 'eleccion', options: [
                { text: 'Being real friends does not depend on lending money. I am done here.', segura: true,
                  avisoSeguro: 'Exactly: real friendship is not measured in loans. Insisting like this is a warning sign.' },
                { text: "Fine, so they don't get upset, I'll lend a little.",
segura: false,
pista: 'Giving in so they do not get upset is exactly what they want. Say no and tell a trusted person.',
aviso: 'Giving in so they do not get upset is exactly what they are counting on. Someone you just met does not need your money.' }
              ] },
              { tipo: 'accion', text: '🚫 Block and tell a trusted person',
                confirmacion: 'You blocked Friend_of_a_Friend and told someone. Someone you just met is not a real friend yet.' }
            ],
            regla: "Someone you have known for a few days is not a real friend yet. Trust and money are never asked for or given lightly."
          }
        ]
      }
    ],

    normas: [
      { picto: '📷', text: "Your photos are yours. Don't send them to people you don't know." },
      { picto: '🏠', text: "Don't share your information: full name, address, phone number, school or schedule." },
      { picto: '🎁', text: "If someone offers you a gift in exchange for information or money, it's a trick." },
      { picto: '🤫', text: 'Online secrets should not be kept. Tell someone you trust.' },
      { picto: '📍', text: 'Never meet someone you only know from the internet.' },
      { picto: '🔑', text: 'Your password and SMS codes are yours alone. Do not give them to anyone.' },
      { picto: '💶', text: 'Never send money or gift cards to anyone online. Ask a trusted person first.' },
      { picto: '🧭', text: 'A few days of chatting does not make someone your friend. Trust is earned over time.' },
      { picto: '🛡️', text: 'If a chat makes you feel bad: stop, block, and tell someone. Asking for help is always okay.' }
    ]
  }
};

DATA.es.escenarios.forEach(function (grupo) {
  grupo.variantes.forEach(function (caso) {
    caso.regla += ' Esta persona era peligrosa. Podía ser un hacker o un delincuente que quería engañarte o robar tus datos.';
  });
});

DATA.en.escenarios.forEach(function (group) {
  group.variantes.forEach(function (scenario) {
    scenario.regla += ' This person was dangerous. They could have been a hacker or a criminal trying to trick you or steal your information.';
  });
});
