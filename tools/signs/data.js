/* ============================================================
   Datos: Señales (peligro, avisos, baño, etc.)
   Formato: DATA.es / DATA.en, cada uno con:
   { porRonda, niveles: [{ id, name, descripcion, estrellas,
     items: [{ senal, name, tipo, options: string[3], correcta }] }] }
   app.js usa DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRonda: 8,
    niveles: [
      {
        id: 1,
        name: 'Nivel 1',
        descripcion: 'Señales de peligro y avisos',
        estrellas: 1,
        items: [
          { senal: '⚠️', name: 'Peligro', tipo: 'signal-danger-pictogram', options: ['Cuidado, hay peligro', 'Pasa rápido', 'Zona segura'], correcta: 0 },
          { senal: '🚫', name: 'Prohibido', tipo: 'signal-prohibition-pictogram', options: ['Se puede hacer', 'No está permitido', 'Obligatorio'], correcta: 1 },
          { senal: '🔥', name: 'Fuego', tipo: 'signal-danger-pictogram', options: ['Puedes tocarlo', 'Cuidado con el fuego', 'Es seguro'], correcta: 1 },
          { senal: '⚡', name: 'Peligro de electrocución', tipo: 'signal-danger-pictogram', options: ['Es seguro tocarlo', 'Riesgo de electrocución, no lo toques', 'Es un juguete'], correcta: 1 },
          { senal: '☣️', name: 'Radiactivo', tipo: 'signal-danger-pictogram', options: ['Es seguro tocarlo', 'No te acerques', 'Puedes jugar'], correcta: 1 },
          { senal: '☠️', name: 'Veneno', tipo: 'signal-danger-pictogram', options: ['Es comida', 'No tocar ni comer', 'Puedes probarlo'], correcta: 1 },
          { senal: '⚠️', name: 'Precaución', tipo: 'signal-danger-pictogram', options: ['Pasa sin mirar', 'Ten cuidado', 'Es una zona de juego'], correcta: 1 },
          { senal: '🔴', name: 'Alto', tipo: 'signal-danger-pictogram', options: ['Sigue adelante', 'Para y espera', 'Corre rápido'], correcta: 1 },
          { senal: '💀', name: 'Peligro de muerte', tipo: 'signal-danger-pictogram', options: ['Zona segura', 'Extremadamente peligroso', 'Puedes entrar'], correcta: 1 },
          { senal: '🛑', name: 'Pare', tipo: 'signal-danger-pictogram', options: ['Sigue andando', 'Detente completamente', 'Corre'], correcta: 1 },
          { senal: '🚧', name: 'Obras', tipo: 'signal-danger-pictogram', options: ['Puedes pasar tranquilo', 'Aviso de obras, ten cuidado', 'Es una tienda'], correcta: 1 },
          { senal: '💦', name: 'Suelo mojado', tipo: 'signal-danger-pictogram', options: ['El suelo está seco', 'Aviso: el suelo está mojado', 'Puedes correr'], correcta: 1 },
          { senal: '🧊', name: 'Hielo en el suelo', tipo: 'signal-danger-pictogram', options: ['Cuidado, puede resbalar', 'Es seguro correr', 'Puedes patinar tranquilo'], correcta: 0 },
          { senal: '🌪️', name: 'Viento fuerte', tipo: 'signal-danger-pictogram', options: ['Aviso de viento fuerte, ten cuidado', 'No pasa nada, sigue igual', 'Es un buen momento para volar cometas'], correcta: 0 },
          { senal: '🚱', name: 'Agua no potable', tipo: 'signal-prohibition-pictogram', options: ['No se puede beber esta agua', 'Es agua para beber', 'Es agua con sabor'], correcta: 0 },
          { senal: '⚗️', name: 'Sustancia corrosiva', tipo: 'signal-danger-pictogram', options: ['No tocar, puede quemar la piel', 'Se puede tocar sin problema', 'Es un producto de limpieza normal'], correcta: 0 }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        descripcion: 'Señales de baño y aseo',
        estrellas: 2,
        items: [
          { senal: '🚽', name: 'Baño / WC', tipo: 'signal-info-pictogram', options: ['Es una cocina', 'Para ir al baño', 'Es un dormitorio'], correcta: 1 },
          { senal: '🚹', name: 'Baño de hombres', tipo: 'signal-info-pictogram', options: ['Baño de mujeres', 'Baño para hombres', 'Es la salida'], correcta: 1 },
          { senal: '🚺', name: 'Baño de mujeres', tipo: 'signal-info-pictogram', options: ['Baño de hombres', 'Baño para mujeres', 'Es la entrada'], correcta: 1 },
          { senal: '🚿', name: 'Ducha', tipo: 'signal-info-pictogram', options: ['Para comer', 'Para ducharse', 'Para dormir'], correcta: 1 },
          { senal: '🛁', name: 'Bañera', tipo: 'signal-info-pictogram', options: ['Para jugar', 'Para bañarse', 'Para trabajar'], correcta: 1 },
          { senal: '🚰', name: 'Agua potable', tipo: 'signal-info-pictogram', options: ['No potable', 'Agua que puedes beber', 'Es de colores'], correcta: 1 },
          { senal: '🧴', name: 'Jabón', tipo: 'signal-obligation-pictogram', options: ['Es comida', 'Para lavarse', 'Es perfume'], correcta: 1 },
          { senal: '🧻', name: 'Papel higiénico', tipo: 'signal-info-pictogram', options: ['Para secarse', 'Para jugar', 'Para comer'], correcta: 0 },
          { senal: '🚴', name: 'Vestuarios', tipo: 'signal-info-pictogram', options: ['Para ducharse y cambiarse', 'Para comer', 'Para estudiar'], correcta: 0 },
          { senal: '🧼', name: 'Lavabo', tipo: 'signal-info-pictogram', options: ['Para dormir', 'Para lavarse manos y cara', 'Para cocinar'], correcta: 1 },
          { senal: '💧', name: 'Agua', tipo: 'signal-info-pictogram', options: ['Es fuego', 'Es agua', 'Es tierra'], correcta: 1 },
          { senal: '🧹', name: 'Limpieza', tipo: 'signal-obligation-pictogram', options: ['Zona sucia', 'Mantén la limpieza', 'Tira papeles'], correcta: 1 },
          { senal: '♿', name: 'Baño adaptado', tipo: 'signal-info-pictogram', options: ['Baño preparado para sillas de ruedas', 'Solo para el personal', 'Está cerrado siempre'], correcta: 0 },
          { senal: '🚼', name: 'Cambiador de bebés', tipo: 'signal-info-pictogram', options: ['Es para cambiar a los bebés', 'Es para lavar ropa', 'Es para guardar comida'], correcta: 0 },
          { senal: '🧽', name: 'Toallitas de papel', tipo: 'signal-info-pictogram', options: ['Para secarte las manos', 'Para limpiar el suelo', 'Para comer'], correcta: 0 },
          { senal: '🪒', name: 'Zona de aseo personal', tipo: 'signal-info-pictogram', options: ['Para asearte y arreglarte', 'Para dormir', 'Para hacer deporte'], correcta: 0 }
        ]
      },
      {
        id: 3,
        name: 'Nivel 3',
        descripcion: 'Señales de obligación y prohibición',
        estrellas: 2,
        items: [
          { senal: '⛔', name: 'Prohibido el paso', tipo: 'signal-prohibition-pictogram', options: ['Puedes pasar', 'No puedes pasar', 'Entra rápido'], correcta: 1 },
          { senal: '🚭', name: 'Prohibido fumar', tipo: 'signal-prohibition-pictogram', options: ['Puedes fumar', 'No fumar aquí', 'Fuma fuera'], correcta: 1 },
          { senal: '📵', name: 'Prohibido el móvil', tipo: 'signal-prohibition-pictogram', options: ['Usa el móvil todo lo que quieras', 'No uses el móvil', 'Llama por teléfono'], correcta: 1 },
          { senal: '🐕', name: 'No perros', tipo: 'signal-prohibition-pictogram', options: ['Puedes traer perros', 'No traer animales', 'Los perros entran'], correcta: 1 },
          { senal: '🚳', name: 'Prohibido bicicletas', tipo: 'signal-prohibition-pictogram', options: ['Entra en bici', 'No entrar en bici', 'Deja la bici fuera'], correcta: 1 },
          { senal: '🈲', name: 'Prohibido', tipo: 'signal-prohibition-pictogram', options: ['Está permitido', 'No está permitido', 'Es obligatorio'], correcta: 1 },
          { senal: '⭕', name: 'Circulación', tipo: 'signal-info-pictogram', options: ['Zona para correr', 'Zona de paso', 'Zona prohibida'], correcta: 1 },
          { senal: '🚸', name: 'Paso de peatones', tipo: 'signal-obligation-pictogram', options: ['Para los coches', 'Cruza por aquí', 'Corre'], correcta: 1 },
          { senal: '⏱️', name: 'Tiempo limitado', tipo: 'signal-info-pictogram', options: ['Tiempo ilimitado', 'Tiempo máximo', 'No hay tiempo'], correcta: 1 },
          { senal: '🔒', name: 'Cerrado', tipo: 'signal-prohibition-pictogram', options: ['Abierto', 'Cerrado, no entrar', 'Entra sin parar'], correcta: 1 },
          { senal: '🥽', name: 'Uso obligatorio de gafas de protección', tipo: 'signal-obligation-pictogram', options: ['Hay que ponerse gafas de protección', 'Las gafas están prohibidas', 'Las gafas son decorativas'], correcta: 0 },
          { senal: '🧤', name: 'Uso obligatorio de guantes', tipo: 'signal-obligation-pictogram', options: ['Hay que ponerse guantes', 'Los guantes están prohibidos', 'Los guantes son un regalo'], correcta: 0 },
          { senal: '🔇', name: 'Prohibido hacer ruido', tipo: 'signal-prohibition-pictogram', options: ['Hay que estar en silencio', 'Se puede gritar', 'Hay que poner música alta'], correcta: 0 },
          { senal: '🚯', name: 'Prohibido tirar basura', tipo: 'signal-prohibition-pictogram', options: ['No se puede tirar basura al suelo', 'Se puede tirar basura aquí', 'Es un contenedor de reciclaje'], correcta: 0 }
        ]
      },
      {
        id: 4,
        name: 'Nivel 4',
        descripcion: 'Señales de información y salidas',
        estrellas: 2,
        items: [
          { senal: '🚪', name: 'Salida', tipo: 'signal-exit-pictogram', options: ['Entrada', 'Salida, por aquí se sale', 'Es la cocina'], correcta: 1 },
          { senal: '🏃', name: 'Salida de emergencia', tipo: 'signal-exit-pictogram', options: ['Zona peligrosa', 'Por aquí se sale si hay emergencia', 'Es un baño'], correcta: 1 },
          { senal: '🔓', name: 'Abierto', tipo: 'signal-info-pictogram', options: ['Cerrado', 'Abierto, puedes entrar', 'Es privado'], correcta: 1 },
          { senal: '🅿️', name: 'Aparcamiento', tipo: 'signal-info-pictogram', options: ['Para jugar', 'Para aparcar coches', 'Para comer'], correcta: 1 },
          { senal: 'ℹ️', name: 'Información', tipo: 'signal-info-pictogram', options: ['Es peligroso', 'Aquí hay información', 'No mires'], correcta: 1 },
          { senal: '📍', name: 'Ubicación', tipo: 'signal-info-pictogram', options: ['Estás aquí', 'Es lejos', 'No mires el mapa'], correcta: 0 },
          { senal: '🗺️', name: 'Mapa', tipo: 'signal-info-pictogram', options: ['Para perderse', 'Para orientarte', 'Es decorativo'], correcta: 1 },
          { senal: '🛗', name: 'Ascensor', tipo: 'signal-info-pictogram', options: ['Por las escaleras', 'Para subir y bajar', 'Es la puerta'], correcta: 1 },
          { senal: '📶', name: 'WiFi', tipo: 'signal-info-pictogram', options: ['No hay conexión', 'Hay WiFi aquí', 'Es un teléfono'], correcta: 1 },
          { senal: '🔋', name: 'Cargador', tipo: 'signal-info-pictogram', options: ['Para jugar', 'Para cargar dispositivos', 'Es una pila'], correcta: 1 },
          { senal: '🛎️', name: 'Recepción', tipo: 'signal-info-pictogram', options: ['Aquí puedes pedir ayuda o información', 'Es la cocina', 'Es la salida de emergencia'], correcta: 0 },
          { senal: '🧳', name: 'Consigna de equipaje', tipo: 'signal-info-pictogram', options: ['Para guardar el equipaje', 'Para comer', 'Para dormir'], correcta: 0 },
          { senal: '🔃', name: 'Escaleras mecánicas', tipo: 'signal-info-pictogram', options: ['Para subir o bajar sin caminar', 'Son solo decorativas', 'Es una puerta'], correcta: 0 },
          { senal: '🪑', name: 'Zona de espera', tipo: 'signal-info-pictogram', options: ['Aquí puedes sentarte a esperar', 'Está prohibido sentarse', 'Es una zona de juegos'], correcta: 0 }
        ]
      },
      {
        id: 5,
        name: 'Nivel 5',
        descripcion: 'Señales de emergencia y primeros auxilios',
        estrellas: 3,
        items: [
          { senal: '🚑', name: 'Ambulancia / Socorro', tipo: 'signal-exit-pictogram', options: ['Para el coche', 'Emergencia médica', 'Es un taxi'], correcta: 1 },
          { senal: '🚒', name: 'Bomberos', tipo: 'signal-danger-pictogram', options: ['Para la comida', 'Emergencia de fuego', 'Es la policía'], correcta: 1 },
          { senal: '🚓', name: 'Policía', tipo: 'signal-info-pictogram', options: ['Para jugar', 'Seguridad y orden', 'Es una ambulancia'], correcta: 1 },
          { senal: '🆘', name: 'Socorro', tipo: 'signal-danger-pictogram', options: ['Todo bien', 'Necesito ayuda', 'No pasa nada'], correcta: 1 },
          { senal: '🆗', name: 'Vale / OK', tipo: 'signal-info-pictogram', options: ['No está bien', 'Está bien / correcto', 'Hay un problema'], correcta: 1 },
          { senal: '🩹', name: 'Tirita / Apósito', tipo: 'signal-info-pictogram', options: ['Para cortar', 'Para curar heridas', 'Para jugar'], correcta: 1 },
          { senal: '💊', name: 'Medicina', tipo: 'signal-info-pictogram', options: ['Es comida', 'Medicamentos', 'Es veneno'], correcta: 1 },
          { senal: '🩺', name: 'Estetoscopio', tipo: 'signal-info-pictogram', options: ['Para escuchar el corazón', 'Es un juguete', 'Para decorar'], correcta: 0 },
          { senal: '🏥', name: 'Hospital', tipo: 'signal-info-pictogram', options: ['Para comprar', 'Centro de salud', 'Es una tienda'], correcta: 1 },
          { senal: '🧯', name: 'Extintor', tipo: 'signal-danger-pictogram', options: ['Para encender fuego', 'Para apagar fuego', 'Es decoración'], correcta: 1 },
          { senal: '🫀', name: 'Desfibrilador', tipo: 'signal-info-pictogram', options: ['Aparato para emergencias del corazón', 'Es una radio', 'Es un cargador de móvil'], correcta: 0 },
          { senal: '🧑‍🚒', name: 'Punto de encuentro en emergencia', tipo: 'signal-exit-pictogram', options: ['Lugar seguro donde reunirse si hay una emergencia', 'Es la cafetería', 'Es la sala de espera'], correcta: 0 },
          { senal: '🚨', name: 'Alarma de emergencia', tipo: 'signal-danger-pictogram', options: ['Avisa de que hay que salir con cuidado', 'Es solo un ruido molesto', 'Avisa de que empieza una fiesta'], correcta: 0 },
          { senal: '🩼', name: 'Botiquín', tipo: 'signal-info-pictogram', options: ['Aquí hay material para curas básicas', 'Es una caja de juguetes', 'Es un armario de ropa'], correcta: 0 }
        ]
      },
      {
        id: 6,
        name: 'Nivel 6',
        descripcion: 'Señales de transporte público',
        estrellas: 3,
        items: [
          { senal: '🚌', name: 'Parada de autobús', tipo: 'signal-info-pictogram', options: ['Para esperar el autobús', 'Para aparcar', 'Es un taxi'], correcta: 0 },
          { senal: '🚇', name: 'Metro', tipo: 'signal-info-pictogram', options: ['Tren de superficie', 'Tren subterráneo', 'Autobús'], correcta: 1 },
          { senal: '🚆', name: 'Tren', tipo: 'signal-info-pictogram', options: ['Barco', 'Tren / Ferrocaril', 'Avión'], correcta: 1 },
          { senal: '✈️', name: 'Avión', tipo: 'signal-info-pictogram', options: ['Barco', 'Tren', 'Avión'], correcta: 2 },
          { senal: '🚢', name: 'Barco', tipo: 'signal-info-pictogram', options: ['Avión', 'Tren', 'Barco'], correcta: 2 },
          { senal: '🚕', name: 'Taxi', tipo: 'signal-info-pictogram', options: ['Autobús', 'Taxi', 'Coche privado'], correcta: 1 },
          { senal: '⛽', name: 'Gasolinera', tipo: 'signal-info-pictogram', options: ['Para comer', 'Para repostar combustible', 'Para dormir'], correcta: 1 },
          { senal: '🚗', name: 'Aparcamiento', tipo: 'signal-info-pictogram', options: ['Zona verde', 'Zona para aparcar', 'Zona de juegos'], correcta: 1 },
          { senal: '🛤️', name: 'Vías del tren', tipo: 'signal-danger-pictogram', options: ['Zona segura', 'Peligro, vías de tren', 'Zona de paso'], correcta: 1 },
          { senal: '⚓', name: 'Puerto', tipo: 'signal-info-pictogram', options: ['Aeropuerto', 'Puerto marítimo', 'Estación de tren'], correcta: 1 },
          { senal: '🚊', name: 'Tranvía', tipo: 'signal-info-pictogram', options: ['Tren que circula por la ciudad', 'Es un autobús', 'Es un avión'], correcta: 0 },
          { senal: '🎫', name: 'Punto de venta de billetes', tipo: 'signal-info-pictogram', options: ['Aquí se compran los billetes', 'Aquí se factura equipaje', 'Aquí se espera al conductor'], correcta: 0 },
          { senal: '🛄', name: 'Recogida de equipaje', tipo: 'signal-info-pictogram', options: ['Aquí recoges tu maleta', 'Aquí compras comida', 'Aquí esperas el tren'], correcta: 0 },
          { senal: '🚏', name: 'Parada solicitada', tipo: 'signal-info-pictogram', options: ['El autobús va a parar en la próxima parada', 'El autobús no va a parar', 'El autobús ha terminado el recorrido'], correcta: 0 }
        ]
      },
      {
        id: 7,
        name: 'Nivel 7',
        descripcion: 'Siglas importantes',
        estrellas: 3,
        items: [
          { senal: 'WC', name: 'Baño', tipo: 'signal-abbr-pictogram', options: ['Es un restaurante', 'Baño / aseo público', 'Es una tienda'], correcta: 1 },
          { senal: 'DNI', name: 'Documento de identidad', tipo: 'signal-abbr-pictogram', options: ['El documento que dice quién eres', 'Un tipo de coche', 'Un billete de tren'], correcta: 0 },
          { senal: 'ITV', name: 'Revisión del coche', tipo: 'signal-abbr-pictogram', options: ['Un canal de televisión', 'Revisión obligatoria del coche', 'Un tipo de gasolina'], correcta: 1 },
          { senal: 'IVA', name: 'Impuesto', tipo: 'signal-abbr-pictogram', options: ['Impuesto que pagas al comprar', 'El nombre de una tienda', 'Un tipo de pan'], correcta: 0 },
          { senal: 'ONG', name: 'Organización solidaria', tipo: 'signal-abbr-pictogram', options: ['Una organización que ayuda sin ánimo de lucro', 'Un banco', 'Una marca de coches'], correcta: 0 },
          { senal: 'SOS', name: 'Pide ayuda', tipo: 'signal-abbr-pictogram', options: ['Todo va bien', 'Pide ayuda urgente', 'Es un saludo'], correcta: 1 },
          { senal: 'PVP', name: 'Precio', tipo: 'signal-abbr-pictogram', options: ['El precio que pagas por el producto', 'El nombre del producto', 'La fecha de caducidad'], correcta: 0 },
          { senal: 'CP', name: 'Código postal', tipo: 'signal-abbr-pictogram', options: ['El número de tu calle', 'El código para las cartas y paquetes', 'Tu número de teléfono'], correcta: 1 },
          { senal: 'UCI', name: 'Parte del hospital', tipo: 'signal-abbr-pictogram', options: ['Zona del hospital para casos muy graves', 'La entrada del hospital', 'La cafetería del hospital'], correcta: 0 },
          { senal: 'RRHH', name: 'Departamento de una empresa', tipo: 'signal-abbr-pictogram', options: ['El departamento que se ocupa de las personas trabajadoras', 'Un tipo de máquina', 'Un impuesto'], correcta: 0 },
          { senal: 'IBAN', name: 'Número de cuenta bancaria', tipo: 'signal-abbr-pictogram', options: ['El código de tu cuenta del banco', 'El código postal', 'El número de tu móvil'], correcta: 0 },
          { senal: 'IMC', name: 'Medida de salud', tipo: 'signal-abbr-pictogram', options: ['Una medida relacionada con el peso y la altura', 'Un documento de identidad', 'Un tipo de coche'], correcta: 0 },
          { senal: 'ONU', name: 'Organización internacional', tipo: 'signal-abbr-pictogram', options: ['Una organización de países que trabaja por la paz', 'Una tienda de ropa', 'Un tipo de coche'], correcta: 0 }
        ]
      }
    ]
  },

  en: {
    porRonda: 8,
    niveles: [
      {
        id: 1,
        name: 'Level 1',
        descripcion: 'Danger signs and warnings',
        estrellas: 1,
        items: [
          { senal: '⚠️', name: 'Danger', tipo: 'signal-danger-pictogram', options: ['Be careful, there is danger', 'Go fast', 'Safe zone'], correcta: 0 },
          { senal: '🚫', name: 'Prohibited', tipo: 'signal-prohibition-pictogram', options: ['You can do it', 'Not allowed', 'Mandatory'], correcta: 1 },
          { senal: '🔥', name: 'Fire', tipo: 'signal-danger-pictogram', options: ['You can touch it', 'Be careful with fire', 'It is safe'], correcta: 1 },
          { senal: '⚡', name: 'Electrocution hazard', tipo: 'signal-danger-pictogram', options: ['It is safe to touch', 'Risk of electric shock, do not touch', 'It is a toy'], correcta: 1 },
          { senal: '☣️', name: 'Radioactive', tipo: 'signal-danger-pictogram', options: ['Safe to touch', 'Do not get close', 'You can play'], correcta: 1 },
          { senal: '☠️', name: 'Poison', tipo: 'signal-danger-pictogram', options: ['It is food', 'Do not touch or eat', 'You can try it'], correcta: 1 },
          { senal: '⚠️', name: 'Caution', tipo: 'signal-danger-pictogram', options: ['Pass without looking', 'Be careful', 'It is a play area'], correcta: 1 },
          { senal: '🔴', name: 'Stop', tipo: 'signal-danger-pictogram', options: ['Keep going', 'Stop and wait', 'Run fast'], correcta: 1 },
          { senal: '💀', name: 'Danger of death', tipo: 'signal-danger-pictogram', options: ['Safe zone', 'Extremely dangerous', 'You can enter'], correcta: 1 },
          { senal: '🛑', name: 'Stop', tipo: 'signal-danger-pictogram', options: ['Keep walking', 'Stop completely', 'Run'], correcta: 1 },
          { senal: '🚧', name: 'Roadworks', tipo: 'signal-danger-pictogram', options: ['You can pass without worry', 'Roadworks warning, be careful', 'It is a shop'], correcta: 1 },
          { senal: '💦', name: 'Wet floor', tipo: 'signal-danger-pictogram', options: ['The floor is dry', 'Warning: the floor is wet', 'You can run'], correcta: 1 },
          { senal: '🧊', name: 'Ice on the ground', tipo: 'signal-danger-pictogram', options: ['Be careful, it may be slippery', 'It is safe to run', 'You can skate freely'], correcta: 0 },
          { senal: '🌪️', name: 'Strong wind', tipo: 'signal-danger-pictogram', options: ['Strong wind warning, be careful', 'Nothing to worry about, carry on', 'It is a good time to fly kites'], correcta: 0 },
          { senal: '🚱', name: 'Non-drinking water', tipo: 'signal-prohibition-pictogram', options: ['This water cannot be drunk', 'It is water for drinking', 'It is flavoured water'], correcta: 0 },
          { senal: '⚗️', name: 'Corrosive substance', tipo: 'signal-danger-pictogram', options: ['Do not touch, it can burn skin', 'You can touch it safely', 'It is a normal cleaning product'], correcta: 0 }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        descripcion: 'Bathroom and hygiene signs',
        estrellas: 2,
        items: [
          { senal: '🚽', name: 'Toilet / WC', tipo: 'signal-info-pictogram', options: ['It is a kitchen', 'To go to the bathroom', 'It is a bedroom'], correcta: 1 },
          { senal: '🚹', name: 'Men’s restroom', tipo: 'signal-info-pictogram', options: ['Women’s restroom', 'Restroom for men', 'It is the exit'], correcta: 1 },
          { senal: '🚺', name: 'Women’s restroom', tipo: 'signal-info-pictogram', options: ['Men’s restroom', 'Restroom for women', 'It is the entrance'], correcta: 1 },
          { senal: '🚿', name: 'Shower', tipo: 'signal-info-pictogram', options: ['To eat', 'To shower', 'To sleep'], correcta: 1 },
          { senal: '🛁', name: 'Bathtub', tipo: 'signal-info-pictogram', options: ['To play', 'To take a bath', 'To work'], correcta: 1 },
          { senal: '🚰', name: 'Drinking water', tipo: 'signal-info-pictogram', options: ['Not drinkable', 'Water you can drink', 'It is colorful'], correcta: 1 },
          { senal: '🧴', name: 'Soap', tipo: 'signal-obligation-pictogram', options: ['It is food', 'To wash', 'It is perfume'], correcta: 1 },
          { senal: '🧻', name: 'Toilet paper', tipo: 'signal-info-pictogram', options: ['To dry yourself', 'To play', 'To eat'], correcta: 0 },
          { senal: '🚴', name: 'Changing rooms', tipo: 'signal-info-pictogram', options: ['To shower and change', 'To eat', 'To study'], correcta: 0 },
          { senal: '🧼', name: 'Sink', tipo: 'signal-info-pictogram', options: ['To sleep', 'To wash hands and face', 'To cook'], correcta: 1 },
          { senal: '💧', name: 'Water', tipo: 'signal-info-pictogram', options: ['It is fire', 'It is water', 'It is earth'], correcta: 1 },
          { senal: '🧹', name: 'Cleaning', tipo: 'signal-obligation-pictogram', options: ['Dirty area', 'Keep it clean', 'Throw trash'], correcta: 1 },
          { senal: '♿', name: 'Accessible bathroom', tipo: 'signal-info-pictogram', options: ['Bathroom prepared for wheelchairs', 'Staff only', 'It is always closed'], correcta: 0 },
          { senal: '🚼', name: 'Baby changing', tipo: 'signal-info-pictogram', options: ['It is for changing babies', 'It is for washing clothes', 'It is for storing food'], correcta: 0 },
          { senal: '🧽', name: 'Paper towels', tipo: 'signal-info-pictogram', options: ['To dry your hands', 'To clean the floor', 'To eat'], correcta: 0 },
          { senal: '🪒', name: 'Personal grooming area', tipo: 'signal-info-pictogram', options: ['To wash up and get ready', 'To sleep', 'To do sports'], correcta: 0 }
        ]
      },
      {
        id: 3,
        name: 'Level 3',
        descripcion: 'Obligation and prohibition signs',
        estrellas: 2,
        items: [
          { senal: '⛔', name: 'No entry', tipo: 'signal-prohibition-pictogram', options: ['You can pass', 'You cannot pass', 'Enter quickly'], correcta: 1 },
          { senal: '🚭', name: 'No smoking', tipo: 'signal-prohibition-pictogram', options: ['You can smoke', 'No smoking here', 'Smoke outside'], correcta: 1 },
          { senal: '📵', name: 'No mobile phones', tipo: 'signal-prohibition-pictogram', options: ['Use your phone as much as you want', 'Do not use your phone', 'Make phone calls'], correcta: 1 },
          { senal: '🐕', name: 'No dogs', tipo: 'signal-prohibition-pictogram', options: ['You can bring dogs', 'Do not bring animals', 'Dogs allowed'], correcta: 1 },
          { senal: '🚳', name: 'No bicycles', tipo: 'signal-prohibition-pictogram', options: ['Enter on bike', 'Do not enter on bike', 'Leave bike outside'], correcta: 1 },
          { senal: '🈲', name: 'Prohibited', tipo: 'signal-prohibition-pictogram', options: ['It is allowed', 'Not allowed', 'It is mandatory'], correcta: 1 },
          { senal: '⭕', name: 'Traffic circle', tipo: 'signal-info-pictogram', options: ['Running zone', 'Walking area', 'Prohibited zone'], correcta: 1 },
          { senal: '🚸', name: 'Pedestrian crossing', tipo: 'signal-obligation-pictogram', options: ['For cars', 'Cross here', 'Run'], correcta: 1 },
          { senal: '⏱️', name: 'Time limit', tipo: 'signal-info-pictogram', options: ['Unlimited time', 'Maximum time', 'No time limit'], correcta: 1 },
          { senal: '🔒', name: 'Closed', tipo: 'signal-prohibition-pictogram', options: ['Open', 'Closed, do not enter', 'Enter without stopping'], correcta: 1 },
          { senal: '🥽', name: 'Safety goggles required', tipo: 'signal-obligation-pictogram', options: ['You must wear safety goggles', 'Goggles are forbidden', 'Goggles are decorative'], correcta: 0 },
          { senal: '🧤', name: 'Gloves required', tipo: 'signal-obligation-pictogram', options: ['You must wear gloves', 'Gloves are forbidden', 'Gloves are a gift'], correcta: 0 },
          { senal: '🔇', name: 'No noise', tipo: 'signal-prohibition-pictogram', options: ['You must stay quiet', 'You can shout', 'You must play loud music'], correcta: 0 },
          { senal: '🚯', name: 'No littering', tipo: 'signal-prohibition-pictogram', options: ['You cannot throw litter on the ground', 'You can throw litter here', 'It is a recycling bin'], correcta: 0 }
        ]
      },
      {
        id: 4,
        name: 'Level 4',
        descripcion: 'Information and exit signs',
        estrellas: 2,
        items: [
          { senal: '🚪', name: 'Exit', tipo: 'signal-exit-pictogram', options: ['Entrance', 'Exit, this way out', 'It is the kitchen'], correcta: 1 },
          { senal: '🏃', name: 'Emergency exit', tipo: 'signal-exit-pictogram', options: ['Dangerous zone', 'Exit this way in case of emergency', 'It is a bathroom'], correcta: 1 },
          { senal: '🔓', name: 'Open', tipo: 'signal-info-pictogram', options: ['Closed', 'Open, you can enter', 'It is private'], correcta: 1 },
          { senal: '🅿️', name: 'Parking', tipo: 'signal-info-pictogram', options: ['To play', 'To park cars', 'To eat'], correcta: 1 },
          { senal: 'ℹ️', name: 'Information', tipo: 'signal-info-pictogram', options: ['It is dangerous', 'There is information here', 'Do not look'], correcta: 1 },
          { senal: '📍', name: 'Location', tipo: 'signal-info-pictogram', options: ['You are here', 'It is far', 'Do not look at the map'], correcta: 0 },
          { senal: '🗺️', name: 'Map', tipo: 'signal-info-pictogram', options: ['To get lost', 'To find your way', 'It is decorative'], correcta: 1 },
          { senal: '🛗', name: 'Elevator', tipo: 'signal-info-pictogram', options: ['Use the stairs', 'To go up and down', 'It is a door'], correcta: 1 },
          { senal: '📶', name: 'WiFi', tipo: 'signal-info-pictogram', options: ['No connection', 'There is WiFi here', 'It is a phone'], correcta: 1 },
          { senal: '🔋', name: 'Charger', tipo: 'signal-info-pictogram', options: ['To play', 'To charge devices', 'It is a battery'], correcta: 1 },
          { senal: '🛎️', name: 'Reception', tipo: 'signal-info-pictogram', options: ['You can ask for help or information here', 'It is the kitchen', 'It is the emergency exit'], correcta: 0 },
          { senal: '🧳', name: 'Luggage storage', tipo: 'signal-info-pictogram', options: ['To store your luggage', 'To eat', 'To sleep'], correcta: 0 },
          { senal: '🔃', name: 'Escalators', tipo: 'signal-info-pictogram', options: ['To go up or down without walking', 'They are only decorative', 'It is a door'], correcta: 0 },
          { senal: '🪑', name: 'Waiting area', tipo: 'signal-info-pictogram', options: ['You can sit and wait here', 'Sitting is forbidden', 'It is a play area'], correcta: 0 }
        ]
      },
      {
        id: 5,
        name: 'Level 5',
        descripcion: 'Emergency and first aid signs',
        estrellas: 3,
        items: [
          { senal: '🚑', name: 'Ambulance / Help', tipo: 'signal-exit-pictogram', options: ['For the car', 'Medical emergency', 'It is a taxi'], correcta: 1 },
          { senal: '🚒', name: 'Firefighters', tipo: 'signal-danger-pictogram', options: ['For food', 'Fire emergency', 'It is the police'], correcta: 1 },
          { senal: '🚓', name: 'Police', tipo: 'signal-info-pictogram', options: ['To play', 'Safety and order', 'It is an ambulance'], correcta: 1 },
          { senal: '🆘', name: 'Help', tipo: 'signal-danger-pictogram', options: ['Everything is fine', 'I need help', 'Nothing is wrong'], correcta: 1 },
          { senal: '🆗', name: 'OK / Good', tipo: 'signal-info-pictogram', options: ['Not okay', 'It is okay / correct', 'There is a problem'], correcta: 1 },
          { senal: '🩹', name: 'Bandage', tipo: 'signal-info-pictogram', options: ['To cut', 'To treat wounds', 'To play'], correcta: 1 },
          { senal: '💊', name: 'Medicine', tipo: 'signal-info-pictogram', options: ['It is food', 'Medications', 'It is poison'], correcta: 1 },
          { senal: '🩺', name: 'Stethoscope', tipo: 'signal-info-pictogram', options: ['To listen to the heart', 'It is a toy', 'To decorate'], correcta: 0 },
          { senal: '🏥', name: 'Hospital', tipo: 'signal-info-pictogram', options: ['To shop', 'Health center', 'It is a shop'], correcta: 1 },
          { senal: '🧯', name: 'Fire extinguisher', tipo: 'signal-danger-pictogram', options: ['To start fire', 'To put out fire', 'It is decoration'], correcta: 1 },
          { senal: '🫀', name: 'Defibrillator', tipo: 'signal-info-pictogram', options: ['A device for heart emergencies', 'It is a radio', 'It is a phone charger'], correcta: 0 },
          { senal: '🧑‍🚒', name: 'Emergency meeting point', tipo: 'signal-exit-pictogram', options: ['A safe place to gather in an emergency', 'It is the cafeteria', 'It is the waiting room'], correcta: 0 },
          { senal: '🚨', name: 'Emergency alarm', tipo: 'signal-danger-pictogram', options: ['It means you should leave carefully', 'It is just an annoying noise', 'It means a party is starting'], correcta: 0 },
          { senal: '🩼', name: 'First aid kit', tipo: 'signal-info-pictogram', options: ['Basic first aid supplies are kept here', 'It is a toy box', 'It is a clothes cabinet'], correcta: 0 }
        ]
      },
      {
        id: 6,
        name: 'Level 6',
        descripcion: 'Public transport signs',
        estrellas: 3,
        items: [
          { senal: '🚌', name: 'Bus stop', tipo: 'signal-info-pictogram', options: ['To wait for the bus', 'To park', 'It is a taxi'], correcta: 0 },
          { senal: '🚇', name: 'Metro / Subway', tipo: 'signal-info-pictogram', options: ['Surface train', 'Underground train', 'Bus'], correcta: 1 },
          { senal: '🚆', name: 'Train', tipo: 'signal-info-pictogram', options: ['Ship', 'Train / Railway', 'Plane'], correcta: 1 },
          { senal: '✈️', name: 'Airplane', tipo: 'signal-info-pictogram', options: ['Ship', 'Train', 'Airplane'], correcta: 2 },
          { senal: '🚢', name: 'Ship / Boat', tipo: 'signal-info-pictogram', options: ['Airport', 'Seaport', 'Train station'], correcta: 1 },
          { senal: '🚕', name: 'Taxi', tipo: 'signal-info-pictogram', options: ['Bus', 'Taxi', 'Private car'], correcta: 1 },
          { senal: '⛽', name: 'Gas station', tipo: 'signal-info-pictogram', options: ['To eat', 'To refuel', 'To sleep'], correcta: 1 },
          { senal: '🚗', name: 'Parking', tipo: 'signal-info-pictogram', options: ['Green zone', 'Parking area', 'Play zone'], correcta: 1 },
          { senal: '🛤️', name: 'Railway tracks', tipo: 'signal-danger-pictogram', options: ['Safe zone', 'Danger, railway tracks', 'Walking area'], correcta: 1 },
          { senal: '⚓', name: 'Port', tipo: 'signal-info-pictogram', options: ['Airport', 'Seaport', 'Train station'], correcta: 1 },
          { senal: '🚊', name: 'Tram', tipo: 'signal-info-pictogram', options: ['A train that runs through the city', 'It is a bus', 'It is a plane'], correcta: 0 },
          { senal: '🎫', name: 'Ticket office', tipo: 'signal-info-pictogram', options: ['Tickets are bought here', 'Luggage is checked in here', 'You wait for the driver here'], correcta: 0 },
          { senal: '🛄', name: 'Baggage claim', tipo: 'signal-info-pictogram', options: ['You collect your suitcase here', 'You buy food here', 'You wait for the train here'], correcta: 0 },
          { senal: '🚏', name: 'Requested stop', tipo: 'signal-info-pictogram', options: ['The bus is going to stop at the next stop', 'The bus is not going to stop', 'The bus has finished its route'], correcta: 0 }
        ]
      },
      {
        id: 7,
        name: 'Level 7',
        descripcion: 'Important abbreviations',
        estrellas: 3,
        items: [
          { senal: 'WC', name: 'Restroom', tipo: 'signal-abbr-pictogram', options: ['It is a restaurant', 'Toilet / restroom', 'It is a shop'], correcta: 1 },
          { senal: 'ID', name: 'Identity document', tipo: 'signal-abbr-pictogram', options: ['The document that says who you are', 'A type of car', 'A train ticket'], correcta: 0 },
          { senal: 'ATM', name: 'Cash machine', tipo: 'signal-abbr-pictogram', options: ['A machine to get cash', 'A type of shop', 'A bus stop'], correcta: 0 },
          { senal: 'VIP', name: 'Very important person', tipo: 'signal-abbr-pictogram', options: ['A special area for important guests', 'A type of food', 'A parking fine'], correcta: 0 },
          { senal: 'SOS', name: 'Call for help', tipo: 'signal-abbr-pictogram', options: ['Everything is fine', 'Call for urgent help', 'It is a greeting'], correcta: 1 },
          { senal: 'FAQ', name: 'Common questions', tipo: 'signal-abbr-pictogram', options: ['Common questions and answers', 'A type of ticket', 'A closing time'], correcta: 0 },
          { senal: 'RIP', name: 'On a gravestone', tipo: 'signal-abbr-pictogram', options: ['Words seen on a gravestone', 'A type of sandwich', 'A road sign'], correcta: 0 },
          { senal: 'ASAP', name: 'As soon as possible', tipo: 'signal-abbr-pictogram', options: ['As soon as possible', 'Never again', 'Once a year'], correcta: 0 },
          { senal: 'ICU', name: 'Hospital area', tipo: 'signal-abbr-pictogram', options: ['Hospital area for very serious cases', 'The hospital entrance', 'The hospital cafeteria'], correcta: 0 },
          { senal: 'HR', name: 'Company department', tipo: 'signal-abbr-pictogram', options: ['The department that looks after employees', 'A type of machine', 'A tax'], correcta: 0 },
          { senal: 'IBAN', name: 'Bank account number', tipo: 'signal-abbr-pictogram', options: ['The code for your bank account', 'A postcode', 'Your phone number'], correcta: 0 },
          { senal: 'BMI', name: 'Health measurement', tipo: 'signal-abbr-pictogram', options: ['A measure related to weight and height', 'An ID document', 'A type of car'], correcta: 0 },
          { senal: 'UN', name: 'International organisation', tipo: 'signal-abbr-pictogram', options: ['An organisation of countries working for peace', 'A clothes shop', 'A type of car'], correcta: 0 }
        ]
      }
    ]
  }
};
