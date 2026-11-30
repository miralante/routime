/* ============================================================
   Data: What Do I Wear? (autonomy — dressing for the weather:
   heat/cold/rain, summer/winter).
   Format: DATA.es / DATA.en, each with:
   { perRound, niveles: [{ id, nombre, descripcion, estrellas,
     items: [{ picto, situacion, opciones: string[3], correcta }] }] }
   Each item asks about ONE garment (torso, legs, feet, or an extra
   such as a cap/umbrella) for a specific weather; the correct option
   is always the garment suited to that weather, never the prettiest
   or the first on the list.
   Progression (rule 13, one change per level): level 1 uses only the
   two clearest contrasts (very hot / very cold); level 2 keeps the same
   format of 4 questions per weather and 3 options, and adds a third,
   less obvious weather (rain, which depends not on the temperature but on
   staying dry).
   To extend: add items to the array of the matching level.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
const DATA = {
  es: {
    porRound: 8,
    levels: [
      {
        id: 1,
        name: 'Nivel 1',
        description: 'Mucho calor o mucho frío',
        stars: 1,
        items: [
          { pictogram: '☀️', situation: 'Hace mucho calor. ¿Qué te pones en el torso (arriba)?', options: ['Camiseta de manga corta', 'Jersey de lana', 'Abrigo'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor. ¿Qué te pones en las piernas?', options: ['Pantalón corto', 'Pantalón largo y grueso', 'Pijama de invierno'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor. ¿Qué te pones en los pies?', options: ['Sandalias', 'Botas de agua', 'Botas de nieve'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor. ¿Qué más te pones para salir?', options: ['Gorra y gafas de sol', 'Bufanda y guantes', 'Abrigo grueso'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué te pones en el torso (arriba)?', options: ['Jersey de lana', 'Camiseta de tirantes', 'Camiseta de manga corta'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué te pones en las piernas?', options: ['Pantalón largo y grueso', 'Pantalón corto', 'Bañador'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué te pones en los pies?', options: ['Botas', 'Sandalias', 'Chanclas'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué más te pones para salir?', options: ['Abrigo, bufanda y guantes', 'Gafas de sol', 'Gorra de verano'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor y vas a la piscina. ¿Qué te pones para bañarte?', options: ['Bañador', 'Vaqueros', 'Abrigo'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor por la noche. ¿Qué pijama te pones?', options: ['Pijama fresquito de verano', 'Pijama grueso de invierno', 'Bufanda para dormir'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío y vas a jugar con la nieve. ¿Qué te pones en las manos?', options: ['Guantes', 'Chanclas', 'Nada en las manos'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué te pones en la cabeza?', options: ['Gorro de lana', 'Gorra de verano', 'Gafas de sol'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor y vas a hacer deporte fuera. ¿Qué te pones en la cabeza para protegerte del sol?', options: ['Gorra', 'Gorro de lana', 'Nada, mejor sin nada'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío y sales a la calle un momento a tirar la basura. ¿Qué te pones en los pies?', options: ['Zapatos cerrados y calcetines gruesos', 'Sandalias', 'Chanclas'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor y vas a dormir la siesta. ¿Qué manta usas?', options: ['Una sábana fina o ninguna manta', 'Un edredón grueso de invierno', 'Dos mantas de lana'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío y vas a jugar fuera un buen rato. ¿Qué te pones debajo del abrigo?', options: ['Un jersey de manga larga', 'Una camiseta de tirantes', 'Nada debajo del abrigo'], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Nivel 2',
        description: 'También cuando llueve',
        stars: 2,
        items: [
          { pictogram: '☀️', situation: 'Hace mucho calor. ¿Qué te pones en el torso (arriba)?', options: ['Camiseta de manga corta', 'Jersey de lana', 'Abrigo'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor. ¿Qué te pones en las piernas?', options: ['Pantalón corto', 'Pantalón largo y grueso', 'Pijama de invierno'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor. ¿Qué te pones en los pies?', options: ['Sandalias', 'Botas de agua', 'Botas de nieve'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace mucho calor. ¿Qué más te pones para salir?', options: ['Gorra y gafas de sol', 'Bufanda y guantes', 'Abrigo grueso'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué te pones en el torso (arriba)?', options: ['Jersey de lana', 'Camiseta de tirantes', 'Camiseta de manga corta'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué te pones en las piernas?', options: ['Pantalón largo y grueso', 'Pantalón corto', 'Bañador'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué te pones en los pies?', options: ['Botas', 'Sandalias', 'Chanclas'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace mucho frío. ¿Qué más te pones para salir?', options: ['Abrigo, bufanda y guantes', 'Gafas de sol', 'Gorra de verano'], correct: 0 },
          { pictogram: '🌧️', situation: 'Está lloviendo. ¿Qué te pones en el torso (arriba)?', options: ['Camiseta de manga larga', 'Camiseta de tirantes', 'Jersey muy grueso de nieve'], correct: 0 },
          { pictogram: '🌧️', situation: 'Está lloviendo. ¿Qué te pones en las piernas?', options: ['Pantalón largo', 'Pantalón corto', 'Bañador'], correct: 0 },
          { pictogram: '🌧️', situation: 'Está lloviendo. ¿Qué te pones en los pies?', options: ['Botas de agua', 'Sandalias', 'Chanclas'], correct: 0 },
          { pictogram: '🌧️', situation: 'Está lloviendo. ¿Qué más te pones para salir?', options: ['Paraguas y chubasquero', 'Gafas de sol', 'Gorro de lana para la nieve'], correct: 0 },
          { pictogram: '☀️', situation: 'Hace calor y vas a caminar mucho rato. ¿Qué calzado eliges?', options: ['Zapatillas cómodas y frescas', 'Botas de nieve', 'Botas de agua'], correct: 0 },
          { pictogram: '❄️', situation: 'Hace frío y sopla mucho viento. ¿Qué te pones en el cuello?', options: ['Bufanda', 'Nada en el cuello', 'Gafas de sol'], correct: 0 },
          { pictogram: '❄️', situation: 'Fuera hace frío, pero dentro de casa hay calefacción. ¿Qué haces al entrar?', options: ['Quitarte el abrigo', 'Dejarte el abrigo puesto todo el día', 'Ponerte otro jersey más'], correct: 0 },
          { pictogram: '🌧️', situation: 'El cielo está muy oscuro, aunque todavía no llueve. ¿Qué llevas por si acaso?', options: ['El paraguas en la mochila', 'Gafas de sol', 'El bañador'], correct: 0 },
          { pictogram: '🌧️', situation: 'Deja de llover y sale el sol. ¿Qué haces con el chubasquero?', options: ['Quitártelo y guardarlo', 'Dejártelo puesto todo el día', 'Tirarlo a una papelera'], correct: 0 }
        ]
      }
    ]
  },
  en: {
    porRound: 8,
    levels: [
      {
        id: 1,
        name: 'Level 1',
        description: 'Very hot or very cold',
        stars: 1,
        items: [
          { pictogram: '☀️', situation: 'It is very hot. What do you wear on your top (upper body)?', options: ['A short-sleeved t-shirt', 'A wool jumper', 'A coat'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot. What do you wear on your legs?', options: ['Shorts', 'Thick long trousers', 'Winter pyjamas'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot. What do you wear on your feet?', options: ['Sandals', 'Wellington boots', 'Snow boots'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot. What else do you wear to go out?', options: ['A cap and sunglasses', 'A scarf and gloves', 'A thick coat'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What do you wear on your top (upper body)?', options: ['A wool jumper', 'A vest top', 'A short-sleeved t-shirt'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What do you wear on your legs?', options: ['Thick long trousers', 'Shorts', 'Swimming trunks'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What do you wear on your feet?', options: ['Boots', 'Sandals', 'Flip-flops'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What else do you wear to go out?', options: ['A coat, scarf and gloves', 'Sunglasses', 'A summer cap'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot and you are going to the pool. What do you wear to swim?', options: ['A swimsuit', 'Jeans', 'A coat'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot at night. Which pyjamas do you wear?', options: ['Light summer pyjamas', 'Thick winter pyjamas', 'A scarf to sleep'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold and you are going to play in the snow. What do you wear on your hands?', options: ['Gloves', 'Flip-flops', 'Nothing on your hands'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What do you wear on your head?', options: ['A wool hat', 'A summer cap', 'Sunglasses'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot and you are going to do sports outside. What do you wear on your head to protect from the sun?', options: ['A cap', 'A wool hat', 'Nothing, better with nothing'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold and you go outside for a moment to take out the rubbish. What do you wear on your feet?', options: ['Closed shoes and thick socks', 'Sandals', 'Flip-flops'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot and you are taking a nap. Which blanket do you use?', options: ['A thin sheet or no blanket', 'A thick winter duvet', 'Two wool blankets'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold and you are going to play outside for a while. What do you wear under your coat?', options: ['A long-sleeved jumper', 'A vest top', 'Nothing under the coat'], correct: 0 }
        ]
      },
      {
        id: 2,
        name: 'Level 2',
        description: 'Also when it rains',
        stars: 2,
        items: [
          { pictogram: '☀️', situation: 'It is very hot. What do you wear on your top (upper body)?', options: ['A short-sleeved t-shirt', 'A wool jumper', 'A coat'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot. What do you wear on your legs?', options: ['Shorts', 'Thick long trousers', 'Winter pyjamas'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot. What do you wear on your feet?', options: ['Sandals', 'Wellington boots', 'Snow boots'], correct: 0 },
          { pictogram: '☀️', situation: 'It is very hot. What else do you wear to go out?', options: ['A cap and sunglasses', 'A scarf and gloves', 'A thick coat'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What do you wear on your top (upper body)?', options: ['A wool jumper', 'A vest top', 'A short-sleeved t-shirt'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What do you wear on your legs?', options: ['Thick long trousers', 'Shorts', 'Swimming trunks'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What do you wear on your feet?', options: ['Boots', 'Sandals', 'Flip-flops'], correct: 0 },
          { pictogram: '❄️', situation: 'It is very cold. What else do you wear to go out?', options: ['A coat, scarf and gloves', 'Sunglasses', 'A summer cap'], correct: 0 },
          { pictogram: '🌧️', situation: 'It is raining. What do you wear on your top (upper body)?', options: ['A long-sleeved t-shirt', 'A vest top', 'A very thick snow jumper'], correct: 0 },
          { pictogram: '🌧️', situation: 'It is raining. What do you wear on your legs?', options: ['Long trousers', 'Shorts', 'Swimming trunks'], correct: 0 },
          { pictogram: '🌧️', situation: 'It is raining. What do you wear on your feet?', options: ['Wellington boots', 'Sandals', 'Flip-flops'], correct: 0 },
          { pictogram: '🌧️', situation: 'It is raining. What else do you wear to go out?', options: ['An umbrella and a raincoat', 'Sunglasses', 'A snow hat'], correct: 0 },
          { pictogram: '☀️', situation: 'It is hot and you are going to walk for a long time. Which shoes do you choose?', options: ['Comfortable, light trainers', 'Snow boots', 'Wellington boots'], correct: 0 },
          { pictogram: '❄️', situation: 'It is cold and very windy. What do you wear around your neck?', options: ['A scarf', 'Nothing on your neck', 'Sunglasses'], correct: 0 },
          { pictogram: '❄️', situation: 'It is cold outside, but the house has heating on. What do you do when you come in?', options: ['Take off your coat', 'Keep your coat on all day', 'Put on another jumper'], correct: 0 },
          { pictogram: '🌧️', situation: 'The sky is very dark, though it is not raining yet. What do you take just in case?', options: ['An umbrella in your bag', 'Sunglasses', 'Swimming trunks'], correct: 0 },
          { pictogram: '🌧️', situation: 'It stops raining and the sun comes out. What do you do with your raincoat?', options: ['Take it off and put it away', 'Keep it on all day', 'Throw it in a bin'], correct: 0 }
        ]
      }
    ]
  }
};
