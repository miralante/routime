/* ============================================================
   Data: Double Meaning (language — detecting whether a word in the
   sentence can mean one thing or two different things).
   Format:
   DATA.es / DATA.en = [{ id, name, items: [{ sentence, hasDouble,
     meanings: string[1 or 2], pistas: string[2] }] }]
   - 'sentence' is something that would be said in everyday life (a message,
     a request at home, a sentence in the street). The ambiguous word
     appears without clarifying which of the two meanings it has.
   - 'hasDouble' is the correct answer to "does it have a double meaning?".
   - 'meanings' has 2 entries if hasDouble is true (the two real
     meanings) or 1 if it is false (the only meaning).
   - 'pistas' has one hint per button, in the order Yes, No. The one
     for the correct button is empty. The hint for the first mistake points
     to the key word without saying the answer.
   Each group deliberately mixes sentences with a double meaning and
   sentences with a single meaning (half and half): the contrast is what
   teaches the distinction, not a list of only "yeses". The 'id' of each
   group stays the same in es/en to keep the progress when changing
   language. The sentences are not translations of each other: each language has
   its own words with a real double meaning (I18N.md §3).
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
var DATA = {
  es: [
    {
      id: 'level1',
      name: 'Nivel 1 · Palabras muy conocidas',
      items: [
        { sentence: 'Quedamos mañana en el banco, después de la compra.', hasDouble: true, meanings: ['un banco para sentarse 🪑', 'un banco de dinero 🏦'], hints: ['', 'La palabra «banco» tiene más de un sentido. Piensa en otro uso que tenga.'] },
        { sentence: 'Papá, ¿dónde está el gato?', hasDouble: true, meanings: ['un gato, el animal 🐱', 'un gato para cambiar la rueda del coche 🔧'], hints: ['', 'La palabra «gato» tiene más de un sentido. Piensa en algo que no sea un animal.'] },
        { sentence: 'Mamá, ¿has visto la vela?', hasDouble: true, meanings: ['una vela para dar luz 🕯️', 'una vela de barco ⛵'], hints: ['', 'La palabra «vela» tiene otro sentido. Piensa en algo que se ve en un barco.'] },
        { sentence: 'Oye, ¿tienes la llave?', hasDouble: true, meanings: ['una llave para abrir la puerta 🔑', 'una llave inglesa para arreglar tuberías 🔧'], hints: ['', 'La palabra «llave» tiene más de un sentido. Piensa en una herramienta de la casa o del taller.'] },
        { sentence: 'Mi perro corre por el parque cada tarde.', hasDouble: false, meanings: ['un perro, el animal 🐶'], hints: ['Revisa «corre» y «parque»: una de ellas puede tener otro sentido en esta frase.', ''] },
        { sentence: 'Espera un momento, que me ato el zapato.', hasDouble: false, meanings: ['un zapato para los pies 👟'], hints: ['Fíjate en «ato» y «zapato»: una de estas palabras tiene otro sentido en la frase.', ''] },
        { sentence: 'Pon el plato en la mesa, por favor.', hasDouble: false, meanings: ['una mesa para comer 🍽️'], hints: ['Fíjate en «plato» y «mesa»: una de estas palabras puede tener un segundo significado aquí.', ''] },
        { sentence: 'El coche ya está aparcado en la calle.', hasDouble: false, meanings: ['un coche para viajar 🚗'], hints: ['Fíjate en «aparcado» y «calle»: una de estas palabras tiene otro sentido en la frase.', ''] }
      ]
    },
    {
      id: 'level2',
      name: 'Nivel 2 · Palabras menos evidentes',
      items: [
        { sentence: 'Me duele la muñeca desde ayer.', hasDouble: true, meanings: ['la muñeca, parte del brazo 💪', 'una muñeca, el juguete 🪆'], hints: ['', 'La palabra «muñeca» tiene más de un sentido. Piensa en otra cosa que también se llama así.'] },
        { sentence: 'Mira qué copa tan alta.', hasDouble: true, meanings: ['una copa para beber 🥂', 'la copa de un árbol 🌳'], hints: ['', 'La palabra «copa» tiene más de un sentido. Piensa en la parte de arriba de un árbol.'] },
        { sentence: 'Cuida la planta del salón, que se seca.', hasDouble: true, meanings: ['una planta, un ser vivo 🌱', 'la planta del pie 🦶'], hints: ['', 'La palabra «planta» tiene más de un sentido. Piensa en una parte del cuerpo.'] },
        { sentence: 'Ayer se cayó y le duele el radio.', hasDouble: true, meanings: ['un aparato de radio 📻', 'el radio, un hueso del brazo 💪'], hints: ['', 'La palabra «radio» tiene más de un sentido. Piensa en un hueso del brazo.'] },
        { sentence: 'Tomo el café en la taza de siempre.', hasDouble: false, meanings: ['una taza para beber ☕'], hints: ['Revisa «taza» y «café»: una de ellas puede tener otro sentido aquí.', ''] },
        { sentence: 'Abre la ventana, que hace calor.', hasDouble: false, meanings: ['una ventana de la casa 🪟'], hints: ['Revisa «ventana» y «calor»: una de ellas tiene aquí un segundo significado.', ''] },
        { sentence: 'Hoy me pongo la camisa azul.', hasDouble: false, meanings: ['una camisa para vestir 👔'], hints: ['Revisa «camisa» y «azul»: una de ellas puede significar otra cosa en la frase.', ''] },
        { sentence: 'Enciende la lámpara, que ya es de noche.', hasDouble: false, meanings: ['una lámpara para dar luz 💡'], hints: ['Revisa «lámpara» y «noche»: una de ellas puede significar otra cosa aquí.', ''] }
      ]
    },
    {
      id: 'level3',
      name: 'Nivel 3 · Palabras más abstractas',
      items: [
        { sentence: 'En clase aprendimos que Madrid es la capital.', hasDouble: true, meanings: ['la capital, la ciudad principal de un país 🏛️', 'el capital, el dinero que tienes ahorrado 💰'], hints: ['', 'La palabra «capital» tiene más de un sentido. Piensa en el dinero que se ahorra.'] },
        { sentence: 'Mi abuela dice que el cura tiene la cura.', hasDouble: true, meanings: ['un cura, un sacerdote ⛪', 'la cura de una enfermedad 💊'], hints: ['', 'La palabra «cura» tiene más de un sentido. Piensa en un tratamiento para una enfermedad.'] },
        { sentence: 'Cuidado con la corriente, que está fuerte.', hasDouble: true, meanings: ['la corriente eléctrica ⚡', 'la corriente de un río 🌊'], hints: ['', 'La palabra «corriente» tiene más de un sentido. Piensa en el agua de un río.'] },
        { sentence: 'El sábado vamos a la sierra.', hasDouble: true, meanings: ['la sierra, un grupo de montañas ⛰️', 'una sierra para cortar madera 🪚'], hints: ['', 'La palabra «sierra» tiene más de un sentido. Piensa en una herramienta que corta.'] },
        { sentence: 'Coge el paraguas, que va a llover.', hasDouble: false, meanings: ['un paraguas para la lluvia ☂️'], hints: ['Revisa «paraguas» y «llover»: una de ellas tiene aquí otro significado.', ''] },
        { sentence: 'Voy en bicicleta al colegio.', hasDouble: false, meanings: ['una bicicleta para montar 🚲'], hints: ['Revisa «bicicleta» y «colegio»: una de ellas puede significar otra cosa en la frase.', ''] },
        { sentence: 'Sube por la escalera con cuidado.', hasDouble: false, meanings: ['una escalera para subir 🪜'], hints: ['Revisa «escalera» y «subir»: una de ellas tiene aquí un segundo significado.', ''] },
        { sentence: 'Lleva los libros en la mochila.', hasDouble: false, meanings: ['una mochila para llevar cosas 🎒'], hints: ['Revisa «mochila» y «libros»: una de ellas puede significar otra cosa aquí.', ''] }
      ]
    }
  ],
  en: [
    {
      id: 'level1',
      name: 'Level 1 · Well-known words',
      items: [
        { sentence: "Let's meet at the bank after school.", hasDouble: true, meanings: ['a bank, where you keep money 🏦', 'a river bank 🌊'], hints: ['', 'The word bank has more than one meaning. Think about the side of a river.'] },
        { sentence: 'Can you bring the bat to the park?', hasDouble: true, meanings: ['a bat, the animal 🦇', 'a bat for playing baseball ⚾'], hints: ['', 'The word bat has more than one meaning. Think about a sports tool.'] },
        { sentence: 'She showed me her new ring.', hasDouble: true, meanings: ['a ring, jewellery for your finger 💍', 'a ring, the sound a bell makes 🔔'], hints: ['', 'The word ring has more than one meaning. Think about a sound.'] },
        { sentence: 'My sister wants to be a star.', hasDouble: true, meanings: ['a star in the sky ⭐', 'a star, a famous actor or singer 🌟'], hints: ['', 'The word star has more than one meaning. Think about a famous person.'] },
        { sentence: 'My dog runs in the park every day.', hasDouble: false, meanings: ['a dog, the animal 🐶'], hints: ['Check runs and park: one of them may mean something else here.', ''] },
        { sentence: 'Wait, I need to tie my shoe.', hasDouble: false, meanings: ['a shoe for your foot 👟'], hints: ['Check tie and shoe: one of them may mean something else in this sentence.', ''] },
        { sentence: 'Please put the plate on the table.', hasDouble: false, meanings: ['a table for eating 🍽️'], hints: ['Check plate and table: one of them has a second meaning here.', ''] },
        { sentence: 'The car is parked outside the house.', hasDouble: false, meanings: ['a car for travelling 🚗'], hints: ['Check parked and outside: one of them may mean something else in the sentence.', ''] }
      ]
    },
    {
      id: 'level2',
      name: 'Level 2 · Less obvious words',
      items: [
        { sentence: 'Look at my palm.', hasDouble: true, meanings: ['the palm of your hand ✋', 'a palm tree 🌴'], hints: ['', 'The word palm has more than one meaning. Think about a part of your body.'] },
        { sentence: 'Can you open the trunk? My bag is in it.', hasDouble: true, meanings: ["an elephant's trunk 🐘", 'the trunk of a car 🚗'], hints: ['', 'The word trunk has more than one meaning. Think about a part of a car.'] },
        { sentence: 'Listen to the bark outside!', hasDouble: true, meanings: ["a dog's bark, the sound it makes 🐕", 'the bark of a tree, its skin 🌳'], hints: ['', 'The word bark has more than one meaning. Think about a tree.'] },
        { sentence: 'It happens in spring.', hasDouble: true, meanings: ['spring, a season of the year 🌸', 'a spring, a metal coil that bounces ⚙️'], hints: ['', 'The word spring has more than one meaning. Think about a season.'] },
        { sentence: 'I always drink my tea from the blue cup.', hasDouble: false, meanings: ['a cup for drinking ☕'], hints: ['Check cup and tea: one of them may mean something else here.', ''] },
        { sentence: 'Please open the window, it is hot.', hasDouble: false, meanings: ['a window in the house 🪟'], hints: ['Check window and hot: one of them has a second meaning here.', ''] },
        { sentence: 'I put on my shirt before school.', hasDouble: false, meanings: ['a shirt to wear 👔'], hints: ['Check shirt and school: one of them may mean something else in the sentence.', ''] },
        { sentence: 'Please turn on the lamp, it is dark.', hasDouble: false, meanings: ['a lamp to give light 💡'], hints: ['Check lamp and dark: one of them may mean something else here.', ''] }
      ]
    },
    {
      id: 'level3',
      name: 'Level 3 · More abstract words',
      items: [
        { sentence: 'Our teacher said Madrid is the capital.', hasDouble: true, meanings: ["the capital, a country's main city 🏛️", 'capital, money you have saved 💰'], hints: ['', 'The word capital has more than one meaning. Think about money.'] },
        { sentence: 'Be careful with the current near the bridge.', hasDouble: true, meanings: ['electric current ⚡', 'the current of a river 🌊'], hints: ['', 'The word current has more than one meaning. Think about water moving in a river.'] },
        { sentence: 'We need a plane to fix this door.', hasDouble: true, meanings: ['a plane, to fly in the sky ✈️', 'a plane, a tool to smooth wood 🪵'], hints: ['', 'The word plane has more than one meaning. Think about a tool used on wood.'] },
        { sentence: 'Please check the seal on the jar.', hasDouble: true, meanings: ['a seal, an animal that lives in the sea 🦭', 'a seal, to close something tightly 🔒'], hints: ['', 'The word seal has more than one meaning. Think about something that closes.'] },
        { sentence: 'Take an umbrella, it will rain later.', hasDouble: false, meanings: ['an umbrella for the rain ☂️'], hints: ['Check umbrella and rain: one of them may mean something else in the sentence.', ''] },
        { sentence: 'I ride my bicycle to school.', hasDouble: false, meanings: ['a bicycle to ride 🚲'], hints: ['Check bicycle and school: one of them may mean something else here.', ''] },
        { sentence: 'Please climb up the ladder carefully.', hasDouble: false, meanings: ['a ladder to climb 🪜'], hints: ['Check ladder and climb: one of them has a second meaning here.', ''] },
        { sentence: 'Carry the books in your backpack today.', hasDouble: false, meanings: ['a backpack to carry things 🎒'], hints: ['Check backpack and books: one of them may mean something else in the sentence.', ''] }
      ]
    }
  ]
};
