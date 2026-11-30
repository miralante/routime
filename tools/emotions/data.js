/* ============================================================
   Data: How do I feel? — basic emotions (es) and their
   English equivalent (en). app.js uses DATA[App.i18n.locale()].
   Format: { emociones: [{ id, name, pictogram, color, colorSuave,
              message (validation, never judges),
              sugerencia: { type: 'text' | 'respiracion', text } }],
              days: [7 day names, Sunday to Saturday] }
   All emotions are valid. Never "it is wrong to feel like this".
   To extend: add objects to the array of each language (max. 6 visible).
   ============================================================ */
const DATA = {
  es: {
    emociones: [
      {
        id: 'contento',
        name: 'Contento',
        pictogram: '😊',
        color: '#2E7D32',
        colorSuave: '#E6F2E6',
        message: 'Estás contento. ¡Qué bien!',
        sugerencia: {
          type: 'text',
          text: 'Disfruta este momento. Puedes contárselo a alguien que quieres.'
        }
      },
      {
        id: 'triste',
        name: 'Triste',
        pictogram: '😢',
        color: '#1B6CA8',
        colorSuave: '#E3EEF6',
        message: 'Estás triste. No pasa nada. A veces nos sentimos así.',
        sugerencia: {
          type: 'text',
          text: 'Puedes hablar con alguien de confianza. También puedes hacer algo que te guste.'
        }
      },
      {
        id: 'enfadado',
        name: 'Enfadado',
        pictogram: '😠',
        color: '#C05621',
        colorSuave: '#F9EBE2',
        message: 'Estás enfadado. Es normal enfadarse a veces.',
        sugerencia: {
          type: 'respiracion',
          text: 'Vamos a respirar despacio. Te ayudará a calmarte.'
        }
      },
      {
        id: 'asustado',
        name: 'Asustado',
        pictogram: '😨',
        color: '#6B3FA0',
        colorSuave: '#EFE8F7',
        message: 'Estás asustado. Tranquilo, estás a salvo.',
        sugerencia: {
          type: 'respiracion',
          text: 'Vamos a respirar despacio. El miedo se hace más pequeño.'
        }
      },
      {
        id: 'cansado',
        name: 'Cansado',
        pictogram: '😴',
        color: '#4A4A68',
        colorSuave: '#EDEDF2',
        message: 'Estás cansado. Tu cuerpo te pide descanso.',
        sugerencia: {
          type: 'text',
          text: 'Puedes descansar un rato. Beber agua también ayuda.'
        }
      },
      {
        id: 'tranquilo',
        name: 'Tranquilo',
        pictogram: '😌',
        color: '#2E7D32',
        colorSuave: '#E6F2E6',
        message: 'Estás tranquilo. Qué sensación tan agradable.',
        sugerencia: {
          type: 'text',
          text: 'Aprovecha esta calma para hacer algo que te guste.'
        }
      }
    ],
    days: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
  },
  en: {
    emociones: [
      {
        id: 'contento',
        name: 'Happy',
        pictogram: '😊',
        color: '#2E7D32',
        colorSuave: '#E6F2E6',
        message: 'You are happy. That is great!',
        sugerencia: {
          type: 'text',
          text: 'Enjoy this moment. You can tell someone you love about it.'
        }
      },
      {
        id: 'triste',
        name: 'Sad',
        pictogram: '😢',
        color: '#1B6CA8',
        colorSuave: '#E3EEF6',
        message: 'You are sad. That is okay. Sometimes we feel this way.',
        sugerencia: {
          type: 'text',
          text: 'You can talk to someone you trust. You can also do something you like.'
        }
      },
      {
        id: 'enfadado',
        name: 'Angry',
        pictogram: '😠',
        color: '#C05621',
        colorSuave: '#F9EBE2',
        message: 'You are angry. It is normal to feel angry sometimes.',
        sugerencia: {
          type: 'respiracion',
          text: 'Let’s breathe slowly. It will help you feel calm.'
        }
      },
      {
        id: 'asustado',
        name: 'Scared',
        pictogram: '😨',
        color: '#6B3FA0',
        colorSuave: '#EFE8F7',
        message: 'You are scared. Don’t worry, you are safe.',
        sugerencia: {
          type: 'respiracion',
          text: 'Let’s breathe slowly. Fear becomes smaller.'
        }
      },
      {
        id: 'cansado',
        name: 'Tired',
        pictogram: '😴',
        color: '#4A4A68',
        colorSuave: '#EDEDF2',
        message: 'You are tired. Your body needs rest.',
        sugerencia: {
          type: 'text',
          text: 'You can rest for a while. Drinking water also helps.'
        }
      },
      {
        id: 'tranquilo',
        name: 'Calm',
        pictogram: '😌',
        color: '#2E7D32',
        colorSuave: '#E6F2E6',
        message: 'You are calm. What a nice feeling.',
        sugerencia: {
          type: 'text',
          text: 'Enjoy this calm feeling. Do something you like.'
        }
      }
    ],
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  }
};
