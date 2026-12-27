/* ============================================================
   Routime — Vocabulary by topic (language: bank of complex words
   in a single activity with a filter by block and by tier).
   Every word has its text in each language, side by side:
   { es: { word, definition, example }, en: { ... } }. A new language
   adds its own entry to every name, category and word.
   The English words are not always literal: a concept that only
   exists in Spain (IBI, IRPF, bizum) uses its closest general term.
   Each round has up to 8 words. No two words of a round may share
   the word or the meaning in any language: the test pairs them.
   ============================================================ */
(function () {
  'use strict';

  var DATA = {
    perRound: 8,
    blocks: [
      {
        id: "A",
        name: { es: "Vocabulario general adulto", en: "General adult vocabulary" },
        rounds: [
          {
            id: "A-dia-a-dia-1",
            category: { es: "día a día", en: "everyday life" },
            chunkIndex: 0,
            chunkCount: 4,
            tier: 1,
            words: [
              {
                es: { word: "asequible", definition: "Que se puede comprar o conseguir sin gastar mucho dinero.", example: "Este piso es asequible: cuesta menos que otros del barrio." },
                en: { word: "affordable", definition: "That you can buy or get without spending a lot of money.", example: "This flat is affordable: it costs less than others in the area." }
              },
              {
                es: { word: "rutinario", definition: "Que se repite siempre de la misma manera.", example: "Guardar la compra es una tarea rutinaria en casa." },
                en: { word: "routine", definition: "That is done the same way every time.", example: "Putting the shopping away is a routine task at home." }
              },
              {
                es: { word: "práctico", definition: "Que sirve para algo útil, sin complicaciones.", example: "Este bolso es práctico: cabe todo lo que necesito." },
                en: { word: "practical", definition: "That is useful and easy to use.", example: "This bag is practical: everything I need fits in it." }
              },
              {
                es: { word: "accesible", definition: "Que es fácil de usar o de llegar hasta él.", example: "La rampa hace que la entrada sea accesible en silla de ruedas." },
                en: { word: "accessible", definition: "That is easy to use or easy to get to.", example: "The ramp makes the entrance accessible for wheelchairs." }
              },
              {
                es: { word: "puntual", definition: "Que llega a la hora exacta, ni antes ni después.", example: "Fue puntual: llegó justo a las nueve." },
                en: { word: "punctual", definition: "That arrives at the right time, not early and not late.", example: "He was punctual: he arrived at exactly nine o'clock." }
              },
              {
                es: { word: "razonable", definition: "Que tiene sentido y no es exagerado.", example: "El precio del billete me pareció razonable." },
                en: { word: "reasonable", definition: "That makes sense and is not too much.", example: "The price of the ticket seemed reasonable to me." }
              },
              {
                es: { word: "suficiente", definition: "Que hay la cantidad justa que hace falta.", example: "Tenemos comida suficiente para toda la semana." },
                en: { word: "enough", definition: "As much as you need.", example: "We have enough food for the whole week." }
              },
              {
                es: { word: "previsible", definition: "Que se puede saber antes de que pase.", example: "La lluvia era previsible: lo dijo el tiempo esta mañana." },
                en: { word: "predictable", definition: "That you can know before it happens.", example: "The rain was predictable: the forecast said so this morning." }
              }
            ]
          },
          {
            id: "A-dia-a-dia-2",
            category: { es: "día a día", en: "everyday life" },
            chunkIndex: 1,
            chunkCount: 4,
            tier: 1,
            words: [
              {
                es: { word: "duradero", definition: "Que dura mucho tiempo sin romperse.", example: "Estos zapatos son duraderos: los uso desde hace tres años." },
                en: { word: "durable", definition: "That lasts a long time without breaking.", example: "These shoes are durable: I have worn them for three years." }
              },
              {
                es: { word: "sencillo", definition: "Que no tiene complicaciones, es fácil de entender.", example: "La receta es sencilla: solo tiene tres pasos." },
                en: { word: "simple", definition: "That is easy to do or to understand.", example: "The recipe is simple: it only has three steps." }
              },
              {
                es: { word: "habitual", definition: "Que pasa casi siempre, es lo normal.", example: "Tomar café por la mañana es habitual en mi casa." },
                en: { word: "usual", definition: "That happens almost always.", example: "Having coffee in the morning is usual in my house." }
              },
              {
                es: { word: "urgente", definition: "Que hay que hacerlo ya, no puede esperar.", example: "La llamada era urgente: había un problema en el trabajo." },
                en: { word: "urgent", definition: "That must be done now and cannot wait.", example: "The call was urgent: there was a problem at work." }
              },
              {
                es: { word: "provisional", definition: "Que dura poco tiempo, hasta que llegue algo definitivo.", example: "Vivimos en un piso provisional mientras arreglan el nuestro." },
                en: { word: "temporary", definition: "That lasts a short time, until something else comes.", example: "We live in a temporary flat while ours is being repaired." }
              },
              {
                es: { word: "voluntario", definition: "Que se hace porque uno quiere, no porque lo obliguen.", example: "Ayudar en el comedor social es un trabajo voluntario." },
                en: { word: "voluntary", definition: "That you do because you want to, not because you have to.", example: "Helping at the food bank is voluntary work." }
              },
              {
                es: { word: "gradual", definition: "Que pasa poco a poco, no de golpe.", example: "El cambio de horario fue gradual, un poco cada semana." },
                en: { word: "gradual", definition: "That happens little by little, not all at once.", example: "The change of timetable was gradual, a little each week." }
              },
              {
                es: { word: "notable", definition: "Que se nota mucho, es fácil de ver.", example: "Hizo una mejora notable en su forma de leer." },
                en: { word: "remarkable", definition: "That is so good or so big that people notice it.", example: "She made a remarkable improvement in her reading." }
              }
            ]
          },
          {
            id: "A-dia-a-dia-3",
            category: { es: "día a día", en: "everyday life" },
            chunkIndex: 2,
            chunkCount: 4,
            tier: 1,
            words: [
              {
                es: { word: "impecable", definition: "Que está perfecto, sin ningún fallo.", example: "Dejó la cocina impecable después de limpiar." },
                en: { word: "spotless", definition: "Perfectly clean.", example: "He left the kitchen spotless after cleaning it." }
              },
              {
                es: { word: "viable", definition: "Que se puede hacer de verdad, es posible.", example: "El plan es viable si empezamos esta semana." },
                en: { word: "feasible", definition: "That can really be done.", example: "The plan is feasible if we start this week." }
              },
              {
                es: { word: "cómodo", definition: "Que hace sentir bien, sin molestias.", example: "Este sillón es muy cómodo para ver la tele." },
                en: { word: "comfortable", definition: "That makes you feel good and does not hurt.", example: "This armchair is very comfortable for watching TV." }
              },
              {
                es: { word: "versátil", definition: "Que sirve para muchas cosas distintas.", example: "Esta herramienta es versátil: sirve para varios trabajos." },
                en: { word: "versatile", definition: "That is useful for many different things.", example: "This tool is versatile: you can use it for several jobs." }
              },
              {
                es: { word: "fiable", definition: "Que se puede confiar en ello, no falla.", example: "Este reloj es fiable: siempre da la hora bien." },
                en: { word: "reliable", definition: "That you can trust because it does not fail.", example: "This watch is reliable: it always shows the right time." }
              },
              {
                es: { word: "moderado", definition: "Que no es ni mucho ni poco, es equilibrado.", example: "Hizo un gasto moderado en el viaje." },
                en: { word: "moderate", definition: "Not too much and not too little.", example: "He spent a moderate amount of money on the trip." }
              },
              {
                es: { word: "flexible", definition: "Que se puede cambiar o adaptar con facilidad.", example: "Mi horario de trabajo es flexible, puedo elegirlo." },
                en: { word: "flexible", definition: "That can change easily.", example: "My working hours are flexible: I can choose them." }
              },
              {
                es: { word: "eventual", definition: "Que puede pasar, pero no es seguro.", example: "Hay un eventual cambio de planes si llueve." },
                en: { word: "possible", definition: "That may happen, but is not certain.", example: "There is a possible change of plans if it rains." }
              }
            ]
          },
          {
            id: "A-dia-a-dia-4",
            category: { es: "día a día", en: "everyday life" },
            chunkIndex: 3,
            chunkCount: 4,
            tier: 1,
            words: [
              {
                es: { word: "genuino", definition: "Que es de verdad, no es una copia.", example: "Ese cuadro es un genuino Picasso." },
                en: { word: "genuine", definition: "That is real, not a copy.", example: "That painting is a genuine Picasso." }
              }
            ]
          },
          {
            id: "A-personalidad-y-emociones-1",
            category: { es: "personalidad y emociones", en: "personality and emotions" },
            chunkIndex: 0,
            chunkCount: 4,
            tier: 2,
            words: [
              {
                es: { word: "optimista", definition: "Que ve el lado bueno de las cosas.", example: "Es optimista: cree que todo saldrá bien." },
                en: { word: "optimistic", definition: "Who sees the good side of things.", example: "He is optimistic: he thinks everything will go well." }
              },
              {
                es: { word: "pesimista", definition: "Que ve el lado malo de las cosas.", example: "Es pesimista: piensa que algo saldrá mal." },
                en: { word: "pessimistic", definition: "Who sees the bad side of things.", example: "He is pessimistic: he thinks something will go wrong." }
              },
              {
                es: { word: "generoso", definition: "Que le gusta compartir lo que tiene con los demás.", example: "Fue generoso: dio la mitad de su comida." },
                en: { word: "generous", definition: "Who likes sharing what they have with other people.", example: "She was generous: she gave away half of her food." }
              },
              {
                es: { word: "orgulloso", definition: "Que se siente muy contento por algo que ha hecho.", example: "Está orgulloso de haber aprobado el examen." },
                en: { word: "proud", definition: "Who feels very happy about something they have done.", example: "He is proud of passing the exam." }
              },
              {
                es: { word: "humilde", definition: "Que no presume de lo que tiene o hace.", example: "Es humilde: nunca habla de sus premios." },
                en: { word: "humble", definition: "Who does not show off about what they have or do.", example: "She is humble: she never talks about her prizes." }
              },
              {
                es: { word: "impulsivo", definition: "Que actúa rápido, sin pensar antes.", example: "Fue impulsivo: compró el coche sin mirar el precio." },
                en: { word: "impulsive", definition: "Who acts fast, without thinking first.", example: "He was impulsive: he bought the car without looking at the price." }
              },
              {
                es: { word: "prudente", definition: "Que piensa bien antes de actuar, para evitar problemas.", example: "Fue prudente: miró a los dos lados antes de cruzar." },
                en: { word: "sensible", definition: "Who thinks carefully before acting, to avoid problems.", example: "She was sensible: she looked both ways before crossing." }
              },
              {
                es: { word: "curioso", definition: "Que quiere saber cosas nuevas todo el rato.", example: "Es curioso: siempre pregunta cómo funcionan las cosas." },
                en: { word: "curious", definition: "Who always wants to know new things.", example: "He is curious: he always asks how things work." }
              }
            ]
          },
          {
            id: "A-personalidad-y-emociones-2",
            category: { es: "personalidad y emociones", en: "personality and emotions" },
            chunkIndex: 1,
            chunkCount: 4,
            tier: 2,
            words: [
              {
                es: { word: "resiliente", definition: "Que se recupera bien después de algo difícil.", example: "Fue resiliente: volvió a intentarlo después del fracaso." },
                en: { word: "resilient", definition: "Who recovers well after something difficult.", example: "She was resilient: she tried again after failing." }
              },
              {
                es: { word: "introvertido", definition: "Que prefiere estar solo o con poca gente.", example: "Es introvertido: le gusta quedarse en casa leyendo." },
                en: { word: "introverted", definition: "Who prefers to be alone or with few people.", example: "He is introverted: he likes staying at home and reading." }
              },
              {
                es: { word: "extrovertido", definition: "Que le gusta estar rodeado de gente y hablar.", example: "Es extrovertido: conoce a todo el mundo en la fiesta." },
                en: { word: "outgoing", definition: "Who likes being with people and talking to them.", example: "She is outgoing: she knows everyone at the party." }
              },
              {
                es: { word: "sensible", definition: "Que se emociona con facilidad.", example: "Es sensible: llora viendo películas tristes." },
                en: { word: "sensitive", definition: "Who feels emotions easily.", example: "He is sensitive: he cries when he watches sad films." }
              },
              {
                es: { word: "cauteloso", definition: "Que tiene cuidado para no equivocarse.", example: "Fue cauteloso: leyó el contrato dos veces antes de firmar." },
                en: { word: "cautious", definition: "Who takes care not to make a mistake.", example: "She was cautious: she read the contract twice before signing." }
              },
              {
                es: { word: "compasivo", definition: "Que siente pena por el dolor de otros y quiere ayudar.", example: "Fue compasivo: ayudó al señor que se había caído." },
                en: { word: "compassionate", definition: "Who feels sad when others suffer and wants to help.", example: "He was compassionate: he helped the man who had fallen." }
              },
              {
                es: { word: "rencoroso", definition: "Que no olvida ni perdona cuando le hacen daño.", example: "Es rencoroso: sigue enfadado por algo de hace un año." },
                en: { word: "resentful", definition: "Who stays angry for a long time and does not forgive.", example: "He is resentful: he is still angry about something from a year ago." }
              },
              {
                es: { word: "afable", definition: "Que trata bien a la gente, es amable al hablar.", example: "El vecino es afable: siempre saluda con una sonrisa." },
                en: { word: "friendly", definition: "Who is kind and pleasant when talking to people.", example: "The neighbour is friendly: he always says hello with a smile." }
              }
            ]
          },
          {
            id: "A-personalidad-y-emociones-3",
            category: { es: "personalidad y emociones", en: "personality and emotions" },
            chunkIndex: 2,
            chunkCount: 4,
            tier: 2,
            words: [
              {
                es: { word: "altruista", definition: "Que ayuda a los demás sin esperar nada a cambio.", example: "Fue altruista: donó dinero sin decírselo a nadie." },
                en: { word: "selfless", definition: "Who helps others and expects nothing back.", example: "She was selfless: she gave money and told no one." }
              },
              {
                es: { word: "desconfiado", definition: "Que no cree fácilmente en lo que dicen los demás.", example: "Es desconfiado: pregunta varias veces antes de creer algo." },
                en: { word: "distrustful", definition: "Who does not easily believe what others say.", example: "He is distrustful: he asks several times before he believes something." }
              },
              {
                es: { word: "entusiasta", definition: "Que muestra mucha ilusión y ganas por algo.", example: "Es entusiasta con el nuevo trabajo: llega feliz cada día." },
                en: { word: "enthusiastic", definition: "Who shows a lot of excitement about something.", example: "She is enthusiastic about her new job: she arrives happy every day." }
              },
              {
                es: { word: "obstinado", definition: "Que no cambia de idea aunque le digan que se equivoca.", example: "Fue obstinado: siguió con su plan aunque todos le avisaron." },
                en: { word: "stubborn", definition: "Who does not change their mind, even when they are wrong.", example: "He was stubborn: he kept to his plan although everyone warned him." }
              },
              {
                es: { word: "servicial", definition: "Que le gusta ayudar a los demás.", example: "Es servicial: siempre ayuda a cargar las bolsas." },
                en: { word: "helpful", definition: "Who likes to give others a hand.", example: "She is helpful: she always offers to carry the bags." }
              },
              {
                es: { word: "vulnerable", definition: "Que puede sufrir daño con facilidad, necesita protección.", example: "Las personas mayores son más vulnerables al frío." },
                en: { word: "vulnerable", definition: "Who can be hurt easily and needs protection.", example: "Older people are more vulnerable to the cold." }
              },
              {
                es: { word: "asertivo", definition: "Que dice lo que piensa con respeto, sin miedo.", example: "Fue asertivo: dijo que no le gustaba el plan sin enfadarse." },
                en: { word: "assertive", definition: "Who says what they think with respect and without fear.", example: "She was assertive: she said she did not like the plan, without getting angry." }
              },
              {
                es: { word: "melancólico", definition: "Que siente una tristeza suave, como añoranza.", example: "Se puso melancólico al ver fotos antiguas." },
                en: { word: "melancholy", definition: "Who feels a soft sadness, often about the past.", example: "He felt melancholy when he saw old photos." }
              }
            ]
          },
          {
            id: "A-personalidad-y-emociones-4",
            category: { es: "personalidad y emociones", en: "personality and emotions" },
            chunkIndex: 3,
            chunkCount: 4,
            tier: 2,
            words: [
              {
                es: { word: "jovial", definition: "Que está alegre y de buen humor casi siempre.", example: "La abuela es jovial: siempre está riendo y contando historias." },
                en: { word: "cheerful", definition: "Who is happy and in a good mood most of the time.", example: "Grandma is cheerful: she is always laughing and telling stories." }
              }
            ]
          },
          {
            id: "A-trabajo-y-sociedad-1",
            category: { es: "trabajo y sociedad", en: "work and society" },
            chunkIndex: 0,
            chunkCount: 4,
            tier: 3,
            words: [
              {
                es: { word: "jornada", definition: "El tiempo que se trabaja en un día.", example: "Su jornada laboral empieza a las ocho." },
                en: { word: "working day", definition: "The time a person works in one day.", example: "Her working day starts at eight o'clock." }
              },
              {
                es: { word: "contrato", definition: "Un papel que dice las condiciones de un trabajo o acuerdo.", example: "Firmó el contrato antes de empezar a trabajar." },
                en: { word: "contract", definition: "A paper with the conditions of a job or an agreement.", example: "He signed the contract before he started work." }
              },
              {
                es: { word: "sueldo", definition: "El dinero que se recibe por trabajar.", example: "Cobra el sueldo el último día del mes." },
                en: { word: "salary", definition: "The money you get for working.", example: "She gets her salary on the last day of the month." }
              },
              {
                es: { word: "presupuesto", definition: "El dinero que se puede gastar en algo, calculado antes.", example: "Hicimos un presupuesto para las vacaciones." },
                en: { word: "budget", definition: "The money you plan to spend on something.", example: "We made a budget for the holidays." }
              },
              {
                es: { word: "impuesto", definition: "Dinero que se paga al Estado por ley.", example: "Los impuestos sirven para pagar hospitales y colegios." },
                en: { word: "tax", definition: "Money that people pay to the State by law.", example: "Each tax helps to pay for hospitals and schools." }
              },
              {
                es: { word: "normativa", definition: "El conjunto de reglas que hay que cumplir.", example: "La normativa dice que hay que llevar casco en bici." },
                en: { word: "regulations", definition: "The set of rules that people must follow.", example: "The regulations say you must wear a helmet on a bike." }
              },
              {
                es: { word: "trámite", definition: "Un paso que hay que hacer para conseguir algo oficial.", example: "Pedir el DNI es un trámite en la comisaría." },
                en: { word: "paperwork", definition: "The forms and steps you need to get something official.", example: "You have to do some paperwork to get an identity card." }
              },
              {
                es: { word: "solicitud", definition: "Un papel donde se pide algo de forma oficial.", example: "Rellenó la solicitud para pedir la beca." },
                en: { word: "application", definition: "A form you use to ask for something officially.", example: "He filled in the application to ask for the grant." }
              }
            ]
          },
          {
            id: "A-trabajo-y-sociedad-2",
            category: { es: "trabajo y sociedad", en: "work and society" },
            chunkIndex: 1,
            chunkCount: 4,
            tier: 3,
            words: [
              {
                es: { word: "entidad", definition: "Una organización, como una empresa o una asociación.", example: "El banco es una entidad que guarda el dinero." },
                en: { word: "organisation", definition: "A group that works together, such as a company or an association.", example: "The bank is an organisation that looks after money." }
              },
              {
                es: { word: "colectivo", definition: "Un grupo de personas que comparten algo en común.", example: "Ayuda a un colectivo de personas mayores." },
                en: { word: "collective", definition: "A group of people who share something and act together.", example: "She helps a collective of older people." }
              },
              {
                es: { word: "inclusión", definition: "Hacer que todas las personas puedan participar, sin dejar a nadie fuera.", example: "La rampa mejora la inclusión de las personas en silla de ruedas." },
                en: { word: "inclusion", definition: "Making sure that everyone can take part and no one is left out.", example: "The ramp improves the inclusion of people in wheelchairs." }
              },
              {
                es: { word: "discriminación", definition: "Tratar peor a una persona por ser diferente.", example: "La ley prohíbe la discriminación por el origen de la persona." },
                en: { word: "discrimination", definition: "Treating a person worse because they are different.", example: "The law forbids discrimination because of where a person comes from." }
              },
              {
                es: { word: "autonomía", definition: "Poder hacer las cosas uno mismo, sin ayuda de otros.", example: "Cocinar solo le da más autonomía." },
                en: { word: "autonomy", definition: "Being able to do things by yourself.", example: "Cooking alone gives him more autonomy." }
              },
              {
                es: { word: "institución", definition: "Una organización grande, como el Ayuntamiento o un hospital.", example: "El Ayuntamiento es una institución del pueblo." },
                en: { word: "institution", definition: "A large and important body, such as a town council or a hospital.", example: "The town council is an institution of the town." }
              },
              {
                es: { word: "comunidad", definition: "Un grupo de personas que viven o comparten algo en el mismo lugar.", example: "Toda la comunidad ayudó a limpiar el parque." },
                en: { word: "community", definition: "A group of people who live in the same place or share something.", example: "The whole community helped to clean the park." }
              },
              {
                es: { word: "ciudadanía", definition: "El derecho y el deber de vivir como parte de un país.", example: "Votar es parte de la ciudadanía." },
                en: { word: "citizenship", definition: "The rights and duties you have as part of a country.", example: "Voting is part of citizenship." }
              }
            ]
          },
          {
            id: "A-trabajo-y-sociedad-3",
            category: { es: "trabajo y sociedad", en: "work and society" },
            chunkIndex: 2,
            chunkCount: 4,
            tier: 3,
            words: [
              {
                es: { word: "legislación", definition: "El conjunto de leyes de un país.", example: "La legislación protege los derechos de los trabajadores." },
                en: { word: "legislation", definition: "All the laws of a country.", example: "The legislation protects workers' rights." }
              },
              {
                es: { word: "convocatoria", definition: "Un aviso para que la gente vaya a un sitio o participe en algo.", example: "Salió la convocatoria para el nuevo curso." },
                en: { word: "call for applications", definition: "A notice that invites people to take part in something.", example: "The call for applications for the new course is out." }
              },
              {
                es: { word: "subvención", definition: "Dinero que da el Estado para ayudar a hacer algo.", example: "La asociación recibió una subvención para el taller." },
                en: { word: "subsidy", definition: "Money the State gives to help do something.", example: "The association received a subsidy for the workshop." }
              },
              {
                es: { word: "gestión", definition: "Organizar y llevar bien las tareas de algo.", example: "La gestión del dinero de la casa la hacen entre los dos." },
                en: { word: "management", definition: "Organising the tasks of something and doing them well.", example: "The two of them share the management of the money at home." }
              },
              {
                es: { word: "infraestructura", definition: "Las cosas construidas que hacen falta para vivir, como carreteras o el agua.", example: "El pueblo mejoró su infraestructura con una carretera nueva." },
                en: { word: "infrastructure", definition: "Things that are built because people need them, such as roads or water pipes.", example: "The village improved its infrastructure with a new road." }
              },
              {
                es: { word: "sostenible", definition: "Que se puede mantener en el tiempo sin dañar las cosas.", example: "Usar la bici es un transporte sostenible." },
                en: { word: "sustainable", definition: "That can go on for a long time without doing damage.", example: "Cycling is a sustainable way to travel." }
              },
              {
                es: { word: "colaborar", definition: "Ayudar entre varias personas para conseguir algo juntos.", example: "Todos colaboraron para organizar la fiesta." },
                en: { word: "collaborate", definition: "To work together with other people to get something done.", example: "Everyone collaborated to organise the party." }
              },
              {
                es: { word: "representante", definition: "La persona que habla en nombre de un grupo.", example: "El representante de los vecinos habló en la reunión." },
                en: { word: "representative", definition: "The person who speaks for a group.", example: "The neighbours' representative spoke at the meeting." }
              }
            ]
          },
          {
            id: "A-trabajo-y-sociedad-4",
            category: { es: "trabajo y sociedad", en: "work and society" },
            chunkIndex: 3,
            chunkCount: 4,
            tier: 3,
            words: [
              {
                es: { word: "transparencia", definition: "Hacer las cosas de forma clara, sin esconder nada.", example: "El club explicó con transparencia en qué gasta el dinero." },
                en: { word: "transparency", definition: "Doing things clearly, without hiding anything.", example: "The club explained with transparency how it spends its money." }
              }
            ]
          },
          {
            id: "A-ciencia-ideas-y-mundo-1",
            category: { es: "ciencia, ideas y mundo", en: "science, ideas and the world" },
            chunkIndex: 0,
            chunkCount: 4,
            tier: 4,
            words: [
              {
                es: { word: "hipótesis", definition: "Una idea que se piensa que puede ser verdad, pero aún no se sabe seguro.", example: "El científico hizo una hipótesis antes del experimento." },
                en: { word: "hypothesis", definition: "An idea that may be true, but nobody knows for sure yet.", example: "The scientist made a hypothesis before the experiment." }
              },
              {
                es: { word: "teoría", definition: "Una explicación de por qué pasan las cosas, basada en pruebas.", example: "La teoría explica por qué llueve." },
                en: { word: "theory", definition: "An explanation of why things happen, based on proof.", example: "The theory explains why it rains." }
              },
              {
                es: { word: "fenómeno", definition: "Algo que pasa en la naturaleza y se puede observar.", example: "El arcoíris es un fenómeno que pasa cuando llueve y hace sol." },
                en: { word: "phenomenon", definition: "Something that happens in nature and that you can see.", example: "A rainbow is a phenomenon that happens when there is rain and sun." }
              },
              {
                es: { word: "ecosistema", definition: "Todos los seres vivos y el lugar donde viven juntos.", example: "El bosque es un ecosistema con árboles, animales e insectos." },
                en: { word: "ecosystem", definition: "All the living things in a place and the place itself.", example: "The forest is an ecosystem with trees, animals and insects." }
              },
              {
                es: { word: "biodiversidad", definition: "La gran variedad de plantas y animales que hay en un lugar.", example: "La selva tiene mucha biodiversidad: miles de especies diferentes." },
                en: { word: "biodiversity", definition: "The great variety of plants and animals in a place.", example: "The jungle has a lot of biodiversity: thousands of different species." }
              },
              {
                es: { word: "clima", definition: "El tiempo que suele hacer en un lugar durante mucho tiempo.", example: "El clima de España es cálido en verano." },
                en: { word: "climate", definition: "The weather a place usually has over a long time.", example: "The climate in Spain is hot in summer." }
              },
              {
                es: { word: "tecnología", definition: "Las máquinas y herramientas que ayudan a hacer las cosas más fácil.", example: "El móvil es un ejemplo de tecnología." },
                en: { word: "technology", definition: "Machines and tools that make things easier.", example: "A mobile phone is an example of technology." }
              },
              {
                es: { word: "digital", definition: "Que funciona con ordenadores o pantallas, no en papel.", example: "Ahora muchos trámites se hacen de forma digital." },
                en: { word: "digital", definition: "That works with computers or screens, not on paper.", example: "Many forms are digital now." }
              }
            ]
          },
          {
            id: "A-ciencia-ideas-y-mundo-2",
            category: { es: "ciencia, ideas y mundo", en: "science, ideas and the world" },
            chunkIndex: 1,
            chunkCount: 4,
            tier: 4,
            words: [
              {
                es: { word: "innovador", definition: "Que trae algo nuevo que no existía antes.", example: "Ese invento es innovador: nadie lo había hecho antes." },
                en: { word: "innovative", definition: "That brings something new that did not exist before.", example: "That invention is innovative: no one had made it before." }
              },
              {
                es: { word: "globalización", definition: "Cuando países de todo el mundo están conectados y se parecen más.", example: "La globalización hace que se pueda comprar de otros países fácilmente." },
                en: { word: "globalisation", definition: "When countries all over the world are connected and become more alike.", example: "Globalisation makes it easy to buy things from other countries." }
              },
              {
                es: { word: "patrimonio", definition: "Todo lo importante de un lugar que viene del pasado, como monumentos o costumbres.", example: "La catedral es parte del patrimonio de la ciudad." },
                en: { word: "heritage", definition: "The important things a place keeps from the past, such as buildings or customs.", example: "The cathedral is part of the city's heritage." }
              },
              {
                es: { word: "civilización", definition: "Un grupo grande de personas que vive de forma organizada, con normas y cultura.", example: "Los romanos fueron una gran civilización." },
                en: { word: "civilisation", definition: "A large group of people who live in an organised way, with rules and culture.", example: "The Romans were a great civilisation." }
              },
              {
                es: { word: "filosofía", definition: "La forma de pensar sobre la vida y sus grandes preguntas.", example: "La filosofía intenta responder qué es la felicidad." },
                en: { word: "philosophy", definition: "A way of thinking about life and its big questions.", example: "Philosophy tries to answer what happiness is." }
              },
              {
                es: { word: "ética", definition: "Lo que se considera bueno o malo hacer.", example: "Por ética, un médico no debe mentir a su paciente." },
                en: { word: "ethics", definition: "Ideas about what is right and what is wrong.", example: "Because of medical ethics, a doctor must not lie to a patient." }
              },
              {
                es: { word: "empírico", definition: "Que se sabe porque se ha comprobado, no porque se imagina.", example: "El resultado es empírico: se comprobó varias veces en el laboratorio." },
                en: { word: "empirical", definition: "That is known because someone has tested it.", example: "The result is empirical: it was checked several times in the laboratory." }
              },
              {
                es: { word: "objetivo", definition: "Que se basa en hechos reales, no en lo que uno siente.", example: "El árbitro debe ser objetivo y no favorecer a ningún equipo." },
                en: { word: "objective", definition: "Based on facts, not on feelings.", example: "The referee must be objective and not favour any team." }
              }
            ]
          },
          {
            id: "A-ciencia-ideas-y-mundo-3",
            category: { es: "ciencia, ideas y mundo", en: "science, ideas and the world" },
            chunkIndex: 2,
            chunkCount: 4,
            tier: 4,
            words: [
              {
                es: { word: "subjetivo", definition: "Que depende de lo que piensa o siente cada persona.", example: "Que una película sea buena es algo subjetivo." },
                en: { word: "subjective", definition: "That depends on what each person thinks or feels.", example: "Whether a film is good is subjective." }
              },
              {
                es: { word: "abstracto", definition: "Que no se puede tocar ni ver, es una idea.", example: "La libertad es un concepto abstracto." },
                en: { word: "abstract", definition: "That is an idea: you cannot see it or touch it.", example: "Freedom is an abstract concept." }
              },
              {
                es: { word: "concreto", definition: "Que es claro y real, no una idea vaga.", example: "Dame un ejemplo concreto de lo que quieres decir." },
                en: { word: "specific", definition: "That is clear and exact, not general.", example: "Give me a specific example of what you mean." }
              },
              {
                es: { word: "paradoja", definition: "Algo que parece imposible o contradictorio, pero puede ser cierto.", example: "Es una paradoja: cuanto más rápido corres en la cinta, menos avanzas." },
                en: { word: "paradox", definition: "Something that seems impossible but can be true.", example: "It is a paradox: the more choices I have, the harder it is to choose." }
              },
              {
                es: { word: "analogía", definition: "Comparar dos cosas distintas porque se parecen en algo.", example: "Explicó el corazón con una analogía: es como una bomba de agua." },
                en: { word: "analogy", definition: "Comparing two different things because they are alike in some way.", example: "He explained the heart with an analogy: it is like a water pump." }
              },
              {
                es: { word: "hermético", definition: "Que está cerrado del todo, no deja pasar nada.", example: "El bote es hermético: no entra ni sale aire." },
                en: { word: "airtight", definition: "That is completely closed, so that no air gets in or out.", example: "The jar is airtight, so the biscuits stay fresh." }
              },
              {
                es: { word: "sofisticado", definition: "Que es complicado y avanzado, hecho con mucho cuidado.", example: "Ese aparato es sofisticado: tiene muchas funciones." },
                en: { word: "sophisticated", definition: "That is advanced and made with a lot of care.", example: "That device is sophisticated: it has many functions." }
              },
              {
                es: { word: "autóctono", definition: "Que es originario del lugar donde vive, no viene de fuera.", example: "El lince es un animal autóctono de España." },
                en: { word: "native", definition: "That comes from the place where it lives.", example: "The lynx is an animal native to Spain." }
              }
            ]
          },
          {
            id: "A-ciencia-ideas-y-mundo-4",
            category: { es: "ciencia, ideas y mundo", en: "science, ideas and the world" },
            chunkIndex: 3,
            chunkCount: 4,
            tier: 4,
            words: [
              {
                es: { word: "universal", definition: "Que vale o se entiende en todas partes, para todo el mundo.", example: "La música es un lenguaje universal." },
                en: { word: "universal", definition: "That everyone, everywhere, can use or understand.", example: "Music is a universal language." }
              }
            ]
          },
          {
            id: "A-el-cuerpo-y-la-salud-1",
            category: { es: "el cuerpo y la salud", en: "the body and health" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 1,
            words: [
              {
                es: { word: "síntoma", definition: "Una señal del cuerpo que avisa de que algo no va bien.", example: "La fiebre es un síntoma de que el cuerpo está luchando contra una infección." },
                en: { word: "symptom", definition: "A sign from your body that something is wrong.", example: "A fever can be a symptom of an infection." }
              },
              {
                es: { word: "remedio", definition: "Algo que se toma o se hace para curar o aliviar una dolencia.", example: "El médico le dio un remedio para el dolor de cabeza." },
                en: { word: "remedy", definition: "Something you take or do to feel better when you are ill.", example: "The doctor gave him a remedy for his headache." }
              },
              {
                es: { word: "receta", definition: "Un papel del médico que dice qué medicina tienes que tomar.", example: "Llevó la receta a la farmacia para comprar las pastillas." },
                en: { word: "prescription", definition: "A paper from the doctor that says which medicine you must take.", example: "She took the prescription to the chemist's to buy the tablets." }
              },
              {
                es: { word: "alergia", definition: "Reacción del cuerpo que molesta cuando toca o come algo.", example: "Tiene alergia a los frutos secos: le pica la piel." },
                en: { word: "allergy", definition: "A bad reaction of the body when it touches or eats something.", example: "He has an allergy to nuts: they make his skin itch." }
              },
              {
                es: { word: "cita", definition: "El día y la hora acordados para ir al médico o a otro sitio.", example: "Tengo cita con el dentista el jueves a las cinco." },
                en: { word: "appointment", definition: "The day and time agreed to see a doctor or another person.", example: "I have a dentist appointment on Thursday at five." }
              },
              {
                es: { word: "urgencias", definition: "La zona del hospital para los casos graves que no pueden esperar.", example: "Lo llevaron a urgencias porque se había hecho una herida muy grande." },
                en: { word: "emergency department", definition: "The part of the hospital for serious cases that cannot wait.", example: "They took him to the emergency department because he had a very big cut." }
              },
              {
                es: { word: "análisis", definition: "Una prueba médica para ver cómo está tu cuerpo.", example: "Le hicieron un análisis de sangre para ver si estaba enfermo." },
                en: { word: "medical test", definition: "A check to see how your body is.", example: "She had a medical test to find out if she was ill." }
              },
              {
                es: { word: "vacuna", definition: "Una inyección que protege al cuerpo de algunas enfermedades.", example: "Le pusieron la vacuna de la gripe en octubre." },
                en: { word: "vaccine", definition: "An injection that protects your body from some illnesses.", example: "He had the flu vaccine in October." }
              }
            ]
          },
          {
            id: "A-el-cuerpo-y-la-salud-2",
            category: { es: "el cuerpo y la salud", en: "the body and health" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 1,
            words: [
              {
                es: { word: "muleta", definition: "Un bastón que se apoya debajo del brazo para caminar cuando te duele una pierna.", example: "Andaba con muletas después de romperse un tobillo." },
                en: { word: "crutch", definition: "A long stick that helps you walk when your leg is hurt.", example: "She walked with a crutch on each side after breaking her ankle." }
              },
              {
                es: { word: "rehabilitación", definition: "Un conjunto de ejercicios para recuperar el cuerpo después de una lesión.", example: "Hace rehabilitación dos veces por semana para mover mejor el brazo." },
                en: { word: "rehabilitation", definition: "Exercises to help your body recover after an injury.", example: "He does rehabilitation twice a week to move his arm better." }
              }
            ]
          },
          {
            id: "A-el-dinero-y-las-compras-1",
            category: { es: "el dinero y las compras", en: "money and shopping" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "precio", definition: "El dinero que cuesta algo.", example: "El precio de esta camisa es de veinte euros." },
                en: { word: "price", definition: "The money that something costs.", example: "The price of this shirt is twenty euros." }
              },
              {
                es: { word: "descuento", definition: "Una cantidad de dinero que te quitan del precio.", example: "Con el descuento, la televisión costó la mitad." },
                en: { word: "discount", definition: "An amount of money taken off the price.", example: "With the discount, the television cost half as much." }
              },
              {
                es: { word: "factura", definition: "Un papel que dice cuánto tienes que pagar y por qué.", example: "Recibió la factura de la luz por correo electrónico." },
                en: { word: "bill", definition: "A paper that says how much you have to pay and why.", example: "She got the electricity bill by email." }
              },
              {
                es: { word: "recibo", definition: "Un papel pequeño que demuestra que has pagado algo.", example: "Guardó el recibo de la compra por si tiene que devolverla." },
                en: { word: "receipt", definition: "A small paper that shows you have paid for something.", example: "He kept the receipt in case he has to return what he bought." }
              },
              {
                es: { word: "deuda", definition: "Dinero que le debes a alguien y aún no has pagado.", example: "Tiene una deuda con el banco por el préstamo del coche." },
                en: { word: "debt", definition: "Money that you owe someone and have not paid yet.", example: "She has a debt with the bank for the car loan." }
              },
              {
                es: { word: "ahorro", definition: "Dinero que guardas en lugar de gastarlo, para usarlo más tarde.", example: "Cada mes aparta algo de dinero como ahorro." },
                en: { word: "savings", definition: "Money that you keep to use later.", example: "He puts some money into his savings every month." }
              },
              {
                es: { word: "préstamo", definition: "Dinero que te deja una entidad y que tienes que devolver después.", example: "Pidió un préstamo al banco para reformar la cocina." },
                en: { word: "loan", definition: "Money that a bank gives you and that you must pay back.", example: "She asked the bank for a loan to do up the kitchen." }
              },
              {
                es: { word: "cuota", definition: "Una cantidad de dinero que se paga cada cierto tiempo.", example: "Paga una cuota mensual al gimnasio para poder ir." },
                en: { word: "fee", definition: "An amount of money that you pay for a service, for example every month.", example: "He pays a monthly fee to go to the gym." }
              }
            ]
          },
          {
            id: "A-el-dinero-y-las-compras-2",
            category: { es: "el dinero y las compras", en: "money and shopping" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "cambio", definition: "Lo que te devuelven cuando pagas con dinero de más.", example: "Si pagas con un billete de veinte y cuesta doce, te dan ocho de cambio." },
                en: { word: "change", definition: "The money you get back when you pay with too much.", example: "If you pay for a twelve-euro item with a twenty-euro note, you get eight euros change." }
              },
              {
                es: { word: "garantía", definition: "La promesa de que algo se arregla o se cambia si se rompe en un tiempo.", example: "El móvil tiene dos años de garantía." },
                en: { word: "guarantee", definition: "A promise to repair or replace something if it breaks within a certain time.", example: "The phone has a two-year guarantee." }
              }
            ]
          },
          {
            id: "A-el-tiempo-y-el-calendario-1",
            category: { es: "el tiempo y el calendario", en: "time and the calendar" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "calendario", definition: "Una tabla con los días, semanas y meses del año.", example: "Mira el calendario para saber qué día es hoy." },
                en: { word: "calendar", definition: "A table with the days, weeks and months of the year.", example: "Look at the calendar to see what day it is today." }
              },
              {
                es: { word: "cita previa", definition: "El acuerdo de ir a un sitio un día y hora que se ha decidido antes.", example: "Pidió cita previa en el médico por internet." },
                en: { word: "booking", definition: "An agreement, made before, to go to a place on a certain day and time.", example: "She made a booking at the doctor's online." }
              },
              {
                es: { word: "plazo", definition: "El tiempo que tienes para hacer algo antes de que se acabe.", example: "El plazo para entregar el formulario termina el viernes." },
                en: { word: "deadline", definition: "The last moment when you can do something.", example: "The deadline for handing in the form is Friday." }
              },
              {
                es: { word: "retraso", definition: "Cuando algo pasa más tarde de la hora prevista.", example: "El tren llegó con veinte minutos de retraso." },
                en: { word: "delay", definition: "When something happens later than planned.", example: "The train arrived with a twenty-minute delay." }
              },
              {
                es: { word: "antelación", definition: "Tiempo de antes con el que preparas o avisas de algo.", example: "Hay que avisar con una semana de antelación para cambiar la cita." },
                en: { word: "advance notice", definition: "Telling someone about something some time before it happens.", example: "You must give a week's advance notice to change the appointment." }
              },
              {
                es: { word: "vencimiento", definition: "El día en que algo deja de ser válido o se tiene que pagar.", example: "La fecha de vencimiento del carné es en mayo." },
                en: { word: "expiry date", definition: "The day when something is no longer valid.", example: "The expiry date on my card is in May." }
              },
              {
                es: { word: "aniversario", definition: "El día del año en que se cumple otro año de un hecho importante.", example: "Celebraron el aniversario de bodas con una cena." },
                en: { word: "anniversary", definition: "The day each year when you remember something important that happened.", example: "They celebrated their wedding anniversary with a dinner." }
              },
              {
                es: { word: "turno", definition: "El momento que te toca a ti entre varias personas.", example: "Cuando sea tu turno, pasa a la consulta." },
                en: { word: "turn", definition: "The moment when it is your time to do something, among several people.", example: "When it is your turn, go into the doctor's room." }
              }
            ]
          },
          {
            id: "A-el-tiempo-y-el-calendario-2",
            category: { es: "el tiempo y el calendario", en: "time and the calendar" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "horario", definition: "La lista de las horas a las que se hace cada cosa.", example: "El horario del autobús está pegado en la parada." },
                en: { word: "timetable", definition: "A list of the times when things happen.", example: "The bus timetable is at the stop." }
              },
              {
                es: { word: "frecuencia", definition: "Las veces que algo pasa en un periodo de tiempo.", example: "La frecuencia del tren es cada quince minutos." },
                en: { word: "frequency", definition: "How often something happens.", example: "The frequency of the train is one every fifteen minutes." }
              }
            ]
          },
          {
            id: "A-los-viajes-y-los-lugares-1",
            category: { es: "los viajes y los lugares", en: "travel and places" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "itinerario", definition: "El camino que se sigue para llegar de un sitio a otro.", example: "El itinerario del viaje pasa por tres ciudades." },
                en: { word: "route", definition: "The way you follow to get from one place to another.", example: "The route of the trip goes through three cities." }
              },
              {
                es: { word: "destino", definition: "El sitio al que quieres llegar.", example: "El destino del avión es Barcelona." },
                en: { word: "destination", definition: "The place you want to get to.", example: "The plane's destination is Barcelona." }
              },
              {
                es: { word: "equipaje", definition: "Las maletas y bolsas que llevas cuando viajas.", example: "Facturó el equipaje antes de subir al avión." },
                en: { word: "luggage", definition: "The suitcases and bags you take when you travel.", example: "He checked in his luggage before getting on the plane." }
              },
              {
                es: { word: "alojamiento", definition: "El sitio donde te quedas a dormir cuando estás de viaje.", example: "Reservó el alojamiento en un hotel cerca de la playa." },
                en: { word: "accommodation", definition: "The place where you sleep when you travel.", example: "She booked accommodation in a hotel near the beach." }
              },
              {
                es: { word: "documentación", definition: "Los papeles oficiales que necesitas para un viaje, como el DNI o el pasaporte.", example: "Lleva la documentación en la maleta de mano para enseñarla al subir al avión." },
                en: { word: "travel documents", definition: "The official papers you need for a trip, such as a passport.", example: "Keep your travel documents in your hand luggage to show them at the airport." }
              },
              {
                es: { word: "trayecto", definition: "El camino entre un sitio y otro.", example: "El trayecto de casa al trabajo dura media hora." },
                en: { word: "journey", definition: "Going from one place to another.", example: "The journey from home to work takes half an hour." }
              },
              {
                es: { word: "turista", definition: "Una persona que visita un lugar por diversión, no para vivir allí.", example: "En verano la ciudad se llena de turistas." },
                en: { word: "tourist", definition: "A person who visits a place for fun, not to live there.", example: "A tourist asked me the way to the museum." }
              },
              {
                es: { word: "transbordo", definition: "Bajar de un transporte y subir a otro para seguir el viaje.", example: "Hacemos transbordo en Madrid para coger el tren a Sevilla." },
                en: { word: "connection", definition: "Getting off one train, bus or plane and getting on another to go on with your trip.", example: "We have a connection in Madrid to catch the train to Seville." }
              }
            ]
          },
          {
            id: "A-los-viajes-y-los-lugares-2",
            category: { es: "los viajes y los lugares", en: "travel and places" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "andén", definition: "La zona alargada y elevada desde donde se sube al tren.", example: "El tren espera en el andén número tres." },
                en: { word: "platform", definition: "The raised area where you get on the train.", example: "The train is waiting at platform number three." }
              },
              {
                es: { word: "frontera", definition: "La línea que separa un país de otro.", example: "Pasaron la frontera entre España y Francia por la tarde." },
                en: { word: "border", definition: "The line that separates two countries.", example: "They crossed the border between Spain and France in the afternoon." }
              }
            ]
          },
          {
            id: "A-la-tecnologia-y-la-comunicacion-1",
            category: { es: "la tecnología y la comunicación", en: "technology and communication" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "contraseña", definition: "Una palabra secreta que se usa para entrar en una cuenta o aparato.", example: "Cambió la contraseña del banco después de leer sobre seguridad." },
                en: { word: "password", definition: "A secret word you use to get into an account or a device.", example: "He changed his bank password after reading about safety." }
              },
              {
                es: { word: "wifi", definition: "La señal sin cables que permite conectarse a internet.", example: "Pidió la clave del wifi del bar para navegar con el móvil." },
                en: { word: "wifi", definition: "The signal that connects you to the internet without cables.", example: "She asked for the wifi code in the café to use her phone." }
              },
              {
                es: { word: "descarga", definition: "Pasar un archivo de internet a tu aparato para usarlo sin conexión.", example: "Hizo la descarga de la aplicación en su móvil." },
                en: { word: "download", definition: "Moving a file from the internet to your device.", example: "The download of the app took two minutes." }
              },
              {
                es: { word: "pantalla", definition: "La superficie del ordenador o del móvil donde se ven las imágenes.", example: "Se le rompió la pantalla del móvil y necesita arreglarla." },
                en: { word: "screen", definition: "The part of a computer or phone where you see pictures and words.", example: "The screen of his phone broke and he needs to have it repaired." }
              },
              {
                es: { word: "notificación", definition: "Un aviso que aparece en la pantalla para decirte algo.", example: "Le llegó una notificación del banco por un cargo en la cuenta." },
                en: { word: "notification", definition: "A message that appears on your phone to tell you something.", example: "She got a notification from the bank about a payment." }
              },
              {
                es: { word: "videollamada", definition: "Una llamada donde te ves y te oyes por una pantalla.", example: "Hicieron una videollamada con la familia que vive lejos." },
                en: { word: "video call", definition: "A call where you can see and hear each other.", example: "They had a video call with their family who live far away." }
              },
              {
                es: { word: "adjuntar", definition: "Poner un archivo junto a un mensaje para que la otra persona lo reciba.", example: "Adjuntó la foto del documento al correo electrónico." },
                en: { word: "attach", definition: "To add a file to a message so that the other person gets it.", example: "Remember to attach the photo of the document to the email." }
              },
              {
                es: { word: "borrador", definition: "Un mensaje que aún no has enviado y que guardas para terminar luego.", example: "Guardo el correo en borradores para repasarlo antes de enviarlo." },
                en: { word: "draft", definition: "A message you have not sent yet and keep to finish later.", example: "I save the email as a draft to check it before I send it." }
              }
            ]
          },
          {
            id: "A-la-tecnologia-y-la-comunicacion-2",
            category: { es: "la tecnología y la comunicación", en: "technology and communication" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "red social", definition: "Una página de internet donde la gente comparte cosas y se relaciona.", example: "Sube fotos de sus paseos a una red social." },
                en: { word: "social network", definition: "A website or app where people share things and talk to each other.", example: "He puts photos of his walks on a social network." }
              },
              {
                es: { word: "navegar", definition: "Buscar y ver cosas en internet.", example: "Navegó por internet buscando horarios de autobús." },
                en: { word: "browse", definition: "To look for things and see them on the internet.", example: "She likes to browse the internet to find bus times." }
              }
            ]
          },
          {
            id: "A-los-derechos-y-la-convivencia-1",
            category: { es: "los derechos y la convivencia", en: "rights and living together" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "derecho", definition: "Algo que la ley dice que toda persona puede tener o hacer.", example: "El derecho a votar es de todas las personas mayores de edad." },
                en: { word: "right", definition: "Something the law says every person can have or do.", example: "Every adult has the right to vote." }
              },
              {
                es: { word: "deber", definition: "Algo que tienes que hacer por ley o por compromiso.", example: "Es un deber pagar los impuestos al Estado." },
                en: { word: "duty", definition: "Something you must do because of the law or a promise.", example: "Paying taxes is a duty." }
              },
              {
                es: { word: "igualdad", definition: "Tratar a todas las personas de la misma manera, sin favoritismos.", example: "La igualdad entre hombres y mujeres es un principio básico." },
                en: { word: "equality", definition: "Treating all people in the same fair way.", example: "Equality between men and women is a basic principle." }
              },
              {
                es: { word: "respeto", definition: "Tratar a los demás con educación, sin ofender ni molestar.", example: "Habló con respeto aunque no estaba de acuerdo." },
                en: { word: "respect", definition: "Treating others politely, without hurting or bothering them.", example: "He spoke with respect although he did not agree." }
              },
              {
                es: { word: "conflicto", definition: "Una pelea o desacuerdo entre personas o grupos.", example: "Intentaron resolver el conflicto hablando en lugar de gritar." },
                en: { word: "conflict", definition: "A fight or disagreement between people or groups.", example: "They tried to solve the conflict by talking and not shouting." }
              },
              {
                es: { word: "mediador", definition: "Una persona que ayuda a que dos partes se entiendan.", example: "Un mediador habló con los vecinos para llegar a un acuerdo." },
                en: { word: "mediator", definition: "A person who helps two sides to understand each other.", example: "A mediator talked to the neighbours to reach an agreement." }
              },
              {
                es: { word: "denuncia", definition: "Un aviso oficial que se hace a la policía cuando pasa algo ilegal.", example: "Puso una denuncia porque le habían robado la bicicleta." },
                en: { word: "police report", definition: "An official statement to the police when something illegal happens.", example: "She made a police report because someone had stolen her bicycle." }
              },
              {
                es: { word: "testigo", definition: "Una persona que vio pasar algo y puede contarlo.", example: "La testigo contó a la policía lo que había visto." },
                en: { word: "witness", definition: "A person who saw something happen and can tell others about it.", example: "The witness told the police what she had seen." }
              }
            ]
          },
          {
            id: "A-los-derechos-y-la-convivencia-2",
            category: { es: "los derechos y la convivencia", en: "rights and living together" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "consentimiento", definition: "Decir que sí de forma clara a algo que afecta a tu cuerpo o a tus cosas.", example: "El médico pidió su consentimiento antes de operarla." },
                en: { word: "consent", definition: "Saying yes clearly to something that affects your body or your things.", example: "The doctor asked for her consent before the operation." }
              },
              {
                es: { word: "intimidad", definition: "La parte privada de tu vida que solo compartes si quieres.", example: "Respetó su intimidad y no abrió sus cartas." },
                en: { word: "privacy", definition: "The part of your life that you share only if you want to.", example: "He respected her privacy and did not open her letters." }
              }
            ]
          },
          {
            id: "A-pensar-y-aprender-1",
            category: { es: "pensar y aprender", en: "thinking and learning" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "aprender", definition: "Conseguir un conocimiento o habilidad nuevos con práctica.", example: "Aprendió a montar en bicicleta con su hermano mayor." },
                en: { word: "learn", definition: "To get new knowledge or a new skill with practice.", example: "I want to learn to ride a bicycle with my older brother." }
              },
              {
                es: { word: "enseñar", definition: "Mostrar a alguien algo para que lo entienda o lo sepa hacer.", example: "La profesora enseña a leer a los niños con cuentos." },
                en: { word: "teach", definition: "To show someone something so that they understand it or can do it.", example: "Teachers use stories to teach children to read." }
              },
              {
                es: { word: "recordar", definition: "Tener algo en la memoria, ser capaz de decirlo otra vez.", example: "No recuerda dónde dejó las llaves esta mañana." },
                en: { word: "remember", definition: "To keep something in your mind and be able to say it again.", example: "He does not remember where he left the keys this morning." }
              },
              {
                es: { word: "olvidar", definition: "Dejar de tener algo en la memoria, no ser capaz de recordarlo.", example: "Olvidé comprar el pan al salir del trabajo." },
                en: { word: "forget", definition: "To stop having something in your mind.", example: "I often forget to buy bread after work." }
              },
              {
                es: { word: "entender", definition: "Comprender el sentido de algo, saber qué quiere decir.", example: "No entendió las instrucciones del electrodoméstico." },
                en: { word: "understand", definition: "To know what something means.", example: "She did not understand the instructions for the machine." }
              },
              {
                es: { word: "reflexionar", definition: "Pensar despacio sobre algo para sacar conclusiones.", example: "Se sentó a reflexionar antes de tomar la decisión." },
                en: { word: "reflect", definition: "To think slowly about something before you decide.", example: "He sat down to reflect before making the decision." }
              },
              {
                es: { word: "dudar", definition: "No estar seguro de algo, pensar que puede ser de varias formas.", example: "Dudo entre ir al cine o quedarme en casa." },
                en: { word: "doubt", definition: "To not be sure about something.", example: "I doubt that it will rain today." }
              },
              {
                es: { word: "imaginar", definition: "Pensar algo que no ha pasado o que no existe, como una historia.", example: "Le gusta imaginar cómo sería vivir en otra ciudad." },
                en: { word: "imagine", definition: "To think of something that has not happened or does not exist.", example: "She likes to imagine what it would be like to live in another city." }
              }
            ]
          },
          {
            id: "A-pensar-y-aprender-2",
            category: { es: "pensar y aprender", en: "thinking and learning" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "observar", definition: "Mirar algo con atención para entenderlo mejor.", example: "Observó las nubes un rato antes de decir que iba a llover." },
                en: { word: "observe", definition: "To look at something carefully to understand it better.", example: "He likes to observe the clouds to see if it will rain." }
              },
              {
                es: { word: "comparar", definition: "Mirar dos cosas juntas para ver en qué se parecen y en qué se diferencian.", example: "Comparó los precios de dos tiendas antes de comprar." },
                en: { word: "compare", definition: "To look at two things together to see how they are alike and how they are different.", example: "You should compare the prices in two shops before you buy." }
              }
            ]
          },
          {
            id: "A-acciones-del-dia-a-dia-avanzado-1",
            category: { es: "acciones del día a día (avanzado)", en: "everyday actions (advanced)" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "encargarse", definition: "Hacerse cargo de algo, ocuparse de que se haga bien.", example: "Ella se encarga de pedir la cita del médico." },
                en: { word: "take care of", definition: "To make sure that something gets done well.", example: "I can take care of making the doctor's appointment." }
              },
              {
                es: { word: "enterarse", definition: "Llegar a saber algo que pasaba, conocer la noticia.", example: "Se enteró del cambio de hora por la radio." },
                en: { word: "find out", definition: "To get to know something that you did not know.", example: "I did not find out about the change of time until I heard the radio." }
              },
              {
                es: { word: "atreverse", definition: "Ser capaz de hacer algo que da miedo o vergüenza.", example: "Se atrevió a hablar en público por primera vez." },
                en: { word: "dare", definition: "To be brave enough to do something that scares you.", example: "Did you dare to speak in public for the first time?" }
              },
              {
                es: { word: "quejarse", definition: "Decir que algo no te gusta o que te molesta.", example: "Se quejó del ruido de la obra de al lado." },
                en: { word: "complain", definition: "To say that you do not like something or that it bothers you.", example: "They complain about the noise from the building works next door." }
              },
              {
                es: { word: "arrepentirse", definition: "Sentir que ojalá no hubieras hecho algo.", example: "Se arrepintió de no haber ido a la cita del médico." },
                en: { word: "regret", definition: "To feel sorry about something you did or did not do.", example: "I regret missing the doctor's appointment." }
              },
              {
                es: { word: "esforzarse", definition: "Poner mucho empeño en algo para que salga bien.", example: "Se esforzó mucho y aprobó el examen a la primera." },
                en: { word: "make an effort", definition: "To try very hard to do something well.", example: "If you make an effort, you can pass the exam." }
              },
              {
                es: { word: "fijarse", definition: "Poner atención en algo que se ve o se oye.", example: "No se fijó en el cartel y se pasó la parada." },
                en: { word: "pay attention", definition: "To look or listen carefully.", example: "Pay attention to the sign, or you will miss your stop." }
              },
              {
                es: { word: "asumir", definition: "Aceptar una responsabilidad o una consecuencia.", example: "Asumió las consecuencias de llegar tarde al trabajo." },
                en: { word: "accept responsibility", definition: "To say that something depends on you, even when it goes wrong.", example: "I accept responsibility for arriving late to work." }
              }
            ]
          },
          {
            id: "A-acciones-del-dia-a-dia-avanzado-2",
            category: { es: "acciones del día a día (avanzado)", en: "everyday actions (advanced)" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "someterse", definition: "Hacerse una prueba médica o un tratamiento que te han indicado.", example: "Se sometió a una revisión médica el mes pasado." },
                en: { word: "undergo", definition: "To have a medical test or treatment that a doctor told you to have.", example: "She had to undergo a medical check last month." }
              },
              {
                es: { word: "beneficiarse", definition: "Recibir algo bueno que te ayuda o te mejora.", example: "Se benefició de una ayuda del Gobierno para pagar el alquiler." },
                en: { word: "benefit from", definition: "To get something good that helps you.", example: "Many people benefit from government help to pay the rent." }
              }
            ]
          }
        ]
      },
      {
        id: "B",
        name: { es: "Vida adulta autónoma", en: "Autonomous adult life" },
        rounds: [
          {
            id: "B-vida-cotidiana-y-apoyos",
            category: { es: "vida cotidiana y apoyos", en: "daily life and support" },
            chunkIndex: 0,
            chunkCount: 1,
            tier: 2,
            words: [
              {
                es: { word: "derecho", definition: "Algo que toda persona puede pedir o hacer porque la ley lo reconoce.", example: "Tienes derecho a que te escuchen y a que te traten con respeto." },
                en: { word: "right", definition: "Something every person can ask for or do because the law says so.", example: "You have the right to be heard and to be treated with respect." }
              },
              {
                es: { word: "intimidad", definition: "Lo privado de cada persona: su cuerpo, sus cosas y sus mensajes.", example: "No abras mis mensajes sin permiso: respeta mi intimidad." },
                en: { word: "privacy", definition: "What belongs only to you: your body, your things and your messages.", example: "Do not open my messages without asking: respect my privacy." }
              },
              {
                es: { word: "asociación de vecinos", definition: "Un grupo de personas del barrio que se unen para cuidar los asuntos comunes.", example: "La asociación de vecinos organiza la fiesta del barrio cada año." },
                en: { word: "neighbourhood association", definition: "A group of people from the same area who look after things they share.", example: "The neighbourhood association organises the street party every year." }
              },
              {
                es: { word: "servicio de atención", definition: "Un lugar al que se llama para preguntar o pedir una ayuda concreta.", example: "Llamé al servicio de atención al cliente para resolver su duda." },
                en: { word: "customer service", definition: "A place you call to ask a question or get help with something you bought.", example: "I called customer service to ask about my order." }
              },
              {
                es: { word: "cita previa", definition: "El acuerdo de ir a un sitio un día y hora que se ha decidido antes.", example: "Pidió cita previa en el médico por internet." },
                en: { word: "appointment", definition: "An agreement to go to a place on a certain day and time.", example: "He made an appointment with the doctor online." }
              },
              {
                es: { word: "queja", definition: "Lo que dices cuando algo no te ha gustado o no se ha hecho bien.", example: "Puso una queja porque la factura vino con un cargo que no esperaba." },
                en: { word: "complaint", definition: "What you say when you did not like something or it was not done well.", example: "She made a complaint because there was a charge on the bill that she did not expect." }
              },
              {
                es: { word: "presupuesto", definition: "Una lista previa de lo que cuesta algo antes de hacerlo.", example: "Hicimos un presupuesto para las vacaciones." },
                en: { word: "budget", definition: "A list of what something will cost, made before you do it.", example: "We made a budget for the holidays." }
              },
              {
                es: { word: "recibo", definition: "Un papel que demuestra que has pagado algo.", example: "Guarda el recibo por si luego tienes que reclamar." },
                en: { word: "receipt", definition: "A paper that shows you have paid for something.", example: "Keep the receipt in case you have to go back to the shop." }
              }
            ]
          },
          {
            id: "B-derechos-y-autodefensa",
            category: { es: "derechos y autodefensa", en: "rights and speaking up for yourself" },
            chunkIndex: 0,
            chunkCount: 1,
            tier: 3,
            words: [
              {
                es: { word: "derechos humanos", definition: "Las cosas básicas que todas las personas tienen solo por ser personas.", example: "La libertad y el respeto son derechos humanos." },
                en: { word: "human rights", definition: "The basic things all people have, just because they are people.", example: "Freedom and respect are human rights." }
              },
              {
                es: { word: "dignidad", definition: "El valor que tiene cada persona solo por ser persona, y que debe respetarse.", example: "Le trataron con dignidad en todo momento." },
                en: { word: "dignity", definition: "The value every person has, just because they are a person.", example: "They treated him with dignity at all times." }
              },
              {
                es: { word: "defensor", definition: "Una persona que habla en tu nombre o te ayuda a defender tus derechos.", example: "La defensora del pueblo escucha los problemas de los ciudadanos." },
                en: { word: "advocate", definition: "A person who speaks for you or helps you defend your rights.", example: "An advocate went with her to the meeting to support her." }
              },
              {
                es: { word: "abogado", definition: "La persona que te aconseja y te defiende ante la ley.", example: "Habló con su abogado antes de firmar el contrato." },
                en: { word: "lawyer", definition: "A person whose job is to advise you about the law and defend you.", example: "He talked to his lawyer before signing the contract." }
              },
              {
                es: { word: "queja", definition: "Decir de forma oficial que algo no está bien o que no te han tratado bien.", example: "Puso una queja en el hospital por la mala atención recibida." },
                en: { word: "complaint", definition: "Saying officially that something is wrong or that you were treated badly.", example: "She made a complaint at the hospital because they treated her badly." }
              },
              {
                es: { word: "reclamación", definition: "Pedir por escrito que se solucione algo que no se hizo bien.", example: "Envió una reclamación a la empresa porque le cobraron de más." },
                en: { word: "claim", definition: "Asking in writing for something that was done wrong to be put right.", example: "He sent a claim to the company because they charged him too much." }
              }
            ]
          },
          {
            id: "B-salud-citas-y-consentimiento",
            category: { es: "salud, citas y consentimiento", en: "health, appointments and consent" },
            chunkIndex: 0,
            chunkCount: 1,
            tier: 3,
            words: [
              {
                es: { word: "consentimiento informado", definition: "Cuando el médico te explica un tratamiento y tú aceptas hacerlo.", example: "Firmó el consentimiento informado antes de la operación." },
                en: { word: "informed consent", definition: "When the doctor explains a treatment and you agree to have it.", example: "She signed the informed consent form before the operation." }
              },
              {
                es: { word: "diagnóstico", definition: "Lo que dice el médico sobre qué enfermedad tienes.", example: "El diagnóstico fue diabetes: tiene que cuidar el azúcar." },
                en: { word: "diagnosis", definition: "What the doctor says about which illness you have.", example: "The diagnosis was diabetes: he has to watch his sugar." }
              },
              {
                es: { word: "tratamiento", definition: "Lo que hace el médico o lo que tomas para curarte o estar mejor.", example: "El tratamiento son pastillas cada día durante un mes." },
                en: { word: "treatment", definition: "What you do or take to get better when you are ill.", example: "The treatment is one tablet a day for a month." }
              },
              {
                es: { word: "efecto secundario", definition: "Una molestia que causa una medicina y que no es lo principal que cura.", example: "Esta pastilla me da sueño como efecto secundario." },
                en: { word: "side effect", definition: "A problem that a medicine causes besides the good it does.", example: "This tablet makes me sleepy: it is a side effect." }
              },
              {
                es: { word: "anestesia", definition: "Una medicina que te duerme una parte del cuerpo para no sentir dolor.", example: "Le pusieron anestesia antes de sacarle la muela." },
                en: { word: "anaesthetic", definition: "A medicine that stops you feeling pain during an operation.", example: "They gave her an anaesthetic before taking out her tooth." }
              },
              {
                es: { word: "hospital", definition: "Un edificio grande donde atienden a personas enfermas o heridas.", example: "Estuvo en el hospital tres días tras la operación." },
                en: { word: "hospital", definition: "A big building where ill or injured people are looked after.", example: "He was in hospital for three days after the operation." }
              },
              {
                es: { word: "ambulancia", definition: "Un vehículo que lleva a personas enfermas o heridas al hospital.", example: "La ambulancia llegó en cinco minutos." },
                en: { word: "ambulance", definition: "A vehicle that takes ill or injured people to be treated.", example: "The ambulance arrived in five minutes." }
              },
              {
                es: { word: "historial médico", definition: "El papel donde se guardan todas las enfermedades y visitas al médico.", example: "El médico miró su historial médico antes de recetarle." },
                en: { word: "medical history", definition: "The record of all your illnesses and visits to the doctor.", example: "The doctor looked at his medical history before giving him medicine." }
              }
            ]
          },
          {
            id: "B-servicios-sociales-y-ayudas-1",
            category: { es: "servicios sociales y ayudas", en: "social services and benefits" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "servicios sociales", definition: "El conjunto de ayudas que da el Estado a las personas que lo necesitan.", example: "Pidió ayuda a servicios sociales para pagar el alquiler." },
                en: { word: "social services", definition: "The help the State gives to people who need it.", example: "She asked social services for help to pay the rent." }
              },
              {
                es: { word: "dependencia", definition: "Cuando una persona necesita ayuda para hacer las tareas de la vida diaria.", example: "Le reconocieron la dependencia tras la valoración." },
                en: { word: "care needs", definition: "The help a person needs to do everyday tasks.", example: "A social worker visited him to find out about his care needs." }
              },
              {
                es: { word: "ayuda a domicilio", definition: "Una persona que va a tu casa a ayudarte con las tareas de cada día.", example: "Recibe ayuda a domicilio para limpiar y cocinar." },
                en: { word: "home help", definition: "A person who comes to your home to help you with everyday tasks.", example: "Her home help cleans and cooks with her." }
              },
              {
                es: { word: "teleasistencia", definition: "Un servicio con un botón para pedir ayuda en casa si te pasa algo.", example: "Pulsa el botón de teleasistencia si se cae en casa." },
                en: { word: "personal alarm", definition: "A button you press at home to ask for help if something happens to you.", example: "He presses his personal alarm if he falls at home." }
              },
              {
                es: { word: "prestación", definition: "Una ayuda económica o un servicio que da el Estado a quien lo necesita.", example: "Cobra una prestación por hijo a cargo." },
                en: { word: "benefit", definition: "Money or a service the State gives to people who need it.", example: "She gets a benefit because she has a child." }
              },
              {
                es: { word: "solicitar", definition: "Pedir algo por escrito de forma oficial.", example: "Solicitó la beca en el Ayuntamiento." },
                en: { word: "apply for", definition: "To ask for something officially, in writing.", example: "You can apply for the grant at the town hall." }
              },
              {
                es: { word: "valoración", definition: "Cuando un profesional evalúa tu situación para ver qué ayuda necesitas.", example: "Tras la valoración, le dieron el grado de dependencia." },
                en: { word: "assessment", definition: "When a professional looks at your situation to see what help you need.", example: "After the assessment, they told him what support he will get." }
              },
              {
                es: { word: "subsidio", definition: "Una ayuda económica que da el Estado a quien cumple unas condiciones.", example: "Cobra un subsidio de desempleo mientras busca trabajo." },
                en: { word: "allowance", definition: "Money paid regularly to people who meet certain conditions.", example: "He gets an allowance while he looks for a job." }
              }
            ]
          },
          {
            id: "B-servicios-sociales-y-ayudas-2",
            category: { es: "servicios sociales y ayudas", en: "social services and benefits" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "baremo", definition: "Una lista de puntos que se usa para decidir cuánto ayuda recibe una persona.", example: "Según el baremo, le corresponden tres horas de ayuda." },
                en: { word: "points scale", definition: "A list of points used to decide how much help a person gets.", example: "According to the points scale, she gets three hours of help." }
              }
            ]
          },
          {
            id: "B-seguridad-y-emergencias-1",
            category: { es: "seguridad y emergencias", en: "safety and emergencies" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "emergencia", definition: "Una situación grave que necesita ayuda rápida.", example: "Llama al 112 si tienes una emergencia." },
                en: { word: "emergency", definition: "A serious situation that needs quick help.", example: "Call 112 if there is an emergency." }
              },
              {
                es: { word: "112", definition: "El número de teléfono al que se llama en Europa para pedir ayuda urgente.", example: "Llama al 112 si ves un fuego o un accidente." },
                en: { word: "112", definition: "The phone number you call in Europe to ask for urgent help.", example: "Call 112 if you see a fire or an accident." }
              },
              {
                es: { word: "policía", definition: "Las personas que velan por la seguridad y la ley en un lugar.", example: "Llamó a la policía cuando oyó un ruido extraño." },
                en: { word: "police", definition: "The people who keep a place safe and make sure the law is followed.", example: "She called the police when she heard a strange noise." }
              },
              {
                es: { word: "bombero", definition: "La persona que apaga fuegos y rescata a personas en accidentes.", example: "Los bomberos sacaron al gato del árbol." },
                en: { word: "firefighter", definition: "A person who puts out fires and rescues people.", example: "The firefighter got the cat down from the tree." }
              },
              {
                es: { word: "accidente", definition: "Algo malo que pasa sin querer y causa daño.", example: "Tuvo un accidente de coche en la carretera." },
                en: { word: "accident", definition: "Something bad that happens without anyone wanting it and causes harm.", example: "He had a car accident on the road." }
              },
              {
                es: { word: "peligro", definition: "Algo que puede hacerte daño.", example: "El cartel avisa del peligro de caída de piedras." },
                en: { word: "danger", definition: "Something that can hurt you.", example: "The sign warns of the danger of falling rocks." }
              },
              {
                es: { word: "primeros auxilios", definition: "La ayuda que se le da a alguien herido antes de que llegue el médico.", example: "Le hizo los primeros auxilios hasta que vino la ambulancia." },
                en: { word: "first aid", definition: "The help you give an injured person before the doctor arrives.", example: "She gave him first aid until the ambulance came." }
              },
              {
                es: { word: "robo", definition: "Cuando alguien se lleva tus cosas sin permiso.", example: "Puso una denuncia por el robo del bolso." },
                en: { word: "theft", definition: "When someone takes your things without permission.", example: "He went to the police about the theft of his bag." }
              }
            ]
          },
          {
            id: "B-seguridad-y-emergencias-2",
            category: { es: "seguridad y emergencias", en: "safety and emergencies" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "alarma", definition: "Un aviso fuerte que suena para avisar de un peligro.", example: "La alarma del coche sonó al abrir la puerta." },
                en: { word: "alarm", definition: "A loud sound that warns you of danger.", example: "The car alarm went off when he opened the door." }
              },
              {
                es: { word: "evacuar", definition: "Salir rápido de un lugar porque hay un peligro.", example: "Tuvieron que evacuar el edificio por el fuego." },
                en: { word: "evacuate", definition: "To leave a place quickly because there is danger.", example: "They had to evacuate the building because of the fire." }
              }
            ]
          },
          {
            id: "B-dinero-y-fraudes-1",
            category: { es: "dinero y fraudes", en: "money and fraud" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "banco", definition: "Una entidad donde se guarda dinero y se hacen trámites de dinero.", example: "Va al banco una vez al mes a ingresar la paga." },
                en: { word: "bank", definition: "A company that keeps your money and helps you manage it.", example: "He goes to the bank once a month to pay in his money." }
              },
              {
                es: { word: "cuenta bancaria", definition: "Un sitio en el banco donde se guarda tu dinero.", example: "Cobra la pensión en su cuenta bancaria." },
                en: { word: "bank account", definition: "Your own place in the bank, where your money is kept.", example: "Her pension goes into her bank account." }
              },
              {
                es: { word: "cajero", definition: "Una máquina del banco que da o recibe dinero.", example: "Sacó dinero del cajero con su tarjeta." },
                en: { word: "cash machine", definition: "A machine that gives you money from your account.", example: "He took money out of the cash machine with his card." }
              },
              {
                es: { word: "tarjeta", definition: "Una pieza de plástico con tu nombre que sirve para pagar sin dinero en mano.", example: "Pagó con la tarjeta en el supermercado." },
                en: { word: "bank card", definition: "A piece of plastic with your name that you use to pay.", example: "She paid with her bank card at the supermarket." }
              },
              {
                es: { word: "transferencia", definition: "Pasar dinero de una cuenta a otra.", example: "Hizo una transferencia al hijo para pagar el alquiler." },
                en: { word: "transfer", definition: "Moving money from one account to another.", example: "He made a transfer to his son to pay the rent." }
              },
              {
                es: { word: "estafa", definition: "Engañar a alguien para quedarse con su dinero.", example: "Le estafaron por internet con un premio falso." },
                en: { word: "scam", definition: "A trick to take someone's money.", example: "The prize on the internet was a scam." }
              },
              {
                es: { word: "fraude", definition: "Engañar a otra persona o a una empresa para conseguir un beneficio.", example: "Lo condenaron por fraude fiscal: no declaró todo su dinero." },
                en: { word: "fraud", definition: "Lying to a person or a company to get money or an advantage.", example: "He was found guilty of fraud: he hid part of his money so as not to pay tax." }
              },
              {
                es: { word: "phishing", definition: "Un engaño por internet que intenta sacarte datos o dinero.", example: "No abrió el mensaje: era un intento de phishing." },
                en: { word: "phishing", definition: "A fake message on the internet that tries to get your data or your passwords.", example: "She did not open the message: it was phishing." }
              }
            ]
          },
          {
            id: "B-dinero-y-fraudes-2",
            category: { es: "dinero y fraudes", en: "money and fraud" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "robo de identidad", definition: "Cuando alguien usa tus datos personales para hacerse pasar por ti.", example: "Sufrió un robo de identidad: pidieron un préstamo con su nombre." },
                en: { word: "identity theft", definition: "When someone uses your personal data to pretend to be you.", example: "He was a victim of identity theft: someone asked for a loan in his name." }
              }
            ]
          },
          {
            id: "B-trabajo-con-apoyo-1",
            category: { es: "trabajo con apoyo", en: "work with support" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "currículum", definition: "Un papel con tu experiencia y tus estudios para buscar trabajo.", example: "Llevó su currículum a la entrevista." },
                en: { word: "CV", definition: "A paper with your experience and studies that you use to look for a job.", example: "He took his CV to the interview." }
              },
              {
                es: { word: "entrevista de trabajo", definition: "Una reunión en la que una empresa decide si te da un trabajo.", example: "Tiene una entrevista de trabajo el jueves." },
                en: { word: "job interview", definition: "A meeting where a company decides if it will give you a job.", example: "She has a job interview on Thursday." }
              },
              {
                es: { word: "contrato de trabajo", definition: "Un papel firmado que dice las condiciones de un trabajo.", example: "Firmó el contrato de trabajo antes de empezar." },
                en: { word: "employment contract", definition: "A signed paper with the conditions of a job.", example: "He signed the employment contract before he started." }
              },
              {
                es: { word: "jornada laboral", definition: "Las horas que trabajas cada día.", example: "Su jornada laboral es de ocho horas, de nueve a cinco." },
                en: { word: "working hours", definition: "The time you spend at work each day.", example: "Her working hours are from nine to five." }
              },
              {
                es: { word: "preparador laboral", definition: "Una persona que enseña y acompaña a alguien en su trabajo.", example: "El preparador laboral le enseña cómo usar la caja registradora." },
                en: { word: "job coach", definition: "A person who teaches and supports someone at work.", example: "The job coach shows him how to use the till." }
              },
              {
                es: { word: "empleo con apoyo", definition: "Un trabajo normal en el que una persona recibe ayuda para hacerlo bien.", example: "Trabaja en una biblioteca con un empleo con apoyo." },
                en: { word: "supported employment", definition: "An ordinary job where a person gets help to do it well.", example: "She works in a library through supported employment." }
              },
              {
                es: { word: "taller ocupacional", definition: "Un sitio donde se aprende un oficio y se hacen tareas adaptadas.", example: "Va al taller ocupacional tres días a la semana." },
                en: { word: "occupational workshop", definition: "A place where people learn a trade and do adapted tasks.", example: "He goes to the occupational workshop three days a week." }
              },
              {
                es: { word: "jubilación", definition: "El tiempo de la vida en que una persona deja de trabajar por edad.", example: "Con la jubilación cobra una pensión cada mes." },
                en: { word: "retirement", definition: "The time of life when a person stops working because of their age.", example: "In her retirement she has more time to travel." }
              }
            ]
          },
          {
            id: "B-trabajo-con-apoyo-2",
            category: { es: "trabajo con apoyo", en: "work with support" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "pensión", definition: "El dinero que cobra cada mes una persona jubilada o que no puede trabajar.", example: "Cobra una pensión desde que se jubiló." },
                en: { word: "pension", definition: "The money a retired person, or a person who cannot work, gets every month.", example: "He has had a pension since he retired." }
              },
              {
                es: { word: "sindicato", definition: "Una asociación que defiende los derechos de los trabajadores.", example: "Se apuntó al sindicato para tener asesoramiento legal." },
                en: { word: "trade union", definition: "An association that defends workers' rights.", example: "She joined the trade union to get legal advice." }
              }
            ]
          },
          {
            id: "B-emociones-avanzadas-y-relaciones-1",
            category: { es: "emociones avanzadas y relaciones", en: "advanced emotions and relationships" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "límite", definition: "Una línea que marca hasta dónde puedes llegar con alguien.", example: "Es sano poner límites en las relaciones." },
                en: { word: "boundary", definition: "A line that shows how far other people can go with you.", example: "It is healthy to set a boundary when something bothers you." }
              },
              {
                es: { word: "espacio personal", definition: "La distancia que necesitas con otra persona para sentirte cómodo.", example: "Respeta su espacio personal: no le gusta que le abracen." },
                en: { word: "personal space", definition: "The distance you need from another person to feel comfortable.", example: "Respect his personal space: he does not like hugs." }
              },
              {
                es: { word: "confianza", definition: "Creer en alguien porque sabes que no te va a fallar.", example: "Tiene confianza en su amiga: sabe que guarda sus secretos." },
                en: { word: "trust", definition: "Believing in someone because you know they will not let you down.", example: "She has trust in her friend: she knows he keeps her secrets." }
              },
              {
                es: { word: "autoestima", definition: "La buena opinión que tienes de ti mismo.", example: "Tras el curso mejoró su autoestima y se siente más seguro." },
                en: { word: "self-esteem", definition: "The good opinion you have of yourself.", example: "After the course his self-esteem improved and he feels more confident." }
              },
              {
                es: { word: "bienestar", definition: "Sentirse bien por dentro, con calma y salud.", example: "Medita cada día para cuidar su bienestar." },
                en: { word: "wellbeing", definition: "Feeling good inside, calm and healthy.", example: "She meditates every day to look after her wellbeing." }
              },
              {
                es: { word: "duelo", definition: "La tristeza que se siente cuando muere alguien cercano.", example: "Tras la muerte de su madre, hizo un duelo con ayuda." },
                en: { word: "grief", definition: "The sadness you feel when someone close to you dies.", example: "After his mother died, he got help to live with his grief." }
              },
              {
                es: { word: "abuso", definition: "Cuando alguien hace daño a otra persona de forma repetida.", example: "Pidió ayuda por el abuso que sufría en casa." },
                en: { word: "abuse", definition: "When someone hurts another person again and again.", example: "She asked for help because of the abuse she suffered at home." }
              },
              {
                es: { word: "maltrato", definition: "Tratar mal a otra persona, con insultos, golpes o desprecio.", example: "Llamó al teléfono contra el maltrato para pedir ayuda." },
                en: { word: "mistreatment", definition: "Treating someone badly, with insults, blows or contempt.", example: "He called the helpline to report mistreatment." }
              }
            ]
          },
          {
            id: "B-emociones-avanzadas-y-relaciones-2",
            category: { es: "emociones avanzadas y relaciones", en: "advanced emotions and relationships" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "aislamiento", definition: "Estar solo y sin contacto con otras personas durante mucho tiempo.", example: "Tras la mudanza sintió un gran aislamiento." },
                en: { word: "isolation", definition: "Being alone and without contact with others for a long time.", example: "After moving house she felt great isolation." }
              },
              {
                es: { word: "apoyo emocional", definition: "La ayuda que das a alguien para que se sienta mejor cuando está mal.", example: "Su amiga le dio apoyo emocional tras la operación." },
                en: { word: "emotional support", definition: "The help you give someone to feel better when they are sad or worried.", example: "Her friend gave her emotional support after the operation." }
              }
            ]
          },
          {
            id: "B-contratos-y-firmas-1",
            category: { es: "contratos y firmas", en: "contracts and signatures" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "contrato de alquiler", definition: "Un papel firmado por el dueño y el inquilino con las condiciones para vivir en una casa de alquiler.", example: "Firmó el contrato de alquiler por un año." },
                en: { word: "rental agreement", definition: "A paper signed by the owner and the tenant with the conditions for living in a home.", example: "He signed the rental agreement for one year." }
              },
              {
                es: { word: "firmar", definition: "Poner tu firma en un papel para decir que estás de acuerdo con lo que dice.", example: "Tuvo que firmar el contrato antes de empezar el trabajo." },
                en: { word: "sign", definition: "To write your name on a paper to say that you agree with it.", example: "You have to sign the contract before you start work." }
              },
              {
                es: { word: "firma", definition: "El nombre que escribes de tu puño y letra para decir que aceptas un papel.", example: "Puso su firma al final de la carta." },
                en: { word: "signature", definition: "Your name, written by hand in your own way.", example: "She put her signature at the end of the letter." }
              },
              {
                es: { word: "cláusula", definition: "Cada uno de los puntos o reglas que aparecen en un contrato.", example: "Leyó cada cláusula del contrato antes de firmar." },
                en: { word: "clause", definition: "Each of the points or rules in a contract.", example: "He read every clause of the contract before signing." }
              },
              {
                es: { word: "letra pequeña", definition: "Las partes de un contrato que están escritas con letra muy chica y son difíciles de leer.", example: "Preguntó al abogado qué decía la letra pequeña del seguro." },
                en: { word: "small print", definition: "The parts of a contract written in very small letters that are hard to read.", example: "She asked the lawyer what the small print of the insurance said." }
              },
              {
                es: { word: "condiciones generales", definition: "Las reglas que pone una empresa para usar su servicio o comprar su producto.", example: "Aceptó las condiciones generales antes de abrir la cuenta." },
                en: { word: "terms and conditions", definition: "The rules a company sets for using its service or buying its product.", example: "He accepted the terms and conditions before opening the account." }
              },
              {
                es: { word: "plazo de pago", definition: "Los días que tienes para pagar una factura antes de que cobre recargo.", example: "El plazo de pago de la factura termina el día 10." },
                en: { word: "payment period", definition: "The days you have to pay a bill before it costs more.", example: "The payment period for the bill ends on the 10th." }
              },
              {
                es: { word: "fecha de vencimiento", definition: "El día en que algo deja de ser válido o se tiene que pagar.", example: "La fecha de vencimiento del carné es en mayo." },
                en: { word: "expiry date", definition: "The day when something is no longer valid.", example: "The expiry date on the card is in May." }
              }
            ]
          },
          {
            id: "B-contratos-y-firmas-2",
            category: { es: "contratos y firmas", en: "contracts and signatures" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "rescindir", definition: "Acabar con un contrato antes del tiempo que se había acordado.", example: "Rescindió el contrato del gimnasio por no usarlo." },
                en: { word: "cancel a contract", definition: "To end an agreement before the time that was agreed.", example: "He decided to cancel the contract with the gym because he never went." }
              },
              {
                es: { word: "renovar contrato", definition: "Volver a firmar un contrato para que siga valiendo por más tiempo.", example: "Renovó el contrato del alquiler por dos años más." },
                en: { word: "renew a contract", definition: "To sign an agreement again so that it lasts longer.", example: "She wants to renew the contract for the flat for two more years." }
              }
            ]
          },
          {
            id: "B-herencias-y-testamentos-1",
            category: { es: "herencias y testamentos", en: "inheritance and wills" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "herencia", definition: "Los bienes y el dinero que deja una persona cuando se muere.", example: "Recibió una herencia de su tía: una casa y algo de dinero." },
                en: { word: "inheritance", definition: "The money and things a person leaves when they die.", example: "She received an inheritance from her aunt: a house and some money." }
              },
              {
                es: { word: "heredero", definition: "La persona que recibe los bienes de alguien que ha fallecido.", example: "Es la heredera única de la casa de sus padres." },
                en: { word: "heir", definition: "The person who receives the money and things of someone who has died.", example: "He is the only heir to his parents' house." }
              },
              {
                es: { word: "testamento", definition: "Un papel firmado donde una persona dice a quién deja sus bienes cuando muera.", example: "Hizo el testamento ante notario antes de operarse." },
                en: { word: "will", definition: "A signed paper where a person says who will get their things when they die.", example: "He made a will before his operation." }
              },
              {
                es: { word: "albacea", definition: "La persona que se encarga de cumplir lo que dice un testamento.", example: "Su hermano fue nombrado albacea en el testamento del padre." },
                en: { word: "executor", definition: "The person who makes sure that what a will says is done.", example: "Her brother is the executor of their father's will." }
              },
              {
                es: { word: "legado", definition: "Un bien concreto que una persona deja a otra en su testamento.", example: "Le dejó como legado el reloj de su abuelo." },
                en: { word: "bequest", definition: "One particular thing that a person leaves to someone in their will.", example: "His grandfather's watch was a bequest to him." }
              },
              {
                es: { word: "sucesión", definition: "El proceso legal por el que los bienes pasan de una persona fallecida a sus herederos.", example: "La sucesión tardó un año en resolverse." },
                en: { word: "succession", definition: "The legal process of passing things from a person who has died to their family.", example: "The succession took a year to finish." }
              },
              {
                es: { word: "aceptar herencia", definition: "Decir formalmente que quieres recibir los bienes que te han dejado.", example: "Tuvo que aceptar la herencia en el notario." },
                en: { word: "accept an inheritance", definition: "To say officially that you want what someone has left you.", example: "She went to the notary to accept the inheritance." }
              },
              {
                es: { word: "renunciar a herencia", definition: "Decir formalmente que no quieres recibir los bienes que te han dejado.", example: "Renunció a la herencia porque tenía muchas deudas." },
                en: { word: "refuse an inheritance", definition: "To say officially that you do not want what someone has left you.", example: "He decided to refuse the inheritance because it came with many debts." }
              }
            ]
          },
          {
            id: "B-herencias-y-testamentos-2",
            category: { es: "herencias y testamentos", en: "inheritance and wills" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 4,
            words: [
              {
                es: { word: "notario", definition: "Una persona con autoridad legal que da fe de los papeles oficiales.", example: "Firmó la herencia delante del notario." },
                en: { word: "notary", definition: "A person with legal power to say that official papers are true.", example: "He signed the papers in front of the notary." }
              },
              {
                es: { word: "escritura pública", definition: "Un papel oficial firmado por un notario que prueba un acuerdo legal.", example: "La escritura pública de la casa está en la caja fuerte." },
                en: { word: "deed", definition: "An official paper that proves who owns a house.", example: "The deed of the house is in the safe." }
              }
            ]
          },
          {
            id: "B-facturas-y-recibos-del-hogar-1",
            category: { es: "facturas y recibos del hogar", en: "household bills and receipts" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "factura de la luz", definition: "El papel donde la empresa de electricidad dice cuánta energía has gastado y cuánto tienes que pagar.", example: "La factura de la luz de este mes ha subido." },
                en: { word: "electricity bill", definition: "The paper that says how much power you have used at home and how much you must pay.", example: "This month's electricity bill has gone up." }
              },
              {
                es: { word: "recibo digital", definition: "Un papel electrónico que demuestra que has pagado, enviado por correo o por una aplicación.", example: "Me llegó el recibo digital de la compra al móvil." },
                en: { word: "digital receipt", definition: "An electronic paper that shows you have paid, sent by email or in an app.", example: "I got the digital receipt for my shopping on my phone." }
              },
              {
                es: { word: "contador", definition: "El aparato que mide cuánta agua, luz o gas se ha gastado en una casa.", example: "El operario pasó a leer el contador del agua." },
                en: { word: "meter", definition: "The device that measures how much water, electricity or gas a home has used.", example: "The worker came to read the water meter." }
              },
              {
                es: { word: "IBI", definition: "Un impuesto municipal que se paga cada año por ser dueño de una casa o un piso.", example: "Paga el IBI del piso en el banco antes de junio." },
                en: { word: "property tax", definition: "A tax you pay every year because you own a house or a flat.", example: "She pays the property tax on her flat before June." }
              },
              {
                es: { word: "gastos comunes", definition: "Los gastos que comparten los vecinos de un edificio, como la luz de la escalera o la limpieza.", example: "Cada vecino paga una cuota para los gastos comunes." },
                en: { word: "shared costs", definition: "What all the neighbours in a building pay together, such as cleaning or the stair lights.", example: "Each neighbour pays a fee for the shared costs." }
              },
              {
                es: { word: "comunidad de propietarios", definition: "El grupo formado por todos los dueños de las casas o pisos de un edificio.", example: "La comunidad de propietarios se reúne una vez al año." },
                en: { word: "owners' association", definition: "The group formed by all the owners of the flats in a building.", example: "The owners' association meets once a year." }
              },
              {
                es: { word: "suministro", definition: "El servicio que llega a una casa, como el agua, la luz o el gas.", example: "Le cortaron el suministro de agua por no pagar." },
                en: { word: "supply", definition: "A service that reaches a home, such as water, electricity or gas.", example: "They cut off his water supply because he did not pay." }
              },
              {
                es: { word: "presupuesto mensual", definition: "Una lista de lo que entra y lo que sale de dinero cada mes en una casa.", example: "Hicimos un presupuesto mensual para no gastar de más." },
                en: { word: "monthly budget", definition: "A list of the money that comes in and goes out each month.", example: "We made a monthly budget so as not to spend too much." }
              }
            ]
          },
          {
            id: "B-facturas-y-recibos-del-hogar-2",
            category: { es: "facturas y recibos del hogar", en: "household bills and receipts" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "consumo", definition: "La cantidad de agua, luz o gas que se ha gastado en un periodo.", example: "Este mes el consumo de luz ha bajado." },
                en: { word: "consumption", definition: "The amount of water, electricity or gas used in a period of time.", example: "This month our electricity consumption has gone down." }
              },
              {
                es: { word: "lectura del contador", definition: "El número que se anota del contador para saber cuánta energía o agua se ha gastado.", example: "Manda la lectura del contador por la app de la empresa." },
                en: { word: "meter reading", definition: "The number you note down to know how much energy or water you have used.", example: "Send the meter reading with the company's app." }
              }
            ]
          },
          {
            id: "B-formas-de-pago-y-cuentas-1",
            category: { es: "formas de pago y cuentas", en: "ways to pay and accounts" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "efectivo", definition: "El dinero en monedas y billetes, no en tarjeta ni en banco.", example: "Pagó la compra en efectivo con un billete de veinte euros." },
                en: { word: "cash", definition: "Money in coins and notes, not on a card.", example: "She paid for the shopping in cash with a twenty-euro note." }
              },
              {
                es: { word: "tarjeta de débito", definition: "Una tarjeta de plástico que usa el dinero que ya tienes en tu cuenta del banco.", example: "Pagó el pan con la tarjeta de débito." },
                en: { word: "debit card", definition: "A card that uses the money you already have in your bank account.", example: "He paid for the bread with his debit card." }
              },
              {
                es: { word: "transferencia bancaria", definition: "Una orden al banco para pasar dinero de tu cuenta a la cuenta de otra persona.", example: "Hizo una transferencia bancaria para pagar el alquiler." },
                en: { word: "bank transfer", definition: "An order to the bank to move money from your account to another person's.", example: "She made a bank transfer to pay the rent." }
              },
              {
                es: { word: "bizum", definition: "Un servicio del banco que permite enviar dinero al momento con el móvil.", example: "Le envió el dinero por bizum para pagar la mitad de la cena." },
                en: { word: "mobile payment", definition: "Sending or paying money at once with your phone.", example: "He sent the money by mobile payment to pay for half of the dinner." }
              },
              {
                es: { word: "cajero automático", definition: "Una máquina del banco que permite sacar o ingresar dinero a cualquier hora.", example: "Sacó cincuenta euros del cajero automático." },
                en: { word: "cash machine", definition: "A machine where you can take out or pay in money at any time.", example: "She took fifty euros out of the cash machine." }
              },
              {
                es: { word: "banco online", definition: "La aplicación o página web del banco que te permite operar sin ir a la oficina.", example: "Consultó el saldo desde el banco online." },
                en: { word: "online banking", definition: "The app or website that lets you use your bank without going there.", example: "He looked at his money with online banking." }
              },
              {
                es: { word: "saldo", definition: "El dinero que tienes en una cuenta del banco en un momento dado.", example: "Queda poco saldo en la cuenta hasta que llegue la nómina." },
                en: { word: "balance", definition: "The money you have in your account at a given moment.", example: "There is a low balance in the account until the salary arrives." }
              },
              {
                es: { word: "moneda suelta", definition: "Las monedas pequeñas que llevas encima para pagar cosas de poco dinero.", example: "Llevaba moneda suelta en el bolsillo para el parking." },
                en: { word: "loose change", definition: "Coins you carry to pay for small things.", example: "She had some loose change in her pocket for the car park." }
              }
            ]
          },
          {
            id: "B-formas-de-pago-y-cuentas-2",
            category: { es: "formas de pago y cuentas", en: "ways to pay and accounts" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "código IBAN", definition: "Un número largo que identifica tu cuenta del banco para hacer transferencias.", example: "Le dio su código IBAN al amigo para que le pagara." },
                en: { word: "IBAN", definition: "A long number that identifies your bank account.", example: "He gave his friend his IBAN so that she could pay him." }
              },
              {
                es: { word: "pago sin contacto", definition: "Una forma de pagar acercando la tarjeta o el móvil a un aparato, sin meterla en ningún sitio.", example: "Pagó el café con el móvil, con pago sin contacto." },
                en: { word: "contactless payment", definition: "Paying by holding your card or phone near a machine.", example: "She used contactless payment to buy a coffee with her phone." }
              }
            ]
          },
          {
            id: "B-ingresos-y-gastos-del-hogar-1",
            category: { es: "ingresos y gastos del hogar", en: "household income and expenses" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "nómina", definition: "Un papel que dice cuánto dinero ha ganado una persona en un mes y lo que se le ha descontado.", example: "La empresa le manda la nómina cada final de mes." },
                en: { word: "payslip", definition: "A paper that shows the money you earned in a month and what was taken off.", example: "The company sends her a payslip at the end of each month." }
              },
              {
                es: { word: "sueldo neto", definition: "El dinero que te queda del sueldo después de quitar los impuestos y la seguridad social.", example: "Su sueldo neto es menor que el sueldo bruto." },
                en: { word: "net salary", definition: "The money you have left from your pay after taxes.", example: "His net salary is lower than his gross salary." }
              },
              {
                es: { word: "IRPF", definition: "El impuesto que se quita del sueldo de los trabajadores para el Estado.", example: "En la nómina le descontaron el IRPF." },
                en: { word: "income tax", definition: "Money taken from what you earn and paid to the State.", example: "They took income tax off her pay." }
              },
              {
                es: { word: "autónomo", definition: "Una persona que trabaja por su cuenta y paga sus propios impuestos.", example: "Es autónoma: tiene una peluquería en casa." },
                en: { word: "self-employed", definition: "Who works for themselves and pays their own taxes.", example: "She is self-employed: she has a hairdresser's at home." }
              },
              {
                es: { word: "ingreso", definition: "El dinero que entra en una casa o en una cuenta, por el sueldo o por otras cosas.", example: "Los ingresos de la familia son el sueldo y la pensión." },
                en: { word: "income", definition: "The money that comes into a home or an account.", example: "The family's income is a salary and a pension." }
              },
              {
                es: { word: "gasto", definition: "El dinero que sale de una casa o de una cuenta para pagar algo.", example: "El alquiler es el gasto más grande del mes." },
                en: { word: "expense", definition: "The money you pay for something.", example: "The rent is the biggest expense of the month." }
              },
              {
                es: { word: "hipoteca", definition: "Un préstamo que se pide a un banco para comprar una casa y se paga durante muchos años.", example: "Paga la hipoteca del piso durante veinte años." },
                en: { word: "mortgage", definition: "Money a bank lends you to buy a home, which you pay back over many years.", example: "He will pay the mortgage on his flat for twenty years." }
              },
              {
                es: { word: "alquiler", definition: "El dinero que se paga cada mes por vivir en una casa que no es tuya.", example: "El alquiler del piso sube cada año." },
                en: { word: "rent", definition: "The money you pay each month to live in a home that is not yours.", example: "The rent for the flat goes up every year." }
              }
            ]
          },
          {
            id: "B-ingresos-y-gastos-del-hogar-2",
            category: { es: "ingresos y gastos del hogar", en: "household income and expenses" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "deuda pendiente", definition: "Dinero que todavía debes y no has terminado de pagar.", example: "Tiene una deuda pendiente con la tienda del barrio." },
                en: { word: "outstanding debt", definition: "Money that you still owe and have not finished paying.", example: "He has an outstanding debt with the local shop." }
              },
              {
                es: { word: "recibo de nómina", definition: "El papel o archivo digital que te entrega la empresa con el detalle de lo que has cobrado.", example: "Guarda el recibo de nómina por si lo necesita para el alquiler." },
                en: { word: "proof of income", definition: "A paper or a digital file that shows how much money you earn.", example: "Keep your payslips: they are a proof of income if you want to rent a flat." }
              }
            ]
          },
          {
            id: "B-vida-independiente-y-hogar-1",
            category: { es: "vida independiente y hogar", en: "independent living and home" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "alquiler compartido", definition: "Vivir en una casa con otras personas que también pagan su parte.", example: "Vive en un alquiler compartido con dos amigas." },
                en: { word: "shared flat", definition: "A home where several people live and each one pays a part.", example: "She lives in a shared flat with two friends." }
              },
              {
                es: { word: "convivencia", definition: "La forma de vivir juntos varias personas en el mismo sitio.", example: "La convivencia en el piso funciona bien." },
                en: { word: "living together", definition: "How several people get on in the same home.", example: "Living together in the flat is going well." }
              },
              {
                es: { word: "vecino", definition: "La persona que vive en una casa cercana a la tuya.", example: "Su vecino le cuida el gato cuando se va." },
                en: { word: "neighbour", definition: "A person who lives near you.", example: "Her neighbour looks after the cat when she goes away." }
              },
              {
                es: { word: "tareas del hogar", definition: "Las cosas que hay que hacer en casa para mantenerla limpia y ordenada.", example: "Se reparte las tareas del hogar con su compañero de piso." },
                en: { word: "housework", definition: "The things you do at home to keep it clean and tidy.", example: "He shares the housework with his flatmate." }
              },
              {
                es: { word: "limpieza", definition: "El trabajo de quitar la suciedad y dejar algo ordenado.", example: "La limpieza del baño la hace los sábados." },
                en: { word: "cleaning", definition: "The job of taking away dirt.", example: "He does the cleaning of the bathroom on Saturdays." }
              },
              {
                es: { word: "lavadora", definition: "Una máquina que lava la ropa.", example: "Pone la lavadora tres veces por semana." },
                en: { word: "washing machine", definition: "A machine that washes clothes.", example: "She uses the washing machine three times a week." }
              },
              {
                es: { word: "plancha", definition: "Un aparato caliente que se usa para quitar las arrugas de la ropa.", example: "Pasa la plancha por las camisas del trabajo." },
                en: { word: "iron", definition: "A hot device used to make clothes smooth.", example: "He uses the iron for his work shirts." }
              },
              {
                es: { word: "tendedero", definition: "El sitio donde se pone la ropa mojada para que se seque.", example: "Tiende la ropa en el tendedero del patio." },
                en: { word: "clothes line", definition: "The place where you hang wet clothes to dry.", example: "She hangs the washing on the clothes line in the yard." }
              }
            ]
          },
          {
            id: "B-vida-independiente-y-hogar-2",
            category: { es: "vida independiente y hogar", en: "independent living and home" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "mudanza", definition: "El cambio de una casa a otra llevándose los muebles.", example: "La mudanza al piso nuevo fue el sábado." },
                en: { word: "moving house", definition: "Going to live in another home and taking your things with you.", example: "Moving house took us the whole of Saturday." }
              },
              {
                es: { word: "buscar piso", definition: "Mirar anuncios y visitar casas o pisos para encontrar uno donde vivir.", example: "Se pasa la tarde buscando piso por internet." },
                en: { word: "flat hunting", definition: "Looking at adverts and visiting flats to find one to live in.", example: "He spent the afternoon flat hunting on the internet." }
              }
            ]
          },
          {
            id: "B-transporte-y-ciudad-1",
            category: { es: "transporte y ciudad", en: "transport and the city" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "autobús urbano", definition: "Un autobús que recorre el camino dentro de una ciudad.", example: "Coge el autobús urbano para ir al centro." },
                en: { word: "city bus", definition: "A big vehicle that carries many people around a city.", example: "He takes the city bus to go to the centre." }
              },
              {
                es: { word: "metro", definition: "Un tren que circula bajo tierra por dentro de una ciudad.", example: "Va al trabajo en metro cada mañana." },
                en: { word: "underground", definition: "A train that runs below the streets of a city.", example: "She goes to work on the underground every morning." }
              },
              {
                es: { word: "tranvía", definition: "Un vehículo que circula por raíles en la calle, con catenaria eléctrica.", example: "El tranvía les lleva al centro comercial." },
                en: { word: "tram", definition: "An electric vehicle that runs on rails in the street.", example: "The tram takes them to the shopping centre." }
              },
              {
                es: { word: "taxi", definition: "Un coche con conductor que cobra por llevar a una persona de un sitio a otro.", example: "Tomó un taxi para volver a casa de noche." },
                en: { word: "taxi", definition: "A car with a driver you can stop in the street and pay for a trip.", example: "He took a taxi to go home at night." }
              },
              {
                es: { word: "VTC", definition: "Un coche con conductor que pides desde una aplicación del móvil.", example: "Pidió un VTC con el móvil a las once de la noche." },
                en: { word: "private hire car", definition: "A car with a driver that you order with a phone app.", example: "She ordered a private hire car at eleven at night." }
              },
              {
                es: { word: "tren de cercanías", definition: "Un tren que hace trayectos cortos entre pueblos y ciudades cercanas.", example: "Coge el tren de cercanías para ir al pueblo de su madre." },
                en: { word: "commuter train", definition: "A train that makes short trips between a city and the towns near it.", example: "He takes the commuter train to his mother's town." }
              },
              {
                es: { word: "avión", definition: "Un vehículo que vuela y que lleva pasajeros de una ciudad a otra, a veces a otro país.", example: "El avión a Mallorca sale a las seis de la mañana." },
                en: { word: "plane", definition: "A vehicle that flies and carries passengers.", example: "The plane to Mallorca leaves at six in the morning." }
              },
              {
                es: { word: "bicicleta", definition: "Un vehículo de dos ruedas que se mueve pedaleando.", example: "Va al trabajo en bicicleta todos los días." },
                en: { word: "bicycle", definition: "A vehicle with two wheels that you move with pedals.", example: "She goes to work by bicycle every day." }
              }
            ]
          },
          {
            id: "B-transporte-y-ciudad-2",
            category: { es: "transporte y ciudad", en: "transport and the city" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "parada de autobús", definition: "El sitio marcado en la calle donde se espera el autobús.", example: "Te espero en la parada de autobús de la plaza." },
                en: { word: "bus stop", definition: "The place in the street where you wait for the bus.", example: "I will wait for you at the bus stop in the square." }
              },
              {
                es: { word: "billete de transporte", definition: "Un papel o una app que demuestra que has pagado el viaje.", example: "Compró el billete de transporte en la máquina." },
                en: { word: "travel ticket", definition: "A paper or an app that shows you have paid for your trip.", example: "He bought a travel ticket from the machine." }
              }
            ]
          },
          {
            id: "B-alimentacion-y-cocina-1",
            category: { es: "alimentación y cocina", en: "food and cooking" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "receta de cocina", definition: "Una lista de pasos e ingredientes para preparar una comida.", example: "Buscó una receta de cocina de lentejas en internet." },
                en: { word: "recipe", definition: "A list of steps and foods to make a meal.", example: "She looked for a lentil recipe on the internet." }
              },
              {
                es: { word: "ingrediente", definition: "Cada uno de los alimentos que se usan para preparar una receta.", example: "Los huevos y la harina son los ingredientes de la tortilla." },
                en: { word: "ingredient", definition: "Each of the foods you use to make a dish.", example: "Flour is the main ingredient of bread." }
              },
              {
                es: { word: "alimento fresco", definition: "Un alimento que no ha sido congelado ni procesado.", example: "Compra fruta y verdura, que son alimentos frescos." },
                en: { word: "fresh food", definition: "Food that has not been frozen or processed.", example: "He buys fresh food, such as fruit and vegetables." }
              },
              {
                es: { word: "dieta equilibrada", definition: "Una forma de comer que tiene alimentos sanos en cantidades justas.", example: "Lleva una dieta equilibrada con fruta y verdura cada día." },
                en: { word: "balanced diet", definition: "Eating healthy foods in the right amounts.", example: "She has a balanced diet with fruit and vegetables every day." }
              },
              {
                es: { word: "porción", definition: "La cantidad de comida que se sirve a una persona en una comida.", example: "Puso una porción de pasta en cada plato." },
                en: { word: "portion", definition: "The amount of food served to one person.", example: "He put a portion of pasta on each plate." }
              },
              {
                es: { word: "alérgeno alimentario", definition: "Un alimento que puede causar una reacción alérgica en algunas personas.", example: "Lee las etiquetas para ver si lleva alérgenos alimentarios." },
                en: { word: "food allergen", definition: "A food that can cause a bad reaction in some people.", example: "Read the label to see if there is any food allergen." }
              },
              {
                es: { word: "desayuno", definition: "La comida que se toma por la mañana al empezar el día.", example: "Toma un café con tostadas en el desayuno." },
                en: { word: "breakfast", definition: "The meal you eat in the morning.", example: "She has coffee and toast for breakfast." }
              },
              {
                es: { word: "cena", definition: "La comida que se toma al final del día, antes de dormir.", example: "Hoy cenamos una ensalada y un pescado." },
                en: { word: "dinner", definition: "The meal you eat at the end of the day.", example: "We are having salad and fish for dinner today." }
              }
            ]
          },
          {
            id: "B-alimentacion-y-cocina-2",
            category: { es: "alimentación y cocina", en: "food and cooking" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "hambre", definition: "La sensación que tiene el cuerpo cuando necesita comer.", example: "Siento hambre: toca comer algo." },
                en: { word: "hunger", definition: "The feeling your body has when it needs food.", example: "I feel hunger: it is time to eat something." }
              },
              {
                es: { word: "hidratación", definition: "Beber suficiente agua para que el cuerpo funcione bien.", example: "Lleva una botella para mantener una buena hidratación." },
                en: { word: "hydration", definition: "Drinking enough water so that your body works well.", example: "He carries a bottle of water for good hydration." }
              }
            ]
          }
        ]
      },
      {
        id: "C",
        name: { es: "Salud ampliada", en: "Expanded health" },
        rounds: [
          {
            id: "C-salud-especialidades-y-pruebas-1",
            category: { es: "salud (especialidades y pruebas)", en: "health (specialists and tests)" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "cardiología", definition: "La parte de la medicina que cuida el corazón.", example: "Le derivaron a cardiología por unas palpitaciones." },
                en: { word: "cardiology", definition: "The part of medicine that looks after the heart.", example: "They sent him to cardiology because his heart was beating too fast." }
              },
              {
                es: { word: "dermatología", definition: "La parte de la medicina que cuida la piel.", example: "Pidió cita en dermatología por una mancha en la cara." },
                en: { word: "dermatology", definition: "The part of medicine that looks after the skin.", example: "She made an appointment in dermatology for a mark on her face." }
              },
              {
                es: { word: "ginecología", definition: "La parte de la medicina que cuida los órganos sexuales de la mujer.", example: "Va a ginecología para la revisión anual." },
                en: { word: "gynaecology", definition: "The part of medicine that looks after women's sexual organs.", example: "She goes to gynaecology for her yearly check-up." }
              },
              {
                es: { word: "oftalmología", definition: "La parte de la medicina que cuida los ojos.", example: "En oftalmología le revisaron la vista y le cambiaron la graduación." },
                en: { word: "ophthalmology", definition: "The part of medicine that looks after the eyes.", example: "In ophthalmology they tested his eyes and gave him new glasses." }
              },
              {
                es: { word: "otorrino", definition: "La parte de la medicina que cuida los oídos, la nariz y la garganta.", example: "Fue al otorrino por un dolor de oído que no se le quitaba." },
                en: { word: "ear, nose and throat", definition: "The part of medicine that looks after how you hear, smell and swallow.", example: "He went to the ear, nose and throat doctor because of an earache." }
              },
              {
                es: { word: "digestivo", definition: "La parte de la medicina que cuida el estómago y los intestinos.", example: "El digestólogo le mandó una prueba para ver qué le sentaba mal." },
                en: { word: "gastroenterology", definition: "The part of medicine that looks after the stomach and the intestines.", example: "In gastroenterology they did a test to see which food made her ill." }
              },
              {
                es: { word: "traumatología", definition: "La parte de la medicina que cuida los huesos, las articulaciones y los músculos.", example: "Tras la caída, le vio traumatología por un esguince." },
                en: { word: "orthopaedics", definition: "The part of medicine that looks after the bones, joints and muscles.", example: "After the fall, they saw him in orthopaedics for a sprain." }
              },
              {
                es: { word: "psiquiatría", definition: "La parte de la medicina que trata los problemas mentales con medicación.", example: "Su médico de cabecera le derivó a psiquiatría por la ansiedad." },
                en: { word: "psychiatry", definition: "The part of medicine that treats mental health problems, often with medicine.", example: "Her doctor sent her to psychiatry because of her anxiety." }
              }
            ]
          },
          {
            id: "C-salud-especialidades-y-pruebas-2",
            category: { es: "salud (especialidades y pruebas)", en: "health (specialists and tests)" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "psicología", definition: "La disciplina que trata los problemas emocionales y de conducta hablando con la persona.", example: "Va a psicología cada quince días para hablar de sus miedos." },
                en: { word: "psychology", definition: "Help with emotions and behaviour by talking with a professional.", example: "He goes to psychology every two weeks to talk about his fears." }
              },
              {
                es: { word: "endocrinología", definition: "La parte de la medicina que cuida las hormonas y el metabolismo.", example: "En endocrinología le controlan la diabetes." },
                en: { word: "endocrinology", definition: "The part of medicine that looks after the hormones.", example: "In endocrinology they check her diabetes." }
              }
            ]
          },
          {
            id: "C-salud-pruebas-y-seguimientos-1",
            category: { es: "salud (pruebas y seguimientos)", en: "health (tests and check-ups)" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "análisis de sangre", definition: "Una prueba donde se saca sangre para ver cómo está el cuerpo.", example: "Le hicieron un análisis de sangre en ayunas." },
                en: { word: "blood test", definition: "A test where they take a little blood to see how your body is.", example: "He had a blood test before breakfast." }
              },
              {
                es: { word: "radiografía", definition: "Una foto del interior del cuerpo que se hace con rayos para ver huesos o pulmones.", example: "Le hicieron una radiografía del pecho por la tos." },
                en: { word: "X-ray", definition: "A picture of the inside of your body that shows bones or lungs.", example: "She had an X-ray of her chest because of her cough." }
              },
              {
                es: { word: "ecografía", definition: "Una imagen del interior del cuerpo que se hace con sonido.", example: "La ecografía del embarazo muestra cómo va el bebé." },
                en: { word: "ultrasound", definition: "A picture of the inside of your body made with sound.", example: "The pregnancy ultrasound shows how the baby is." }
              },
              {
                es: { word: "TAC", definition: "Una prueba que hace muchas fotos del interior del cuerpo para ver un órgano.", example: "Le hicieron un TAC de cabeza tras el golpe." },
                en: { word: "CT scan", definition: "A test that takes many pictures of the inside of your body to see an organ.", example: "He had a CT scan of his head after the blow." }
              },
              {
                es: { word: "resonancia magnética", definition: "Una prueba que usa imanes para ver con detalle el interior del cuerpo.", example: "Le mandaron una resonancia magnética de la rodilla." },
                en: { word: "MRI scan", definition: "A test that uses magnets to see the inside of your body in detail.", example: "They sent her for an MRI scan of her knee." }
              },
              {
                es: { word: "mamografía", definition: "Una radiografía de los pechos para detectar problemas a tiempo.", example: "Se hace una mamografía cada dos años." },
                en: { word: "mammogram", definition: "A picture of the breasts to find problems early.", example: "She has a mammogram every two years." }
              },
              {
                es: { word: "colonoscopia", definition: "Una prueba donde se mira el interior del intestino con una cámara fina.", example: "Le hicieron una colonoscopia para ver el motivo del dolor." },
                en: { word: "colonoscopy", definition: "A test that looks inside the intestine with a thin camera.", example: "He had a colonoscopy to find the cause of the pain." }
              },
              {
                es: { word: "médico de cabecera", definition: "El médico que ve normalmente y que te envía a otros especialistas si hace falta.", example: "Pidió cita con su médico de cabecera para el resfriado." },
                en: { word: "family doctor", definition: "The doctor you usually see, who can send you to a specialist.", example: "She made an appointment with her family doctor for her cold." }
              }
            ]
          },
          {
            id: "C-salud-pruebas-y-seguimientos-2",
            category: { es: "salud (pruebas y seguimientos)", en: "health (tests and check-ups)" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "derivación médica", definition: "Cuando tu médico te envía a otro especialista para una prueba o un tratamiento.", example: "Recibió una derivación médica al cardiólogo." },
                en: { word: "referral", definition: "When your doctor sends you to another specialist.", example: "He got a referral to the heart specialist." }
              },
              {
                es: { word: "chequeo", definition: "Una revisión médica completa para ver si todo está bien.", example: "Cada año se hace un chequeo general." },
                en: { word: "check-up", definition: "A full medical visit to see if everything is all right.", example: "She has a general check-up every year." }
              }
            ]
          },
          {
            id: "C-farmacia-y-medicacion-1",
            category: { es: "farmacia y medicación", en: "pharmacy and medicines" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "pastilla", definition: "Un medicamento pequeño y sólido que se toma con agua.", example: "Se toma una pastilla para el dolor de cabeza." },
                en: { word: "tablet", definition: "A small, solid medicine that you take with water.", example: "He takes a tablet for his headache." }
              },
              {
                es: { word: "cápsula", definition: "Un medicamento dentro de una cubierta que se disuelve en el estómago.", example: "La cápsula de omega 3 se toma después de comer." },
                en: { word: "capsule", definition: "A medicine inside a cover that melts in your stomach.", example: "She takes the omega-3 capsule after eating." }
              },
              {
                es: { word: "jarabe", definition: "Un medicamento líquido que se toma con una cuchara.", example: "Le dio jarabe para la tos al niño." },
                en: { word: "syrup", definition: "A sweet liquid medicine that you take with a spoon.", example: "He gave the child some cough syrup." }
              },
              {
                es: { word: "inyección", definition: "Una medicina que se mete en el cuerpo con una aguja.", example: "Le pusieron una inyección en el brazo." },
                en: { word: "injection", definition: "A medicine that goes into your body with a needle.", example: "They gave her an injection in the arm." }
              },
              {
                es: { word: "pomada", definition: "Una crema medicinal que se aplica sobre la piel.", example: "Se puso pomada en la quemadura del sol." },
                en: { word: "ointment", definition: "A medical cream that you put on your skin.", example: "He put ointment on his sunburn." }
              },
              {
                es: { word: "gotas", definition: "Un medicamento líquido que se echa en los ojos, los oídos o la nariz.", example: "Se echa gotas en los ojos tres veces al día." },
                en: { word: "drops", definition: "A liquid medicine that you put in your eyes, ears or nose.", example: "She puts drops in her eyes three times a day." }
              },
              {
                es: { word: "inhalador", definition: "Un aparato que echa un medicamento en forma de vapor para respirar.", example: "Usa el inhalador cuando le falta el aire." },
                en: { word: "inhaler", definition: "A device with medicine that you breathe in.", example: "He uses his inhaler when he is short of breath." }
              },
              {
                es: { word: "parche", definition: "Un trozo que se pega a la piel y va soltando medicina poco a poco.", example: "Lleva un parche para el dolor de espalda." },
                en: { word: "patch", definition: "A piece that sticks to your skin and gives you medicine slowly.", example: "She wears a patch for her back pain." }
              }
            ]
          },
          {
            id: "C-farmacia-y-medicacion-2",
            category: { es: "farmacia y medicación", en: "pharmacy and medicines" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "antibiótico", definition: "Un medicamento que mata las bacterias que causan infecciones.", example: "Le recetaron antibiótico diez días para la infección." },
                en: { word: "antibiotic", definition: "A medicine that kills the bacteria that cause infections.", example: "He took an antibiotic for ten days for the infection." }
              },
              {
                es: { word: "antiinflamatorio", definition: "Un medicamento que baja la hinchazón y el dolor.", example: "Tomó un antiinflamatorio para el tobillo hinchado." },
                en: { word: "anti-inflammatory", definition: "A medicine that brings down swelling and pain.", example: "She took an anti-inflammatory for her swollen ankle." }
              }
            ]
          },
          {
            id: "C-salud-mental-y-bienestar-1",
            category: { es: "salud mental y bienestar", en: "mental health and wellbeing" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "estrés", definition: "La sensación de tensión del cuerpo y la mente cuando hay mucha presión.", example: "Siente mucho estrés antes de cada examen." },
                en: { word: "stress", definition: "The tension you feel in your body and mind when there is a lot of pressure.", example: "He feels a lot of stress before each exam." }
              },
              {
                es: { word: "ansiedad", definition: "Una sensación de miedo o nervios fuerte que no se va.", example: "La ansiedad no la deja dormir antes de la revisión." },
                en: { word: "anxiety", definition: "A strong feeling of fear or nerves that does not go away.", example: "Her anxiety does not let her sleep before the medical check." }
              },
              {
                es: { word: "depresión", definition: "Una tristeza profunda que dura mucho y no deja hacer cosas.", example: "Tras el fallecimiento pasó una depresión larga." },
                en: { word: "depression", definition: "A deep sadness that lasts a long time and stops you doing things.", example: "After losing his wife he had a long depression." }
              },
              {
                es: { word: "insomnio", definition: "Cuando una persona no puede dormir o se despierta muchas veces.", example: "El insomnio la deja cansada al día siguiente." },
                en: { word: "insomnia", definition: "When a person cannot sleep or wakes up many times.", example: "Her insomnia leaves her tired the next day." }
              },
              {
                es: { word: "apoyo psicológico", definition: "La ayuda que da un profesional para hablar de las emociones y los problemas.", example: "Recibe apoyo psicológico tras la pérdida del trabajo." },
                en: { word: "psychological support", definition: "The help a professional gives you to talk about emotions and problems.", example: "He gets psychological support after losing his job." }
              },
              {
                es: { word: "terapeuta", definition: "La persona que ayuda a otra a mejorar sus emociones o su salud.", example: "Su terapeuta la escucha cada semana." },
                en: { word: "therapist", definition: "A person whose job is to help others improve their emotions or their health.", example: "Her therapist listens to her every week." }
              },
              {
                es: { word: "grupo de apoyo", definition: "Un grupo de personas con un problema parecido que se ayudan entre sí.", example: "Asiste a un grupo de apoyo para personas con ansiedad." },
                en: { word: "support group", definition: "People with a similar problem who help each other.", example: "He goes to a support group for people with anxiety." }
              },
              {
                es: { word: "mindfulness", definition: "Una técnica para prestar atención al momento presente y calmar la mente.", example: "Practica mindfulness diez minutos al día." },
                en: { word: "mindfulness", definition: "A way to pay attention to the present moment and calm your mind.", example: "She practises mindfulness for ten minutes a day." }
              }
            ]
          },
          {
            id: "C-salud-mental-y-bienestar-2",
            category: { es: "salud mental y bienestar", en: "mental health and wellbeing" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "resiliencia", definition: "La capacidad de una persona para recuperarse después de algo difícil.", example: "Demostró mucha resiliencia tras la operación." },
                en: { word: "resilience", definition: "Being able to recover after something difficult.", example: "He showed a lot of resilience after the operation." }
              },
              {
                es: { word: "crisis", definition: "Un momento en que un problema se vuelve muy grave o urgente.", example: "Tuvo una crisis de ansiedad en el trabajo." },
                en: { word: "crisis", definition: "A moment when a problem becomes very serious or urgent.", example: "She had an anxiety crisis at work." }
              }
            ]
          }
        ]
      },
      {
        id: "D",
        name: { es: "Mundo social, digital y cultural", en: "Social, digital and cultural world" },
        rounds: [
          {
            id: "D-educacion-y-formacion-1",
            category: { es: "educación y formación", en: "education and training" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "matrícula", definition: "El pago que se hace al centro para apuntarse a un curso o estudios.", example: "Pagó la matrícula del curso de cocina." },
                en: { word: "enrolment fee", definition: "The money you pay to join a course.", example: "He paid the enrolment fee for the cookery course." }
              },
              {
                es: { word: "beca", definition: "Una ayuda económica que se da para poder pagar estudios.", example: "Le concedieron una beca por sus buenas notas." },
                en: { word: "grant", definition: "Money you are given to help pay for your studies.", example: "She got a grant because of her good marks." }
              },
              {
                es: { word: "curso de formación", definition: "Unas clases para aprender un trabajo o habilidad.", example: "Hizo un curso de formación en cocina." },
                en: { word: "training course", definition: "Classes to learn a job or a skill.", example: "He did a training course in cooking." }
              },
              {
                es: { word: "certificado", definition: "Un papel oficial que dice que has terminado un curso o sabes hacer algo.", example: "Le dieron un certificado de manipulador de alimentos." },
                en: { word: "certificate", definition: "An official paper that says you finished a course or can do something.", example: "She got a food safety certificate." }
              },
              {
                es: { word: "título", definition: "Un papel oficial que dice que has acabado unos estudios.", example: "Sacó el título de auxiliar administrativo." },
                en: { word: "qualification", definition: "What you get when you finish your studies, such as a diploma.", example: "He got his qualification as an office assistant." }
              },
              {
                es: { word: "expediente académico", definition: "El historial con todas las notas y materias de una persona.", example: "Pidió el expediente académico al instituto." },
                en: { word: "academic record", definition: "The list of all a person's subjects and marks.", example: "She asked the school for her academic record." }
              },
              {
                es: { word: "tutor", definition: "La persona que acompaña a un alumno para guiar sus estudios.", example: "Habló con su tutor del colegio sobre las notas." },
                en: { word: "tutor", definition: "The person who guides a student.", example: "He talked to his tutor at school about his marks." }
              },
              {
                es: { word: "educación especial", definition: "Una enseñanza pensada para personas con discapacidad o necesidades distintas.", example: "Asistió a educación especial hasta los veinte años." },
                en: { word: "special education", definition: "Teaching planned for people with a disability or different needs.", example: "She was in special education until she was twenty." }
              }
            ]
          },
          {
            id: "D-educacion-y-formacion-2",
            category: { es: "educación y formación", en: "education and training" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "apoyo escolar", definition: "Una ayuda extra que recibe un alumno en el colegio para aprender mejor.", example: "Recibe apoyo escolar en lengua y matemáticas." },
                en: { word: "learning support", definition: "Extra help a student gets at school to learn better.", example: "He gets learning support in language and maths." }
              },
              {
                es: { word: "logopeda", definition: "El profesional que ayuda a una persona a hablar y pronunciar mejor.", example: "El logopeda le enseña ejercicios para pronunciar la r." },
                en: { word: "speech therapist", definition: "A professional who helps a person speak more clearly.", example: "The speech therapist teaches him exercises to say the letter r." }
              }
            ]
          },
          {
            id: "D-clima-y-naturaleza-1",
            category: { es: "clima y naturaleza", en: "weather and nature" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "lluvia", definition: "El agua que cae de las nubes en gotas.", example: "Hoy amaneció con lluvia fina." },
                en: { word: "rain", definition: "Water that falls from the clouds in drops.", example: "There was light rain this morning." }
              },
              {
                es: { word: "viento", definition: "Aire que se mueve en la atmósfera.", example: "Hace mucho viento: cierra la ventana." },
                en: { word: "wind", definition: "Air that moves outside.", example: "There is a lot of wind: close the window." }
              },
              {
                es: { word: "nieve", definition: "Agua congelada que cae del cielo en copos blancos.", example: "Anoche cayó nieve en la montaña." },
                en: { word: "snow", definition: "Frozen water that falls from the sky in white flakes.", example: "Last night snow fell on the mountain." }
              },
              {
                es: { word: "tormenta", definition: "Una lluvia muy fuerte con truenos, relámpagos y viento.", example: "Por la tarde habrá tormenta con aparato eléctrico." },
                en: { word: "storm", definition: "Very strong rain with thunder, lightning and wind.", example: "There will be a storm in the afternoon." }
              },
              {
                es: { word: "calor", definition: "Una temperatura alta del ambiente o del cuerpo.", example: "Hoy hace un calor sofocante en la calle." },
                en: { word: "heat", definition: "A high temperature.", example: "The heat in the street is very strong today." }
              },
              {
                es: { word: "frío", definition: "Una temperatura baja del ambiente o del cuerpo.", example: "Siente mucho frío: ponte el abrigo." },
                en: { word: "cold", definition: "A low temperature.", example: "Wear your coat to protect yourself from the cold." }
              },
              {
                es: { word: "sol", definition: "La estrella que da luz y calor a la Tierra.", example: "Salió el sol y nos fuimos a la playa." },
                en: { word: "sun", definition: "The star that gives light and heat to the Earth.", example: "The sun came out and we went to the beach." }
              },
              {
                es: { word: "nube", definition: "Una masa blanca o gris que flota en el cielo y puede soltar lluvia.", example: "El cielo está lleno de nubes oscuras." },
                en: { word: "cloud", definition: "A white or grey shape that floats in the sky and can bring rain.", example: "There is a dark cloud over the house." }
              }
            ]
          },
          {
            id: "D-clima-y-naturaleza-2",
            category: { es: "clima y naturaleza", en: "weather and nature" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "primavera", definition: "La estación del año entre el invierno y el verano, cuando las flores abren.", example: "En primavera vamos al parque a ver los cerezos." },
                en: { word: "spring", definition: "The season between winter and summer, when flowers open.", example: "In spring we go to the park to see the cherry trees." }
              },
              {
                es: { word: "otoño", definition: "La estación del año entre el verano y el invierno, cuando caen las hojas.", example: "En otoño las hojas se vuelven amarillas." },
                en: { word: "autumn", definition: "The season between summer and winter, when leaves fall.", example: "In autumn the leaves turn yellow." }
              }
            ]
          },
          {
            id: "D-geografia-y-mundo-1",
            category: { es: "geografía y mundo", en: "geography and the world" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "país", definition: "Una zona grande de tierra con su propio gobierno.", example: "España es un país del sur de Europa." },
                en: { word: "country", definition: "A large area of land with its own government.", example: "Spain is a country in the south of Europe." }
              },
              {
                es: { word: "continente", definition: "Cada una de las grandes extensiones de tierra del mundo.", example: "Europa es uno de los cinco continentes habitados." },
                en: { word: "continent", definition: "Each of the very large areas of land in the world.", example: "Europe is a continent with many countries." }
              },
              {
                es: { word: "ciudad capital", definition: "La ciudad más importante de un país, donde suele estar el gobierno.", example: "Madrid es la ciudad capital de España." },
                en: { word: "capital city", definition: "The most important city of a country, usually where the government is.", example: "Madrid is the capital city of Spain." }
              },
              {
                es: { word: "océano", definition: "Una extensión muy grande de agua salada que cubre gran parte de la Tierra.", example: "El océano Atlántico separa Europa de América." },
                en: { word: "ocean", definition: "A very large area of salt water that covers a big part of the Earth.", example: "The Atlantic Ocean separates Europe from America." }
              },
              {
                es: { word: "isla", definition: "Una porción de tierra rodeada de agua por todas partes.", example: "Mallorca es una isla del Mediterráneo." },
                en: { word: "island", definition: "A piece of land with water all around it.", example: "Mallorca is an island in the Mediterranean." }
              },
              {
                es: { word: "desierto", definition: "Una zona de tierra muy seca donde casi nunca llueve.", example: "El Sáhara es el desierto más grande del mundo." },
                en: { word: "desert", definition: "A very dry area of land where it almost never rains.", example: "The Sahara is a very large desert in Africa." }
              },
              {
                es: { word: "selva tropical", definition: "Un bosque muy grande, caluroso y húmedo, con muchísimas plantas y animales.", example: "La Amazonia es una selva tropical de Sudamérica." },
                en: { word: "rainforest", definition: "A very big, hot and wet forest with a great many plants and animals.", example: "The Amazon is a rainforest in South America." }
              },
              {
                es: { word: "cordillera", definition: "Una cadena de montañas seguidas unas de otras.", example: "Los Andes son una cordillera muy larga." },
                en: { word: "mountain range", definition: "Many high peaks in a line, one after another.", example: "The Andes are a very long mountain range." }
              }
            ]
          },
          {
            id: "D-geografia-y-mundo-2",
            category: { es: "geografía y mundo", en: "geography and the world" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "volcán", definition: "Una montaña con un agujero por donde sale roca caliente del interior de la Tierra.", example: "El Teide es un volcán en la isla de Tenerife." },
                en: { word: "volcano", definition: "A mountain with a hole where hot rock comes out from inside the Earth.", example: "Teide is a volcano on the island of Tenerife." }
              },
              {
                es: { word: "hemisferio", definition: "Cada una de las dos mitades en que se divide la Tierra.", example: "España está en el hemisferio norte." },
                en: { word: "hemisphere", definition: "Each of the two halves of the Earth.", example: "Spain is in the northern hemisphere." }
              }
            ]
          },
          {
            id: "D-cultura-ocio-y-deporte-1",
            category: { es: "cultura, ocio y deporte", en: "culture, leisure and sport" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "museo", definition: "Un edificio donde se guardan y se muestran obras de arte o cosas del pasado.", example: "El domingo visitamos el museo del Prado." },
                en: { word: "museum", definition: "A building where you can see works of art or things from the past.", example: "On Sunday we visited the Prado Museum." }
              },
              {
                es: { word: "teatro", definition: "Un sitio donde se ven obras representadas por actores.", example: "Vieron una obra de teatro en el teatro romano." },
                en: { word: "theatre", definition: "A place where you watch actors perform a play live.", example: "They saw a play at the theatre." }
              },
              {
                es: { word: "cine", definition: "Un sitio o una sala donde se ven películas en una pantalla grande.", example: "Fueron al cine a ver una comedia." },
                en: { word: "cinema", definition: "A place where you watch films on a big screen.", example: "They went to the cinema to see a comedy." }
              },
              {
                es: { word: "concierto", definition: "Un espectáculo en directo donde se toca música para el público.", example: "Compró entradas para un concierto de rock." },
                en: { word: "concert", definition: "A live show where music is played for an audience.", example: "She bought tickets for a rock concert." }
              },
              {
                es: { word: "festival", definition: "Una celebración que dura varios días con actividades, música o comida.", example: "El festival de jazz se celebra en julio." },
                en: { word: "festival", definition: "A celebration that lasts several days, with activities, music or food.", example: "The jazz festival is in July." }
              },
              {
                es: { word: "biblioteca", definition: "Un sitio donde se guardan libros y donde se puede leer o estudiar.", example: "Estudia en la biblioteca tres tardes por semana." },
                en: { word: "library", definition: "A place with many books, where you can read or study.", example: "He studies in the library three afternoons a week." }
              },
              {
                es: { word: "libro", definition: "Un conjunto de páginas escritas y encuadernadas juntas.", example: "Le gusta leer un libro antes de dormir." },
                en: { word: "book", definition: "Many written pages joined together.", example: "She likes to read a book before going to sleep." }
              },
              {
                es: { word: "deporte", definition: "Una actividad física que se hace para competir o para mantenerse sano.", example: "El fútbol es su deporte favorito." },
                en: { word: "sport", definition: "A physical activity you do to compete or to stay healthy.", example: "Football is his favourite sport." }
              }
            ]
          },
          {
            id: "D-cultura-ocio-y-deporte-2",
            category: { es: "cultura, ocio y deporte", en: "culture, leisure and sport" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "afición", definition: "Algo que te gusta hacer en tu tiempo libre.", example: "La lectura es su gran afición." },
                en: { word: "hobby", definition: "Something you like doing in your free time.", example: "Reading is her favourite hobby." }
              },
              {
                es: { word: "manualidad", definition: "Una actividad en la que se hacen cosas con las manos, como pintar o recortar.", example: "Hacen una manualidad de papel en el centro." },
                en: { word: "craft", definition: "An activity where you make things with your hands, such as painting or cutting paper.", example: "They are doing a paper craft at the centre." }
              }
            ]
          },
          {
            id: "D-comunicacion-y-gestos-1",
            category: { es: "comunicación y gestos", en: "communication and gestures" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "saludar", definition: "Decir hola o algo amable a una persona cuando la ves.", example: "Le gusta saludar a los vecinos por la mañana." },
                en: { word: "greet", definition: "To say hello or something kind to a person when you see them.", example: "He likes to greet the neighbours in the morning." }
              },
              {
                es: { word: "despedirse", definition: "Decir adiós a una persona cuando te vas.", example: "Se despidió antes de cerrar la puerta." },
                en: { word: "say goodbye", definition: "To tell a person that you are leaving.", example: "She stopped to say goodbye before closing the door." }
              },
              {
                es: { word: "disculparse", definition: "Decir que sientes haber hecho algo mal.", example: "Se disculpó por llegar tarde." },
                en: { word: "apologise", definition: "To say that you are sorry for something you did wrong.", example: "He wanted to apologise for arriving late." }
              },
              {
                es: { word: "agradecer", definition: "Mostrar a una persona que valoras algo que ha hecho por ti.", example: "Le agradeció el regalo con una carta." },
                en: { word: "thank", definition: "To tell a person that you value something they did for you.", example: "She wrote a letter to thank him for the present." }
              },
              {
                es: { word: "preguntar", definition: "Hacer una pregunta para saber algo.", example: "Preguntó al médico qué medicina tenía que tomar." },
                en: { word: "ask", definition: "To say a question because you want to know something.", example: "You can ask the doctor which medicine to take." }
              },
              {
                es: { word: "responder", definition: "Contestar a algo que te han dicho o preguntado.", example: "Tardó en responder al mensaje." },
                en: { word: "reply", definition: "To give an answer to something someone said or wrote to you.", example: "He took a long time to reply to the message." }
              },
              {
                es: { word: "conversación", definition: "Una charla entre dos o más personas.", example: "Tuvieron una conversación larga por teléfono." },
                en: { word: "conversation", definition: "A talk between two or more people.", example: "They had a long conversation on the phone." }
              },
              {
                es: { word: "escuchar", definition: "Prestar atención a lo que dice otra persona.", example: "Le cuesta escuchar cuando hay ruido." },
                en: { word: "listen", definition: "To pay attention to what another person says.", example: "It is hard for her to listen when there is noise." }
              }
            ]
          },
          {
            id: "D-comunicacion-y-gestos-2",
            category: { es: "comunicación y gestos", en: "communication and gestures" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 2,
            words: [
              {
                es: { word: "sonreír", definition: "Hacer con la cara una expresión de alegría mostrando los dientes.", example: "Sonrió al ver a su hijo." },
                en: { word: "smile", definition: "To show with your face that you are happy.", example: "Photos of her son always make her smile." }
              },
              {
                es: { word: "abrazar", definition: "Pasar los brazos alrededor de una persona como muestra de cariño.", example: "Se abrazaron al reencontrarse." },
                en: { word: "hug", definition: "To put your arms around a person to show you care about them.", example: "They always hug when they meet again." }
              }
            ]
          },
          {
            id: "D-comunidad-y-tradiciones-1",
            category: { es: "comunidad y tradiciones", en: "community and traditions" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "colectivo local", definition: "El grupo de personas que se unen en un mismo lugar para cosas comunes.", example: "El colectivo local del pueblo se reúne cada domingo." },
                en: { word: "local group", definition: "People from the same place who meet to do things together.", example: "The local group in the village meets every Sunday." }
              },
              {
                es: { word: "amistad", definition: "La relación de cariño y confianza entre personas amigas.", example: "Cuida su amistad desde el colegio." },
                en: { word: "friendship", definition: "The feeling of care and trust between friends.", example: "Their friendship began at school." }
              },
              {
                es: { word: "pareja sentimental", definition: "Las dos personas que tienen una relación amorosa.", example: "Lleva cinco años con su pareja sentimental." },
                en: { word: "couple", definition: "Two people who have a loving relationship.", example: "They have been a couple for five years." }
              },
              {
                es: { word: "vecindario", definition: "El conjunto de personas que viven en la misma zona de una ciudad.", example: "En el vecindario se avisan cuando pasa algo raro." },
                en: { word: "neighbourhood", definition: "An area of a city and the people who live there.", example: "In our neighbourhood, people tell each other when something strange happens." }
              },
              {
                es: { word: "familia", definition: "El grupo de personas unidas por parentesco: padres, hijos, hermanos, abuelos.", example: "Pasa los domingos con su familia." },
                en: { word: "family", definition: "A group of related people: parents, children, brothers, sisters, grandparents.", example: "He spends Sundays with his family." }
              },
              {
                es: { word: "celebración", definition: "Un acto que se hace para festejar algo importante.", example: "Hizo una celebración por su cumple." },
                en: { word: "celebration", definition: "A party or an event for something important.", example: "She had a celebration when she finished her studies." }
              },
              {
                es: { word: "cumpleaños", definition: "El día del año en que una persona cumple un año más.", example: "Celebramos el cumpleaños con una tarta." },
                en: { word: "birthday", definition: "The day each year when a person becomes one year older.", example: "We had a cake for his birthday." }
              },
              {
                es: { word: "boda", definition: "La ceremonia en que dos personas deciden vivir juntas como pareja.", example: "Le invitaron a la boda de su prima." },
                en: { word: "wedding", definition: "The ceremony when two people get married.", example: "They invited her to her cousin's wedding." }
              }
            ]
          },
          {
            id: "D-comunidad-y-tradiciones-2",
            category: { es: "comunidad y tradiciones", en: "community and traditions" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "tradición", definition: "Una costumbre que pasa de padres a hijos durante mucho tiempo.", example: "Comer doce uvas en Nochevieja es una tradición." },
                en: { word: "tradition", definition: "A custom that parents pass on to their children over many years.", example: "Eating twelve grapes on New Year's Eve is a tradition in Spain." }
              },
              {
                es: { word: "Navidad", definition: "La fiesta que se celebra a finales de diciembre en muchos países.", example: "En Navidad se reúne toda la familia." },
                en: { word: "Christmas", definition: "The holiday celebrated at the end of December in many countries.", example: "The whole family gets together at Christmas." }
              }
            ]
          },
          {
            id: "D-derechos-digitales-y-verificacion-1",
            category: { es: "derechos digitales y verificación", en: "digital rights and checking facts" },
            chunkIndex: 0,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "huella digital", definition: "La información que dejas en internet cuando navegas, escribes o compras.", example: "Cada vez que publicas algo dejas huella digital." },
                en: { word: "digital footprint", definition: "The information you leave on the internet when you browse, write or buy.", example: "Every time you post something, you leave a digital footprint." }
              },
              {
                es: { word: "datos personales", definition: "Información sobre una persona, como el nombre, la dirección o el DNI.", example: "No compartas tus datos personales con desconocidos." },
                en: { word: "personal data", definition: "Information about a person, such as their name, address or identity number.", example: "Do not share your personal data with strangers." }
              },
              {
                es: { word: "consentimiento digital", definition: "Decir que sí de forma clara a usar tus datos en una página o aplicación.", example: "La web te pide consentimiento digital para usar cookies." },
                en: { word: "digital consent", definition: "Saying yes clearly to the use of your data by a website or an app.", example: "The website asks for your digital consent before using cookies." }
              },
              {
                es: { word: "cookies", definition: "Pequeños archivos que una página web guarda en tu aparato para recordar tus visitas.", example: "La página pregunta si aceptas las cookies." },
                en: { word: "cookies", definition: "Small files a website saves on your device to remember your visits.", example: "The page asks if you accept cookies." }
              },
              {
                es: { word: "suplantación de identidad", definition: "Cuando alguien se hace pasar por ti en internet para engañar a otros.", example: "Le hackearon la cuenta y sufrieron suplantación de identidad." },
                en: { word: "online impersonation", definition: "When someone pretends to be you on the internet to trick others.", example: "Someone got into her account and used it for online impersonation." }
              },
              {
                es: { word: "bulo", definition: "Una noticia falsa que se difunde como si fuera verdad.", example: "No compartas el mensaje sin comprobar que no sea un bulo." },
                en: { word: "hoax", definition: "A false story that people share as if it were true.", example: "Do not share the message before you check that it is not a hoax." }
              },
              {
                es: { word: "noticia falsa", definition: "Una información inventada que se presenta como verdadera para confundir.", example: "Esa noticia falsa se desmintió en televisión." },
                en: { word: "fake news", definition: "Made-up information that looks like real news.", example: "They said on television that the story was fake news." }
              },
              {
                es: { word: "verificar información", definition: "Comprobar si una noticia o un dato es verdadero antes de difundirlo.", example: "Verifica la información antes de reenviar el mensaje." },
                en: { word: "fact-check", definition: "To make sure that a piece of news is true before you share it.", example: "Always fact-check a story before you send it to others." }
              }
            ]
          },
          {
            id: "D-derechos-digitales-y-verificacion-2",
            category: { es: "derechos digitales y verificación", en: "digital rights and checking facts" },
            chunkIndex: 1,
            chunkCount: 2,
            tier: 3,
            words: [
              {
                es: { word: "contraseña segura", definition: "Una contraseña larga y difícil de adivinar que protege tu cuenta.", example: "Usa una contraseña segura con números y símbolos." },
                en: { word: "strong password", definition: "A long secret word, hard to guess, that protects your account.", example: "Use a strong password with numbers and symbols." }
              },
              {
                es: { word: "doble verificación", definition: "Un paso extra de seguridad que pide un código aparte de la contraseña.", example: "Activa la doble verificación en tu correo." },
                en: { word: "two-step verification", definition: "An extra safety step that asks for a code as well as your password.", example: "Turn on two-step verification in your email." }
              }
            ]
          }
        ]
      }
    ]
  };

  if (typeof window !== 'undefined') window.DATA = DATA;
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
})();
