/* ============================================================
   Routime — Textos de la-casa (ES)
   Archivo específico del idioma. Se carga antes de data.js
   y app.js. Cada clave se mantiene en paralelo con strings.en.js
   (scripts/checks/check.js comprueba la paridad es/en).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "iconsAria": "Icono",
    "title": "\ud83c\udfe0 La Casa",
    "instruction": "Toca los pasos en el orden correcto, de primero a último.",
    "missHint": "Piensa qué va antes y qué va después.",
    "instructionList": "Elige las tareas que vas a hacer y ordénalas. Toca una tarea para ver sus pasos.",
    "labelOrder": "Tu orden",
    "labelSteps": "Pasos",
    "titleOrigen": "Tareas disponibles",
    "titleDestino": "Mi orden",
    "destinoEmpty": "Añade tareas desde la izquierda para empezar.",
    "add": "\u2795 Añadir tarea",
    "addTitle": "Añadir una tarea",
    "addName": "Nombre de la tarea",
    "addIcono": "Icono",
    "addSteps": "Pasos (toca el emoji para cambiarlo)",
    "addStepTap": "Toca para cambiar el paso",
    "addCancelar": "\u2190 Volver",
    "addSave": "Guardar",
    "addErrorName": "Escribe un nombre para la tarea (al menos 2 letras).",
    "backList": "\u2190 Volver a la lista",
    "ariaOpenSteps": "Ver los pasos de {name}",
    "ariaMoveRight": "Añadir {name} a mi orden",
    "ariaMoveLeft": "Quitar {name} de mi orden",
    "ariaMoveUp": "Subir",
    "ariaMoveDown": "Bajar",
    "ariaStep": "Paso",
    "summaryFinal": "Has ordenado {n} tareas. Ahora tienes {total} estrellas.",
    "transfer": "Esto te servirá cuando hagas estas tareas en casa de verdad.",
    "themeUser": "Mis tareas"
  }, 'es');
})();
