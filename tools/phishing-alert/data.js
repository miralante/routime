/* ============================================================
   Data: Phishing Alert (autonomy — digital safety).
   Simulated emails, messages and situations to practise
   how to detect phishing, suspicious links and dangerous
   attachments.
   Format: DATA.es / DATA.en, each with scenarios.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   Tone: Easy Read, without scaring. A mistake is never punished.
   ============================================================ */
var DATA = {

  es: {
    escenarios: [
      {
        id: 'phishing',
        title: 'Phishing: correos falsos',
        pictogram: '📧',
        variantes: [
          {
            contact: 'soporte@banco-seguro.net',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Asunto: Su cuenta ha sido bloqueada. Urgente.' },
              { type: 'msg', text: 'Estimado cliente, hemos detectado actividad sospechosa en su cuenta. Para evitar el bloqueo definitivo, haga clic en el siguiente enlace e introduzca sus datos: https://banco-seguro.net/acceso' },
              { type: 'eleccion', options: [
                { text: 'No hago clic. Llamo a mi banco con el número oficial.', safe: true,
                  noticeSafe: 'Los bancos nunca piden datos por enlace en un correo. El número oficial está en la tarjeta o en la web oficial.' },
                { text: 'Hago clic porque parece urgente.',
                  safe: false,
                  hint: 'Fíjate en la prisa: está para que actúes sin pensar. Respira y busca el número oficial de tu banco.',
                  notice: 'La urgencia es una trampa. Los bancos no envían enlaces así. Busca el número oficial y llama.' }
              ] },
              { type: 'msg', text: 'Su banco necesita verificar su identidad. Escriba su número de tarjeta y PIN.' },
              { type: 'eleccion', options: [
                { text: 'Cuelgo y busco el teléfono oficial en la web del banco.', safe: true,
                  noticeSafe: 'Correcto. Nadie debe pediros datos así, ni siquiera por teléfono si no habéis llamado vosotros antes.' },
                { text: 'Como ya estoy dentro, pongo los datos.',
                  safe: false,
                  hint: 'Si ya es phishing, cada dato que pongas llega a los ladrones. Cierra la página.',
                  notice: 'Es phishing. Poner más datos entrega más información a los ladrones.' }
              ] },
              { type: 'accion', text: '🚫 Eliminar correo y bloquear remitente',
                confirmacion: 'Has eliminado el correo falso. ¡Bien hecho! No has dado ningún dato.' }
            ],
            regla: 'Tu banco nunca te pide datos por enlace en un correo. Ante la duda, llama tú primero al número oficial.'
          },
          {
            contact: 'amazon@compras-seguras.org',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Asunto: ¡Ha habido un problema con su pedido #8472918!' },
              { type: 'msg', text: 'Hola, hemos detectado un cargo fraudulento en su tarjeta. Para cancelarlo y recuperar su dinero, haga clic aquí: bit.ly/3xK9mPq' },
              { type: 'eleccion', options: [
                { text: 'No hago clic. Entro en Amazon directamente desde la app.', safe: true,
                  noticeSafe: 'Los enlaces largos o acortados de correos pueden llevar a cualquier sitio. Entra siempre desde la app o escribe la dirección tú.' },
                { text: 'Hago clic para ver si es verdad.',
                  safe: false,
                  hint: 'Mira la dirección del enlace: bit.ly es un enlace acortado, no la dirección de Amazon.',
                  notice: 'Un enlace acortado puede llevar a cualquier sitio. Amazon no envía enlaces así.' }
              ] },
              { type: 'msg', text: 'Haga clic para confirmar su identidad y evitar el cargo de 450 €.' },
              { type: 'eleccion', options: [
                { text: 'Esto es mentira. Entro en Amazon desde la app para verificar.', safe: true,
                  noticeSafe: 'Los ladrones copian el estilo de Amazon para engañar. La app oficial es el camino seguro.' },
                { text: '450 euros es mucho. Voy a verificar los datos.',
                  safe: false,
                  hint: 'El miedo a perder dinero es otra trampa. Entra en Amazon desde la app para ver tu pedido.',
                  notice: 'El miedo al dinero es otra trampa. No entres por el enlace; usa la app.' }
              ] },
              { type: 'accion', text: '🚫 Eliminar correo y denunciar como phishing',
                confirmacion: 'Has eliminado el correo falso. ¡La app de Amazon te habría confirmado que no había ningún problema!' }
            ],
            regla: 'Amazon y otras tiendas comunican problemas solo desde su app o web. Nunca desde enlaces de correos.'
          },
          {
            contact: 'info@dhl-entregas.com',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Asunto: Su paquete no ha podido ser entregado.' },
              { type: 'msg', text: 'Hola, no hemos podido entregar su paquete. Para reprogramar la entrega, haga clic aquí y pague 2,99 € de gastos: dhl-redir.com/paquete' },
              { type: 'eleccion', options: [
                { text: 'No pago nada. Llamo a DHL o voy al punto de recogida oficial.', safe: true,
                  noticeSafe: 'DHL no cobra gastos por reenganchar un envío por enlace. Si hay un paquete real, puedes gestionarlo en un punto oficial.' },
                { text: 'Son solo 2,99 euros. Pago para recibir el paquete antes.',
                  safe: false,
                  hint: 'Fíjate en lo que pide: los datos de la tarjeta. Esa es la parte que buscan.',
                  notice: 'Cantidades pequeñas sirven para que no dudes. Los datos de la tarjeta son el objetivo.' }
              ] },
              { type: 'msg', text: 'Introduzca los datos de su tarjeta para confirmar el pago de 2,99 €.' },
              { type: 'eleccion', options: [
                { text: 'Esto es phishing. Borro el correo sin responder.', safe: true,
                  noticeSafe: 'Si tienes un paquete real, DHL te deja reprogramar sin pagar por un enlace. Este correo es falso.' },
                { text: 'Pago con PayPal porque es más seguro.',
                  safe: false,
                  hint: 'El problema está en el enlace, no en el método de pago. Mira la dirección de la web.',
                  notice: 'El problema es el enlace, no el método de pago. Todo esto es una trampa.' }
              ] },
              { type: 'accion', text: '🚫 Eliminar correo y verificar desde la web oficial',
                confirmacion: 'Has eliminado el correo falso. Si tenías un paquete, puedes verificar desde dhl.com.' }
            ],
            regla: 'Las empresas de mensajería no cobran por reprogramar entregas por enlaces de correos. Gestiona siempre desde la web oficial o la app.'
          },
          {
            contact: 'helpdesk@microsoft-365.online',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Asunto: Su suscripción a Microsoft 365 caduca hoy.' },
              { type: 'msg', text: 'Su suscripción expira en 24 horas. Si no renueva, perderá acceso a Outlook, OneDrive y Teams. Renueve aquí: microsoft-365.online/renew' },
              { type: 'eleccion', options: [
                { text: 'No renuevo por un enlace de correo. Voy a la configuración de mi cuenta.', safe: true,
                  noticeSafe: 'Microsoft comunica las renovaciones desde la configuración de tu cuenta, no por enlaces en correos.' },
                { text: 'Voy a renovar rápido para no perder Outlook.',
                  safe: false,
                  hint: 'El plazo de 24 horas es una prisa falsa. Revisa tu suscripción en los ajustes de tu cuenta.',
                  notice: 'Microsoft no corta el servicio en 24 horas sin aviso. Es una trampa de phishing.' }
              ] },
              { type: 'msg', text: 'Haga clic para mantener su suscripción activa y evitar la pérdida de datos.' },
              { type: 'eleccion', options: [
                { text: 'Esto es phishing. Entro en microsoft.com desde el navegador.', safe: true,
                  noticeSafe: 'microsoft.com es la dirección oficial. Entra siempre desde ahí, no desde enlaces de correos.' },
                { text: 'Como tengo datos guardados, voy a renovar.',
                  safe: false,
                  hint: 'La amenaza de perder datos busca que pulses sin pensar. Escribe tú la dirección oficial.',
                  notice: 'La amenaza de perder datos es para asustarte. Entra desde la dirección oficial.' }
              ] },
              { type: 'accion', text: '🚫 Eliminar correo y renovar desde microsoft.com',
                confirmacion: 'Has eliminado el correo falso. Tu suscripción real sigue activa mientras la gestiones desde microsoft.com.' }
            ],
            regla: 'Microsoft, Google y otras empresas nunca te piden renovar desde un enlace de correo. Entra siempre desde la dirección oficial.'
          }
        ]
      },
      {
        id: 'enlaces',
        title: 'Enlaces sospechosos',
        pictogram: '🔗',
        variantes: [
          {
            contact: 'Desconocido',
            type: 'mensaje',
            steps: [
              { type: 'msg', text: 'Mensaje de un número desconocido: "¿Mira si sales en esta foto?" + enlace: bit.ly/photo-album-2024' },
              { type: 'eleccion', options: [
                { text: 'No hago clic en enlaces de desconocidos. Se lo cuento a una persona de confianza.', safe: true,
                  noticeSafe: 'Los enlaces de personas desconocidas pueden ser peligrosos. No hagas clic y coméntalo con alguien de confianza.' },
                { text: 'Hago clic para ver si hay una foto mía.',
                  safe: false,
                  hint: 'Fíjate en quién envía el mensaje: alguien que no conoces. Avisa a una persona de confianza antes de hacer nada.',
                  notice: 'Un enlace que envía un desconocido puede ser una trampa. No hagas clic y cuéntaselo a alguien de confianza.' }
              ] },
              { type: 'msg', text: 'Ábrelo y verás la foto 👀. ¡Mira ya!' },
              { type: 'eleccion', options: [
                { text: 'No lo abro. Se lo cuento a mi familia o a alguien de confianza.', safe: true,
                  noticeSafe: 'No abrirlo es lo correcto. Los enlaces de desconocidos pueden tener virus o llevar a webs falsas.' },
                { text: 'Lo abro y lo cierro enseguida.',
                  safe: false,
                  hint: 'Abrir un enlace puede hacer daño en ese mismo momento. Pide ayuda a alguien de confianza antes de abrir nada.',
                  notice: 'Al abrir el enlace, tu dispositivo puede infectarse en ese momento. Borra este mensaje.' }
              ] },
              { type: 'accion', text: '🚫 No abrir el enlace y avisar a alguien de confianza',
                confirmacion: 'No has abierto el enlace. ¡Muy bien! No hagas clic en enlaces de desconocidos.' }
            ],
            regla: 'Los enlaces de desconocidos son peligrosos. No hagas clic y consúltalo con alguien de confianza.'
          },
          {
            contact: 'Desconocido',
            type: 'mensaje',
            steps: [
              { type: 'msg', text: 'De un número desconocido: "Tienes un paquete sin recoger." + enlace: tinyurl.com/paq-pending' },
              { type: 'eleccion', options: [
                { text: 'No hago clic en enlaces desconocidos. Miro en la web de la empresa de paquetería.', safe: true,
                  noticeSafe: 'Las empresas de paquetería no te envían enlaces desde números desconocidos. Consulta el envío en su web o en su app.' },
                { text: 'Lo abro para ver si de verdad hay un paquete.',
                  safe: false,
                  hint: 'Las empresas de paquetería no envían enlaces por SMS. Revisa el envío en su web o en su app.',
                  notice: 'Las empresas de paquetería no envían enlaces así. Es una trampa para que hagas clic.' }
              ] },
              { type: 'msg', text: '¡Solo quedan 24 horas para recoger tu paquete! Haz clic aquí: tinyurl.com/paq-pending' },
              { type: 'eleccion', options: [
                { text: 'Esto me presiona para actuar. Seguro que es un estafador. Se lo cuento a alguien de confianza.', safe: true,
                  noticeSafe: 'Meter prisa es un truco habitual de los estafadores. Las empresas de paquetería no presionan así.' },
                { text: '¡Solo queda un día! ¡Hago clic ya!',
                  safe: false,
                  hint: 'La prisa es una trampa para que actúes sin pensar. Espera un momento y piensa antes de decidir.',
                  notice: 'La prisa es una trampa para que actúes sin pensar. ¡No hagas clic!' }
              ] },
              { type: 'accion', text: '🚫 No hacer clic y mirar el envío en la web oficial',
                confirmacion: 'No has hecho clic en el enlace. Mirar el envío en la web oficial de la empresa es lo correcto.' }
            ],
            regla: 'Las empresas de paquetería no envían enlaces por SMS de desconocidos. Consulta siempre el envío en su web o en su app.'
          },
          {
            contact: 'Amigo en WeChat',
            type: 'mensaje',
            steps: [
              { type: 'msg', text: 'Mensaje de un amigo: "¡Es mi nueva tienda, haz clic para votarme!" + enlace: goo.gl/vote2024' },
              { type: 'eleccion', options: [
                { text: 'Primero pregunto a mi amigo si es verdad.', safe: true,
                  noticeSafe: 'Incluso los enlaces de un amigo pueden venir de un estafador que ha robado su cuenta. Confírmalo primero.' },
                { text: 'El enlace de un amigo seguro que no tiene problema. Lo abro directamente.',
                  safe: false,
                  hint: 'Un amigo puede tener la cuenta robada. Confírmalo llamándole o preguntándole en persona.',
                  notice: 'Los estafadores roban cuentas. Incluso los enlaces de amigos hay que confirmarlos primero.' }
              ] },
              { type: 'msg', text: '¡Ábrelo ya! ⏳ ¡Hoy es el último día!' },
              { type: 'eleccion', options: [
                { text: 'Llamo a mi amigo para confirmar que es verdad.', safe: true,
                  noticeSafe: 'Llamar para confirmar es el método más seguro. Si tu amigo dice que no lo envió, no hagas clic.' },
                { text: 'Mi amigo me presiona, así que lo abro y voto ya.',
                  safe: false,
                  hint: 'Tu amigo puede no ser quien escribe. Espera y confírmalo por otro medio antes de votar.',
                  notice: 'Presionarte para actuar es una trampa habitual. Confírmalo primero.' }
              ] },
              { type: 'accion', text: '🚫 No hacer clic y llamar primero para confirmar',
                confirmacion: 'Has confirmado primero si tu amigo envió este mensaje. ¡Buena idea!' }
            ],
            regla: 'Incluso los enlaces de amigos hay que verificarlos. Llamar o escribir para confirmar es lo más seguro.'
          }
        ]
      },
      {
        id: 'adjuntos',
        title: 'Archivos adjuntos peligrosos',
        pictogram: '📎',
        variantes: [
          {
            contact: 'Remitente desconocido',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'De: invoice-pdf@company-billing.net' },
              { type: 'msg', text: 'Asunto: Tiene una factura pendiente de pago. Adjunto: invoice_March_2024.pdf.exe' },
              { type: 'eleccion', options: [
                { text: 'No lo abro. Un pdf con .exe es un virus. Lo borro y lo denuncio.', safe: true,
                  noticeSafe: 'invoice.pdf.exe es un archivo de virus típico. Las facturas reales nunca son .exe.' },
                { text: 'Parece una factura. La abro para ver.',
                  safe: false,
                  hint: 'Mira la terminación del archivo: .exe es un programa, no un documento. Borra el correo.',
                  notice: 'El nombre invoice.pdf.exe indica que es un programa, no un documento. ¡No lo abras!' }
              ] },
              { type: 'msg', text: 'Su equipo ha sido escaneado. Haga clic aquí para descargar un antivirus.' },
              { type: 'eleccion', options: [
                { text: 'Es un truco nuevo de los estafadores. Desconéctate de internet y pide ayuda a alguien de confianza.', safe: true,
                  noticeSafe: 'Los estafadores seguirán intentando engañarte. Desconectarse y pedir ayuda es lo correcto.' },
                { text: 'Sigo las instrucciones y descargo el antivirus.',
                  safe: false,
                  hint: 'Un antivirus que llega por correo es casi siempre un virus. Pide ayuda antes de descargar nada.',
                  notice: 'El software que te piden descargar es en realidad más virus. ¡No lo descargues!' }
              ] },
              { type: 'accion', text: '🚫 Borrar el correo y ejecutar un análisis de seguridad del equipo',
                confirmacion: 'No has abierto el adjunto. ¡Borrar el correo y analizar el equipo es lo correcto!' }
            ],
            regla: 'Los archivos .exe y otros ejecutables de un correo son virus. No los abras; bórralos directamente.'
          },
          {
            contact: 'info@celebrity-news-daily.com',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Asunto: ¡Exclusiva! ¡Se filtran fotos privadas de un famoso! Haga clic para ver: celebrity-photos.zip' },
              { type: 'eleccion', options: [
                { text: 'No hago clic. Este tipo de correos son trampas para descargar virus. Lo borro.', safe: true,
                  noticeSafe: 'Las fotos de famosos como gancho son una forma habitual de propagar virus. No hagas clic ni descargues ningún adjunto.' },
                { text: 'Fotos de un famoso. Lo abro a ver.',
                  safe: false,
                  hint: 'Los títulos que prometen fotos privadas son un gancho habitual. Piensa qué busca realmente el correo.',
                  notice: 'El gancho de fotos de famosos es una forma habitual de propagar virus. La curiosidad se usa en tu contra.' }
              ] },
              { type: 'msg', text: '¡Míralo ya! 🔥 ¡Descarga por tiempo limitado! ¡Fotos privadas de famosos!' },
              { type: 'eleccion', options: [
                { text: 'Esto usa mi curiosidad para engañarme. No lo abro de ninguna manera.', safe: true,
                  noticeSafe: 'Los títulos tentadores son la forma en que los estafadores hacen perder el juicio. Borrar el correo es lo más seguro.' },
                { text: 'La descarga por tiempo limitado es tentadora, pero la abro a ver.',
                  safe: false,
                  hint: 'El tiempo límite es una táctica de presión. Tómate tu tiempo y comprueba el correo antes de abrir nada.',
                  notice: 'El tiempo limitado es una táctica psicológica para que pierdas el juicio. ¡No caigas!' }
              ] },
              { type: 'accion', text: '🚫 Borrar el correo, sin responder',
                confirmacion: 'No has abierto el adjunto. ¡Muy bien! La curiosidad se puede usar en tu contra. Mantente alerta.' }
            ],
            regla: 'Los adjuntos con contenido tentador en correos de desconocidos suelen ser virus. No dejes que la curiosidad te gane. Mantente alerta.'
          },
          {
            contact: 'hr@company-payroll.net',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Asunto: Detalle de su nómina - Adjunto: salary-March-2024.xlsx.exe' },
              { type: 'eleccion', options: [
                { text: 'No lo abro. Las empresas no envían nóminas en archivos .exe. Lo consulto con RR. HH.', safe: true,
                  noticeSafe: 'Los departamentos financieros nunca envían archivos .exe. Las nóminas suelen ser PDF o documentos en papel.' },
                { text: 'Es una nómina, no pasa nada. La abro.',
                  safe: false,
                  hint: 'Una nómina es un documento. Mira la terminación: .exe es un programa, no una nómina.',
                  notice: 'Una nómina nunca es un .exe. Es un disfraz típico de virus.' }
              ] },
              { type: 'msg', text: 'Por favor, revise su nómina cuanto antes. Si tiene dudas, contacte con el departamento de RR. HH.' },
              { type: 'eleccion', options: [
                { text: 'Voy en persona a RR. HH. a preguntar si enviaron este correo.', safe: true,
                  noticeSafe: 'Ir en persona a RR. HH. es lo más seguro. No uses los datos de contacto del correo.' },
                { text: 'Respondo al correo para preguntar.',
                  safe: false,
                  hint: 'La dirección de respuesta también puede estar controlada por estafadores. Ve en persona a RR. HH. a preguntar.',
                  notice: 'La dirección de respuesta también puede estar controlada por estafadores. Ve en persona a confirmarlo.' }
              ] },
              { type: 'accion', text: '🚫 No abrir el adjunto e ir a RR. HH. a confirmarlo',
                confirmacion: 'Cuando preguntaste en RR. HH., dijeron que nunca enviaron este correo. ¡Menos mal!' }
            ],
            regla: 'Los documentos de la empresa nunca se envían en formato .exe. Ir en persona al departamento correspondiente es lo más seguro.'
          }
        ]
      },
      {
        id: 'contrasenas',
        title: 'Protección de contraseñas',
        pictogram: '🔐',
        variantes: [
          {
            contact: 'Desconocido',
            type: 'mensaje',
            steps: [
              { type: 'msg', text: 'Mensaje de texto recibido: "Su cuenta de Netflix ha sido suspendida. Haga clic en el enlace para reactivarla: netflix.com.verify-login.com"' },
              { type: 'eleccion', options: [
                { text: 'No introduzco contraseñas en un enlace. Miro el estado de mi cuenta en la app de Netflix.', safe: true,
                  noticeSafe: 'Netflix no te pide volver a iniciar sesión por SMS. Abre la app o la web oficial de Netflix para comprobarlo.' },
                { text: 'Hago clic ya para reactivarla, o no podré ver series.',
                  safe: false,
                  hint: 'La prisa es un truco de los estafadores. Entra siempre desde la app o la web oficial.',
                  notice: 'La prisa es un truco habitual de los estafadores. Entra en Netflix desde la app oficial.' }
              ] },
              { type: 'msg', text: 'Introduzca su correo y contraseña para reactivar la cuenta.' },
              { type: 'eleccion', options: [
                { text: 'No introduzco contraseñas en webs no oficiales. Abro la app de Netflix para comprobarlo.', safe: true,
                  noticeSafe: 'Entra siempre desde la app o la web oficial. Los estafadores pueden crear una web falsa que parezca Netflix.' },
                { text: 'Pruebo a escribir mi correo y una contraseña de un solo uso.',
                  safe: false,
                  hint: 'Una contraseña temporal también es tuya. Solo debes escribirla en la web oficial.',
                  notice: 'Una contraseña de un solo uso también es una contraseña. No escribas ninguna en webs no oficiales.' }
              ] },
              { type: 'accion', text: '🚫 No escribir la contraseña y abrir la app de Netflix para comprobarlo',
                confirmacion: 'Lo has comprobado en la app de Netflix y tu cuenta está bien. ¡Ese SMS era una estafa!' }
            ],
            regla: 'Entra siempre en tus cuentas desde la app o la web oficial. No inicies sesión desde enlaces de SMS o correos.'
          },
          {
            contact: 'Desconocido',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Asunto: Su Apple ID ha sido bloqueado.' },
              { type: 'msg', text: 'Haga clic en el enlace para verificar su identidad: appleid-security.net/verify' },
              { type: 'eleccion', options: [
                { text: 'No introduzco la contraseña de mi Apple ID en un enlace de correo. Lo compruebo en la web oficial de Apple.', safe: true,
                  noticeSafe: 'Apple no te pide verificar la contraseña por correo. Compruébalo en la web de Apple o en los ajustes de tu Apple ID en el móvil.' },
                { text: 'Que mi Apple ID esté bloqueado es grave. Hago clic ya para verificarlo.',
                  safe: false,
                  hint: 'Los estafadores usan el miedo para que actúes rápido. Apple nunca pide la contraseña por correo.',
                  notice: 'Los estafadores usan el miedo. Apple nunca pide contraseñas por correo.' }
              ] },
              { type: 'msg', text: 'Su Apple ID será desactivado de forma permanente. Haga clic para verificarlo ahora.' },
              { type: 'eleccion', options: [
                { text: 'No hago clic. Miro el estado de mi Apple ID en los ajustes del móvil.', safe: true,
                  noticeSafe: 'Mirar el Apple ID en los ajustes del móvil es la forma más segura de comprobar la cuenta. Los estafadores no pueden falsificarlo.' },
                { text: '¡Desactivarlo para siempre da mucho miedo! ¡Hago clic ya!',
                  safe: false,
                  hint: 'El miedo te quita la calma. Respira y comprueba el estado de tu Apple ID en los ajustes del móvil.',
                  notice: 'El miedo es el arma de los estafadores. Comprueba el estado de tu Apple ID en los ajustes del móvil.' }
              ] },
              { type: 'accion', text: '🚫 No hacer clic y comprobar el Apple ID en los ajustes del móvil',
                confirmacion: 'Has comprobado los ajustes del móvil y tu Apple ID está bien. ¡Ese correo era phishing!' }
            ],
            regla: 'Apple, Google y Microsoft nunca te piden contraseñas por correo. Compruébalo en su app o web oficial.'
          }
        ]
      }
    ],
    rules: [
      { pictogram: '📧', text: 'Los bancos y empresas nunca piden datos por enlace en un correo.' },
      { pictogram: '🔗', text: 'No hagas clic en enlaces de correos o mensajes de desconocidos.' },
      { pictogram: '📎', text: 'No abras archivos adjuntos de correos de desconocidos, sobre todo si son .exe, .zip o .scr.' },
      { pictogram: '🔐', text: 'Las contraseñas se escriben solo en la web oficial, nunca en enlaces de correos.' },
      { pictogram: '📱', text: 'Si alguien te pide datos personales por chat, es motivo para desconfiar.' },
      { pictogram: '⏰', text: 'La urgencia es una herramienta de los ladrones para que actúes sin pensar.' },
      { pictogram: '✅', text: 'Ante la duda, pregunta a una persona de confianza antes de hacer clic.' }
    ]
  },

  en: {
    escenarios: [
      {
        id: 'phishing',
        title: 'Phishing: fake emails',
        pictogram: '📧',
        variantes: [
          {
            contact: 'support@yourbank-secure.net',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Subject: Your account has been blocked. Urgent.' },
              { type: 'msg', text: 'Dear customer, we detected suspicious activity on your account. To avoid permanent blocking, click the link and enter your details: https://yourbank-secure.net/access' },
              { type: 'eleccion', options: [
                { text: 'I do not click. I call my bank using the official number.', safe: true,
                  noticeSafe: 'Banks never ask for details via a link in an email. The official number is on your card or the official website.' },
                { text: 'I click because it looks urgent.',
                  safe: false,
                  hint: 'Urgency is a trap to make you act without thinking. Breathe, then find your bank\'s official number.',
                  notice: 'Urgency is a trap. Banks do not send links like this. Find the official number and call.' }
              ] },
              { type: 'msg', text: 'Your bank needs to verify your identity. Enter your card number and PIN.' },
              { type: 'eleccion', options: [
                { text: 'I hang up and look for the official phone number on the bank website.', safe: true,
                  noticeSafe: 'No one should ask for your data this way, not even by phone if you did not call first.' },
                { text: 'Since I am already here, I will enter the details.',
                  safe: false,
                  hint: 'If it is already phishing, every detail you enter goes straight to the thieves. Close the page.',
                  notice: 'It is phishing. Entering more data gives thieves more information.' }
              ] },
              { type: 'accion', text: '🚫 Delete email and block sender',
                confirmacion: 'You deleted the fake email. Well done! You did not give any data.' }
            ],
            regla: 'Your bank never asks for data via a link in an email. When in doubt, call the official number yourself.'
          },
          {
            contact: 'amazon@secure-shopping.org',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Subject: There was a problem with your order #8472918!' },
              { type: 'msg', text: 'Hello, we detected a fraudulent charge on your card. To cancel it and get your money back, click here: bit.ly/3xK9mPq' },
              { type: 'eleccion', options: [
                { text: 'I do not click. I open Amazon directly from the app.', safe: true,
                  noticeSafe: 'Shortened links in emails can lead anywhere. Always open the app or type the address yourself.' },
                { text: 'I click to see if it is real.',
                  safe: false,
                  hint: 'Look at the web address: bit.ly is a shortened link, not an Amazon address.',
                  notice: 'A shortened link can lead anywhere. Amazon does not send links like this.' }
              ] },
              { type: 'msg', text: 'Click to confirm your identity and avoid the 450 € charge.' },
              { type: 'eleccion', options: [
                { text: 'This is fake. I open the Amazon app to check.', safe: true,
                  noticeSafe: 'Thieves copy Amazon style to trick you. The official app is the safe way.' },
                { text: '450 euros is a lot. I will verify the data.',
                  safe: false,
                  hint: 'Fear of losing money is a trap. Open Amazon from the app to check your order.',
                  notice: 'The fear of money is a trap. Do not enter through the link; use the app.' }
              ] },
              { type: 'accion', text: '🚫 Delete email and report as phishing',
                confirmacion: 'You deleted the fake email. The Amazon app would have confirmed there was no problem!' }
            ],
            regla: 'Amazon and other shops communicate problems only from their app or website. Never from links in emails.'
          },
          {
            contact: 'info@dhl-delivery.com',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Subject: Your package could not be delivered.' },
              { type: 'msg', text: 'Hello, we could not deliver your package. To reschedule delivery, click here and pay 2.99 € fee: dhl-redir.com/package' },
              { type: 'eleccion', options: [
                { text: 'I do not pay anything. I call DHL or go to an official pickup point.', safe: true,
                  noticeSafe: 'DHL does not charge fees to reschedule a delivery via an email link. If there is a real package, you can manage it at an official point.' },
                { text: 'It is only 2.99 euros. I pay to get the package sooner.',
                  safe: false,
                  hint: 'Small amounts make you hesitate. Look at what they ask for: your card details.',
                  notice: 'Small amounts make you hesitate less. Your card details are the target.' }
              ] },
              { type: 'msg', text: 'Enter your card details to confirm the 2.99 € payment.' },
              { type: 'eleccion', options: [
                { text: 'This is phishing. I delete the email without replying.', safe: true,
                  noticeSafe: 'If you had a real package, DHL lets you reschedule without paying via a link. This email is fake.' },
                { text: 'I pay with PayPal because it is safer.',
                  safe: false,
                  hint: 'The problem is the link, not the payment method. Look at the web address.',
                  notice: 'The problem is the link, not the payment method. This is all a trap.' }
              ] },
              { type: 'accion', text: '🚫 Delete email and verify from the official website',
                confirmacion: 'You deleted the fake email. If you had a package, you can verify from dhl.com.' }
            ],
            regla: 'Delivery companies do not charge to reschedule deliveries via email links. Always manage from the official website or app.'
          },
          {
            contact: 'helpdesk@microsoft-365.online',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Subject: Your Microsoft 365 subscription expires today.' },
              { type: 'msg', text: 'Your subscription expires in 24 hours. If you do not renew, you will lose access to Outlook, OneDrive and Teams. Renew here: microsoft-365.online/renew' },
              { type: 'eleccion', options: [
                { text: 'I do not renew via an email link. I go to my account settings.', safe: true,
                  noticeSafe: 'Microsoft communicates renewals from your account settings, not via links in emails.' },
                { text: 'I will renew quickly so I do not lose Outlook.',
                  safe: false,
                  hint: 'A 24-hour deadline is a false rush. Check your subscription in your account settings.',
                  notice: 'Microsoft does not cut off service in 24 hours without warning. It is a phishing trap.' }
              ] },
              { type: 'msg', text: 'Click to keep your subscription active and avoid data loss.' },
              { type: 'eleccion', options: [
                { text: 'This is phishing. I enter microsoft.com directly in the browser.', safe: true,
                  noticeSafe: 'microsoft.com is the official address. Always enter from there, not from email links.' },
                { text: 'Since I have data saved, I will renew.',
                  safe: false,
                  hint: 'The threat of losing data is there to make you click fast. Type the official address yourself.',
                  notice: 'The threat of losing data is to scare you. Enter from the official address.' }
              ] },
              { type: 'accion', text: '🚫 Delete email and renew from microsoft.com',
                confirmacion: 'You deleted the fake email. Your real subscription stays active while you manage it from microsoft.com.' }
            ],
            regla: 'Microsoft, Google and other companies never ask you to renew via an email link. Always enter from the official address.'
          }
        ]
      },
      {
        id: 'enlaces',
        title: 'Suspicious links',
        pictogram: '🔗',
        variantes: [
          {
            contact: 'Unknown',
            type: 'mensaje',
            steps: [
              { type: 'msg', text: 'Message from unknown number: "See if this photo has you in it?" + link: bit.ly/photo-album-2024' },
              { type: 'eleccion', options: [
                { text: 'I do not click unknown links. I tell a trusted person about this message.', safe: true,
                  noticeSafe: 'Links from unknown people are likely dangerous. Do not click. Talk to someone you trust.' },
                { text: 'I click to see if there is a photo of me.',
                  safe: false,
                  hint: 'Look at who sent it: a stranger. Do nothing with the link and tell a trusted person.',
                  notice: 'A stranger sending you a link is a trap. Do not click. Tell a trusted person.' }
              ] },
              { type: 'msg', text: 'Open this link to see the photo 👀. Come look now!' },
              { type: 'eleccion', options: [
                { text: 'I do not open it. I tell a trusted person.', safe: true,
                  noticeSafe: 'Not opening it is correct. Links from strangers can contain viruses or lead to fake websites.' },
                { text: 'I will open it and close it right away.',
                  safe: false,
                  hint: 'Opening a link can infect your device at that very moment. Ask a trusted person first.',
                  notice: 'Opening the link can infect your device instantly. Delete this message.' }
              ] },
              { type: 'accion', text: '🚫 Do not open the link, tell a trusted person',
                confirmacion: 'You did not open the link. Well done! Do not click links from strangers.' }
            ],
            regla: 'Links from strangers are dangerous. Do not click. Talk to someone you trust.'
          },
          {
            contact: 'Unknown',
            type: 'mensaje',
            steps: [
              { type: 'msg', text: 'From unknown number: "You have an unclaimed package." + link: tinyurl.com/paq-pending' },
              { type: 'eleccion', options: [
                { text: 'I do not click unknown links. I check on the delivery company website.', safe: true,
                  noticeSafe: 'Delivery companies do not send links via unknown numbers. Check the official website or app for tracking.' },
                { text: 'I click to see if there really is a package.',
                  safe: false,
                  hint: 'Delivery companies do not send links by text. Check the tracking on their website or app.',
                  notice: 'Delivery companies do not send links this way. This is a click-bait trap.' }
              ] },
              { type: 'msg', text: 'Only 24 hours left to claim your package ⏳! Click here: tinyurl.com/paq-pending' },
              { type: 'eleccion', options: [
                { text: 'This is pushing me to act. It must be a scam. I tell a trusted person.', safe: true,
                  noticeSafe: 'Creating urgency is a common scam tactic. Delivery companies do not pressure you like this.' },
                { text: 'Only one day left! I will click quickly!',
                  safe: false,
                  hint: 'Rushing you is a trick to make you act without thinking. Wait a moment and think first.',
                  notice: 'Urgency is a trick to make you act without thinking. Do not click!' }
              ] },
              { type: 'accion', text: '🚫 Do not click, check tracking on the official website',
                confirmacion: 'You did not click the link. Checking tracking on the official website is the right move.' }
            ],
            regla: 'Delivery companies do not send links via unknown texts. Always check on the official website or app.'
          },
          {
            contact: 'WeChat Friend',
            type: 'mensaje',
            steps: [
              { type: 'msg', text: 'Friend sends: "This is my new shop, click to vote for me!" + link: goo.gl/vote2024' },
              { type: 'eleccion', options: [
                { text: 'I first ask my friend if it is real.', safe: true,
                  noticeSafe: 'Scammers can hack your friends accounts. Even links from friends need verification.' },
                { text: 'A friend sent it, it must be safe, I will click.',
                  safe: false,
                  hint: 'Friends can have their accounts stolen. Confirm the message by calling them or asking in person.',
                  notice: 'Scammers can take over friends accounts. Even friend links need verification.' }
              ] },
              { type: 'msg', text: 'Click fast! ⏳ Today is the last day!' },
              { type: 'eleccion', options: [
                { text: 'I call my friend to confirm it is really them.', safe: true,
                  noticeSafe: 'Calling to confirm is the safest method. If your friend did not send it, do not click.' },
                { text: 'My friend is pushing me, I will click to vote.',
                  safe: false,
                  hint: 'Your friend may not be the one writing. Wait and confirm by another way before voting.',
                  notice: 'Pushing you to act is a common trick. Confirm first.' }
              ] },
              { type: 'accion', text: '🚫 Do not click, call to confirm first',
                confirmacion: 'You confirmed with your friend before clicking. Good move!' }
            ],
            regla: 'Even links from friends need verification. Calling or messaging to confirm is the safest approach.'
          }
        ]
      },
      {
        id: 'adjuntos',
        title: 'Dangerous attachments',
        pictogram: '📎',
        variantes: [
          {
            contact: 'Unknown Sender',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'From: invoice-pdf@company-billing.net' },
              { type: 'msg', text: 'Subject: You have an invoice to pay. Attachment: invoice_March_2024.pdf.exe' },
              { type: 'eleccion', options: [
                { text: 'I do not open it. A pdf with .exe is a virus. I delete and report it.', safe: true,
                  noticeSafe: 'invoice.pdf.exe is a typical virus file. Real invoices are never .exe files.' },
                { text: 'It looks like an invoice, I will open it.',
                  safe: false,
                  hint: 'Look at the file ending: .exe is a program, not a document. Delete the email.',
                  notice: 'The filename invoice.pdf.exe means this is a program, not a document. Do not open it!' }
              ] },
              { type: 'msg', text: 'Your computer has been scanned. Click here to download antivirus software.' },
              { type: 'eleccion', options: [
                { text: 'This is a new scammer trick. I disconnect from the internet and ask a trusted person.', safe: true,
                  noticeSafe: 'Scammers will keep trying to trick you. Disconnecting and asking for help is the right move.' },
                { text: 'I download the antivirus as they say.',
                  safe: false,
                  hint: 'An antivirus that arrives by email is almost always a virus. Ask for help before downloading anything.',
                  notice: 'The software they want you to download is actually more viruses. Do not download it!' }
              ] },
              { type: 'accion', text: '🚫 Delete email and run a computer security scan',
                confirmacion: 'You did not open the attachment. Deleting the email and running a security scan was the right move!' }
            ],
            regla: 'Email attachments that are .exe and other executable files are viruses. Do not open them. Delete directly.'
          },
          {
            contact: 'info@celebrity-news-daily.com',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Subject: Exclusive! Celebrity private photos leaked! Click to view: celebrity-photos.zip' },
              { type: 'eleccion', options: [
                { text: 'I do not click. This type of email is a trap to download viruses. I delete it.', safe: true,
                  noticeSafe: 'Celebrity photo bait is a common virus spread tactic. Do not click or download any attachments from strangers.' },
                { text: 'Celebrity photos, let me take a look.',
                  safe: false,
                  hint: 'Headlines promising private photos are a common bait. Think about what the email really wants.',
                  notice: 'Celebrity photo bait is a common virus tactic. Curiosity will be used against you.' }
              ] },
              { type: 'msg', text: 'View now! 🔥 Limited time download! Celebrity private photos!' },
              { type: 'eleccion', options: [
                { text: 'This is using my curiosity against me. I definitely do not open it.', safe: true,
                  noticeSafe: 'Tempting titles are how scammers make people lose judgment. Deleting the email is the safest move.' },
                { text: 'Limited time download is tempting, but I will take a look.',
                  safe: false,
                  hint: 'A time limit is a pressure tactic. Take your time and check the email before opening anything.',
                  notice: 'Limited time is a psychological tactic to make you lose judgment. Do not be tempted!' }
              ] },
              { type: 'accion', text: '🚫 Delete email, do not reply',
                confirmacion: 'You did not open the attachment. Well done! Curiosity can be used against you. Stay vigilant.' }
            ],
            regla: 'Attachments with tempting content in emails from strangers are almost always viruses. Do not let curiosity take over. Stay vigilant.'
          },
          {
            contact: 'hr@company-payroll.net',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Subject: Your payslip details - Attachment: salary-March-2024.xlsx.exe' },
              { type: 'eleccion', options: [
                { text: 'I do not open it. Companies do not send payslip files with .exe. I ask HR directly.', safe: true,
                  noticeSafe: 'Company finance departments never send .exe files. Payslips are usually pdf or paper documents.' },
                { text: 'It is a payslip, it should be fine, I will open it.',
                  safe: false,
                  hint: 'A payslip is a document. Look at the ending: .exe is a program, not a payslip.',
                  notice: 'Payslips are never .exe files. This is a typical virus disguise.' }
              ] },
              { type: 'msg', text: 'Please check your payslip as soon as possible. Contact HR if you have questions.' },
              { type: 'eleccion', options: [
                { text: 'I go to HR in person to ask if they really sent this.', safe: true,
                  noticeSafe: 'Going to HR in person is the safest method. Do not use the contact info in the email.' },
                { text: 'I reply to the email to ask.',
                  safe: false,
                  hint: 'The reply address can be controlled by scammers. Go in person to HR to ask.',
                  notice: 'The reply-to address might also be controlled by scammers. Go in person to confirm.' }
              ] },
              { type: 'accion', text: '🚫 Do not open attachment, go to HR office to confirm',
                confirmacion: 'When you asked HR, they said they never sent this email. That was close!' }
            ],
            regla: 'Company files are never sent in .exe format. Going to the relevant department in person is the safest approach.'
          }
        ]
      },
      {
        id: 'contrasenas',
        title: 'Password protection',
        pictogram: '🔐',
        variantes: [
          {
            contact: 'Unknown',
            type: 'mensaje',
            steps: [
              { type: 'msg', text: 'Text message received: "Your Netflix account has been suspended. Click to reactivate: netflix.com.verify-login.com"' },
              { type: 'eleccion', options: [
                { text: 'I do not enter passwords in a link. I open the Netflix app to check account status.', safe: true,
                  noticeSafe: 'Netflix does not ask you to re-login via text messages. Open the Netflix app or official website to check.' },
                { text: 'I will click quickly to reactivate it, or I cannot watch shows.',
                  safe: false,
                  hint: 'Rushing is a scammer trick. Always log in from the official app or website.',
                  notice: 'Urgency is a common scammer trick. Log in to Netflix from the official app.' }
              ] },
              { type: 'msg', text: 'Please enter your email and password to reactivate your account.' },
              { type: 'eleccion', options: [
                { text: 'I do not enter passwords on non-official websites. I open the Netflix app.', safe: true,
                  noticeSafe: 'Always log in from the official app or website. Scammers can create a fake website that looks like Netflix.' },
                { text: 'I enter my email and a one-time password.',
                  safe: false,
                  hint: 'A one-time password is still yours. Only type it on the official website.',
                  notice: 'One-time passwords are still passwords. Do not enter any passwords on non-official websites.' }
              ] },
              { type: 'accion', text: '🚫 Do not enter password, open Netflix app to check',
                confirmacion: 'You checked in the Netflix app and your account was fine. That text was a scam!' }
            ],
            regla: 'Always log in to accounts from the official app or website. Do not log in via links in texts or emails.'
          },
          {
            contact: 'Unknown',
            type: 'correo',
            steps: [
              { type: 'msg', text: 'Subject: Your Apple ID has been locked.' },
              { type: 'msg', text: 'Click to verify your identity: appleid-security.net/verify' },
              { type: 'eleccion', options: [
                { text: 'I do not enter my Apple ID password in an email link. I check on the Apple website.', safe: true,
                  noticeSafe: 'Apple does not ask you to verify passwords via email. Check on the Apple website or in your phone settings.' },
                { text: 'Apple ID being locked is serious, I will click to verify right away.',
                  safe: false,
                  hint: 'Scammers use fear to make you act fast. Apple never asks for passwords by email.',
                  notice: 'Scammers use fear to manipulate. Apple never asks for password verification via email.' }
              ] },
              { type: 'msg', text: 'Your Apple ID will be permanently deactivated. Click to verify immediately.' },
              { type: 'eleccion', options: [
                { text: 'I do not click. I check my Apple ID status in phone settings.', safe: true,
                  noticeSafe: 'Checking Apple ID status in phone settings is the safest way. Scammers cannot forge it.' },
                { text: 'Permanent deactivation is scary, I will click now!',
                  safe: false,
                  hint: 'Fear clouds your judgement. Breathe, then check your Apple ID in the phone settings.',
                  notice: 'Fear is a scammer weapon. Check your Apple ID status in phone settings.' }
              ] },
              { type: 'accion', text: '🚫 Do not click, check Apple ID in phone settings',
                confirmacion: 'You checked your phone settings and your Apple ID was normal. That email was a phishing email!' }
            ],
            regla: 'Apple, Google, Microsoft never ask you to enter passwords via email. Check from the official app or website.'
          }
        ]
      }
    ],
    rules: [
      { pictogram: '📧', text: 'Banks and companies never ask for details via a link in an email.' },
      { pictogram: '🔗', text: 'Do not click links in emails or messages from strangers.' },
      { pictogram: '📎', text: 'Do not open attachments from unknown senders, especially .exe, .zip or .scr files.' },
      { pictogram: '🔐', text: 'Passwords are typed only on the official website, never in email links.' },
      { pictogram: '📱', text: 'If someone asks for personal details via chat, it is a reason to be suspicious.' },
      { pictogram: '⏰', text: 'Urgency is a tool scammers use to make you act without thinking.' },
      { pictogram: '✅', text: 'When in doubt, ask a trusted person before clicking.' }
    ]
  }
};
