/* ============================================================
   Datos: Señales (peligro, avisos, baño, etc.)
   Formato: DATA.es / DATA.en, cada uno con:
   { porRonda, niveles: [{ id, name, descripcion, estrellas,
     items: [{ senal, name, tipo, options: string[3], correcta }] }] }
   app.js usa DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 8,
    niveles: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Señales de peligro y avisos',
        stars: 1,
        items: [
          { sign: '⚠️', name: 'Peligro', type: 'signal-danger-pictogram', options: ['Cuidado, hay peligro', 'Pasa rápido', 'Zona segura'], correct: 0 },
          { sign: '🚫', name: 'Prohibido', type: 'signal-prohibition-pictogram', options: ['Se puede hacer', 'No está permitido', 'Obligatorio'], correct: 1 },
          { sign: '🔥', name: 'Fuego', type: 'signal-danger-pictogram', options: ['Puedes tocarlo', 'Cuidado con el fuego', 'Es seguro'], correct: 1 },
          { sign: '⚡', name: 'Peligro de electrocución', type: 'signal-danger-pictogram', options: ['Es seguro tocarlo', 'Riesgo de electrocución, no lo toques', 'Es un juguete'], correct: 1 },
          { sign: '☣️', name: 'Radiactivo', type: 'signal-danger-pictogram', options: ['Es seguro tocarlo', 'No te acerques', 'Puedes jugar'], correct: 1 },
          { sign: '☠️', name: 'Veneno', type: 'signal-danger-pictogram', options: ['Es comida', 'No tocar ni comer', 'Puedes probarlo'], correct: 1 },
          { sign: '⚠️', name: 'Precaución', type: 'signal-danger-pictogram', options: ['Pasa sin mirar', 'Ten cuidado', 'Es una zona de juego'], correct: 1 },
          { sign: '🔴', name: 'Alto', type: 'signal-danger-pictogram', options: ['Sigue adelante', 'Para y espera', 'Corre rápido'], correct: 1 },
          { sign: '💀', name: 'Peligro de muerte', type: 'signal-danger-pictogram', options: ['Zona segura', 'Extremadamente peligroso', 'Puedes entrar'], correct: 1 },
          { sign: '🛑', name: 'Pare', type: 'signal-danger-pictogram', options: ['Sigue andando', 'Detente completamente', 'Corre'], correct: 1 },
          { sign: '🚧', name: 'Obras', type: 'signal-danger-pictogram', options: ['Puedes pasar tranquilo', 'Aviso de obras, ten cuidado', 'Es una tienda'], correct: 1 },
          { sign: '💦', name: 'Suelo mojado', type: 'signal-danger-pictogram', options: ['El suelo está seco', 'Aviso: el suelo está mojado', 'Puedes correr'], correct: 1 },
          { sign: '🧊', name: 'Hielo en el suelo', type: 'signal-danger-pictogram', options: ['Cuidado, puede resbalar', 'Es seguro correr', 'Puedes patinar tranquilo'], correct: 0 },
          { sign: '🌪️', name: 'Viento fuerte', type: 'signal-danger-pictogram', options: ['Aviso de viento fuerte, ten cuidado', 'No pasa nada, sigue igual', 'Es un buen momento para volar cometas'], correct: 0 },
          { sign: '🚱', name: 'Agua no potable', type: 'signal-prohibition-pictogram', options: ['No se puede beber esta agua', 'Es agua para beber', 'Es agua con sabor'], correct: 0 },
          { sign: '⚗️', name: 'Sustancia corrosiva', type: 'signal-danger-pictogram', options: ['No tocar, puede quemar la piel', 'Se puede tocar sin problema', 'Es un producto de limpieza normal'], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'Señales de baño y aseo',
        stars: 2,
        items: [
          { sign: '🚽', name: 'Baño / WC', type: 'signal-info-pictogram', options: ['Es una cocina', 'Para ir al baño', 'Es un dormitorio'], correct: 1 },
          { sign: '🚹', name: 'Baño de hombres', type: 'signal-info-pictogram', options: ['Baño de mujeres', 'Baño para hombres', 'Es la salida'], correct: 1 },
          { sign: '🚺', name: 'Baño de mujeres', type: 'signal-info-pictogram', options: ['Baño de hombres', 'Baño para mujeres', 'Es la entrada'], correct: 1 },
          { sign: '🚿', name: 'Ducha', type: 'signal-info-pictogram', options: ['Para comer', 'Para ducharse', 'Para dormir'], correct: 1 },
          { sign: '🛁', name: 'Bañera', type: 'signal-info-pictogram', options: ['Para jugar', 'Para bañarse', 'Para trabajar'], correct: 1 },
          { sign: '🚰', name: 'Agua potable', type: 'signal-info-pictogram', options: ['No potable', 'Agua que puedes beber', 'Es de colores'], correct: 1 },
          { sign: '🧴', name: 'Jabón', type: 'signal-obligation-pictogram', options: ['Es comida', 'Para lavarse', 'Es perfume'], correct: 1 },
          { sign: '🧻', name: 'Papel higiénico', type: 'signal-info-pictogram', options: ['Para secarse', 'Para jugar', 'Para comer'], correct: 0 },
          { sign: '🚴', name: 'Vestuarios', type: 'signal-info-pictogram', options: ['Para ducharse y cambiarse', 'Para comer', 'Para estudiar'], correct: 0 },
          { sign: '🧼', name: 'Lavabo', type: 'signal-info-pictogram', options: ['Para dormir', 'Para lavarse manos y cara', 'Para cocinar'], correct: 1 },
          { sign: '💧', name: 'Agua', type: 'signal-info-pictogram', options: ['Es fuego', 'Es agua', 'Es tierra'], correct: 1 },
          { sign: '🧹', name: 'Limpieza', type: 'signal-obligation-pictogram', options: ['Zona sucia', 'Mantén la limpieza', 'Tira papeles'], correct: 1 },
          { sign: '♿', name: 'Baño adaptado', type: 'signal-info-pictogram', options: ['Baño preparado para sillas de ruedas', 'Solo para el personal', 'Está cerrado siempre'], correct: 0 },
          { sign: '🚼', name: 'Cambiador de bebés', type: 'signal-info-pictogram', options: ['Es para cambiar a los bebés', 'Es para lavar ropa', 'Es para guardar comida'], correct: 0 },
          { sign: '🧽', name: 'Toallitas de papel', type: 'signal-info-pictogram', options: ['Para secarte las manos', 'Para limpiar el suelo', 'Para comer'], correct: 0 },
          { sign: '🪒', name: 'Zona de aseo personal', type: 'signal-info-pictogram', options: ['Para asearte y arreglarte', 'Para dormir', 'Para hacer deporte'], correct: 0 }
        ]
      },
      {
        id: 3,
        name: 'Nivel 3',
        description: 'Señales de obligación y prohibición',
        stars: 2,
        items: [
          { sign: '⛔', name: 'Prohibido el paso', type: 'signal-prohibition-pictogram', options: ['Puedes pasar', 'No puedes pasar', 'Entra rápido'], correct: 1 },
          { sign: '🚭', name: 'Prohibido fumar', type: 'signal-prohibition-pictogram', options: ['Puedes fumar', 'No fumar aquí', 'Fuma fuera'], correct: 1 },
          { sign: '📵', name: 'Prohibido el móvil', type: 'signal-prohibition-pictogram', options: ['Usa el móvil todo lo que quieras', 'No uses el móvil', 'Llama por teléfono'], correct: 1 },
          { sign: '🐕', name: 'No perros', type: 'signal-prohibition-pictogram', options: ['Puedes traer perros', 'No traer animales', 'Los perros entran'], correct: 1 },
          { sign: '🚳', name: 'Prohibido bicicletas', type: 'signal-prohibition-pictogram', options: ['Entra en bici', 'No entrar en bici', 'Deja la bici fuera'], correct: 1 },
          { sign: '🈲', name: 'Prohibido', type: 'signal-prohibition-pictogram', options: ['Está permitido', 'No está permitido', 'Es obligatorio'], correct: 1 },
          { sign: '⭕', name: 'Circulación', type: 'signal-info-pictogram', options: ['Zona para correr', 'Zona de paso', 'Zona prohibida'], correct: 1 },
          { sign: '🚸', name: 'Paso de peatones', type: 'signal-obligation-pictogram', options: ['Para los coches', 'Cruza por aquí', 'Corre'], correct: 1 },
          { sign: '⏱️', name: 'Tiempo limitado', type: 'signal-info-pictogram', options: ['Tiempo ilimitado', 'Tiempo máximo', 'No hay tiempo'], correct: 1 },
          { sign: '🔒', name: 'Cerrado', type: 'signal-prohibition-pictogram', options: ['Abierto', 'Cerrado, no entrar', 'Entra sin parar'], correct: 1 },
          { sign: '🥽', name: 'Uso obligatorio de gafas de protección', type: 'signal-obligation-pictogram', options: ['Hay que ponerse gafas de protección', 'Las gafas están prohibidas', 'Las gafas son decorativas'], correct: 0 },
          { sign: '🧤', name: 'Uso obligatorio de guantes', type: 'signal-obligation-pictogram', options: ['Hay que ponerse guantes', 'Los guantes están prohibidos', 'Los guantes son un regalo'], correct: 0 },
          { sign: '🔇', name: 'Prohibido hacer ruido', type: 'signal-prohibition-pictogram', options: ['Hay que estar en silencio', 'Se puede gritar', 'Hay que poner música alta'], correct: 0 },
          { sign: '🚯', name: 'Prohibido tirar basura', type: 'signal-prohibition-pictogram', options: ['No se puede tirar basura al suelo', 'Se puede tirar basura aquí', 'Es un contenedor de reciclaje'], correct: 0 }
        ]
      },
      {
        id: 4,
        name: 'Nivel 4',
        description: 'Señales de información y salidas',
        stars: 2,
        items: [
          { sign: '🚪', name: 'Salida', type: 'signal-exit-pictogram', options: ['Entrada', 'Salida, por aquí se sale', 'Es la cocina'], correct: 1 },
          { sign: '🏃', name: 'Salida de emergencia', type: 'signal-exit-pictogram', options: ['Zona peligrosa', 'Por aquí se sale si hay emergencia', 'Es un baño'], correct: 1 },
          { sign: '🔓', name: 'Abierto', type: 'signal-info-pictogram', options: ['Cerrado', 'Abierto, puedes entrar', 'Es privado'], correct: 1 },
          { sign: '🅿️', name: 'Aparcamiento', type: 'signal-info-pictogram', options: ['Para jugar', 'Para aparcar coches', 'Para comer'], correct: 1 },
          { sign: 'ℹ️', name: 'Información', type: 'signal-info-pictogram', options: ['Es peligroso', 'Aquí hay información', 'No mires'], correct: 1 },
          { sign: '📍', name: 'Ubicación', type: 'signal-info-pictogram', options: ['Estás aquí', 'Es lejos', 'No mires el mapa'], correct: 0 },
          { sign: '🗺️', name: 'Mapa', type: 'signal-info-pictogram', options: ['Para perderse', 'Para orientarte', 'Es decorativo'], correct: 1 },
          { sign: '🛗', name: 'Ascensor', type: 'signal-info-pictogram', options: ['Por las escaleras', 'Para subir y bajar', 'Es la puerta'], correct: 1 },
          { sign: '📶', name: 'WiFi', type: 'signal-info-pictogram', options: ['No hay conexión', 'Hay WiFi aquí', 'Es un teléfono'], correct: 1 },
          { sign: '🔋', name: 'Cargador', type: 'signal-info-pictogram', options: ['Para jugar', 'Para cargar dispositivos', 'Es una pila'], correct: 1 },
          { sign: '🛎️', name: 'Recepción', type: 'signal-info-pictogram', options: ['Aquí puedes pedir ayuda o información', 'Es la cocina', 'Es la salida de emergencia'], correct: 0 },
          { sign: '🧳', name: 'Consigna de equipaje', type: 'signal-info-pictogram', options: ['Para guardar el equipaje', 'Para comer', 'Para dormir'], correct: 0 },
          { sign: '🔃', name: 'Escaleras mecánicas', type: 'signal-info-pictogram', options: ['Para subir o bajar sin caminar', 'Son solo decorativas', 'Es una puerta'], correct: 0 },
          { sign: '🪑', name: 'Zona de espera', type: 'signal-info-pictogram', options: ['Aquí puedes sentarte a esperar', 'Está prohibido sentarse', 'Es una zona de juegos'], correct: 0 }
        ]
      },
      {
        id: 5,
        name: 'Nivel 5',
        description: 'Señales de emergencia y primeros auxilios',
        stars: 3,
        items: [
          { sign: '🚑', name: 'Ambulancia / Socorro', type: 'signal-exit-pictogram', options: ['Para el coche', 'Emergencia médica', 'Es un taxi'], correct: 1 },
          { sign: '🚒', name: 'Bomberos', type: 'signal-danger-pictogram', options: ['Para la comida', 'Emergencia de fuego', 'Es la policía'], correct: 1 },
          { sign: '🚓', name: 'Policía', type: 'signal-info-pictogram', options: ['Para jugar', 'Seguridad y orden', 'Es una ambulancia'], correct: 1 },
          { sign: '🆘', name: 'Socorro', type: 'signal-danger-pictogram', options: ['Todo bien', 'Necesito ayuda', 'No pasa nada'], correct: 1 },
          { sign: '🆗', name: 'Vale / OK', type: 'signal-info-pictogram', options: ['No está bien', 'Está bien / correcto', 'Hay un problema'], correct: 1 },
          { sign: '🩹', name: 'Tirita / Apósito', type: 'signal-info-pictogram', options: ['Para cortar', 'Para curar heridas', 'Para jugar'], correct: 1 },
          { sign: '💊', name: 'Medicina', type: 'signal-info-pictogram', options: ['Es comida', 'Medicamentos', 'Es veneno'], correct: 1 },
          { sign: '🩺', name: 'Estetoscopio', type: 'signal-info-pictogram', options: ['Para escuchar el corazón', 'Es un juguete', 'Para decorar'], correct: 0 },
          { sign: '🏥', name: 'Hospital', type: 'signal-info-pictogram', options: ['Para comprar', 'Centro de salud', 'Es una tienda'], correct: 1 },
          { sign: '🧯', name: 'Extintor', type: 'signal-danger-pictogram', options: ['Para encender fuego', 'Para apagar fuego', 'Es decoración'], correct: 1 },
          { sign: '🫀', name: 'Desfibrilador', type: 'signal-info-pictogram', options: ['Aparato para emergencias del corazón', 'Es una radio', 'Es un cargador de móvil'], correct: 0 },
          { sign: '🧑‍🚒', name: 'Punto de encuentro en emergencia', type: 'signal-exit-pictogram', options: ['Lugar seguro donde reunirse si hay una emergencia', 'Es la cafetería', 'Es la sala de espera'], correct: 0 },
          { sign: '🚨', name: 'Alarma de emergencia', type: 'signal-danger-pictogram', options: ['Avisa de que hay que salir con cuidado', 'Es solo un ruido molesto', 'Avisa de que empieza una fiesta'], correct: 0 },
          { sign: '🩼', name: 'Botiquín', type: 'signal-info-pictogram', options: ['Aquí hay material para curas básicas', 'Es una caja de juguetes', 'Es un armario de ropa'], correct: 0 }
        ]
      },
      {
        id: 6,
        name: 'Nivel 6',
        description: 'Señales de transporte público',
        stars: 3,
        items: [
          { sign: '🚌', name: 'Parada de autobús', type: 'signal-info-pictogram', options: ['Para esperar el autobús', 'Para aparcar', 'Es un taxi'], correct: 0 },
          { sign: '🚇', name: 'Metro', type: 'signal-info-pictogram', options: ['Tren de superficie', 'Tren subterráneo', 'Autobús'], correct: 1 },
          { sign: '🚆', name: 'Tren', type: 'signal-info-pictogram', options: ['Barco', 'Tren / Ferrocaril', 'Avión'], correct: 1 },
          { sign: '✈️', name: 'Avión', type: 'signal-info-pictogram', options: ['Barco', 'Tren', 'Avión'], correct: 2 },
          { sign: '🚢', name: 'Barco', type: 'signal-info-pictogram', options: ['Avión', 'Tren', 'Barco'], correct: 2 },
          { sign: '🚕', name: 'Taxi', type: 'signal-info-pictogram', options: ['Autobús', 'Taxi', 'Coche privado'], correct: 1 },
          { sign: '⛽', name: 'Gasolinera', type: 'signal-info-pictogram', options: ['Para comer', 'Para repostar combustible', 'Para dormir'], correct: 1 },
          { sign: '🚗', name: 'Aparcamiento', type: 'signal-info-pictogram', options: ['Zona verde', 'Zona para aparcar', 'Zona de juegos'], correct: 1 },
          { sign: '🛤️', name: 'Vías del tren', type: 'signal-danger-pictogram', options: ['Zona segura', 'Peligro, vías de tren', 'Zona de paso'], correct: 1 },
          { sign: '⚓', name: 'Puerto', type: 'signal-info-pictogram', options: ['Aeropuerto', 'Puerto marítimo', 'Estación de tren'], correct: 1 },
          { sign: '🚊', name: 'Tranvía', type: 'signal-info-pictogram', options: ['Tren que circula por la ciudad', 'Es un autobús', 'Es un avión'], correct: 0 },
          { sign: '🎫', name: 'Punto de venta de billetes', type: 'signal-info-pictogram', options: ['Aquí se compran los billetes', 'Aquí se factura equipaje', 'Aquí se espera al conductor'], correct: 0 },
          { sign: '🛄', name: 'Recogida de equipaje', type: 'signal-info-pictogram', options: ['Aquí recoges tu maleta', 'Aquí compras comida', 'Aquí esperas el tren'], correct: 0 },
          { sign: '🚏', name: 'Parada solicitada', type: 'signal-info-pictogram', options: ['El autobús va a parar en la próxima parada', 'El autobús no va a parar', 'El autobús ha terminado el recorrido'], correct: 0 }
        ]
      },
      {
        id: 7,
        name: 'Nivel 7',
        description: 'Siglas importantes',
        stars: 3,
        items: [
          { sign: 'WC', name: 'Baño', type: 'signal-abbr-pictogram', options: ['Es un restaurante', 'Baño / aseo público', 'Es una tienda'], correct: 1 },
          { sign: 'DNI', name: 'Documento de identidad', type: 'signal-abbr-pictogram', options: ['El documento que dice quién eres', 'Un tipo de coche', 'Un billete de tren'], correct: 0 },
          { sign: 'ITV', name: 'Revisión del coche', type: 'signal-abbr-pictogram', options: ['Un canal de televisión', 'Revisión obligatoria del coche', 'Un tipo de gasolina'], correct: 1 },
          { sign: 'IVA', name: 'Impuesto', type: 'signal-abbr-pictogram', options: ['Impuesto que pagas al comprar', 'El nombre de una tienda', 'Un tipo de pan'], correct: 0 },
          { sign: 'ONG', name: 'Organización solidaria', type: 'signal-abbr-pictogram', options: ['Una organización que ayuda sin ánimo de lucro', 'Un banco', 'Una marca de coches'], correct: 0 },
          { sign: 'SOS', name: 'Pide ayuda', type: 'signal-abbr-pictogram', options: ['Todo va bien', 'Pide ayuda urgente', 'Es un saludo'], correct: 1 },
          { sign: 'PVP', name: 'Precio', type: 'signal-abbr-pictogram', options: ['El precio que pagas por el producto', 'El nombre del producto', 'La fecha de caducidad'], correct: 0 },
          { sign: 'CP', name: 'Código postal', type: 'signal-abbr-pictogram', options: ['El número de tu calle', 'El código para las cartas y paquetes', 'Tu número de teléfono'], correct: 1 },
          { sign: 'UCI', name: 'Parte del hospital', type: 'signal-abbr-pictogram', options: ['Zona del hospital para casos muy graves', 'La entrada del hospital', 'La cafetería del hospital'], correct: 0 },
          { sign: 'RRHH', name: 'Departamento de una empresa', type: 'signal-abbr-pictogram', options: ['El departamento que se ocupa de las personas trabajadoras', 'Un tipo de máquina', 'Un impuesto'], correct: 0 },
          { sign: 'IBAN', name: 'Número de cuenta bancaria', type: 'signal-abbr-pictogram', options: ['El código de tu cuenta del banco', 'El código postal', 'El número de tu móvil'], correct: 0 },
          { sign: 'IMC', name: 'Medida de salud', type: 'signal-abbr-pictogram', options: ['Una medida relacionada con el peso y la altura', 'Un documento de identidad', 'Un tipo de coche'], correct: 0 },
          { sign: 'ONU', name: 'Organización internacional', type: 'signal-abbr-pictogram', options: ['Una organización de países que trabaja por la paz', 'Una tienda de ropa', 'Un tipo de coche'], correct: 0 }
        ]
      }
    ]
  },

  en: {
    porRound: 8,
    niveles: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Danger signs and warnings',
        stars: 1,
        items: [
          { sign: '⚠️', name: 'Danger', type: 'signal-danger-pictogram', options: ['Be careful, there is danger', 'Go fast', 'Safe zone'], correct: 0 },
          { sign: '🚫', name: 'Prohibited', type: 'signal-prohibition-pictogram', options: ['You can do it', 'Not allowed', 'Mandatory'], correct: 1 },
          { sign: '🔥', name: 'Fire', type: 'signal-danger-pictogram', options: ['You can touch it', 'Be careful with fire', 'It is safe'], correct: 1 },
          { sign: '⚡', name: 'Electrocution hazard', type: 'signal-danger-pictogram', options: ['It is safe to touch', 'Risk of electric shock, do not touch', 'It is a toy'], correct: 1 },
          { sign: '☣️', name: 'Radioactive', type: 'signal-danger-pictogram', options: ['Safe to touch', 'Do not get close', 'You can play'], correct: 1 },
          { sign: '☠️', name: 'Poison', type: 'signal-danger-pictogram', options: ['It is food', 'Do not touch or eat', 'You can try it'], correct: 1 },
          { sign: '⚠️', name: 'Caution', type: 'signal-danger-pictogram', options: ['Pass without looking', 'Be careful', 'It is a play area'], correct: 1 },
          { sign: '🔴', name: 'Stop', type: 'signal-danger-pictogram', options: ['Keep going', 'Stop and wait', 'Run fast'], correct: 1 },
          { sign: '💀', name: 'Danger of death', type: 'signal-danger-pictogram', options: ['Safe zone', 'Extremely dangerous', 'You can enter'], correct: 1 },
          { sign: '🛑', name: 'Stop', type: 'signal-danger-pictogram', options: ['Keep walking', 'Stop completely', 'Run'], correct: 1 },
          { sign: '🚧', name: 'Roadworks', type: 'signal-danger-pictogram', options: ['You can pass without worry', 'Roadworks warning, be careful', 'It is a shop'], correct: 1 },
          { sign: '💦', name: 'Wet floor', type: 'signal-danger-pictogram', options: ['The floor is dry', 'Warning: the floor is wet', 'You can run'], correct: 1 },
          { sign: '🧊', name: 'Ice on the ground', type: 'signal-danger-pictogram', options: ['Be careful, it may be slippery', 'It is safe to run', 'You can skate freely'], correct: 0 },
          { sign: '🌪️', name: 'Strong wind', type: 'signal-danger-pictogram', options: ['Strong wind warning, be careful', 'Nothing to worry about, carry on', 'It is a good time to fly kites'], correct: 0 },
          { sign: '🚱', name: 'Non-drinking water', type: 'signal-prohibition-pictogram', options: ['This water cannot be drunk', 'It is water for drinking', 'It is flavoured water'], correct: 0 },
          { sign: '⚗️', name: 'Corrosive substance', type: 'signal-danger-pictogram', options: ['Do not touch, it can burn skin', 'You can touch it safely', 'It is a normal cleaning product'], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Bathroom and hygiene signs',
        stars: 2,
        items: [
          { sign: '🚽', name: 'Toilet / WC', type: 'signal-info-pictogram', options: ['It is a kitchen', 'To go to the bathroom', 'It is a bedroom'], correct: 1 },
          { sign: '🚹', name: 'Men’s restroom', type: 'signal-info-pictogram', options: ['Women’s restroom', 'Restroom for men', 'It is the exit'], correct: 1 },
          { sign: '🚺', name: 'Women’s restroom', type: 'signal-info-pictogram', options: ['Men’s restroom', 'Restroom for women', 'It is the entrance'], correct: 1 },
          { sign: '🚿', name: 'Shower', type: 'signal-info-pictogram', options: ['To eat', 'To shower', 'To sleep'], correct: 1 },
          { sign: '🛁', name: 'Bathtub', type: 'signal-info-pictogram', options: ['To play', 'To take a bath', 'To work'], correct: 1 },
          { sign: '🚰', name: 'Drinking water', type: 'signal-info-pictogram', options: ['Not drinkable', 'Water you can drink', 'It is colorful'], correct: 1 },
          { sign: '🧴', name: 'Soap', type: 'signal-obligation-pictogram', options: ['It is food', 'To wash', 'It is perfume'], correct: 1 },
          { sign: '🧻', name: 'Toilet paper', type: 'signal-info-pictogram', options: ['To dry yourself', 'To play', 'To eat'], correct: 0 },
          { sign: '🚴', name: 'Changing rooms', type: 'signal-info-pictogram', options: ['To shower and change', 'To eat', 'To study'], correct: 0 },
          { sign: '🧼', name: 'Sink', type: 'signal-info-pictogram', options: ['To sleep', 'To wash hands and face', 'To cook'], correct: 1 },
          { sign: '💧', name: 'Water', type: 'signal-info-pictogram', options: ['It is fire', 'It is water', 'It is earth'], correct: 1 },
          { sign: '🧹', name: 'Cleaning', type: 'signal-obligation-pictogram', options: ['Dirty area', 'Keep it clean', 'Throw trash'], correct: 1 },
          { sign: '♿', name: 'Accessible bathroom', type: 'signal-info-pictogram', options: ['Bathroom prepared for wheelchairs', 'Staff only', 'It is always closed'], correct: 0 },
          { sign: '🚼', name: 'Baby changing', type: 'signal-info-pictogram', options: ['It is for changing babies', 'It is for washing clothes', 'It is for storing food'], correct: 0 },
          { sign: '🧽', name: 'Paper towels', type: 'signal-info-pictogram', options: ['To dry your hands', 'To clean the floor', 'To eat'], correct: 0 },
          { sign: '🪒', name: 'Personal grooming area', type: 'signal-info-pictogram', options: ['To wash up and get ready', 'To sleep', 'To do sports'], correct: 0 }
        ]
      },
      {
        id: 3,
        name: 'Level 3',
        description: 'Obligation and prohibition signs',
        stars: 2,
        items: [
          { sign: '⛔', name: 'No entry', type: 'signal-prohibition-pictogram', options: ['You can pass', 'You cannot pass', 'Enter quickly'], correct: 1 },
          { sign: '🚭', name: 'No smoking', type: 'signal-prohibition-pictogram', options: ['You can smoke', 'No smoking here', 'Smoke outside'], correct: 1 },
          { sign: '📵', name: 'No mobile phones', type: 'signal-prohibition-pictogram', options: ['Use your phone as much as you want', 'Do not use your phone', 'Make phone calls'], correct: 1 },
          { sign: '🐕', name: 'No dogs', type: 'signal-prohibition-pictogram', options: ['You can bring dogs', 'Do not bring animals', 'Dogs allowed'], correct: 1 },
          { sign: '🚳', name: 'No bicycles', type: 'signal-prohibition-pictogram', options: ['Enter on bike', 'Do not enter on bike', 'Leave bike outside'], correct: 1 },
          { sign: '🈲', name: 'Prohibited', type: 'signal-prohibition-pictogram', options: ['It is allowed', 'Not allowed', 'It is mandatory'], correct: 1 },
          { sign: '⭕', name: 'Traffic circle', type: 'signal-info-pictogram', options: ['Running zone', 'Walking area', 'Prohibited zone'], correct: 1 },
          { sign: '🚸', name: 'Pedestrian crossing', type: 'signal-obligation-pictogram', options: ['For cars', 'Cross here', 'Run'], correct: 1 },
          { sign: '⏱️', name: 'Time limit', type: 'signal-info-pictogram', options: ['Unlimited time', 'Maximum time', 'No time limit'], correct: 1 },
          { sign: '🔒', name: 'Closed', type: 'signal-prohibition-pictogram', options: ['Open', 'Closed, do not enter', 'Enter without stopping'], correct: 1 },
          { sign: '🥽', name: 'Safety goggles required', type: 'signal-obligation-pictogram', options: ['You must wear safety goggles', 'Goggles are forbidden', 'Goggles are decorative'], correct: 0 },
          { sign: '🧤', name: 'Gloves required', type: 'signal-obligation-pictogram', options: ['You must wear gloves', 'Gloves are forbidden', 'Gloves are a gift'], correct: 0 },
          { sign: '🔇', name: 'No noise', type: 'signal-prohibition-pictogram', options: ['You must stay quiet', 'You can shout', 'You must play loud music'], correct: 0 },
          { sign: '🚯', name: 'No littering', type: 'signal-prohibition-pictogram', options: ['You cannot throw litter on the ground', 'You can throw litter here', 'It is a recycling bin'], correct: 0 }
        ]
      },
      {
        id: 4,
        name: 'Level 4',
        description: 'Information and exit signs',
        stars: 2,
        items: [
          { sign: '🚪', name: 'Exit', type: 'signal-exit-pictogram', options: ['Entrance', 'Exit, this way out', 'It is the kitchen'], correct: 1 },
          { sign: '🏃', name: 'Emergency exit', type: 'signal-exit-pictogram', options: ['Dangerous zone', 'Exit this way in case of emergency', 'It is a bathroom'], correct: 1 },
          { sign: '🔓', name: 'Open', type: 'signal-info-pictogram', options: ['Closed', 'Open, you can enter', 'It is private'], correct: 1 },
          { sign: '🅿️', name: 'Parking', type: 'signal-info-pictogram', options: ['To play', 'To park cars', 'To eat'], correct: 1 },
          { sign: 'ℹ️', name: 'Information', type: 'signal-info-pictogram', options: ['It is dangerous', 'There is information here', 'Do not look'], correct: 1 },
          { sign: '📍', name: 'Location', type: 'signal-info-pictogram', options: ['You are here', 'It is far', 'Do not look at the map'], correct: 0 },
          { sign: '🗺️', name: 'Map', type: 'signal-info-pictogram', options: ['To get lost', 'To find your way', 'It is decorative'], correct: 1 },
          { sign: '🛗', name: 'Elevator', type: 'signal-info-pictogram', options: ['Use the stairs', 'To go up and down', 'It is a door'], correct: 1 },
          { sign: '📶', name: 'WiFi', type: 'signal-info-pictogram', options: ['No connection', 'There is WiFi here', 'It is a phone'], correct: 1 },
          { sign: '🔋', name: 'Charger', type: 'signal-info-pictogram', options: ['To play', 'To charge devices', 'It is a battery'], correct: 1 },
          { sign: '🛎️', name: 'Reception', type: 'signal-info-pictogram', options: ['You can ask for help or information here', 'It is the kitchen', 'It is the emergency exit'], correct: 0 },
          { sign: '🧳', name: 'Luggage storage', type: 'signal-info-pictogram', options: ['To store your luggage', 'To eat', 'To sleep'], correct: 0 },
          { sign: '🔃', name: 'Escalators', type: 'signal-info-pictogram', options: ['To go up or down without walking', 'They are only decorative', 'It is a door'], correct: 0 },
          { sign: '🪑', name: 'Waiting area', type: 'signal-info-pictogram', options: ['You can sit and wait here', 'Sitting is forbidden', 'It is a play area'], correct: 0 }
        ]
      },
      {
        id: 5,
        name: 'Level 5',
        description: 'Emergency and first aid signs',
        stars: 3,
        items: [
          { sign: '🚑', name: 'Ambulance / Help', type: 'signal-exit-pictogram', options: ['For the car', 'Medical emergency', 'It is a taxi'], correct: 1 },
          { sign: '🚒', name: 'Firefighters', type: 'signal-danger-pictogram', options: ['For food', 'Fire emergency', 'It is the police'], correct: 1 },
          { sign: '🚓', name: 'Police', type: 'signal-info-pictogram', options: ['To play', 'Safety and order', 'It is an ambulance'], correct: 1 },
          { sign: '🆘', name: 'Help', type: 'signal-danger-pictogram', options: ['Everything is fine', 'I need help', 'Nothing is wrong'], correct: 1 },
          { sign: '🆗', name: 'OK / Good', type: 'signal-info-pictogram', options: ['Not okay', 'It is okay / correct', 'There is a problem'], correct: 1 },
          { sign: '🩹', name: 'Bandage', type: 'signal-info-pictogram', options: ['To cut', 'To treat wounds', 'To play'], correct: 1 },
          { sign: '💊', name: 'Medicine', type: 'signal-info-pictogram', options: ['It is food', 'Medications', 'It is poison'], correct: 1 },
          { sign: '🩺', name: 'Stethoscope', type: 'signal-info-pictogram', options: ['To listen to the heart', 'It is a toy', 'To decorate'], correct: 0 },
          { sign: '🏥', name: 'Hospital', type: 'signal-info-pictogram', options: ['To shop', 'Health center', 'It is a shop'], correct: 1 },
          { sign: '🧯', name: 'Fire extinguisher', type: 'signal-danger-pictogram', options: ['To start fire', 'To put out fire', 'It is decoration'], correct: 1 },
          { sign: '🫀', name: 'Defibrillator', type: 'signal-info-pictogram', options: ['A device for heart emergencies', 'It is a radio', 'It is a phone charger'], correct: 0 },
          { sign: '🧑‍🚒', name: 'Emergency meeting point', type: 'signal-exit-pictogram', options: ['A safe place to gather in an emergency', 'It is the cafeteria', 'It is the waiting room'], correct: 0 },
          { sign: '🚨', name: 'Emergency alarm', type: 'signal-danger-pictogram', options: ['It means you should leave carefully', 'It is just an annoying noise', 'It means a party is starting'], correct: 0 },
          { sign: '🩼', name: 'First aid kit', type: 'signal-info-pictogram', options: ['Basic first aid supplies are kept here', 'It is a toy box', 'It is a clothes cabinet'], correct: 0 }
        ]
      },
      {
        id: 6,
        name: 'Level 6',
        description: 'Public transport signs',
        stars: 3,
        items: [
          { sign: '🚌', name: 'Bus stop', type: 'signal-info-pictogram', options: ['To wait for the bus', 'To park', 'It is a taxi'], correct: 0 },
          { sign: '🚇', name: 'Metro / Subway', type: 'signal-info-pictogram', options: ['Surface train', 'Underground train', 'Bus'], correct: 1 },
          { sign: '🚆', name: 'Train', type: 'signal-info-pictogram', options: ['Ship', 'Train / Railway', 'Plane'], correct: 1 },
          { sign: '✈️', name: 'Airplane', type: 'signal-info-pictogram', options: ['Ship', 'Train', 'Airplane'], correct: 2 },
          { sign: '🚢', name: 'Ship / Boat', type: 'signal-info-pictogram', options: ['Airport', 'Seaport', 'Train station'], correct: 1 },
          { sign: '🚕', name: 'Taxi', type: 'signal-info-pictogram', options: ['Bus', 'Taxi', 'Private car'], correct: 1 },
          { sign: '⛽', name: 'Gas station', type: 'signal-info-pictogram', options: ['To eat', 'To refuel', 'To sleep'], correct: 1 },
          { sign: '🚗', name: 'Parking', type: 'signal-info-pictogram', options: ['Green zone', 'Parking area', 'Play zone'], correct: 1 },
          { sign: '🛤️', name: 'Railway tracks', type: 'signal-danger-pictogram', options: ['Safe zone', 'Danger, railway tracks', 'Walking area'], correct: 1 },
          { sign: '⚓', name: 'Port', type: 'signal-info-pictogram', options: ['Airport', 'Seaport', 'Train station'], correct: 1 },
          { sign: '🚊', name: 'Tram', type: 'signal-info-pictogram', options: ['A train that runs through the city', 'It is a bus', 'It is a plane'], correct: 0 },
          { sign: '🎫', name: 'Ticket office', type: 'signal-info-pictogram', options: ['Tickets are bought here', 'Luggage is checked in here', 'You wait for the driver here'], correct: 0 },
          { sign: '🛄', name: 'Baggage claim', type: 'signal-info-pictogram', options: ['You collect your suitcase here', 'You buy food here', 'You wait for the train here'], correct: 0 },
          { sign: '🚏', name: 'Requested stop', type: 'signal-info-pictogram', options: ['The bus is going to stop at the next stop', 'The bus is not going to stop', 'The bus has finished its route'], correct: 0 }
        ]
      },
      {
        id: 7,
        name: 'Level 7',
        description: 'Important abbreviations',
        stars: 3,
        items: [
          { sign: 'WC', name: 'Restroom', type: 'signal-abbr-pictogram', options: ['It is a restaurant', 'Toilet / restroom', 'It is a shop'], correct: 1 },
          { sign: 'ID', name: 'Identity document', type: 'signal-abbr-pictogram', options: ['The document that says who you are', 'A type of car', 'A train ticket'], correct: 0 },
          { sign: 'ATM', name: 'Cash machine', type: 'signal-abbr-pictogram', options: ['A machine to get cash', 'A type of shop', 'A bus stop'], correct: 0 },
          { sign: 'VIP', name: 'Very important person', type: 'signal-abbr-pictogram', options: ['A special area for important guests', 'A type of food', 'A parking fine'], correct: 0 },
          { sign: 'SOS', name: 'Call for help', type: 'signal-abbr-pictogram', options: ['Everything is fine', 'Call for urgent help', 'It is a greeting'], correct: 1 },
          { sign: 'FAQ', name: 'Common questions', type: 'signal-abbr-pictogram', options: ['Common questions and answers', 'A type of ticket', 'A closing time'], correct: 0 },
          { sign: 'RIP', name: 'On a gravestone', type: 'signal-abbr-pictogram', options: ['Words seen on a gravestone', 'A type of sandwich', 'A road sign'], correct: 0 },
          { sign: 'ASAP', name: 'As soon as possible', type: 'signal-abbr-pictogram', options: ['As soon as possible', 'Never again', 'Once a year'], correct: 0 },
          { sign: 'ICU', name: 'Hospital area', type: 'signal-abbr-pictogram', options: ['Hospital area for very serious cases', 'The hospital entrance', 'The hospital cafeteria'], correct: 0 },
          { sign: 'HR', name: 'Company department', type: 'signal-abbr-pictogram', options: ['The department that looks after employees', 'A type of machine', 'A tax'], correct: 0 },
          { sign: 'IBAN', name: 'Bank account number', type: 'signal-abbr-pictogram', options: ['The code for your bank account', 'A postcode', 'Your phone number'], correct: 0 },
          { sign: 'BMI', name: 'Health measurement', type: 'signal-abbr-pictogram', options: ['A measure related to weight and height', 'An ID document', 'A type of car'], correct: 0 },
          { sign: 'UN', name: 'International organisation', type: 'signal-abbr-pictogram', options: ['An organisation of countries working for peace', 'A clothes shop', 'A type of car'], correct: 0 }
        ]
      }
    ]
  }
};
