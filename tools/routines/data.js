/* ============================================================
   Data: My Routines — daily routines step by step.
   Format: DATA.es / DATA.en, each one an array:
   [{ id, name, pictogram, timeOfDay, steps: [{ text, pictogram }] }]
   - text: in Easy Read (short sentence, one idea).
   - pictogram: large emoji representing the step.
   - timeOfDay: menu grouping
     ('morning' | 'lunch' | 'limpieza' | 'personal' | 'mascotas'
      | 'exit' | 'afternoon' | 'night').
   To extend: add a new object to the array of the language.
   The progress resets automatically every day.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
var DATA = {
  es: [
    /* ---------- In the morning ---------- */
    {
      id: 'manana',
      name: 'Por la mañana',
      pictogram: '🌅',
      timeOfDay: 'manana',
      steps: [
        { text: 'Me levanto de la cama.', pictogram: '🛏️' },
        { text: 'Voy al baño.', pictogram: '🚽' },
        { text: 'Me lavo la cara.', pictogram: '🧼' },
        { text: 'Me visto.', pictogram: '👕' },
        { text: 'Desayuno.', pictogram: '🥛' },
        { text: 'Me lavo los dientes.', pictogram: '🦷' }
      ]
    },
    {
      id: 'hacer-cama',
      name: 'Hacer la cama',
      pictogram: '🛏️',
      timeOfDay: 'manana',
      steps: [
        { text: 'Quito la manta y la almohada.', pictogram: '🛌' },
        { text: 'Estiro la sábana.', pictogram: '🛏️' },
        { text: 'Pongo la manta.', pictogram: '🛌' },
        { text: 'Pongo la almohada.', pictogram: '🛏️' }
      ]
    },

    /* ---------- Cuidado personal ---------- */
    {
      id: 'ducha',
      name: 'Ducharme',
      pictogram: '🚿',
      timeOfDay: 'personal',
      steps: [
        { text: 'Me quito la ropa.', pictogram: '👕' },
        { text: 'Abro el grifo.', pictogram: '🚰' },
        { text: 'Me mojo el cuerpo.', pictogram: '💧' },
        { text: 'Me enjabono.', pictogram: '🧼' },
        { text: 'Me aclaro.', pictogram: '🚿' },
        { text: 'Me seco con la toalla.', pictogram: '🛁' }
      ]
    },
    {
      id: 'lavarse-dientes',
      name: 'Lavarme los dientes',
      pictogram: '🦷',
      timeOfDay: 'personal',
      steps: [
        { text: 'Cojo el cepillo.', pictogram: '🦷' },
        { text: 'Pongo pasta.', pictogram: '🧴' },
        { text: 'Me cepillo arriba.', pictogram: '🦷' },
        { text: 'Me cepillo abajo.', pictogram: '🦷' },
        { text: 'Enjuago la boca.', pictogram: '💧' }
      ]
    },
    {
      id: 'vestirse',
      name: 'Vestirme',
      pictogram: '👕',
      timeOfDay: 'personal',
      steps: [
        { text: 'Elijo la ropa.', pictogram: '👕' },
        { text: 'Me pongo la camiseta.', pictogram: '👕' },
        { text: 'Me pongo los pantalones.', pictogram: '👖' },
        { text: 'Me pongo los calcetines.', pictogram: '🧦' },
        { text: 'Me pongo los zapatos.', pictogram: '👟' }
      ]
    },
    {
      id: 'peinarse',
      name: 'Peinarme',
      pictogram: '💇',
      timeOfDay: 'personal',
      steps: [
        { text: 'Cojo el peine.', pictogram: '💇' },
        { text: 'Me peino el pelo.', pictogram: '💇' },
        { text: 'Me miro al espejo.', pictogram: '👀' }
      ]
    },

    /* ---------- Comidas ---------- */
    {
      id: 'comer',
      name: 'Antes de comer',
      pictogram: '🍽️',
      timeOfDay: 'comida',
      steps: [
        { text: 'Me lavo las manos.', pictogram: '🧼' },
        { text: 'Pongo la mesa.', pictogram: '🍽️' },
        { text: 'Me siento en la mesa.', pictogram: '🪑' },
        { text: 'Como despacio.', pictogram: '🥄' },
        { text: 'Recojo mi plato.', pictogram: '🍽️' }
      ]
    },
    {
      id: 'preparar-desayuno',
      name: 'Preparar el desayuno',
      pictogram: '🥣',
      timeOfDay: 'comida',
      steps: [
        { text: 'Saco un bol.', pictogram: '🥣' },
        { text: 'Echo los cereales.', pictogram: '🥣' },
        { text: 'Echo la leche.', pictogram: '🥛' },
        { text: 'Cojo una cuchara.', pictogram: '🥄' },
        { text: 'Me siento a desayunar.', pictogram: '🪑' }
      ]
    },
    {
      id: 'preparar-merienda',
      name: 'Preparar la merienda',
      pictogram: '🥪',
      timeOfDay: 'comida',
      steps: [
        { text: 'Saco pan.', pictogram: '🍞' },
        { text: 'Unto mantequilla.', pictogram: '🧈' },
        { text: 'Pongo el fiambre.', pictogram: '🥩' },
        { text: 'Corto por la mitad.', pictogram: '🔪' },
        { text: 'Lo pongo en un plato.', pictogram: '🍽️' }
      ]
    },
    {
      id: 'cocinar',
      name: 'Cocinar un plato',
      pictogram: '🍳',
      timeOfDay: 'comida',
      steps: [
        { text: 'Lavo los alimentos.', pictogram: '🚿' },
        { text: 'Los corto.', pictogram: '🔪' },
        { text: 'Caliento la sartén.', pictogram: '🍳' },
        { text: 'Los cocino.', pictogram: '🍳' },
        { text: 'Sirvo en el plato.', pictogram: '🍽️' }
      ]
    },

    /* ---------- Household cleaning ---------- */
    {
      id: 'recoger-mesa',
      name: 'Recoger la mesa',
      pictogram: '🍽️',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Quito los platos.', pictogram: '🍽️' },
        { text: 'Tiro los restos.', pictogram: '🗑️' },
        { text: 'Limpio la mesa.', pictogram: '🧽' },
        { text: 'Friego los platos.', pictogram: '🧼' }
      ]
    },
    {
      id: 'barrer',
      name: 'Barrer el suelo',
      pictogram: '🧹',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Cojo la escoba.', pictogram: '🧹' },
        { text: 'Barro la habitación.', pictogram: '🧹' },
        { text: 'Junto la basura.', pictogram: '../../assets/img/pile-dust.svg' },
        { text: 'La echo al cubo.', pictogram: '🗑️' }
      ]
    },
    {
      id: 'fregar',
      name: 'Fregar el suelo',
      pictogram: '💧',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Cojo el cubo.', pictogram: '💧' },
        { text: 'Echo agua y producto.', pictogram: '🧴' },
        { text: 'Mojo la fregona.', pictogram: '🧹' },
        { text: 'Friego el suelo.', pictogram: '🧹' },
        { text: 'Dejo que se seque.', pictogram: '☀️' }
      ]
    },
    {
      id: 'limpiar-polvo',
      name: 'Limpiar el polvo',
      pictogram: '🪑',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Cojo un trapo.', pictogram: '🧽' },
        { text: 'Le echo producto.', pictogram: '🧴' },
        { text: 'Paso por los muebles.', pictogram: '🪑' },
        { text: 'Recojo el trapo.', pictogram: '🧺' }
      ]
    },
    {
      id: 'limpiar-bano',
      name: 'Limpiar el baño',
      pictogram: '🛁',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Echo producto en el váter.', pictogram: '🧴' },
        { text: 'Limpio el lavabo.', pictogram: '🚰' },
        { text: 'Limpio la bañera.', pictogram: '🛁' },
        { text: 'Friego el suelo.', pictogram: '🧹' }
      ]
    },
    {
      id: 'ordenar-habitacion',
      name: 'Ordenar mi habitación',
      pictogram: '🛏️',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Recojo la ropa del suelo.', pictogram: '👕' },
        { text: 'Recojo los juguetes.', pictogram: '🧸' },
        { text: 'Los pongo en su sitio.', pictogram: '📦' },
        { text: 'Hago la cama.', pictogram: '🛏️' }
      ]
    },
    {
      id: 'lavadora',
      name: 'Poner la lavadora',
      pictogram: '🌀',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Cojo la ropa sucia.', pictogram: '🧺' },
        { text: 'Echo detergente.', pictogram: '🧴' },
        { text: 'Enciendo la lavadora.', pictogram: '🌀' },
        { text: 'Tiendo la ropa.', pictogram: '☀️' }
      ]
    },
    {
      id: 'doblar-ropa',
      name: 'Doblar la ropa',
      pictogram: '👕',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Cojo la ropa seca.', pictogram: '🧺' },
        { text: 'Doblo las camisetas.', pictogram: '👕' },
        { text: 'Doblo los pantalones.', pictogram: '👖' },
        { text: 'Lo guardo en el armario.', pictogram: '🗄️' }
      ]
    },
    {
      id: 'sacar-basura',
      name: 'Sacar la basura',
      pictogram: '🚮',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Cierro la bolsa.', pictogram: '🛍️' },
        { text: 'La llevo al contenedor.', pictogram: '🚮' },
        { text: 'Echo una bolsa nueva.', pictogram: '🗑️' }
      ]
    },
    {
      id: 'regar-plantas',
      name: 'Regar las plantas',
      pictogram: '🌿',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'Cojo la regadera.', pictogram: '🚰' },
        { text: 'Echo agua en la planta.', pictogram: '💧' },
        { text: 'Compruebo la tierra.', pictogram: '🌿' }
      ]
    },

    /* ---------- Mascotas ---------- */
    {
      id: 'pasear-perro',
      name: 'Pasear al perro',
      pictogram: '🐶',
      timeOfDay: 'mascotas',
      steps: [
        { text: 'Pongo la correa.', pictogram: '🦮' },
        { text: 'Salgo a la calle.', pictogram: '🚪' },
        { text: 'Paseo con el perro.', pictogram: '🌳' },
        { text: 'Volvemos a casa.', pictogram: '🏠' }
      ]
    },
    {
      id: 'dar-comer-perro',
      name: 'Dar de comer al perro',
      pictogram: '🦴',
      timeOfDay: 'mascotas',
      steps: [
        { text: 'Cojo su plato.', pictogram: '🥣' },
        { text: 'Echo su comida.', pictogram: '🥄' },
        { text: 'Se lo doy.', pictogram: '🐶' },
        { text: 'Lavo el plato.', pictogram: '🧼' }
      ]
    },
    {
      id: 'dar-comer-gato',
      name: 'Dar de comer al gato',
      pictogram: '🐱',
      timeOfDay: 'mascotas',
      steps: [
        { text: 'Cojo su plato.', pictogram: '🥣' },
        { text: 'Abro la lata.', pictogram: '🥫' },
        { text: 'Sirvo la comida.', pictogram: '🥄' },
        { text: 'Lavo el plato.', pictogram: '🧼' }
      ]
    },
    {
      id: 'limpiar-arenero',
      name: 'Limpiar el arenero',
      pictogram: '🐈',
      timeOfDay: 'mascotas',
      steps: [
        { text: 'Cojo la pala.', pictogram: '🧹' },
        { text: 'Quito la arena sucia.', pictogram: '🗑️' },
        { text: 'Echo arena limpia.', pictogram: '🧴' }
      ]
    },

    /* ---------- Leaving home ---------- */
    {
      id: 'salir',
      name: 'Salir de casa',
      pictogram: '🚪',
      timeOfDay: 'salida',
      steps: [
        { text: 'Voy al baño.', pictogram: '🚽' },
        { text: 'Cojo mis llaves.', pictogram: '🔑' },
        { text: 'Cojo mi teléfono.', pictogram: '📱' },
        { text: 'Miro el tiempo. ¿Necesito abrigo?', pictogram: '🌦️' },
        { text: 'Cierro la puerta.', pictogram: '🚪' }
      ]
    },
    {
      id: 'mochila-cole',
      name: 'Preparar la mochila del cole',
      pictogram: '🎒',
      timeOfDay: 'salida',
      steps: [
        { text: 'Cojo la mochila.', pictogram: '🎒' },
        { text: 'Pongo los libros.', pictogram: '📚' },
        { text: 'Pongo el estuche.', pictogram: '✏️' },
        { text: 'Pongo el almuerzo.', pictogram: '🍎' }
      ]
    },

    /* ---------- In the afternoon ---------- */
    {
      id: 'merendar',
      name: 'La merienda',
      pictogram: '🥪',
      timeOfDay: 'tarde',
      steps: [
        { text: 'Me lavo las manos.', pictogram: '🧼' },
        { text: 'Me siento a la mesa.', pictogram: '🪑' },
        { text: 'Como la merienda.', pictogram: '🥪' },
        { text: 'Recojo.', pictogram: '🍽️' }
      ]
    },
    {
      id: 'deberes',
      name: 'Hacer los deberes',
      pictogram: '📚',
      timeOfDay: 'tarde',
      steps: [
        { text: 'Pongo la mesa para estudiar.', pictogram: '📚' },
        { text: 'Saco el cuaderno.', pictogram: '📓' },
        { text: 'Hago las tareas.', pictogram: '✏️' },
        { text: 'Guardo todo en la mochila.', pictogram: '🎒' }
      ]
    },

    /* ---------- At night ---------- */
    {
      id: 'noche',
      name: 'Por la noche',
      pictogram: '🌙',
      timeOfDay: 'noche',
      steps: [
        { text: 'Ceno.', pictogram: '🍽️' },
        { text: 'Me pongo el pijama.', pictogram: '🩳' },
        { text: 'Me lavo los dientes.', pictogram: '🦷' },
        { text: 'Preparo la ropa de mañana.', pictogram: '👕' },
        { text: 'Me acuesto.', pictogram: '🛏️' }
      ]
    }
  ],

  en: [
    /* ---------- In the morning ---------- */
    {
      id: 'manana',
      name: 'In the morning',
      pictogram: '🌅',
      timeOfDay: 'manana',
      steps: [
        { text: 'I get out of bed.', pictogram: '🛏️' },
        { text: 'I go to the bathroom.', pictogram: '🚽' },
        { text: 'I wash my face.', pictogram: '🧼' },
        { text: 'I get dressed.', pictogram: '👕' },
        { text: 'I have breakfast.', pictogram: '🥛' },
        { text: 'I brush my teeth.', pictogram: '🦷' }
      ]
    },
    {
      id: 'hacer-cama',
      name: 'Make the bed',
      pictogram: '🛏️',
      timeOfDay: 'manana',
      steps: [
        { text: 'I pull back the blanket and pillow.', pictogram: '🛌' },
        { text: 'I straighten the sheet.', pictogram: '🛏️' },
        { text: 'I spread the blanket.', pictogram: '🛌' },
        { text: 'I put the pillow back.', pictogram: '🛏️' }
      ]
    },

    /* ---------- Personal care ---------- */
    {
      id: 'ducha',
      name: 'Take a shower',
      pictogram: '🚿',
      timeOfDay: 'personal',
      steps: [
        { text: 'I take my clothes off.', pictogram: '👕' },
        { text: 'I turn on the water.', pictogram: '🚰' },
        { text: 'I wet my body.', pictogram: '💧' },
        { text: 'I put soap on.', pictogram: '🧼' },
        { text: 'I rinse off.', pictogram: '🚿' },
        { text: 'I dry with a towel.', pictogram: '🛁' }
      ]
    },
    {
      id: 'lavarse-dientes',
      name: 'Brush my teeth',
      pictogram: '🦷',
      timeOfDay: 'personal',
      steps: [
        { text: 'I take the toothbrush.', pictogram: '🦷' },
        { text: 'I put toothpaste on.', pictogram: '🧴' },
        { text: 'I brush the top.', pictogram: '🦷' },
        { text: 'I brush the bottom.', pictogram: '🦷' },
        { text: 'I rinse my mouth.', pictogram: '💧' }
      ]
    },
    {
      id: 'vestirse',
      name: 'Get dressed',
      pictogram: '👕',
      timeOfDay: 'personal',
      steps: [
        { text: 'I pick my clothes.', pictogram: '👕' },
        { text: 'I put on my t-shirt.', pictogram: '👕' },
        { text: 'I put on my trousers.', pictogram: '👖' },
        { text: 'I put on my socks.', pictogram: '🧦' },
        { text: 'I put on my shoes.', pictogram: '👟' }
      ]
    },
    {
      id: 'peinarse',
      name: 'Comb my hair',
      pictogram: '💇',
      timeOfDay: 'personal',
      steps: [
        { text: 'I take the comb.', pictogram: '💇' },
        { text: 'I comb my hair.', pictogram: '💇' },
        { text: 'I look in the mirror.', pictogram: '👀' }
      ]
    },

    /* ---------- Meals ---------- */
    {
      id: 'comer',
      name: 'Before eating',
      pictogram: '🍽️',
      timeOfDay: 'comida',
      steps: [
        { text: 'I wash my hands.', pictogram: '🧼' },
        { text: 'I set the table.', pictogram: '🍽️' },
        { text: 'I sit at the table.', pictogram: '🪑' },
        { text: 'I eat slowly.', pictogram: '🥄' },
        { text: 'I clear my plate.', pictogram: '🍽️' }
      ]
    },
    {
      id: 'preparar-desayuno',
      name: 'Make breakfast',
      pictogram: '🥣',
      timeOfDay: 'comida',
      steps: [
        { text: 'I take a bowl.', pictogram: '🥣' },
        { text: 'I pour the cereal.', pictogram: '🥣' },
        { text: 'I pour the milk.', pictogram: '🥛' },
        { text: 'I take a spoon.', pictogram: '🥄' },
        { text: 'I sit down for breakfast.', pictogram: '🪑' }
      ]
    },
    {
      id: 'preparar-merienda',
      name: 'Make a snack',
      pictogram: '🥪',
      timeOfDay: 'comida',
      steps: [
        { text: 'I take bread.', pictogram: '🍞' },
        { text: 'I spread butter.', pictogram: '🧈' },
        { text: 'I add the filling.', pictogram: '🥩' },
        { text: 'I cut it in half.', pictogram: '🔪' },
        { text: 'I put it on a plate.', pictogram: '🍽️' }
      ]
    },
    {
      id: 'cocinar',
      name: 'Cook a dish',
      pictogram: '🍳',
      timeOfDay: 'comida',
      steps: [
        { text: 'I wash the food.', pictogram: '🚿' },
        { text: 'I cut it.', pictogram: '🔪' },
        { text: 'I heat the pan.', pictogram: '🍳' },
        { text: 'I cook it.', pictogram: '🍳' },
        { text: 'I serve it on a plate.', pictogram: '🍽️' }
      ]
    },

    /* ---------- Cleaning ---------- */
    {
      id: 'recoger-mesa',
      name: 'Clear the table',
      pictogram: '🍽️',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I take the plates away.', pictogram: '🍽️' },
        { text: 'I throw the leftovers.', pictogram: '🗑️' },
        { text: 'I wipe the table.', pictogram: '🧽' },
        { text: 'I wash the dishes.', pictogram: '🧼' }
      ]
    },
    {
      id: 'barrer',
      name: 'Sweep the floor',
      pictogram: '🧹',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I take the broom.', pictogram: '🧹' },
        { text: 'I sweep the room.', pictogram: '🧹' },
        { text: 'I gather the dust.', pictogram: '../../assets/img/pile-dust.svg' },
        { text: 'I throw it in the bin.', pictogram: '🗑️' }
      ]
    },
    {
      id: 'fregar',
      name: 'Mop the floor',
      pictogram: '💧',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I take the bucket.', pictogram: '💧' },
        { text: 'I add water and cleaner.', pictogram: '🧴' },
        { text: 'I wet the mop.', pictogram: '🧹' },
        { text: 'I mop the floor.', pictogram: '🧹' },
        { text: 'I let it dry.', pictogram: '☀️' }
      ]
    },
    {
      id: 'limpiar-polvo',
      name: 'Dust the furniture',
      pictogram: '🪑',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I take a cloth.', pictogram: '🧽' },
        { text: 'I add some cleaner.', pictogram: '🧴' },
        { text: 'I wipe the furniture.', pictogram: '🪑' },
        { text: 'I put the cloth away.', pictogram: '🧺' }
      ]
    },
    {
      id: 'limpiar-bano',
      name: 'Clean the bathroom',
      pictogram: '🛁',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I put cleaner in the toilet.', pictogram: '🧴' },
        { text: 'I clean the sink.', pictogram: '🚰' },
        { text: 'I clean the bathtub.', pictogram: '🛁' },
        { text: 'I mop the floor.', pictogram: '🧹' }
      ]
    },
    {
      id: 'ordenar-habitacion',
      name: 'Tidy my bedroom',
      pictogram: '🛏️',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I pick up the clothes.', pictogram: '👕' },
        { text: 'I pick up the toys.', pictogram: '🧸' },
        { text: 'I put them away.', pictogram: '📦' },
        { text: 'I make the bed.', pictogram: '🛏️' }
      ]
    },
    {
      id: 'lavadora',
      name: 'Do the laundry',
      pictogram: '🌀',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I take the dirty clothes.', pictogram: '🧺' },
        { text: 'I add detergent.', pictogram: '🧴' },
        { text: 'I turn on the washing machine.', pictogram: '🌀' },
        { text: 'I hang out the clothes.', pictogram: '☀️' }
      ]
    },
    {
      id: 'doblar-ropa',
      name: 'Fold the clothes',
      pictogram: '👕',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I take the dry clothes.', pictogram: '🧺' },
        { text: 'I fold the t-shirts.', pictogram: '👕' },
        { text: 'I fold the trousers.', pictogram: '👖' },
        { text: 'I put them in the wardrobe.', pictogram: '🗄️' }
      ]
    },
    {
      id: 'sacar-basura',
      name: 'Take out the trash',
      pictogram: '🚮',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I tie the bag.', pictogram: '🛍️' },
        { text: 'I take it to the bin.', pictogram: '🚮' },
        { text: 'I put a new bag in.', pictogram: '🗑️' }
      ]
    },
    {
      id: 'regar-plantas',
      name: 'Water the plants',
      pictogram: '🌿',
      timeOfDay: 'limpieza',
      steps: [
        { text: 'I take the watering can.', pictogram: '🚰' },
        { text: 'I pour water on the plant.', pictogram: '💧' },
        { text: 'I check the soil.', pictogram: '🌿' }
      ]
    },

    /* ---------- Pets ---------- */
    {
      id: 'pasear-perro',
      name: 'Walk the dog',
      pictogram: '🐶',
      timeOfDay: 'mascotas',
      steps: [
        { text: 'I put on the leash.', pictogram: '🦮' },
        { text: 'I go outside.', pictogram: '🚪' },
        { text: 'I walk the dog.', pictogram: '🌳' },
        { text: 'We go back home.', pictogram: '🏠' }
      ]
    },
    {
      id: 'dar-comer-perro',
      name: 'Feed the dog',
      pictogram: '🦴',
      timeOfDay: 'mascotas',
      steps: [
        { text: 'I take its bowl.', pictogram: '🥣' },
        { text: 'I pour the food.', pictogram: '🥄' },
        { text: 'I give it to the dog.', pictogram: '🐶' },
        { text: 'I wash the bowl.', pictogram: '🧼' }
      ]
    },
    {
      id: 'dar-comer-gato',
      name: 'Feed the cat',
      pictogram: '🐱',
      timeOfDay: 'mascotas',
      steps: [
        { text: 'I take its bowl.', pictogram: '🥣' },
        { text: 'I open the can.', pictogram: '🥫' },
        { text: 'I serve the food.', pictogram: '🥄' },
        { text: 'I wash the bowl.', pictogram: '🧼' }
      ]
    },
    {
      id: 'limpiar-arenero',
      name: 'Clean the litter box',
      pictogram: '🐈',
      timeOfDay: 'mascotas',
      steps: [
        { text: 'I take the scoop.', pictogram: '🧹' },
        { text: 'I remove the dirty litter.', pictogram: '🗑️' },
        { text: 'I add clean litter.', pictogram: '🧴' }
      ]
    },

    /* ---------- Leaving home ---------- */
    {
      id: 'salir',
      name: 'Leaving home',
      pictogram: '🚪',
      timeOfDay: 'salida',
      steps: [
        { text: 'I go to the bathroom.', pictogram: '🚽' },
        { text: 'I grab my keys.', pictogram: '🔑' },
        { text: 'I grab my phone.', pictogram: '📱' },
        { text: 'I check the weather. Do I need a coat?', pictogram: '🌦️' },
        { text: 'I close the door.', pictogram: '🚪' }
      ]
    },
    {
      id: 'mochila-cole',
      name: 'Pack the school bag',
      pictogram: '🎒',
      timeOfDay: 'salida',
      steps: [
        { text: 'I take the backpack.', pictogram: '🎒' },
        { text: 'I put the books in.', pictogram: '📚' },
        { text: 'I put the pencil case in.', pictogram: '✏️' },
        { text: 'I put the snack in.', pictogram: '🍎' }
      ]
    },

    /* ---------- In the afternoon ---------- */
    {
      id: 'merendar',
      name: 'Afternoon snack',
      pictogram: '🥪',
      timeOfDay: 'tarde',
      steps: [
        { text: 'I wash my hands.', pictogram: '🧼' },
        { text: 'I sit at the table.', pictogram: '🪑' },
        { text: 'I eat the snack.', pictogram: '🥪' },
        { text: 'I tidy up.', pictogram: '🍽️' }
      ]
    },
    {
      id: 'deberes',
      name: 'Do homework',
      pictogram: '📚',
      timeOfDay: 'tarde',
      steps: [
        { text: 'I set up a study space.', pictogram: '📚' },
        { text: 'I take out my notebook.', pictogram: '📓' },
        { text: 'I do my tasks.', pictogram: '✏️' },
        { text: 'I pack everything away.', pictogram: '🎒' }
      ]
    },

    /* ---------- At night ---------- */
    {
      id: 'noche',
      name: 'At night',
      pictogram: '🌙',
      timeOfDay: 'noche',
      steps: [
        { text: 'I have dinner.', pictogram: '🍽️' },
        { text: 'I put on my pajamas.', pictogram: '🩳' },
        { text: 'I brush my teeth.', pictogram: '🦷' },
        { text: "I get tomorrow's clothes ready.", pictogram: '👕' },
        { text: 'I go to bed.', pictogram: '🛏️' }
      ]
    }
  ]
};
