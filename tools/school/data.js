/* ============================================================
   Data: At School (school life: grades, homework, timetable, asking for help, working with others).
   Format: DATA.es / DATA.en, each with:
   { porRonda,
     subactividades: [ { id, pictogram, nombre, detalle, transferencia,
                         explicacion: { titulo, intro, filas: [{ pictogram, nombre, rango, significa, pasa }],
                                        recordar: [string] },      // optional: only where the idea needs teaching
                         preguntas: [ { pictogram, texto,
                                        opciones: [{ texto, pista }],   // pista '' on the right option
                                        correcta, explicacion } ] } ] }
   Content per locale (like tools/emergencies): the same scenarios in Spanish and English,
   with the same pictograms. No UI text here: buttons and labels live in strings.<locale>.js.
   Every question has 3 options (rule 11), one hint per wrong option (rule 12, Socratic:
   the hint says what to look at, never the answer) and one explanation shown after the
   second mistake. A round takes porRonda questions of the chosen subactivity, shuffled.
   app.js uses DATA[App.i18n.locale()] || DATA.es.
   ============================================================ */
var DATA = {
  es: {
    porRonda: 6,
    subactividades: [
      {
        id: 'notas',
        pictogram: '🏆',
        nombre: 'Las notas',
        detalle: 'Qué son y qué pasa con cada una.',
        transferencia: 'La próxima vez que te den una nota, ya sabes qué significa y qué puedes hacer con ella.',
        explicacion: {
          titulo: '¿Qué son las notas?',
          intro: 'Las notas son números del 0 al 10. Dicen cómo vas en cada asignatura.',
          filas: [
            { pictogram: '🔴', nombre: 'Insuficiente', rango: '0, 1, 2, 3 y 4', significa: 'Todavía no llegas al mínimo.', pasa: 'La asignatura queda pendiente. Puedes pedir ayuda y volver a intentarlo.' },
            { pictogram: '🟠', nombre: 'Suficiente', rango: '5', significa: 'Llegas al mínimo.', pasa: 'Apruebas la asignatura.' },
            { pictogram: '🟡', nombre: 'Bien', rango: '6', significa: 'Vas un poco mejor que el mínimo.', pasa: 'Apruebas la asignatura.' },
            { pictogram: '🟢', nombre: 'Notable', rango: '7 y 8', significa: 'Lo haces bastante bien.', pasa: 'Apruebas con buena nota.' },
            { pictogram: '🔵', nombre: 'Sobresaliente', rango: '9 y 10', significa: 'Lo haces muy bien.', pasa: 'Apruebas con la nota más alta.' }
          ],
          recordar: [
            'Las notas van en el boletín. Tu familia y tus profesores las ven.',
            'Con un 5 o más, apruebas. Con menos de 5, tienes que recuperar la asignatura.',
            'La media de todas las notas cuenta para pasar de curso.',
            'Una nota baja no es un castigo: es una señal para pedir ayuda.',
            'Una nota mide tu trabajo de hoy, no lo que vales como persona.'
          ]
        },
        preguntas: [
          { pictogram: '7️⃣', texto: 'En un examen sacas un 7. ¿Qué nota es?',
            opciones: [
              { texto: 'Notable', pista: '' },
              { texto: 'Sobresaliente', pista: 'El sobresaliente es el 9 y el 10.' },
              { texto: 'Insuficiente', pista: 'El insuficiente va del 0 al 4.' }
            ], correcta: 0, explicacion: 'El 7 y el 8 son notable.' },
          { pictogram: '9️⃣', texto: 'Sacas un 9 en lengua. ¿Qué nota es?',
            opciones: [
              { texto: 'Bien', pista: 'El bien es el 6.' },
              { texto: 'Sobresaliente', pista: '' },
              { texto: 'Suficiente', pista: 'El suficiente es el 5.' }
            ], correcta: 1, explicacion: 'El 9 y el 10 son sobresaliente.' },
          { pictogram: '3️⃣', texto: 'Sacas un 3 en mates. ¿Qué nota es?',
            opciones: [
              { texto: 'Notable', pista: 'El notable es el 7 y el 8.' },
              { texto: 'Suficiente', pista: 'El suficiente es el 5.' },
              { texto: 'Insuficiente', pista: '' }
            ], correcta: 2, explicacion: 'Del 0 al 4 es insuficiente.' },
          { pictogram: '5️⃣', texto: 'Sacas un 5. ¿Qué significa?',
            opciones: [
              { texto: 'Llegas al mínimo y apruebas.', pista: '' },
              { texto: 'Es la nota más alta.', pista: 'La nota más alta es el 10.' },
              { texto: 'Es un suspenso.', pista: 'Con un 5 ya apruebas.' }
            ], correcta: 0, explicacion: 'El 5 es suficiente: llegas al mínimo y apruebas.' },
          { pictogram: '6️⃣', texto: 'Sacas un 6. ¿Qué nota es?',
            opciones: [
              { texto: 'Insuficiente', pista: 'El insuficiente va del 0 al 4.' },
              { texto: 'Bien', pista: '' },
              { texto: 'Sobresaliente', pista: 'El sobresaliente es el 9 y el 10.' }
            ], correcta: 1, explicacion: 'El 6 es un bien.' },
          { pictogram: '🥇', texto: '¿Qué nota es la más alta?',
            opciones: [
              { texto: 'El 5.', pista: 'El 5 es el mínimo para aprobar.' },
              { texto: 'El 6.', pista: 'El 6 es un bien.' },
              { texto: 'El 10, que es sobresaliente.', pista: '' }
            ], correcta: 2, explicacion: 'La nota más alta es el 10: sobresaliente.' },
          { pictogram: '📋', texto: 'Tu boletín dice un 4 en ciencias. ¿Qué puedes hacer?',
            opciones: [
              { texto: 'Pedir ayuda y volver a intentarlo.', pista: '' },
              { texto: 'No hacer nada.', pista: 'Con ayuda puedes mejorar.' },
              { texto: 'Esconder el boletín.', pista: 'Contarlo es mejor que esconderlo.' }
            ], correcta: 0, explicacion: 'Con un 4 se pide ayuda y se vuelve a intentarlo.' },
          { pictogram: '8️⃣', texto: 'Sacas un 8. ¿Qué nota es?',
            opciones: [
              { texto: 'Suficiente', pista: 'El suficiente es el 5.' },
              { texto: 'Notable', pista: '' },
              { texto: 'Insuficiente', pista: 'El insuficiente va del 0 al 4.' }
            ], correcta: 1, explicacion: 'El 7 y el 8 son notable.' },
          { pictogram: '✅', texto: '¿Con qué nota apruebas una asignatura?',
            opciones: [
              { texto: 'Solo con un 10.', pista: 'El 5 ya es suficiente.' },
              { texto: 'Con un 2.', pista: 'El 2 es insuficiente.' },
              { texto: 'Con un 5 o más.', pista: '' }
            ], correcta: 2, explicacion: 'Con un 5 o más apruebas la asignatura.' },
          { pictogram: '2️⃣', texto: 'Sacas un 2. ¿Qué significa?',
            opciones: [
              { texto: 'Insuficiente: todavía no llego al mínimo.', pista: '' },
              { texto: 'Sobresaliente.', pista: 'El sobresaliente es el 9 y el 10.' },
              { texto: 'Bien.', pista: 'El bien es el 6.' }
            ], correcta: 0, explicacion: 'Un 2 es insuficiente: todavía no llegas al mínimo.' },
          { pictogram: '📊', texto: '¿Para qué sirve la nota media?',
            opciones: [
              { texto: 'Para saber si soy buena persona.', pista: 'La nota mide tu trabajo, no lo que vales.' },
              { texto: 'Para saber cómo vas en el curso.', pista: '' },
              { texto: 'Para elegir el recreo.', pista: 'La media habla de tus asignaturas.' }
            ], correcta: 1, explicacion: 'La nota media dice cómo vas en el curso.' },
          { pictogram: '👨‍👩‍👧', texto: '¿Quién ve tus notas?',
            opciones: [
              { texto: 'Todo internet.', pista: 'Las notas son privadas.' },
              { texto: 'Nadie.', pista: 'Tu familia las ve en el boletín.' },
              { texto: 'Mi familia y mis profesores, en el boletín.', pista: '' }
            ], correcta: 2, explicacion: 'Las notas las ven tu familia y tus profesores.' },
          { pictogram: '🤝', texto: 'Un compañero saca un 4 y está triste. ¿Qué le dices?',
            opciones: [
              { texto: '«No pasa nada. Pedimos ayuda y lo intentamos otra vez».', pista: '' },
              { texto: '«Eres tonto».', pista: 'Las palabras feas hacen daño.' },
              { texto: 'Me río de él.', pista: 'Así no se ayuda a nadie.' }
            ], correcta: 0, explicacion: 'Una nota baja se supera con ayuda y otro intento.' }
        ]
      },
      {
        id: 'notas-en',
        pictogram: '🔤',
        nombre: 'Las notas en inglés',
        detalle: 'El sistema de letras de Estados Unidos (A–F).',
        transferencia: 'Si te dan un informe en inglés, ya sabes qué nota es y qué pasa con ella.',
        explicacion: {
          titulo: '¿Cómo se dice la nota en inglés?',
          intro: 'En Estados Unidos las notas no son números: son letras, de la A a la F. Cada letra es un intervalo de puntos.',
          filas: [
            { pictogram: '🅰️', nombre: 'A', rango: '90 a 100', significa: 'Lo haces excelente.', pasa: 'Apruebas con la nota más alta.' },
            { pictogram: '🅱️', nombre: 'B', rango: '80 a 89', significa: 'Lo haces muy bien.', pasa: 'Apruebas con buena nota.' },
            { pictogram: '🅲', nombre: 'C', rango: '70 a 79', significa: 'Lo haces bien.', pasa: 'Apruebas.' },
            { pictogram: '🅳', nombre: 'D', rango: '60 a 69', significa: 'Lo JUSTO: necesitas mejorar.', pasa: 'Apruebas, pero flojo. Pide ayuda para subir.' },
            { pictogram: '❌', nombre: 'F', rango: '0 a 59', significa: 'No llegas al mínimo.', pasa: 'No apruebas: la asignatura queda pendiente.' }
          ],
          recordar: [
            'La A es la mejor nota y la F es la peor.',
            'En Estados Unidos el suspenso es la F; con una D se aprueba, pero por poco.',
            'Cada letra es un intervalo de puntos: A = 90-100, B = 80-89, C = 70-79...',
            'En los informes suele aparecer la letra con el porcentaje: «B+ (87%)».',
            'Una nota baja no es un castigo: es una señal para pedir ayuda.'
          ]
        },
        preguntas: [
          { pictogram: '🅰️', texto: 'En un informe de Estados Unidos pone "A". ¿Qué nota es?',
            opciones: [
              { texto: 'La mejor: excelente (de 90 a 100).', pista: '' },
              { texto: 'La peor: suspenso (de 0 a 59).', pista: 'La F es la peor nota.' },
              { texto: 'Una nota intermedia: C (de 70 a 79).', pista: 'La C está en el medio de la escala.' }
            ], correcta: 0, explicacion: 'La A es la nota más alta: va de 90 a 100.' },
          { pictogram: '📉', texto: '¿Qué letra es la peor nota?',
            opciones: [
              { texto: 'La F.', pista: '' },
              { texto: 'La A.', pista: 'La A es la mejor nota.' },
              { texto: 'La D.', pista: 'Con una D todavía se aprueba.' }
            ], correcta: 0, explicacion: 'La F es la peor nota: va de 0 a 59.' },
          { pictogram: '🎯', texto: 'Tu informe dice "C (72%)". ¿Qué nota es?',
            opciones: [
              { texto: 'Bien: apruebas (de 70 a 79).', pista: '' },
              { texto: 'Excelente (de 90 a 100).', pista: 'El 72 no llega al 90.' },
              { texto: 'Suspenso (de 0 a 59).', pista: 'El 72 está por encima del 59.' }
            ], correcta: 0, explicacion: 'El 72 cae en la C: va de 70 a 79.' },
          { pictogram: '🅳', texto: 'Sacas una D. ¿Qué pasa?',
            opciones: [
              { texto: 'Apruebas, pero justito: necesitas mejorar.', pista: '' },
              { texto: 'No apruebas: la asignatura queda pendiente.', pista: 'Con una D sí se aprueba.' },
              { texto: 'Apruebas con la nota más alta.', pista: 'La nota más alta es la A.' }
            ], correcta: 0, explicacion: 'Con una D apruebas, pero por poco: pide ayuda para subir.' },
          { pictogram: '🇺🇸', texto: '¿Qué nota es un suspenso en Estados Unidos?',
            opciones: [
              { texto: 'La F.', pista: '' },
              { texto: 'La D.', pista: 'Con la D se aprueba.' },
              { texto: 'La C.', pista: 'La C aprueba.' }
            ], correcta: 0, explicacion: 'El suspenso es la F: por debajo de 60.' },
          { pictogram: '🔢', texto: '¿Qué porcentaje es una A?',
            opciones: [
              { texto: 'De 90 a 100.', pista: '' },
              { texto: 'De 80 a 89.', pista: 'Ese es el rango de la B.' },
              { texto: 'De 60 a 69.', pista: 'Ese es el rango de la D.' }
            ], correcta: 0, explicacion: 'La A va de 90 a 100.' },
          { pictogram: '📄', texto: 'En el informe pone "B+ (87%)". ¿Qué es?',
            opciones: [
              { texto: 'Una B con un extra: 87 puntos, muy bien.', pista: '' },
              { texto: 'Una C.', pista: 'La C va de 70 a 79.' },
              { texto: 'Un suspenso.', pista: 'El 87 es un 80 o más.' }
            ], correcta: 0, explicacion: 'B+ es una B con un extra: 87 puntos, muy bien.' },
          { pictogram: '📊', texto: 'Tu informe dice "88%". ¿Qué letra es?',
            opciones: [
              { texto: 'Una B (de 80 a 89).', pista: '' },
              { texto: 'Una A (de 90 a 100).', pista: 'El 88 no llega al 90.' },
              { texto: 'Una D (de 60 a 69).', pista: 'El 88 está por encima del 69.' }
            ], correcta: 0, explicacion: 'El 88 cae en la B: va de 80 a 89.' },
          { pictogram: '🗣️', texto: 'Tu profesor dice "you got an A!". ¿Qué significa?',
            opciones: [
              { texto: 'Has sacado la mejor nota.', pista: '' },
              { texto: 'Has suspendido.', pista: 'Un "an A" no es un suspenso.' },
              { texto: 'Has aprobado justo.', pista: 'Eso sería una D.' }
            ], correcta: 0, explicacion: '"You got an A" quiere decir que has sacado la mejor nota.' },
          { pictogram: '🔁', texto: '¿Qué pasa con una F?',
            opciones: [
              { texto: 'La asignatura queda pendiente: hay que recuperarla.', pista: '' },
              { texto: 'Apruebas con un C.', pista: 'Una F no aprueba.' },
              { texto: 'No pasa nada.', pista: 'La F sí tiene consecuencias.' }
            ], correcta: 0, explicacion: 'Con una F la asignatura no se aprueba: queda pendiente.' },
          { pictogram: '🤝', texto: 'Un compañero saca una F. ¿Qué le dices?',
            opciones: [
              { texto: '«Pedimos ayuda y lo intentamos otra vez».', pista: '' },
              { texto: '«Enhorabuena, qué bien».', pista: 'Una F no es buena nota.' },
              { texto: 'Me río de él.', pista: 'Así no se ayuda a nadie.' }
            ], correcta: 0, explicacion: 'Una nota baja se supera con ayuda y otro intento.' },
          { pictogram: '🧭', texto: '¿Para qué sirve saber la escala de letras?',
            opciones: [
              { texto: 'Para entender un informe o un email en inglés.', pista: '' },
              { texto: 'Para no abrir el boletín.', pista: 'Saberlo te sirve para entenderlo.' },
              { texto: 'Para saber la nota de cada compañero.', pista: 'Las notas son privadas.' }
            ], correcta: 0, explicacion: 'Saber la escala te deja entender cualquier informe en inglés.' }
        ]
      },
      {
        id: 'deberes',
        pictogram: '📚',
        nombre: 'Los deberes',
        detalle: 'Qué son, cuándo se hacen y qué hago si no entiendo algo.',
        transferencia: 'Esta tarde, cuando tengas deberes, ya sabes por dónde empezar.',
        preguntas: [
          { pictogram: '📅', texto: 'El profesor manda deberes para el viernes. ¿Cuándo los haces?',
            opciones: [
              { texto: 'Antes del viernes, poco a poco.', pista: '' },
              { texto: 'El viernes por la noche, con prisa.', pista: 'Con calma se hacen mejor.' },
              { texto: 'No los hago.', pista: 'Los deberes son para practicar.' }
            ], correcta: 0, explicacion: 'Los deberes se hacen antes del día de entrega.' },
          { pictogram: '❓', texto: 'No entiendes un deber. ¿Qué haces?',
            opciones: [
              { texto: 'Dejo la hoja en blanco.', pista: 'En blanco no se aprende.' },
              { texto: 'Pregunto al profesor o a alguien de confianza.', pista: '' },
              { texto: 'Copio lo que ha hecho otro sin mirar.', pista: 'Copiar no te ayuda a entender.' }
            ], correcta: 1, explicacion: 'Si no entiendes un deber, pregunta.' },
          { pictogram: '📓', texto: 'Se te ha olvidado copiar los deberes. ¿Qué haces?',
            opciones: [
              { texto: 'Digo que no lo he copiado y lo pido.', pista: '' },
              { texto: 'Espero a ver si hay suerte.', pista: 'Pedirlo es más seguro.' },
              { texto: 'Digo que el profesor no los ha mandado.', pista: 'Decir la verdad es mejor.' }
            ], correcta: 0, explicacion: 'Si no has copiado los deberes, pídelos.' },
          { pictogram: '🎒', texto: 'Terminas los deberes. ¿Qué haces después?',
            opciones: [
              { texto: 'Los dejo por la mesa.', pista: 'Así se pueden perder.' },
              { texto: 'Los guardo en la mochila para mañana.', pista: '' },
              { texto: 'Los rompo.', pista: 'Los necesitas para entregarlos.' }
            ], correcta: 1, explicacion: 'Al terminar, guarda los deberes en la mochila.' },
          { pictogram: '💡', texto: '¿Para qué sirven los deberes?',
            opciones: [
              { texto: 'Para practicar lo que aprendí en clase.', pista: '' },
              { texto: 'Para quitarme tiempo de jugar.', pista: 'Practicar te ayuda a aprender.' },
              { texto: 'Para castigar.', pista: 'Los deberes son práctica, no un castigo.' }
            ], correcta: 0, explicacion: 'Los deberes sirven para practicar lo aprendido.' },
          { pictogram: '😴', texto: 'Llegas a casa cansado y hay deberes. ¿Qué haces?',
            opciones: [
              { texto: 'Me acuesto sin hacerlos.', pista: 'Un poco de descanso te ayuda.' },
              { texto: 'Los hago enfadado y rápido.', pista: 'Descansar primero es mejor.' },
              { texto: 'Descanso un poco y luego los hago.', pista: '' }
            ], correcta: 2, explicacion: 'Descansa un poco y luego haz los deberes.' },
          { pictogram: '👀', texto: 'Un compañero te pide copiar tus deberes. ¿Qué haces?',
            opciones: [
              { texto: 'Se los doy para que los copie.', pista: 'Copiar no le ayuda a aprender.' },
              { texto: 'Le explico cómo se hacen.', pista: '' },
              { texto: 'Me enfado con él.', pista: 'Explicar es mejor que enfadarse.' }
            ], correcta: 1, explicacion: 'Mejor explicar cómo se hacen que dejarlos copiar.' },
          { pictogram: '⏳', texto: 'No te da tiempo a terminar los deberes. ¿Qué haces?',
            opciones: [
              { texto: 'Entrego lo que tengo y explico por qué.', pista: '' },
              { texto: 'No entrego nada.', pista: 'Entregar lo hecho es mejor.' },
              { texto: 'Digo que no me los han mandado.', pista: 'La verdad es más sencilla.' }
            ], correcta: 0, explicacion: 'Entrega lo que tengas y explica por qué no has terminado.' },
          { pictogram: '✏️', texto: 'El profesor corrige tu deber y está mal. ¿Qué haces?',
            opciones: [
              { texto: 'Lo rompo y no lo miro.', pista: 'Mirar el error te ayuda.' },
              { texto: 'Lo escondo en la mochila.', pista: 'Esconderlo no lo arregla.' },
              { texto: 'Miro dónde me he equivocado y lo repito.', pista: '' }
            ], correcta: 2, explicacion: 'Un error se mira y se repite.' }
        ]
      },
      {
        id: 'horario',
        pictogram: '🕘',
        nombre: 'El horario y la mochila',
        detalle: 'Qué clase toca y qué tengo que llevar.',
        transferencia: 'Mañana, antes de salir de casa, repasa el horario y la mochila.',
        preguntas: [
          { pictogram: '👟', texto: 'Mañana tienes educación física. ¿Qué llevas?',
            opciones: [
              { texto: 'Ropa de deporte y zapatillas.', pista: '' },
              { texto: 'Solo el libro de lengua.', pista: 'Para el deporte hace falta ropa de deporte.' },
              { texto: 'Nada.', pista: 'Cada clase necesita su material.' }
            ], correcta: 0, explicacion: 'Para educación física se lleva ropa de deporte.' },
          { pictogram: '🕰️', texto: 'Es hora de clase y el profesor no llega. ¿Qué haces?',
            opciones: [
              { texto: 'Me paseo por el aula.', pista: 'El aula se queda tranquila esperando.' },
              { texto: 'Espero sentado y tranquilo.', pista: '' },
              { texto: 'Salgo al pasillo a jugar.', pista: 'En clase se espera al profesor.' }
            ], correcta: 1, explicacion: 'Si el profesor no llega, se espera sentado.' },
          { pictogram: '📆', texto: 'No sabes qué clase toca ahora. ¿Qué miras?',
            opciones: [
              { texto: 'El horario de la clase.', pista: '' },
              { texto: 'El móvil de un compañero.', pista: 'El horario está en la clase.' },
              { texto: 'Lo adivino.', pista: 'Mirar el horario es más seguro.' }
            ], correcta: 0, explicacion: 'El horario dice qué clase toca.' },
          { pictogram: '📁', texto: 'Termina la clase de lengua. ¿Qué haces con los apuntes?',
            opciones: [
              { texto: 'Los dejo en la mesa.', pista: 'Se pueden perder.' },
              { texto: 'Los tiro a la papelera.', pista: 'Los necesitas para estudiar.' },
              { texto: 'Los guardo en la carpeta de lengua.', pista: '' }
            ], correcta: 2, explicacion: 'Cada asignatura tiene su carpeta.' },
          { pictogram: '🔔', texto: 'Suena el timbre del recreo. ¿Qué haces?',
            opciones: [
              { texto: 'Salgo corriendo.', pista: 'Correr en el aula es peligroso.' },
              { texto: 'Guardo mis cosas y salgo con calma.', pista: '' },
              { texto: 'Sigo en la mesa sin moverme.', pista: 'El recreo es para descansar.' }
            ], correcta: 1, explicacion: 'Al sonar el timbre, guarda y sal con calma.' },
          { pictogram: '🧮', texto: 'Mañana hay examen de mates. ¿Qué llevas?',
            opciones: [
              { texto: 'Lápiz, goma y lo que te hayan pedido.', pista: '' },
              { texto: 'Solo el bocadillo.', pista: 'Para el examen hace falta material.' },
              { texto: 'La mochila vacía.', pista: 'Hay que llevar el material.' }
            ], correcta: 0, explicacion: 'Para un examen se lleva el material que pidan.' },
          { pictogram: '🖊️', texto: 'Te has dejado el estuche en casa. ¿Qué haces?',
            opciones: [
              { texto: 'No escribo nada en todo el día.', pista: 'Se puede pedir material.' },
              { texto: 'Lo digo y pido un lápiz de repuesto.', pista: '' },
              { texto: 'Cojo el de otro sin decir nada.', pista: 'Hay que pedirlo antes.' }
            ], correcta: 1, explicacion: 'Si te falta material, dilo y pídelo.' },
          { pictogram: '🎵', texto: 'Toca música y el profesor pide un instrumento. ¿Qué haces?',
            opciones: [
              { texto: 'Llevo el instrumento que me han pedido.', pista: '' },
              { texto: 'Llevo la carpeta de mates.', pista: 'Cada clase tiene su material.' },
              { texto: 'No llevo nada y lo explico.', pista: 'Mejor llevar lo que han pedido.' }
            ], correcta: 0, explicacion: 'Cada clase necesita el material que se pide.' }
        ]
      },
      {
        id: 'ayuda',
        pictogram: '🙋',
        nombre: 'Cuando no entiendo algo',
        detalle: 'Pedir ayuda en clase sin verguenza.',
        transferencia: 'La próxima vez que no entiendas algo en clase, levanta la mano.',
        preguntas: [
          { pictogram: '✋', texto: 'El profesor explica y no entiendes. ¿Qué haces?',
            opciones: [
              { texto: 'Levanto la mano y pregunto.', pista: '' },
              { texto: 'Me quedo callado y lo dejo.', pista: 'Preguntar te ayuda a entender.' },
              { texto: 'Hablo con mi compañero de al lado.', pista: 'Mejor pregunta al profesor.' }
            ], correcta: 0, explicacion: 'Si no entiendes, levanta la mano y pregunta.' },
          { pictogram: '🔁', texto: 'Te has perdido mientras explicaban. ¿Qué haces?',
            opciones: [
              { texto: 'Finjo que lo he entendido.', pista: 'Fingir no te ayuda.' },
              { texto: 'Pido que me lo expliquen otra vez.', pista: '' },
              { texto: 'Dejo de escuchar.', pista: 'Puedes volver a preguntar.' }
            ], correcta: 1, explicacion: 'Puedes pedir que te lo expliquen otra vez.' },
          { pictogram: '😂', texto: 'Un compañero se ríe de tu pregunta. ¿Qué haces?',
            opciones: [
              { texto: 'No vuelvo a preguntar nunca.', pista: 'Tienes derecho a entender.' },
              { texto: 'Me río también.', pista: 'Así no se resuelve.' },
              { texto: 'Sigo preguntando: tengo derecho a entender.', pista: '' }
            ], correcta: 2, explicacion: 'Tienes derecho a preguntar y a entender.' },
          { pictogram: '📝', texto: 'No te da tiempo a copiar la pizarra. ¿Qué haces?',
            opciones: [
              { texto: 'Pido a un compañero que me deje copiarlo.', pista: '' },
              { texto: 'Dejo el cuaderno en blanco.', pista: 'Copiarlo después es mejor.' },
              { texto: 'Copio solo la mitad y ya está.', pista: 'Mejor pedirlo completo.' }
            ], correcta: 0, explicacion: 'Si no llegas, pide los apuntes a un compañero.' },
          { pictogram: '📖', texto: 'El examen es mañana y no sabes por dónde empezar. ¿Qué haces?',
            opciones: [
              { texto: 'Me acuesto sin mirar nada.', pista: 'Un plan pequeño ayuda.' },
              { texto: 'Pido ayuda y hago un plan de repaso.', pista: '' },
              { texto: 'Me pongo a llorar.', pista: 'Pedir ayuda es más útil.' }
            ], correcta: 1, explicacion: 'Pide ayuda y repasa poco a poco.' },
          { pictogram: '❌', texto: 'Te sale mal un ejercicio. ¿Qué haces?',
            opciones: [
              { texto: 'Lo intento otra vez y miro dónde fallé.', pista: '' },
              { texto: 'Lo tacho y no lo miro.', pista: 'Mirar el error te enseña.' },
              { texto: 'Digo que es muy difícil y lo dejo.', pista: 'Puedes volver a intentarlo.' }
            ], correcta: 0, explicacion: 'Un error se mira y se intenta otra vez.' },
          { pictogram: '🗣️', texto: 'El profesor te corrige delante de la clase. ¿Qué haces?',
            opciones: [
              { texto: 'Me enfado y no hablo.', pista: 'Escuchar ayuda a mejorar.' },
              { texto: 'Me río de él.', pista: 'Así no se aprende.' },
              { texto: 'Escucho y lo intento de nuevo.', pista: '' }
            ], correcta: 2, explicacion: 'Una corrección se escucha y se intenta de nuevo.' },
          { pictogram: '🚻', texto: 'Necesitas ir al baño en clase. ¿Qué haces?',
            opciones: [
              { texto: 'Salgo sin decir nada.', pista: 'Hay que pedir permiso.' },
              { texto: 'Levanto la mano y pido permiso.', pista: '' },
              { texto: 'Aguanto hasta el recreo.', pista: 'Si no puedes aguantar, pide permiso.' }
            ], correcta: 1, explicacion: 'En clase se pide permiso para salir.' }
        ]
      },
      {
        id: 'grupo',
        pictogram: '🤝',
        nombre: 'En grupo y con los compañeros',
        detalle: 'Trabajar juntos y portarse bien en el cole.',
        transferencia: 'La próxima vez que trabajes en grupo, acuérdate de escuchar y de pedir turno.',
        preguntas: [
          { pictogram: '🗣️', texto: 'Trabajas en grupo y uno no deja hablar. ¿Qué haces?',
            opciones: [
              { texto: 'Grito más fuerte que él.', pista: 'Gritar no arregla nada.' },
              { texto: 'Pido turno con calma.', pista: '' },
              { texto: 'Me callo y no participo.', pista: 'Tu idea también cuenta.' }
            ], correcta: 1, explicacion: 'En grupo se pide turno con calma.' },
          { pictogram: '🏁', texto: 'Tu grupo termina antes que los demás. ¿Qué haces?',
            opciones: [
              { texto: 'Ayudo a los demás o repaso.', pista: '' },
              { texto: 'Hago ruido para presumir.', pista: 'El ruido molesta a la clase.' },
              { texto: 'Me voy sin avisar.', pista: 'El grupo sigue contando contigo.' }
            ], correcta: 0, explicacion: 'Si terminas antes, ayuda o repasa.' },
          { pictogram: '💬', texto: 'No estás de acuerdo con tu grupo. ¿Qué haces?',
            opciones: [
              { texto: 'Digo que mi idea es la mejor y ya está.', pista: 'Escuchar también cuenta.' },
              { texto: 'Me enfado y dejo el grupo.', pista: 'Se puede hablar con calma.' },
              { texto: 'Lo explico con calma y escucho.', pista: '' }
            ], correcta: 2, explicacion: 'En un grupo se habla con calma y se escucha.' },
          { pictogram: '🧩', texto: 'Un compañero no sabe hacer su parte. ¿Qué haces?',
            opciones: [
              { texto: 'Le ayudo y se lo explico.', pista: '' },
              { texto: 'Se lo hago yo todo.', pista: 'Así él no aprende.' },
              { texto: 'Me quejo al profesor.', pista: 'Primero se ayuda.' }
            ], correcta: 0, explicacion: 'En grupo se ayuda a quien no sabe.' },
          { pictogram: '⚽', texto: 'En el recreo quieren jugar a algo que no te gusta. ¿Qué haces?',
            opciones: [
              { texto: 'Me enfado y me voy solo.', pista: 'Se puede proponer otra cosa.' },
              { texto: 'Propongo otro juego o busco a alguien más.', pista: '' },
              { texto: 'Les quito el balón.', pista: 'Quitar las cosas no está bien.' }
            ], correcta: 1, explicacion: 'Si no te gusta un juego, propón otro.' },
          { pictogram: '🎲', texto: 'Pierdes en un juego. ¿Qué haces?',
            opciones: [
              { texto: 'Digo «¡buena partida!» y juego otra vez.', pista: '' },
              { texto: 'Tiro el tablero al suelo.', pista: 'Perder no es malo.' },
              { texto: 'No vuelvo a jugar.', pista: 'Se puede jugar otra vez.' }
            ], correcta: 0, explicacion: 'Perder es parte del juego.' },
          { pictogram: '🧍', texto: 'Un compañero está solo en el recreo. ¿Qué haces?',
            opciones: [
              { texto: 'Me río de él.', pista: 'Eso hace daño.' },
              { texto: 'Finjo que no lo veo.', pista: 'Una invitación ayuda mucho.' },
              { texto: 'Le invito a jugar.', pista: '' }
            ], correcta: 2, explicacion: 'Invitar a jugar a quien está solo es buena idea.' },
          { pictogram: '💺', texto: 'Alguien te quita tu sitio. ¿Qué haces?',
            opciones: [
              { texto: 'Se lo digo con calma.', pista: '' },
              { texto: 'Le empujo.', pista: 'Empujar no está bien.' },
              { texto: 'Me siento encima de él.', pista: 'Hablar es mejor.' }
            ], correcta: 0, explicacion: 'Si te quitan el sitio, dilo con calma.' },
          { pictogram: '🧹', texto: 'Tu grupo deja la mesa sucia. ¿Qué haces?',
            opciones: [
              { texto: 'Me voy y lo dejo todo.', pista: 'La mesa se limpia entre todos.' },
              { texto: 'Limpio yo solo sin decir nada.', pista: 'Mejor decirlo al grupo.' },
              { texto: 'Digo al grupo que hay que recoger.', pista: '' }
            ], correcta: 2, explicacion: 'La mesa se recoge entre todos.' }
        ]
      }
    ]
  },

  en: {
    porRonda: 6,
    subactividades: [
      {
        id: 'notas',
        pictogram: '🏆',
        nombre: 'Marks',
        detalle: 'What they are and what happens with each one.',
        transferencia: 'Next time you get a mark, you will know what it means and what you can do.',
        explicacion: {
          titulo: 'What are marks?',
          intro: 'Marks are numbers from 0 to 10. They say how you are doing in each subject.',
          filas: [
            { pictogram: '🔴', nombre: 'Fail', rango: '0, 1, 2, 3 and 4', significa: 'You are not at the minimum yet.', pasa: 'The subject is not passed. You can ask for help and try again.' },
            { pictogram: '🟠', nombre: 'Pass', rango: '5', significa: 'You are at the minimum.', pasa: 'You pass the subject.' },
            { pictogram: '🟡', nombre: 'Good', rango: '6', significa: 'You are a little above the minimum.', pasa: 'You pass the subject.' },
            { pictogram: '🟢', nombre: 'Very good', rango: '7 and 8', significa: 'You are doing quite well.', pasa: 'You pass with a good mark.' },
            { pictogram: '🔵', nombre: 'Excellent', rango: '9 and 10', significa: 'You are doing very well.', pasa: 'You pass with the highest mark.' }
          ],
          recordar: [
            'Marks go on the report card. Your family and your teachers see them.',
            'With a 5 or more, you pass. With less than 5, you have to retake the subject.',
            'The average of all your marks counts for moving up a year.',
            'A low mark is not a punishment: it is a sign to ask for help.',
            'A mark measures your work today, not your worth as a person.'
          ]
        },
        preguntas: [
          { pictogram: '7️⃣', texto: 'You get a 7 in an exam. What mark is it?',
            opciones: [
              { texto: 'Very good', pista: '' },
              { texto: 'Excellent', pista: 'Excellent is 9 and 10.' },
              { texto: 'Fail', pista: 'Fail goes from 0 to 4.' }
            ], correcta: 0, explicacion: '7 and 8 are very good.' },
          { pictogram: '9️⃣', texto: 'You get a 9 in language. What mark is it?',
            opciones: [
              { texto: 'Good', pista: 'Good is 6.' },
              { texto: 'Excellent', pista: '' },
              { texto: 'Pass', pista: 'Pass is 5.' }
            ], correcta: 1, explicacion: '9 and 10 are excellent.' },
          { pictogram: '3️⃣', texto: 'You get a 3 in maths. What mark is it?',
            opciones: [
              { texto: 'Very good', pista: 'Very good is 7 and 8.' },
              { texto: 'Pass', pista: 'Pass is 5.' },
              { texto: 'Fail', pista: '' }
            ], correcta: 2, explicacion: 'From 0 to 4 is a fail.' },
          { pictogram: '5️⃣', texto: 'You get a 5. What does it mean?',
            opciones: [
              { texto: 'You are at the minimum and you pass.', pista: '' },
              { texto: 'It is the highest mark.', pista: 'The highest mark is 10.' },
              { texto: 'It is a fail.', pista: 'With a 5 you already pass.' }
            ], correcta: 0, explicacion: '5 is a pass: you are at the minimum and you pass.' },
          { pictogram: '6️⃣', texto: 'You get a 6. What mark is it?',
            opciones: [
              { texto: 'Fail', pista: 'Fail goes from 0 to 4.' },
              { texto: 'Good', pista: '' },
              { texto: 'Excellent', pista: 'Excellent is 9 and 10.' }
            ], correcta: 1, explicacion: '6 is good.' },
          { pictogram: '🥇', texto: 'What is the highest mark?',
            opciones: [
              { texto: '5.', pista: '5 is the minimum to pass.' },
              { texto: '6.', pista: '6 is good.' },
              { texto: '10, which is excellent.', pista: '' }
            ], correcta: 2, explicacion: 'The highest mark is 10: excellent.' },
          { pictogram: '📋', texto: 'Your report card says 4 in science. What can you do?',
            opciones: [
              { texto: 'Ask for help and try again.', pista: '' },
              { texto: 'Do nothing.', pista: 'With help you can improve.' },
              { texto: 'Hide the report card.', pista: 'Telling someone is better than hiding it.' }
            ], correcta: 0, explicacion: 'With a 4, ask for help and try again.' },
          { pictogram: '8️⃣', texto: 'You get an 8. What mark is it?',
            opciones: [
              { texto: 'Pass', pista: 'Pass is 5.' },
              { texto: 'Very good', pista: '' },
              { texto: 'Fail', pista: 'Fail goes from 0 to 4.' }
            ], correcta: 1, explicacion: '7 and 8 are very good.' },
          { pictogram: '✅', texto: 'What mark do you need to pass a subject?',
            opciones: [
              { texto: 'Only a 10.', pista: '5 is already a pass.' },
              { texto: 'A 2.', pista: '2 is a fail.' },
              { texto: 'A 5 or more.', pista: '' }
            ], correcta: 2, explicacion: 'With a 5 or more you pass the subject.' },
          { pictogram: '2️⃣', texto: 'You get a 2. What does it mean?',
            opciones: [
              { texto: 'Fail: I am not at the minimum yet.', pista: '' },
              { texto: 'Excellent.', pista: 'Excellent is 9 and 10.' },
              { texto: 'Good.', pista: 'Good is 6.' }
            ], correcta: 0, explicacion: 'A 2 is a fail: you are not at the minimum yet.' },
          { pictogram: '📊', texto: 'What is the average mark for?',
            opciones: [
              { texto: 'To know if I am a good person.', pista: 'A mark measures your work, not your worth.' },
              { texto: 'To know how I am doing in the year.', pista: '' },
              { texto: 'To choose the break time.', pista: 'The average is about your subjects.' }
            ], correcta: 1, explicacion: 'The average mark says how you are doing in the year.' },
          { pictogram: '👨‍👩‍👧', texto: 'Who sees your marks?',
            opciones: [
              { texto: 'The whole internet.', pista: 'Marks are private.' },
              { texto: 'Nobody.', pista: 'Your family sees them on the report card.' },
              { texto: 'My family and my teachers, on the report card.', pista: '' }
            ], correcta: 2, explicacion: 'Your family and your teachers see your marks.' },
          { pictogram: '🤝', texto: 'A classmate gets a 4 and is sad. What do you say?',
            opciones: [
              { texto: '“It is fine. Let us ask for help and try again.”', pista: '' },
              { texto: '“You are stupid.”', pista: 'Mean words hurt.' },
              { texto: 'I laugh at him.', pista: 'That does not help anyone.' }
            ], correcta: 0, explicacion: 'A low mark is overcome with help and another try.' }
        ]
      },
      {
        id: 'notas-en',
        pictogram: '🔤',
        nombre: 'The grades in English',
        detalle: 'The letter grades used in the United States (A–F).',
        transferencia: 'If you get a report in English, you will know what the grade means and what happens with it.',
        explicacion: {
          titulo: 'How do you say a grade in English?',
          intro: 'In the United States grades are not numbers: they are letters, from A to F. Each letter is a range of points.',
          filas: [
            { pictogram: '🅰️', nombre: 'A', rango: '90 to 100', significa: 'You do excellent work.', pasa: 'You pass with the highest grade.' },
            { pictogram: '🅱️', nombre: 'B', rango: '80 to 89', significa: 'You do very good work.', pasa: 'You pass with a good grade.' },
            { pictogram: '🅲', nombre: 'C', rango: '70 to 79', significa: 'You do good work.', pasa: 'You pass.' },
            { pictogram: '🅳', nombre: 'D', rango: '60 to 69', significa: 'Just enough: you need to improve.', pasa: 'You pass, but barely. Ask for help to go up.' },
            { pictogram: '❌', nombre: 'F', rango: '0 to 59', significa: 'You are not at the minimum.', pasa: 'You do not pass: the subject stays pending.' }
          ],
          recordar: [
            'A is the best grade and F is the worst.',
            'In the United States an F is a fail; a D is a pass, but a low one.',
            'Each letter is a range of points: A = 90-100, B = 80-89, C = 70-79...',
            'Reports often show the letter with the percentage: "B+ (87%)".',
            'A low grade is not a punishment: it is a sign to ask for help.'
          ]
        },
        preguntas: [
          { pictogram: '🅰️', texto: 'In a report from the United States you see "A". What grade is it?',
            opciones: [
              { texto: 'The best one: excellent (from 90 to 100).', pista: '' },
              { texto: 'The worst one: fail (from 0 to 59).', pista: 'F is the worst grade.' },
              { texto: 'A middle grade: C (from 70 to 79).', pista: 'C is in the middle of the scale.' }
            ], correcta: 0, explicacion: 'A is the highest grade: it goes from 90 to 100.' },
          { pictogram: '📉', texto: 'Which letter is the worst grade?',
            opciones: [
              { texto: 'F.', pista: '' },
              { texto: 'A.', pista: 'A is the best grade.' },
              { texto: 'D.', pista: 'With a D you still pass.' }
            ], correcta: 0, explicacion: 'F is the worst grade: it goes from 0 to 59.' },
          { pictogram: '🎯', texto: 'Your report says "C (72%)". What grade is it?',
            opciones: [
              { texto: 'Good: you pass (from 70 to 79).', pista: '' },
              { texto: 'Excellent (from 90 to 100).', pista: '72 does not reach 90.' },
              { texto: 'Fail (from 0 to 59).', pista: '72 is above 59.' }
            ], correcta: 0, explicacion: '72 falls in C: from 70 to 79.' },
          { pictogram: '🅳', texto: 'You get a D. What happens?',
            opciones: [
              { texto: 'You pass, but barely: you need to improve.', pista: '' },
              { texto: 'You do not pass: the subject stays pending.', pista: 'With a D you do pass.' },
              { texto: 'You pass with the highest grade.', pista: 'The highest grade is A.' }
            ], correcta: 0, explicacion: 'With a D you pass, but barely: ask for help to go up.' },
          { pictogram: '🇺🇸', texto: 'Which grade is a fail in the United States?',
            opciones: [
              { texto: 'F.', pista: '' },
              { texto: 'D.', pista: 'With a D you pass.' },
              { texto: 'C.', pista: 'C is a pass.' }
            ], correcta: 0, explicacion: 'The fail is F: below 60.' },
          { pictogram: '🔢', texto: 'Which percentage is an A?',
            opciones: [
              { texto: 'From 90 to 100.', pista: '' },
              { texto: 'From 80 to 89.', pista: 'That is the range of B.' },
              { texto: 'From 60 to 69.', pista: 'That is the range of D.' }
            ], correcta: 0, explicacion: 'A goes from 90 to 100.' },
          { pictogram: '📄', texto: 'The report says "B+ (87%)". What is that?',
            opciones: [
              { texto: 'A B with extra: 87 points, very good.', pista: '' },
              { texto: 'A C.', pista: 'C goes from 70 to 79.' },
              { texto: 'A fail.', pista: '87 is 80 or more.' }
            ], correcta: 0, explicacion: 'B+ is a B with extra: 87 points, very good.' },
          { pictogram: '📊', texto: 'Your report says "88%". Which letter is it?',
            opciones: [
              { texto: 'A B (from 80 to 89).', pista: '' },
              { texto: 'An A (from 90 to 100).', pista: '88 does not reach 90.' },
              { texto: 'A D (from 60 to 69).', pista: '88 is above 69.' }
            ], correcta: 0, explicacion: '88 falls in B: from 80 to 89.' },
          { pictogram: '🗣️', texto: 'Your teacher says "you got an A!". What does it mean?',
            opciones: [
              { texto: 'You got the best grade.', pista: '' },
              { texto: 'You failed.', pista: 'An "an A" is not a fail.' },
              { texto: 'You just passed.', pista: 'That would be a D.' }
            ], correcta: 0, explicacion: '"You got an A" means you got the best grade.' },
          { pictogram: '🔁', texto: 'What happens with an F?',
            opciones: [
              { texto: 'The subject stays pending: you have to retake it.', pista: '' },
              { texto: 'You pass with a C.', pista: 'An F does not pass.' },
              { texto: 'Nothing happens.', pista: 'An F does have consequences.' }
            ], correcta: 0, explicacion: 'With an F the subject is not passed: it stays pending.' },
          { pictogram: '🤝', texto: 'A classmate gets an F. What do you say?',
            opciones: [
              { texto: '“Let us ask for help and try again.”', pista: '' },
              { texto: '“Well done, how great”.', pista: 'An F is not a good grade.' },
              { texto: 'I laugh at him.', pista: 'That does not help anyone.' }
            ], correcta: 0, explicacion: 'A low grade is overcome with help and another try.' },
          { pictogram: '🧭', texto: 'What is the letter scale useful for?',
            opciones: [
              { texto: 'To understand a report or an email in English.', pista: '' },
              { texto: 'To avoid opening the report card.', pista: 'Knowing it helps you understand it.' },
              { texto: 'To know the grade of each classmate.', pista: 'Grades are private.' }
            ], correcta: 0, explicacion: 'Knowing the scale lets you understand any report in English.' }
        ]
      },
      {
        id: 'deberes',
        pictogram: '📚',
        nombre: 'Homework',
        detalle: 'What it is, when to do it and what to do if I do not understand.',
        transferencia: 'This afternoon, when you have homework, you know how to start.',
        preguntas: [
          { pictogram: '📅', texto: 'The teacher sets homework for Friday. When do you do it?',
            opciones: [
              { texto: 'Before Friday, bit by bit.', pista: '' },
              { texto: 'On Friday night, in a hurry.', pista: 'It is done better calmly.' },
              { texto: 'I do not do it.', pista: 'Homework is for practising.' }
            ], correcta: 0, explicacion: 'Homework is done before the day it is due.' },
          { pictogram: '❓', texto: 'You do not understand a homework task. What do you do?',
            opciones: [
              { texto: 'I leave the page blank.', pista: 'A blank page teaches nothing.' },
              { texto: 'I ask the teacher or someone I trust.', pista: '' },
              { texto: 'I copy what someone else did without looking.', pista: 'Copying does not help you understand.' }
            ], correcta: 1, explicacion: 'If you do not understand homework, ask.' },
          { pictogram: '📓', texto: 'You forgot to write down the homework. What do you do?',
            opciones: [
              { texto: 'I say I did not write it down and I ask for it.', pista: '' },
              { texto: 'I wait and hope.', pista: 'Asking is safer.' },
              { texto: 'I say the teacher did not set any.', pista: 'Telling the truth is better.' }
            ], correcta: 0, explicacion: 'If you did not write the homework down, ask for it.' },
          { pictogram: '🎒', texto: 'You finish your homework. What do you do next?',
            opciones: [
              { texto: 'I leave it on the table.', pista: 'It can get lost that way.' },
              { texto: 'I put it in my bag for tomorrow.', pista: '' },
              { texto: 'I tear it up.', pista: 'You need it to hand it in.' }
            ], correcta: 1, explicacion: 'When you finish, put the homework in your bag.' },
          { pictogram: '💡', texto: 'What is homework for?',
            opciones: [
              { texto: 'To practise what I learned in class.', pista: '' },
              { texto: 'To take away my play time.', pista: 'Practising helps you learn.' },
              { texto: 'To punish me.', pista: 'Homework is practice, not a punishment.' }
            ], correcta: 0, explicacion: 'Homework is for practising what you learned.' },
          { pictogram: '😴', texto: 'You get home tired and there is homework. What do you do?',
            opciones: [
              { texto: 'I go to bed without doing it.', pista: 'A little rest helps.' },
              { texto: 'I do it angry and fast.', pista: 'Resting first is better.' },
              { texto: 'I rest a little and then do it.', pista: '' }
            ], correcta: 2, explicacion: 'Rest a little and then do the homework.' },
          { pictogram: '👀', texto: 'A classmate asks to copy your homework. What do you do?',
            opciones: [
              { texto: 'I give it to him to copy.', pista: 'Copying does not help him learn.' },
              { texto: 'I explain how to do it.', pista: '' },
              { texto: 'I get angry with him.', pista: 'Explaining is better than getting angry.' }
            ], correcta: 1, explicacion: 'Explaining how to do it is better than letting him copy.' },
          { pictogram: '⏳', texto: 'You cannot finish the homework in time. What do you do?',
            opciones: [
              { texto: 'I hand in what I have and explain why.', pista: '' },
              { texto: 'I hand in nothing.', pista: 'Handing in what you have is better.' },
              { texto: 'I say it was not set.', pista: 'The truth is simpler.' }
            ], correcta: 0, explicacion: 'Hand in what you have and explain why you did not finish.' },
          { pictogram: '✏️', texto: 'The teacher marks your homework and it is wrong. What do you do?',
            opciones: [
              { texto: 'I tear it up and do not look.', pista: 'Looking at the mistake helps you.' },
              { texto: 'I hide it in my bag.', pista: 'Hiding it does not fix it.' },
              { texto: 'I look at where I went wrong and do it again.', pista: '' }
            ], correcta: 2, explicacion: 'A mistake is looked at and done again.' }
        ]
      },
      {
        id: 'horario',
        pictogram: '🕘',
        nombre: 'Timetable and school bag',
        detalle: 'What class is next and what I have to take.',
        transferencia: 'Tomorrow, before leaving home, check your timetable and your bag.',
        preguntas: [
          { pictogram: '👟', texto: 'Tomorrow you have PE. What do you take?',
            opciones: [
              { texto: 'Sports clothes and trainers.', pista: '' },
              { texto: 'Only the language book.', pista: 'PE needs sports clothes.' },
              { texto: 'Nothing.', pista: 'Every class needs its own things.' }
            ], correcta: 0, explicacion: 'For PE you take sports clothes.' },
          { pictogram: '🕰️', texto: 'It is class time and the teacher is not there. What do you do?',
            opciones: [
              { texto: 'I walk around the classroom.', pista: 'The class waits calmly.' },
              { texto: 'I wait sitting down and calm.', pista: '' },
              { texto: 'I go out to the corridor to play.', pista: 'In class you wait for the teacher.' }
            ], correcta: 1, explicacion: 'If the teacher is not there, wait sitting down.' },
          { pictogram: '📆', texto: 'You do not know which class is next. What do you look at?',
            opciones: [
              { texto: 'The class timetable.', pista: '' },
              { texto: 'A classmate’s phone.', pista: 'The timetable is in the classroom.' },
              { texto: 'I guess.', pista: 'Looking at the timetable is safer.' }
            ], correcta: 0, explicacion: 'The timetable says which class is next.' },
          { pictogram: '📁', texto: 'Language class ends. What do you do with your notes?',
            opciones: [
              { texto: 'I leave them on the desk.', pista: 'They can get lost.' },
              { texto: 'I throw them in the bin.', pista: 'You need them to study.' },
              { texto: 'I put them in the language folder.', pista: '' }
            ], correcta: 2, explicacion: 'Every subject has its own folder.' },
          { pictogram: '🔔', texto: 'The break bell rings. What do you do?',
            opciones: [
              { texto: 'I run out.', pista: 'Running in the classroom is dangerous.' },
              { texto: 'I pack my things and go out calmly.', pista: '' },
              { texto: 'I stay at my desk without moving.', pista: 'Break is for resting.' }
            ], correcta: 1, explicacion: 'When the bell rings, pack and go out calmly.' },
          { pictogram: '🧮', texto: 'There is a maths exam tomorrow. What do you take?',
            opciones: [
              { texto: 'A pencil, an eraser and what they asked for.', pista: '' },
              { texto: 'Only my sandwich.', pista: 'An exam needs materials.' },
              { texto: 'An empty bag.', pista: 'You have to take the materials.' }
            ], correcta: 0, explicacion: 'For an exam you take the materials they ask for.' },
          { pictogram: '🖊️', texto: 'You left your pencil case at home. What do you do?',
            opciones: [
              { texto: 'I do not write all day.', pista: 'You can ask for materials.' },
              { texto: 'I say so and ask for a spare pencil.', pista: '' },
              { texto: 'I take someone else’s without asking.', pista: 'You have to ask first.' }
            ], correcta: 1, explicacion: 'If you are missing something, say so and ask for it.' },
          { pictogram: '🎵', texto: 'It is music and the teacher asks for an instrument. What do you do?',
            opciones: [
              { texto: 'I bring the instrument they asked for.', pista: '' },
              { texto: 'I bring the maths folder.', pista: 'Every class has its own materials.' },
              { texto: 'I bring nothing and explain.', pista: 'It is better to bring what they asked for.' }
            ], correcta: 0, explicacion: 'Every class needs the materials that are asked for.' }
        ]
      },
      {
        id: 'ayuda',
        pictogram: '🙋',
        nombre: 'When I do not understand',
        detalle: 'Asking for help in class without shame.',
        transferencia: 'Next time you do not understand something in class, raise your hand.',
        preguntas: [
          { pictogram: '✋', texto: 'The teacher is explaining and you do not understand. What do you do?',
            opciones: [
              { texto: 'I raise my hand and ask.', pista: '' },
              { texto: 'I stay quiet and leave it.', pista: 'Asking helps you understand.' },
              { texto: 'I talk to the classmate next to me.', pista: 'It is better to ask the teacher.' }
            ], correcta: 0, explicacion: 'If you do not understand, raise your hand and ask.' },
          { pictogram: '🔁', texto: 'You got lost while they were explaining. What do you do?',
            opciones: [
              { texto: 'I pretend I understood.', pista: 'Pretending does not help you.' },
              { texto: 'I ask them to explain it again.', pista: '' },
              { texto: 'I stop listening.', pista: 'You can ask again.' }
            ], correcta: 1, explicacion: 'You can ask them to explain it again.' },
          { pictogram: '😂', texto: 'A classmate laughs at your question. What do you do?',
            opciones: [
              { texto: 'I never ask again.', pista: 'You have the right to understand.' },
              { texto: 'I laugh too.', pista: 'That does not solve it.' },
              { texto: 'I keep asking: I have the right to understand.', pista: '' }
            ], correcta: 2, explicacion: 'You have the right to ask and to understand.' },
          { pictogram: '📝', texto: 'You cannot copy the board in time. What do you do?',
            opciones: [
              { texto: 'I ask a classmate to let me copy it.', pista: '' },
              { texto: 'I leave the notebook blank.', pista: 'Copying it later is better.' },
              { texto: 'I copy only half and stop.', pista: 'It is better to ask for all of it.' }
            ], correcta: 0, explicacion: 'If you cannot keep up, ask a classmate for the notes.' },
          { pictogram: '📖', texto: 'The exam is tomorrow and you do not know where to start. What do you do?',
            opciones: [
              { texto: 'I go to bed without looking at anything.', pista: 'A small plan helps.' },
              { texto: 'I ask for help and make a revision plan.', pista: '' },
              { texto: 'I start crying.', pista: 'Asking for help is more useful.' }
            ], correcta: 1, explicacion: 'Ask for help and revise bit by bit.' },
          { pictogram: '❌', texto: 'You get an exercise wrong. What do you do?',
            opciones: [
              { texto: 'I try again and look at where I went wrong.', pista: '' },
              { texto: 'I cross it out and do not look.', pista: 'Looking at the mistake teaches you.' },
              { texto: 'I say it is too hard and leave it.', pista: 'You can try again.' }
            ], correcta: 0, explicacion: 'A mistake is looked at and tried again.' },
          { pictogram: '🗣️', texto: 'The teacher corrects you in front of the class. What do you do?',
            opciones: [
              { texto: 'I get angry and stop talking.', pista: 'Listening helps you improve.' },
              { texto: 'I laugh at him.', pista: 'That is not how you learn.' },
              { texto: 'I listen and try again.', pista: '' }
            ], correcta: 2, explicacion: 'A correction is listened to and tried again.' },
          { pictogram: '🚻', texto: 'You need the toilet during class. What do you do?',
            opciones: [
              { texto: 'I go out without saying anything.', pista: 'You have to ask permission.' },
              { texto: 'I raise my hand and ask permission.', pista: '' },
              { texto: 'I hold it until break.', pista: 'If you cannot hold it, ask permission.' }
            ], correcta: 1, explicacion: 'In class you ask permission to leave.' }
        ]
      },
      {
        id: 'grupo',
        pictogram: '🤝',
        nombre: 'In a group and with classmates',
        detalle: 'Working together and behaving well at school.',
        transferencia: 'Next time you work in a group, remember to listen and to ask for your turn.',
        preguntas: [
          { pictogram: '🗣️', texto: 'You work in a group and one person does not let others speak. What do you do?',
            opciones: [
              { texto: 'I shout louder than him.', pista: 'Shouting does not fix anything.' },
              { texto: 'I ask for my turn calmly.', pista: '' },
              { texto: 'I stay quiet and do not take part.', pista: 'Your idea counts too.' }
            ], correcta: 1, explicacion: 'In a group you ask for your turn calmly.' },
          { pictogram: '🏁', texto: 'Your group finishes before the others. What do you do?',
            opciones: [
              { texto: 'I help the others or I review my work.', pista: '' },
              { texto: 'I make noise to show off.', pista: 'Noise disturbs the class.' },
              { texto: 'I leave without saying anything.', pista: 'The group still counts on you.' }
            ], correcta: 0, explicacion: 'If you finish first, help or review.' },
          { pictogram: '💬', texto: 'You do not agree with your group. What do you do?',
            opciones: [
              { texto: 'I say my idea is the best and that is it.', pista: 'Listening counts too.' },
              { texto: 'I get angry and leave the group.', pista: 'You can talk calmly.' },
              { texto: 'I explain it calmly and I listen.', pista: '' }
            ], correcta: 2, explicacion: 'In a group you talk calmly and you listen.' },
          { pictogram: '🧩', texto: 'A classmate does not know how to do his part. What do you do?',
            opciones: [
              { texto: 'I help him and explain it.', pista: '' },
              { texto: 'I do all of it myself.', pista: 'Then he does not learn.' },
              { texto: 'I complain to the teacher.', pista: 'Helping comes first.' }
            ], correcta: 0, explicacion: 'In a group you help someone who does not know.' },
          { pictogram: '⚽', texto: 'At break they want to play a game you do not like. What do you do?',
            opciones: [
              { texto: 'I get angry and go off alone.', pista: 'You can suggest something else.' },
              { texto: 'I suggest another game or find someone else.', pista: '' },
              { texto: 'I take the ball from them.', pista: 'Taking things is not right.' }
            ], correcta: 1, explicacion: 'If you do not like a game, suggest another one.' },
          { pictogram: '🎲', texto: 'You lose a game. What do you do?',
            opciones: [
              { texto: 'I say “good game!” and play again.', pista: '' },
              { texto: 'I throw the board on the floor.', pista: 'Losing is not bad.' },
              { texto: 'I never play again.', pista: 'You can play again.' }
            ], correcta: 0, explicacion: 'Losing is part of the game.' },
          { pictogram: '🧍', texto: 'A classmate is alone at break. What do you do?',
            opciones: [
              { texto: 'I laugh at him.', pista: 'That hurts.' },
              { texto: 'I pretend I do not see him.', pista: 'An invitation helps a lot.' },
              { texto: 'I invite him to play.', pista: '' }
            ], correcta: 2, explicacion: 'Inviting someone who is alone to play is a good idea.' },
          { pictogram: '💺', texto: 'Someone takes your seat. What do you do?',
            opciones: [
              { texto: 'I tell him calmly.', pista: '' },
              { texto: 'I push him.', pista: 'Pushing is not right.' },
              { texto: 'I sit on top of him.', pista: 'Talking is better.' }
            ], correcta: 0, explicacion: 'If someone takes your seat, say it calmly.' },
          { pictogram: '🧹', texto: 'Your group leaves the table dirty. What do you do?',
            opciones: [
              { texto: 'I leave everything and go.', pista: 'The table is cleaned by everyone.' },
              { texto: 'I clean it alone without saying anything.', pista: 'It is better to tell the group.' },
              { texto: 'I tell the group that we have to tidy up.', pista: '' }
            ], correcta: 2, explicacion: 'The table is tidied up by everyone.' }
        ]
      }
    ]
  }
};
