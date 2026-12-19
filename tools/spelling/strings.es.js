/* ============================================================
   Routime — Textos de Completa la Palabra (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "title": "🔡 Completa la Palabra",
    "instruction": "Mira la palabra, toca una letra y luego el hueco para colocarla.",
    "placeHint": "Ahora toca el hueco de la palabra.",
    "pickLetterFirst": "Primero toca una letra.",
    "gapAria": "Hueco: toca para colocar la letra elegida",
    "btnPlay": "¡Jugar!",
    "wordCount": { one: "palabra", other: "palabras" },
    "proximoLevel": "Siguiente grupo con {n} palabras.",
    "noLetter": "sin letra",
    "correctExplanation": "✅ ¡Correcto!",
    "wrongExplanationPrefix": "❌ Esa letra no es. Se escribe así: ",
    "hint": "🤔 Prueba otra vez. Piensa en cómo suena: ",
    "finalSummary": "Has ganado estrellas. Ahora tienes {total} estrellas.",
    "context": "Estás escribiendo una palabra con una letra tapada. Tienes que fijarte en cómo suena y qué letra va ahí.",
    "hint": "🤔 Di la palabra en voz alta. ¿Qué sonido oyes al final?",
    "explanation": "✅ Así se escribe bien. Fíjate siempre en cómo suena la palabra para elegir la letra.",
    "transfer": "Te servirá para escribir mejor mensajes, notas o listas. Así te entenderán a la primera.",
  }, 'es');
})();
