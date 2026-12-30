# Producto — Routime

> Qué es Routime, qué ofrece y qué no hace. Los principios de la suite están en [`spec.md`](spec.md), y para
> quién es, en [`accesibilidad.md`](accesibilidad.md): aquí solo está lo propio de Routime.
>
> 🌐 **Other language:** [English](../en/product.md)

## 1. Qué es Routime

Routime es una **aplicación web de actividades de terapia ocupacional** para
personas con discapacidad intelectual. Está pensada para que la persona usuaria
pueda practicar habilidades de la vida diaria de forma **autónoma**, sin necesidad
de que un profesional esté presente en cada momento.

### 1.1 Qué es y qué no es

**Es:**
- Una herramienta de práctica autónoma y refuerzo entre sesiones
- Un complemento a la intervención profesional (familia, terapeuta, profesor)
- Una aplicación usable sin conocimientos técnicos
- Una PWA instalable en el dispositivo de la persona usuaria

**No es:**
- Un sustituto del profesional de terapia ocupacional
- Una herramienta de evaluación clínica estandarizada
- Un registro de datos personales (no guarda información personal identificable)
- Una red social ni un sistema con conexión a internet obligatoria

### 1.2 Quién la usa

**Usuario final (persona con discapacidad intelectual):**
- Practica las actividades de forma autónoma o con apoyo puntual
- Necesita una interfaz accesible, clara y sin presión

**Familias:**
- Encuentran una herramienta para trabajar en casa
- Acompañan y supervisan el uso diario
- Observan progreso a través de las estrellas ⭐

**Terapeutas ocupacionales y profesores:**
- Seleccionan actividades que se ajustan a objetivos terapéuticos concretos
- Usan la aplicación como complemento entre sesiones
- Pueden leer la guía de uso en [`equipo.md`](equipo.md)

## 2. Las seis áreas

Routime trabaja **6 áreas terapéuticas** (módulos):

| Módulo | Área | Objetivo principal |
|--------|------|-------------------|
| 🎯 Puntería y manos | Coordinación y motricidad | Movimientos precisos con manos y dedos, coordinación ojo-mano |
| 📋 Mi día a día | Autonomía y hogar | Habilidades para la vida diaria independiente |
| 🧠 Memoria y atención | Memoria y atención | Memoria visual y auditiva, atención y concentración |
| 🔢 Pensar y contar | Razonamiento y matemáticas | Lógica, matemáticas y estrategias |
| 💬 Lenguaje y comprensión | Lenguaje y comunicación | Vocabulario, comprensión, expresión |
| 💜 Emociones | Emociones y relaciones | Reconocimiento y regulación emocional, habilidades sociales |

El catálogo completo, área por área y actividad por actividad, está en
[`actividades.md`](actividades.md). El propósito terapéutico específico de cada
actividad está en [`equipo.md`](equipo.md).

## 3. Entrenar con simulación de la vida diaria

Las actividades son **herramientas de entrenamiento**, no ejercicios aislados
de la vida real. En la medida en que el objetivo terapéutico lo permita,
cada actividad se construye como una **simulación de la vida diaria**: una
escena reconocible (cocina, tienda, calle, un chat, una rutina matutina,
una emergencia) en la que la persona toma una **decisión** y ve su
**consecuencia inmediata** en el espacio seguro de la app. La simulación
es el **vehículo**; el principio pedagógico que la sostiene es el
**aprendizaje significativo** (en el sentido de Ausubel y Novak): la
práctica se ancla en lo que la persona ya sabe y se cierra con una
transferencia explícita a su vida diaria, de modo que lo entrenado se
retenga y se use fuera de la app.

Esto se aplica a todas las formas que ya usa el catálogo:

- **Escena + decisión** (p. ej. `situations`, `what-first`, `what-do-i-need`,
  `where-to-store`, `emergencies`, `street`).
- **Diálogo o chat seguro** (p. ej. `safe-chat`, `post-or-not`, `bullying-chat`).
- **Rutina paso a paso** (p. ej. `routines`, `house`, `task-list`, `my-agenda`).

