/* ============================================================
   Routime — Textos de Vocabulario por tema (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "title": "📚 Vocabulario por tema",
    "instruction": "Elige un bloque y un nivel. Cada ronda enseña 8 palabras nuevas.",
    "chooseBlock": "Elige un bloque",
    "chooseTier": "Elige un nivel (más bajo = más fácil)",
    "chooseLevel": "Elige una ronda",
    "roundsCount": { "one": "{count} ronda", "other": "{count} rondas" },
    "wordsCount": { "one": "{count} palabra", "other": "{count} palabras" },
    "part": "Parte {n} de {total}",
    "noRoundsForTier": "No hay rondas para este nivel en este bloque. Prueba otro nivel.",
    "done": "✔ Hecha",
    "definitionLabel": "Significa:",
    "exampleLabel": "Por ejemplo:",
    "categoryLabel": "Categoría:",
    "tierLabel": "Nivel:",
    "tierName": "Nivel {n}",
    "quizQuestion": "¿Qué significa esta palabra?",
    "correctFull": "✅ ¡Correcto!",
    "wrongExplanationPrefix": "❌ El significado es:",
    "hint": "🤔 Pista con el ejemplo:",
    "matchInstruction": "Une cada palabra con su significado. Toca una palabra y luego su significado.",
    "matchPickMeaning": "Ahora toca el significado de esa palabra.",
    "matchPickWordFirst": "Primero toca una palabra.",
    "matchRight": "✅ ¡Muy bien! Esa pareja es correcta.",
    "chooseAnotherBlock": "Elegir otro bloque",
    "finalSummary": {
      "one": "Has ganado {count} estrella en esta ronda. Estrellas en total: {total}.",
      "other": "Has ganado {count} estrellas en esta ronda. Estrellas en total: {total}."
    },
    "transfer": "Recordarás mejor las palabras por temas. Así hablarás de cocina, ropa y familia."
  }, 'es');
})();
