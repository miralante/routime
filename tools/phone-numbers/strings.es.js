/* ============================================================
   Routime — Textos de Teléfonos Importantes (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "title": "📞 Teléfonos Importantes",
    "instruction": "Aprende qué número marcar en cada situación.",
    "card": {
      "police": { "name": "Policía", "situation": "Si ves un robo o alguien que quiere hacer daño." },
      "fire": { "name": "Bomberos", "situation": "Si hay fuego de verdad o huele muy fuerte a gas." },
      "medical": { "name": "Emergencia médica", "situation": "Si alguien está muy grave, no respira o no responde." }
    },
    "numberLabel": "El número es:",
    "summaryTitle": "Un solo número para todo",
    "summaryText": "Para la policía, los bomberos o una emergencia médica, llama al 112.",
    "startQuiz": "Hacer el test",
    "quizQuestion": "¿A qué número llamas?",
    "correctExplanation": "✅ ¡Correcto! El número es el 112.",
    "wrongExplanationPrefix": "❌ Eso no es lo correcto. Lo correcto es: ",
    "hint": "🤔 Prueba otra vez. Piensa en la situación: ",
    "quizTypeNumber": "Escribe el número con los botones.",
    "eraseDigit": "Borrar la última cifra",
    "checkNumber": "Comprobar el número",
    "finalSummary": "Has ganado {n} estrellas. Ahora tienes {total} estrellas.",
  "context": "Estás en una situación en la que necesitas ayuda. Tienes que saber a qué número llamar y qué decir.",
  "hint": "🤔 Piensa qué ayuda necesitas. Llama al número que corresponde.",
  "explanation": "✅ El 112 sirve para cualquier emergencia real. Saberlo de memoria puede ayudarte mucho.",
  "transfer": "Te servirá para pedir ayuda rápido. Sirve en casa, en la calle o si alguien está mal.",
  }, 'es');
})();
