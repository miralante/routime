/* ============================================================
   Routime — Textos de El Reloj (ES)
   Archivo específico del idioma. Se carga condicionalmente
   desde index.html según App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🕐 El Reloj',
    instruction: 'Mira el reloj. Elige la hora correcta.',
    chooseMode: 'Elige una actividad',
    chooseLevel: 'Elige el nivel',
    chooseOtherMode: 'Elegir otro modo',
    chooseOtherLevel: 'Elegir otro nivel',
    whatTime: '¿Qué hora es?',
    ariaClock: 'Reloj: {text}',
    finalSummary: 'Has ganado {n} estrellas. Ahora tienes {total} estrellas.',
    explanationCorrect: '✅ ¡Correcto! Son las ',
    explanationIncorrectA: '❌ No es esa hora. Son las ',
    hintRead: '🤔 Prueba otra vez. Mira el reloj con calma.',
    hintMatch: '🤔 Prueba otra vez. Piensa en ese momento del día.',
    hintPut: '🤔 Prueba otra vez. Ajusta la hora con los botones.',
    hintConvert: '🤔 Prueba otra vez. Compara el reloj con los números.',
    convertAnalogToDigital: '¿Qué hora marca este reloj?',
    convertDigitalToAnalog: 'Toca el reloj que marca esta hora.',
    putLabel: 'Pon el reloj en esta hour:',
    putHour: 'Hora',
    putMinute: 'Minutos',
    putIncrement: 'Subir',
    putDecrement: 'Bajar',
    putConfirm: 'Comprobar',
    reinforceTitle: 'Refuerzo',
    reinforceIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    transfer: 'Esto te servirá para leer la hora en el reloj de la cocina, en el del cole o en tu propia muñeca, sin tener que preguntar a cada momento.',
    onTheHour: '{h} en punto',
    quarterPast: '{h} y cuarto',
    halfPast: '{h} y media',
    quarterTo: '{h} menos cuarto',
    mode: {
      read: {
        name: 'Leer el reloj',
        description: 'Mira el reloj y elige la hora correcta.',
        question: '¿Qué hora es?'
      },
      put: {
        name: 'Poner el reloj',
        description: 'Lee la hora y mueve las agujas con los botones.',
        question: 'Pon las agujas en la hora indicada.'
      },
      convert: {
        name: 'Analógico ↔ Digital',
        description: 'Empareja el reloj de agujas con los números digitales.',
        question: 'Empareja el reloj con su hora digital.'
      },
      situations: {
        name: 'Momentos del día',
        description: 'Elige el reloj que corresponde a cada momento del día.',
        question: '¿A qué hora pasa esto?'
      }
    },
    timeOfDay: {
      breakfast: { name: 'el desayuno', question: '¿A qué hora es el desayuno?' },
      school:  { name: 'ir al colegio', question: '¿A qué hora vas al colegio?' },
      lunch:   { name: 'la comida',   question: '¿A qué hora es la comida?' },
      snack: { name: 'la merienda', question: '¿A qué hora es la merienda?' },
      dinner:     { name: 'la cena',     question: '¿A qué hora es la cena?' },
      sleep:   { name: 'dormir',      question: '¿A qué hora te vas a dormir?' }
    }
  }, 'es');
})();
