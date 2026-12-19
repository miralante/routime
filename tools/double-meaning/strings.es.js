/* ============================================================
   Routime — Textos de Doble Sentido (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "title": "👀 Doble Sentido",
    "instruction": "Algunas palabras pueden significar dos cosas distintas. Escucha la frase y decide si tiene un significado o dos.",
    "btnPlay": "¡Jugar!",
    "sentenceCount": { one: "frase", other: "frases" },
    "proximoLevel": "Siguiente grupo con {n} frases.",
    "question": "¿Esta frase tiene doble sentido?",
    "optionYes": "Sí, puede significar dos cosas",
    "optionNo": "No, solo significa una cosa",
    "doubleExplanation": "✅ ¡Correcto! Puede be: {m1}, o puede be: {m2}.",
    "singleExplanation": "✅ ¡Correcto! Solo significa: {m1}.",
    "hint": "🤔 Prueba otra vez. Escucha bien la frase.",
    "finalSummary": "Has ganado estrellas. Ahora tienes {total} estrellas.",
    "context": "Estás escuchando una frase. Algunas palabras tienen dos significados. Mira el resto de la frase para saber cuál es.",
    "hint": "🤔 Lee la frase entera. ¿Qué sentido tiene la palabra aquí?",
    "explanation": "✅ Esa palabra tiene dos significados. Ahora sabes cuándo usar cada uno.",
    "transfer": "Te servirá para entender mejor los chistes y las conversaciones. Así no te lías con palabras que suenan igual.",
  }, 'es');
})();