La anatomía obligatoria de una ronda de simulación es:

1. **Contexto**: una escena reconocible (imagen + frase corta en
   `instruccion`) ancla la práctica en la vida diaria y en los
   conocimientos previos que la persona ya tiene en casa.
2. **Decisión**: 3–6 opciones grandes sobre las que la persona puede actuar.
3. **Consecuencia con feedback**: `App.feedback.success()` celebra la
   buena elección; `App.feedback.encourage()` acompaña la incorrecta
   sin puntuarla como error.
4. **Ayuda socrática**: cada fallo → `mostrarPista()`, sin desvelar la respuesta; la
   explicación (`mostrarExplicacion()`) llega al acertar (regla 12 de [`accesibilidad.md`](accesibilidad.md) §4).
5. **Transferencia**: una frase final conecta lo practicado con el
   momento del día en el que será útil (la clave `transferencia`) —
   es lo que convierte una ronda simulada en aprendizaje significativo.

Además, al diseñar su contenido, cada actividad debe respetar los
cuatro **anclajes del aprendizaje significativo**:

- **Vocabulario cotidiano**: palabras y pictogramas que la persona ya
  maneja en casa (pan, camiseta, perro) — nunca vocabulario clínico
  o taxonómico en la interfaz.
- **Conectado con su vida**: estímulos tomados del entorno real de la
  persona (una tienda cercana, su rutina matutina real), no ejemplos
  abstractos.
- **Personalización ligera cuando proceda**: un avatar estable o un
  campo de nombre aumenta la propiedad sobre lo aprendido
  (ver `tools/piano-keys/`).
- **Práctica espaciada**: `localStorage` guarda el nivel alcanzado; la
  landing sugiere retomar ese nivel y no uno aleatorio.

## 4. Entrenar una habilidad pura

El producto reconoce **explícitamente** un segundo vehículo junto a la
simulación: el **entrenamiento de habilidad pura** (memoria secuencial,
motricidad fina, lógica, puzzles, percepción espacial). Es una
**decisión de diseño priorizada**, no una excepción a justificar caso
por caso.

La diferencia operativa entre los dos vehículos:

| | Simulación (§3) | Habilidad pura (§4) |
|---|---|---|
| Vehículo preferente | Sí — el producto prefiere simular siempre que el objetivo terapéutico lo permita | Válido, no equivalente; ocupa un segundo plano justificado |
| Estímulo que es contexto | Una escena reconocible | El propio estímulo (piano, cuadrícula, piezas, secuencia) **es** el contexto |
| Cuándo se prioriza | Cuando hay una decisión cotidiana que entrenar | Cuando el objetivo es la habilidad (memoria, motricidad, lógica) sin una decisión cotidiana plausible |
| Contrato | Completo: `contexto` + `instruccion` + `pistas` + `explicacion` + `transferencia` + feedback + cableado socrático | Relajado: `contexto` y `transferencia` cuando aporten; `pistas` y `explicacion` cuando aporten; **feedback** (`success` + `encourage`) **siempre**; entrada priorizada como tal en [`tecnico.md`](tecnico.md) |
| Justificación documental | Cobertura por defecto | Decisión de diseño priorizada (no "excepción") |

Actividades del catálogo que aplican este vehículo: `blocks`,
`builders`, `catch`, `coloring`, `connect-dots`, `differences`, `ecos`, `emotions`, `fit`,
`pairs`, `path`, `piano-keys`,
`tracing`, `turns-mirrors`, `where-is`.

> Forzar una escena donde el estímulo ya es contexto satura la pantalla
> y rompe la regla 10 de las 13 de accesibilidad (máximo de opciones
> visibles). El producto **rechaza** las simulaciones forzadas: añadir
> un decorado a una habilidad pura para "cumplir el contrato" es un
> antipatrón. Ver §7.

## 5. Cómo habla una actividad

