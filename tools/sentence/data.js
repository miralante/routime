/* ============================================================
   Datos: La Frase (es) y The Sentence en inglés (en) — comprensión lectora.
   Formato: DATA[loc] = { porRonda, niveles: [{ id, name, descripcion,
     estrellas, items: [{ frase, pregunta, options: string[3], correcta }] }] }
   Para ampliar: añadir items al array del nivel/idioma correspondiente.
   app.js usa DATA[App.i18n.locale()].
   ============================================================ */
const DATA = {
  es: {
  porRound: 8,
  niveles: [
    {
      id: 1,
      name: 'Nivel 1',
      description: '¿Quién?',
      stars: 1,
      items: [
        { sentence: 'María juega en el parque.', question: '¿Quién juega en el parque?', options: ['María', 'Pedro', 'El perro'], correct: 0 },
        { sentence: 'El perro corre por el jardín.', question: '¿Quién corre por el jardín?', options: ['El gato', 'El perro', 'El pájaro'], correct: 1 },
        { sentence: 'Pedro come una manzana.', question: '¿Quién come una manzana?', options: ['Pedro', 'Ana', 'El abuelo'], correct: 0 },
        { sentence: 'La abuela cocina la cena.', question: '¿Quién cocina la cena?', options: ['El abuelo', 'La abuela', 'La mamá'], correct: 1 },
        { sentence: 'Ana lee un libro.', question: '¿Quién lee un libro?', options: ['Ana', 'Luis', 'La profesora'], correct: 0 },
        { sentence: 'El gato duerme en el sofá.', question: '¿Quién duerme en el sofá?', options: ['El perro', 'El gato', 'El niño'], correct: 1 },
        { sentence: 'Luis pinta un dibujo.', question: '¿Quién pinta un dibujo?', options: ['Luis', 'Marta', 'El papá'], correct: 0 },
        { sentence: 'La profesora escribe en la pizarra.', question: '¿Quién escribe en la pizarra?', options: ['El alumno', 'La profesora', 'El director'], correct: 1 },
        { sentence: 'El niño monta en bicicleta.', question: '¿Quién monta en bicicleta?', options: ['El niño', 'La niña', 'El padre'], correct: 0 },
        { sentence: 'Marta canta una canción.', question: '¿Quién canta una canción?', options: ['Marta', 'Sofía', 'La cantante'], correct: 0 },
        { sentence: 'El papá conduce el coche.', question: '¿Quién conduce el coche?', options: ['La mamá', 'El papá', 'El abuelo'], correct: 1 },
        { sentence: 'La niña salta a la comba.', question: '¿Quién salta a la comba?', options: ['El niño', 'La niña', 'La profesora'], correct: 1 },
        { sentence: 'El bebé llora en la cuna.', question: '¿Quién llora en la cuna?', options: ['El bebé', 'El niño', 'El perro'], correct: 0 },
        { sentence: 'Sofía riega las plantas.', question: '¿Quién riega las plantas?', options: ['Sofía', 'Elena', 'La jardinera'], correct: 0 },
        { sentence: 'El abuelo lee el periódico.', question: '¿Quién lee el periódico?', options: ['La abuela', 'El abuelo', 'El padre'], correct: 1 },
        { sentence: 'Carlos riega el jardín.', question: '¿Quién riega el jardín?', options: ['Carlos', 'Diego', 'El vecino'], correct: 0 },
        { sentence: 'El pato nada en el estanque.', question: '¿Quién nada en el estanque?', options: ['El pato', 'El cisne', 'El pez'], correct: 0 },
        { sentence: 'Laura hace los deberes en su cuarto.', question: '¿Quién hace los deberes?', options: ['Laura', 'Clara', 'La hermana'], correct: 0 },
        { sentence: 'El cartero deja una carta en el buzón.', question: '¿Quién deja la carta?', options: ['El vecino', 'El cartero', 'El profesor'], correct: 1 }
      ]
    },
    {
      id: 2,
      name: 'Nivel 2',
      description: '¿Qué? y ¿dónde?',
      stars: 2,
      items: [
        { sentence: 'El perro duerme debajo de la mesa.', question: '¿Dónde duerme el perro?', options: ['En la cama', 'Debajo de la mesa', 'En el jardín'], correct: 1 },
        { sentence: 'María compra pan en la panadería.', question: '¿Qué compra María?', options: ['Pan', 'Leche', 'Fruta'], correct: 0 },
        { sentence: 'Los niños juegan en el patio del colegio.', question: '¿Dónde juegan los niños?', options: ['En casa', 'En el parque', 'En el patio del colegio'], correct: 2 },
        { sentence: 'El gato bebe leche en la cocina.', question: '¿Qué bebe el gato?', options: ['Agua', 'Leche', 'Zumo'], correct: 1 },
        { sentence: 'Pedro guarda sus juguetes en la caja.', question: '¿Dónde guarda Pedro sus juguetes?', options: ['En la caja', 'En el armario', 'En la mochila'], correct: 0 },
        { sentence: 'La abuela hornea galletas en el horno.', question: '¿Qué hornea la abuela?', options: ['Un pastel', 'Galletas', 'Pan'], correct: 1 },
        { sentence: 'Ana nada en la piscina.', question: '¿Dónde nada Ana?', options: ['En el mar', 'En la piscina', 'En el río'], correct: 1 },
        { sentence: 'El pájaro construye un nido en el árbol.', question: '¿Dónde construye el nido el pájaro?', options: ['En el árbol', 'En el tejado', 'En el suelo'], correct: 0 },
        { sentence: 'Luis lava los platos en el fregadero.', question: '¿Qué lava Luis?', options: ['La ropa', 'Los platos', 'El coche'], correct: 1 },
        { sentence: 'Los peces nadan en el acuario.', question: '¿Dónde nadan los peces?', options: ['En el mar', 'En el acuario', 'En el río'], correct: 1 },
        { sentence: 'La profesora escribe la fecha en la pizarra.', question: '¿Qué escribe la profesora?', options: ['Su name', 'La fecha', 'Un dibujo'], correct: 1 },
        { sentence: 'El coche está aparcado en el garaje.', question: '¿Dónde está el coche?', options: ['En la calle', 'En el garaje', 'En el parque'], correct: 1 },
        { sentence: 'Marta pone la mesa en el comedor.', question: '¿Dónde pone la mesa Marta?', options: ['En la cocina', 'En el comedor', 'En el jardín'], correct: 1 },
        { sentence: 'El panadero hace pan en la panadería.', question: '¿Qué hace el panadero?', options: ['Pan', 'Pasteles', 'Zumo'], correct: 0 },
        { sentence: 'Los niños ven una película en el cine.', question: '¿Dónde ven la película los niños?', options: ['En casa', 'En el cine', 'En el colegio'], correct: 1 },
        { sentence: 'El abuelo juega a las cartas en el salón.', question: '¿Dónde juega el abuelo a las cartas?', options: ['En la cocina', 'En el salón', 'En el jardín'], correct: 1 },
        { sentence: 'Laura pinta un cuadro en su habitación.', question: '¿Qué pinta Laura?', options: ['Un cuadro', 'Una carta', 'Un mapa'], correct: 0 },
        { sentence: 'El panadero vende pan en el mercado.', question: '¿Dónde vende pan el panadero?', options: ['En el mercado', 'En su casa', 'En el colegio'], correct: 0 },
        { sentence: 'El gato caza un ratón en el granero.', question: '¿Qué caza el gato?', options: ['Un pájaro', 'Un ratón', 'Un pez'], correct: 1 }
      ]
    },
    {
      id: 3,
      name: 'Nivel 3',
      description: '¿Por qué?',
      stars: 3,
      items: [
        { sentence: 'Ana coge el paraguas porque está lloviendo.', question: '¿Por qué coge Ana el paraguas?', options: ['Porque hace sol', 'Porque está lloviendo', 'Porque tiene frío'], correct: 1 },
        { sentence: 'Pedro se pone el abrigo porque hace frío.', question: '¿Por qué se pone Pedro el abrigo?', options: ['Porque hace frío', 'Porque hace calor', 'Porque va a nadar'], correct: 0 },
        { sentence: 'María enciende la luz porque está oscuro.', question: '¿Por qué enciende María la luz?', options: ['Porque hay mucha luz', 'Porque está oscuro', 'Porque tiene sueño'], correct: 1 },
        { sentence: 'El niño se lava las manos porque están sucias.', question: '¿Por qué se lava las manos el niño?', options: ['Porque están sucias', 'Porque tiene hambre', 'Porque está cansado'], correct: 0 },
        { sentence: 'Marta bebe agua porque tiene sed.', question: '¿Por qué bebe agua Marta?', options: ['Porque tiene sed', 'Porque tiene sueño', 'Porque tiene frío'], correct: 0 },
        { sentence: 'El abuelo se sienta porque está cansado.', question: '¿Por qué se sienta el abuelo?', options: ['Porque está contento', 'Porque está cansado', 'Porque tiene hambre'], correct: 1 },
        { sentence: 'Luis se pone las gafas de sol porque hay mucho sol.', question: '¿Por qué se pone las gafas Luis?', options: ['Porque hay mucho sol', 'Porque está lloviendo', 'Porque es de noche'], correct: 0 },
        { sentence: 'El bebé llora porque tiene hambre.', question: '¿Por qué llora el bebé?', options: ['Porque tiene sueño', 'Porque tiene hambre', 'Porque está contento'], correct: 1 },
        { sentence: 'Ana se pone el pijama porque va a dormir.', question: '¿Por qué se pone el pijama Ana?', options: ['Porque va a dormir', 'Porque va a salir', 'Porque va a comer'], correct: 0 },
        { sentence: 'El perro ladra porque ha oído un ruido.', question: '¿Por qué ladra el perro?', options: ['Porque tiene hambre', 'Porque ha oído un ruido', 'Porque está dormido'], correct: 1 },
        { sentence: 'Sofía se abriga porque va a nevar.', question: '¿Por qué se abriga Sofía?', options: ['Porque va a nevar', 'Porque hace calor', 'Porque va a la piscina'], correct: 0 },
        { sentence: 'El coche se para porque el semáforo está en rojo.', question: '¿Por qué se para el coche?', options: ['Porque no tiene gasolina', 'Porque el semáforo está en rojo', 'Porque está averiado'], correct: 1 },
        { sentence: 'María se pone crema porque va a la playa.', question: '¿Por qué se pone crema María?', options: ['Porque va a la playa', 'Porque tiene frío', 'Porque va a dormir'], correct: 0 },
        { sentence: 'El niño se pone los guantes porque hace mucho frío.', question: '¿Por qué se pone guantes el niño?', options: ['Porque hace calor', 'Porque hace mucho frío', 'Porque va a nadar'], correct: 1 },
        { sentence: 'Pedro apaga la tele porque es hora de dormir.', question: '¿Por qué apaga la tele Pedro?', options: ['Porque es hora de dormir', 'Porque tiene hambre', 'Porque va a jugar'], correct: 0 },
        { sentence: 'Carlos se pone protector solar porque hay mucho sol.', question: '¿Por qué se pone protector solar Carlos?', options: ['Porque hay mucho sol', 'Porque llueve', 'Porque tiene frío'], correct: 0 },
        { sentence: 'Laura cierra la ventana porque hace ruido fuera.', question: '¿Por qué cierra la ventana Laura?', options: ['Porque hace ruido fuera', 'Porque hace calor', 'Porque quiere dormir'], correct: 0 },
        { sentence: 'El perro se esconde porque hay truenos.', question: '¿Por qué se esconde el perro?', options: ['Porque tiene hambre', 'Porque hay truenos', 'Porque está contento'], correct: 1 },
        { sentence: 'Sofía enciende la calefacción porque tiene frío.', question: '¿Por qué enciende la calefacción Sofía?', options: ['Porque tiene frío', 'Porque tiene calor', 'Porque va a salir'], correct: 0 }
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
        description: 'Who?',
        stars: 1,
        items: [
          { sentence: 'Emma plays in the garden.', question: 'Who plays in the garden?', options: ['Emma', 'Jack', 'The dog'], correct: 0 },
          { sentence: 'The dog runs across the field.', question: 'Who runs across the field?', options: ['The cat', 'The dog', 'The bird'], correct: 1 },
          { sentence: 'Jack eats an apple.', question: 'Who eats an apple?', options: ['Jack', 'Grace', 'Grandpa'], correct: 0 },
          { sentence: 'Grandma cooks dinner.', question: 'Who cooks dinner?', options: ['Grandpa', 'Grandma', 'Mum'], correct: 1 },
          { sentence: 'Grace reads a book.', question: 'Who reads a book?', options: ['Grace', 'Leo', 'The teacher'], correct: 0 },
          { sentence: 'The cat sleeps on the sofa.', question: 'Who sleeps on the sofa?', options: ['The dog', 'The cat', 'The boy'], correct: 1 },
          { sentence: 'Leo paints a picture.', question: 'Who paints a picture?', options: ['Leo', 'Martha', 'Dad'], correct: 0 },
          { sentence: 'The teacher writes on the board.', question: 'Who writes on the board?', options: ['The pupil', 'The teacher', 'The head teacher'], correct: 1 },
          { sentence: 'The boy rides his bike.', question: 'Who rides a bike?', options: ['The boy', 'The girl', 'Dad'], correct: 0 },
          { sentence: 'Martha sings a song.', question: 'Who sings a song?', options: ['Martha', 'Sophie', 'The singer'], correct: 0 },
          { sentence: 'Dad drives the car.', question: 'Who drives the car?', options: ['Mum', 'Dad', 'Grandpa'], correct: 1 },
          { sentence: 'The girl skips with a rope.', question: 'Who skips with a rope?', options: ['The boy', 'The girl', 'The teacher'], correct: 1 },
          { sentence: 'The baby cries in the cot.', question: 'Who cries in the cot?', options: ['The baby', 'The boy', 'The dog'], correct: 0 },
          { sentence: 'Sophie waters the plants.', question: 'Who waters the plants?', options: ['Sophie', 'Ellen', 'The gardener'], correct: 0 },
          { sentence: 'Grandpa reads the newspaper.', question: 'Who reads the newspaper?', options: ['Grandma', 'Grandpa', 'Dad'], correct: 1 },
          { sentence: 'Charlie waters the garden.', question: 'Who waters the garden?', options: ['Charlie', 'Daniel', 'The neighbour'], correct: 0 },
          { sentence: 'The duck swims in the pond.', question: 'Who swims in the pond?', options: ['The duck', 'The swan', 'The fish'], correct: 0 },
          { sentence: 'Laura does her homework in her room.', question: 'Who does the homework?', options: ['Laura', 'Clara', 'The sister'], correct: 0 },
          { sentence: 'The postman leaves a letter in the mailbox.', question: 'Who leaves the letter?', options: ['The neighbour', 'The postman', 'The teacher'], correct: 1 }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'What and where?',
        stars: 2,
        items: [
          { sentence: 'The dog sleeps under the table.', question: 'Where does the dog sleep?', options: ['In the bed', 'Under the table', 'In the garden'], correct: 1 },
          { sentence: 'Emma buys bread at the bakery.', question: 'What does Emma buy?', options: ['Bread', 'Milk', 'Fruit'], correct: 0 },
          { sentence: 'The children play in the school yard.', question: 'Where do the children play?', options: ['At home', 'In the park', 'In the school yard'], correct: 2 },
          { sentence: 'The cat drinks milk in the kitchen.', question: 'What does the cat drink?', options: ['Water', 'Milk', 'Juice'], correct: 1 },
          { sentence: 'Jack keeps his toys in the box.', question: 'Where does Jack keep his toys?', options: ['In the box', 'In the cupboard', 'In the bag'], correct: 0 },
          { sentence: 'Grandma bakes biscuits in the oven.', question: 'What does Grandma bake?', options: ['A cake', 'Biscuits', 'Bread'], correct: 1 },
          { sentence: 'Grace swims in the pool.', question: 'Where does Grace swim?', options: ['In the sea', 'In the pool', 'In the river'], correct: 1 },
          { sentence: 'The bird builds a nest in the tree.', question: 'Where does the bird build its nest?', options: ['In the tree', 'On the roof', 'On the ground'], correct: 0 },
          { sentence: 'Leo washes the plates in the sink.', question: 'What does Leo wash?', options: ['The clothes', 'The plates', 'The car'], correct: 1 },
          { sentence: 'The fish swim in the tank.', question: 'Where do the fish swim?', options: ['In the sea', 'In the tank', 'In the river'], correct: 1 },
          { sentence: 'The teacher writes the date on the board.', question: 'What does the teacher write?', options: ['Her name', 'The date', 'A picture'], correct: 1 },
          { sentence: 'The car is parked in the garage.', question: 'Where is the car?', options: ['On the street', 'In the garage', 'In the park'], correct: 1 },
          { sentence: 'Martha sets the table in the dining room.', question: 'Where does Martha set the table?', options: ['In the kitchen', 'In the dining room', 'In the garden'], correct: 1 },
          { sentence: 'The baker makes bread at the bakery.', question: 'What does the baker make?', options: ['Bread', 'Cakes', 'Juice'], correct: 0 },
          { sentence: 'The children watch a film at the cinema.', question: 'Where do the children watch the film?', options: ['At home', 'At the cinema', 'At school'], correct: 1 },
          { sentence: 'Grandpa plays cards in the living room.', question: 'Where does grandpa play cards?', options: ['In the kitchen', 'In the living room', 'In the garden'], correct: 1 },
          { sentence: 'Laura paints a picture in her room.', question: 'What does Laura paint?', options: ['A picture', 'A letter', 'A map'], correct: 0 },
          { sentence: 'The baker sells bread at the market.', question: 'Where does the baker sell bread?', options: ['At the market', 'At home', 'At school'], correct: 0 },
          { sentence: 'The cat catches a mouse in the barn.', question: 'What does the cat catch?', options: ['A bird', 'A mouse', 'A fish'], correct: 1 }
        ]
      },
      {
        id: 3,
        name: 'Level 3',
        description: 'Why?',
        stars: 3,
        items: [
          { sentence: 'Grace takes an umbrella because it is raining.', question: 'Why does Grace take an umbrella?', options: ['Because it is sunny', 'Because it is raining', 'Because she is cold'], correct: 1 },
          { sentence: 'Jack puts on his coat because it is cold.', question: 'Why does Jack put on his coat?', options: ['Because it is cold', 'Because it is hot', 'Because he is going swimming'], correct: 0 },
          { sentence: 'Emma turns on the light because it is dark.', question: 'Why does Emma turn on the light?', options: ['Because there is a lot of light', 'Because it is dark', 'Because she is sleepy'], correct: 1 },
          { sentence: 'The boy washes his hands because they are dirty.', question: 'Why does the boy wash his hands?', options: ['Because they are dirty', 'Because he is hungry', 'Because he is tired'], correct: 0 },
          { sentence: 'Martha drinks water because she is thirsty.', question: 'Why does Martha drink water?', options: ['Because she is thirsty', 'Because she is sleepy', 'Because she is cold'], correct: 0 },
          { sentence: 'Grandpa sits down because he is tired.', question: 'Why does Grandpa sit down?', options: ['Because he is happy', 'Because he is tired', 'Because he is hungry'], correct: 1 },
          { sentence: 'Leo puts on sunglasses because it is very sunny.', question: 'Why does Leo put on sunglasses?', options: ['Because it is very sunny', 'Because it is raining', 'Because it is night'], correct: 0 },
          { sentence: 'The baby cries because she is hungry.', question: 'Why does the baby cry?', options: ['Because she is sleepy', 'Because she is hungry', 'Because she is happy'], correct: 1 },
          { sentence: 'Grace puts on her pyjamas because she is going to sleep.', question: 'Why does Grace put on her pyjamas?', options: ['Because she is going to sleep', 'Because she is going out', 'Because she is going to eat'], correct: 0 },
          { sentence: 'The dog barks because it heard a noise.', question: 'Why does the dog bark?', options: ['Because it is hungry', 'Because it heard a noise', 'Because it is asleep'], correct: 1 },
          { sentence: 'Sophie wraps up warm because it is going to snow.', question: 'Why does Sophie wrap up warm?', options: ['Because it is going to snow', 'Because it is hot', 'Because she is going to the pool'], correct: 0 },
          { sentence: 'The car stops because the traffic light is red.', question: 'Why does the car stop?', options: ['Because it has no petrol', 'Because the traffic light is red', 'Because it is broken'], correct: 1 },
          { sentence: 'Emma puts on sun cream because she is going to the beach.', question: 'Why does Emma put on sun cream?', options: ['Because she is going to the beach', 'Because she is cold', 'Because she is going to sleep'], correct: 0 },
          { sentence: 'The boy puts on gloves because it is very cold.', question: 'Why does the boy put on gloves?', options: ['Because it is hot', 'Because it is very cold', 'Because he is going swimming'], correct: 1 },
          { sentence: 'Jack turns off the television because it is bedtime.', question: 'Why does Jack turn off the television?', options: ['Because it is bedtime', 'Because he is hungry', 'Because he is going to play'], correct: 0 },
          { sentence: 'Charlie puts on sun cream because it is very sunny.', question: 'Why does Charlie put on sun cream?', options: ['Because it is very sunny', 'Because it is raining', 'Because he is cold'], correct: 0 },
          { sentence: 'Laura closes the window because it is noisy outside.', question: 'Why does Laura close the window?', options: ['Because it is noisy outside', 'Because it is hot', 'Because she wants to sleep'], correct: 0 },
          { sentence: 'The dog hides because there is thunder.', question: 'Why does the dog hide?', options: ['Because it is hungry', 'Because there is thunder', 'Because it is happy'], correct: 1 },
          { sentence: 'Sophie turns on the heating because she is cold.', question: 'Why does Sophie turn on the heating?', options: ['Because she is cold', 'Because she is hot', 'Because she is going out'], correct: 0 }
        ]
      }
    ]
  }
};
