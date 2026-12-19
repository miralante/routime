/* ============================================================
   Routime — Textos de Diccionario (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "title": "📚 Diccionario",
    "instruction": "Aprende palabras difíciles con un significado sencillo y un ejemplo. Luego haz el test.",
    "btnPlay": "¡Jugar!",
    "wordCount": { one: "palabra", other: "palabras" },
    "proximoLevel": "Siguiente grupo con {n} palabras.",
    "definitionLabel": "Significa:",
    "exampleLabel": "Por ejemplo:",
    "startQuiz": "Hacer el test",
    "quizQuestion": "¿Qué significado tiene cada palabra?",
    "correctExplanation": "✅ ¡Correcto!",
    "wrongExplanationPrefix": "❌ Eso no es. El significado es: ",
    "hint": "🤔 Prueba otra vez. Piensa en el ejemplo: ",
    "matchInstruction": "Une cada palabra con su significado. Toca una palabra y luego su significado.",
    "matchPickMeaning": "Ahora toca el significado de esa palabra.",
    "matchPickWordFirst": "Primero toca una palabra.",
    "matchRight": "✅ ¡Muy bien! Esa pareja es correcta.",
    "finalSummary": "Has ganado estrellas. Ahora tienes {total} estrellas.",
    "context": "Estás aprendiendo palabras nuevas. Primero las ves con un ejemplo. Después las pones a prueba.",
    "hint": "🤔 Mira otra vez los ejemplos. ¿Cuál encaja con la palabra?",
    "explanation": "✅ Ahora ya sabes esa palabra para usarla en una conversación real.",
    "transfer": "Te servirá para entender palabras nuevas. Salen en conversaciones, en libros o en el cole.",
  }, 'es');
})();