La lista cerrada de patrones prohibidos está en [`spec.md`](spec.md) §2.8. Además, cada actividad sigue estas
disciplinas. La guía práctica está en [`guia-crear-elementos.md`](guia-crear-elementos.md) §5 y §6.

1. **Didáctica.** `instruccion` anuncia el objetivo en una frase corta. Hay un ejemplo antes de la primera ronda y el
   botón "ver pista" está siempre a mano.
2. **Animación con cuidado.** Guía la mirada, no decora: lenta (300 ms o más) y un solo elemento a la vez.
3. **Relato cercano.** La actividad ocurre en una escena reconocible. El relato no añade pantallas obligatorias ni retrasa
   la práctica.
4. **Buen texto.** Frases de hasta 12 palabras, voz activa, segunda persona e imperativos positivos.
5. **Una sola llamada a la acción por pantalla.** La última invita a jugar otra vez o a volver al menú, nunca a compartir
   una puntuación.
6. **Recompensas con moderación.** Una estrella por cada actividad o ronda terminada, también al repetirla. Una
   respuesta suelta no gana estrellas, y nunca se restan.

El tono es calmado: la persona practica porque la actividad es atractiva, no porque la empujemos.

## 6. Logros

Los logros son hitos calculados a partir del progreso guardado (política común de la suite, [`spec.md`](spec.md) §2.6). La cuadrícula de logros es una pieza de diseño: sirve para diseñar los logros y su catálogo. Ninguna página de la app la pinta, ni "Sobre la app" ni el menú.

| Icono | Id | Nombre | Regla | Descripción |
|-------|----|--------|-------|-------------|
| ⭐ | `firstStar` | Primera estrella | Al menos 1 estrella | Consigue tu primera estrella. |
| 🌟 | `tenStars` | Diez estrellas | Al menos 10 estrellas | Consigue diez estrellas en total. |
| 🧩 | `tenActivities` | Diez actividades | Estrellas en 10 actividades distintas | Consigue alguna estrella en diez actividades distintas. |
| 🎓 | `allModules` | Todos los módulos | Estrellas en al menos una actividad de cada módulo del menú | Haz al menos una actividad de cada módulo del menú. |
| 🌅 | `routineStar` | Mi rutina | Estrella en la actividad de rutinas | Consigue una estrella en la actividad de rutinas. |

Notas:

- "Todos los módulos" no exige la actividad de cuerpo y relaciones: es una decisión de diseño para que el logro no dependa de esa actividad.
- Los textos de cada logro (`achievement<Id>` y `achievement<Id>Desc`) deben existir en `es` y `en` a la vez (§B.2 de `CLAUDE.md`).
- No hay logros de racha: la política de la suite no usa rachas de días ([`spec.md`](spec.md) §2.6, punto 3). El logro "tres días seguidos" se retiró por ese motivo.

## 7. Lo que Routime no hace

Además de los límites comunes ([`spec.md`](spec.md) §2):

| No | Por qué |
|---|---|
| Sustituir a la persona profesional de terapia ocupacional | Es un complemento entre sesiones |
| Trabajar la motricidad gruesa ni la coordinación postural | Hacen falta espacio físico y acompañamiento presencial |
| Ofrecer trabajo en equipo en tiempo real | La app es individual y no conecta a varias personas |
| Evaluar automáticamente la expresión oral | El reconocimiento de voz no es bastante fiable para evaluar |
| Ejercicios abstractos sin relación con la vida real | Se entrena con simulaciones (§3) o con habilidad pura (§4) |
| Simulaciones forzadas en una habilidad pura | La escena satura la pantalla cuando el estímulo ya es el contexto (§4) |

## 8. Cuándo un cambio está bien

Además de [`spec.md`](spec.md) §4:

1. La persona puede hacer esa actividad sin ayuda.
2. La actividad elige su vehículo: simulación (§3), preferente, o habilidad pura (§4).
3. El contenido respeta los cuatro anclajes de §3 y cierra con una `transferencia` cuando aporta.
4. Las demás actividades siguen funcionando igual.
