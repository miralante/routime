# Información técnica

> Documentación para desarrolladores que quieran entender, mantener o ampliar Routime.
>
> Mapa de la documentación del repo:

El alcance, la audiencia y las reglas de producto están en
[`spec.md`](spec.md). Este documento es la fuente canónica de las decisiones
técnicas y de implementación.

| Documento | Qué contiene | Cuándo leerlo |
|---|---|---|
| `CLAUDE.md` | Flujo operativo y coordinación para agentes IA | Solo si el cambio lo realiza un agente IA |
| `doc/<es\|en>/tecnico.md` (este) | Arquitectura, APIs del núcleo, contratos y recetas de desarrollo | Al desarrollar o modificar módulos |
| Historial del proyecto | Sigue en Git (`git log`); sin hoja de ruta externa. |
| `README.md` | Presentación breve, cómo ejecutar y desplegar | Primer contacto con el repo |
| `agent.md` | Puntero de compatibilidad hacia `CLAUDE.md` | No usar como fuente |

Cada materia tiene una única fuente canónica: producto en `spec.md`, técnica
en este documento, i18n en `i18n.md` (y `../en/i18n.md`). El roadmap
cerrado del proyecto vive en
`git log`. `CLAUDE.md` solo regula el flujo de trabajo de los agentes IA y no
redefine estas reglas.

---

## 1. Producto y restricciones

Aplicación web de terapia ocupacional para personas con discapacidad intelectual, usable **de forma autónoma** (sin profesional al lado). Interfaz en español de España, en Lectura Fácil.

### Restricciones técnicas innegociables

- **HTML5 + CSS3 + JavaScript vanilla.** Sin frameworks, bundlers, build step,
  backend ni dependencias npm de ejecución. El `package.json` de la raíz solo
  contiene comprobaciones de desarrollo y CI, incluido Playwright; la app sigue
  siendo estática. Consulta [`CI-CD.md`](https://github.com/miralante/apptonomia/blob/main/CI-CD.md) para los comandos de
  prueba y [`CI-CD.md`](../../CI-CD.md) para el despliegue.
- **Scripts clásicos**, no ES modules (compatibilidad con `file://` y navegadores viejos).
  Todo el código compartido se expone en `window.App.*`.
- **Sin CDNs de JS.** Única excepción externa: Google Fonts (Atkinson Hyperlegible y Nunito).
- **Persistencia solo en `localStorage`.** Sin login, sin cookies, sin datos personales,
  sin analítica.
- **PWA offline-first**: `manifest.json` + `sw.js` (network-first con caché de respaldo del app shell).
- **Estilo de código**: JS estilo ES5 en las herramientas (`var`, funciones clásicas,
  IIFE con `'use strict'`); nombres de variables/funciones e identificadores en
  inglés siempre que se toque un archivo — el código pertenece al ámbito
  tecnológico. Comentarios también en inglés. Excepción: los propios textos de
  interfaz (`strings.es.js`, contenido de `data.js` como palabras o frases) van
  en el idioma que representan. Archivos existentes en español (identificadores
  o comentarios) se migran al tocarlos, no de golpe.

### 1.1 Hosting y despliegue

La app se sirve como **Cloudflare Workers static assets** mediante el
Git connector. Workers Builds publica los pushes a `main`; GitHub
Actions valida por separado. La raíz del repo es el directorio de
assets, sin paso de build de la app. La URL canónica y el detalle
operativo — `wrangler.toml`, headers, rutas, rollback y workflow
opcional de Pages — están en [`CI-CD.md`](../../CI-CD.md).
La matriz completa de pruebas y publicación está en
[`CI-CD.md`](https://github.com/miralante/apptonomia/blob/main/CI-CD.md). Aquí bastan cinco cosas:

- **Sin paso de build de la app.** La raíz del repo *es* el directorio
  de assets. El `package.json` de la raíz solo contiene herramientas
  de desarrollo y CI; la app no tiene dependencias npm de ejecución.
- **`wrangler.toml` define el Worker y los assets estáticos.** No lo
  conviertas a Cloudflare Pages ni añadas un `_redirects` catch-all.
  Cada directorio usa su propio `index.html` para las rutas profundas.
- **Las cabeceras de caché viven en `_headers`** en la raíz del repo.
  Cloudflare las lee en cada deploy. Los HTML de entrada y `sw.js`
  se fuerzan a `must-revalidate`; los JS/CSS/imágenes versionados
  obtienen caché inmutable de 1 año. Cuando cambies la política de
  caché, edita `_headers` y no el panel de Cloudflare.
- **`manifest.json` y `sw.js` deben usar rutas relativas** (empezar
  por `./`) para que la app funcione en cualquier host sin tocarlos.
- **Los ajustes del dashboard** controlan los dominios y las rutas
  activos. El Worker y las URLs canónicas están en `CI-CD.md`.

El service worker **nunca cachea ni sirve redirecciones.** El handler
`fetch` de `sw.js` solo guarda en caché respuestas con `status === 200`
y, como fallback offline, devuelve un HTML inline mínimo "Sin
conexión" sin cabecera `Location`. Es deliberado: Safari rechaza una
navegación de nivel superior servida por el SW que lleve una
redirección ("Response served by service worker has redirections") y,
además, Cloudflare nunca devuelve redirecciones para nuestros archivos
estáticos, así que cachearlas solo introduciría riesgo en la ruta
offline.

### 1.2 Soporte cross-browser — Safari de Apple es un target de primer nivel

La audiencia objetivo usa **iPhone e iPad** como dispositivo principal.
Esto significa que **Safari (WebKit) es un target de primer nivel**, no
un fallback oportunista. Todo cambio debe verificarse en WebKit antes
de hacer merge, no solo en Chromium.

Reglas prácticas que se derivan de esto:

- **Mantente en scripts clásicos y código estilo ES5.** Nada de ES
  modules, ni `import`/`export`, ni `let`/`const` en el nivel
  superior, ni arrow functions en `tools/`. Todo se publica en
  `window.App.*`. Es también la regla que permite que la app
  funcione desde `file://` para uso offline.
- **Usa `var`, expresiones de función clásicas e IIFE con
  `'use strict'`.**
- **Nada de Web APIs modernas sin feature-check.** Prefiere el
  subconjunto mínimo que funcione en el Safari actual de la versión
  de iOS más antigua que aún soportemos. Si necesitas una API más
  reciente, protégela con `'apiName' in navigator` (o equivalente)
  y ofrece un fallback elegante.
- **Registra el service worker desde cada punto de entrada**, no
  solo desde `index.html`. El `index.html` raíz, `about/`,
  `legal/` y cada `tools/<slug>/index.html`
  deben llamar a `navigator.serviceWorker.register(...)` con la ruta
  relativa correcta. Motivo: si el usuario llega directamente a una
  página (marcador, icono de pantalla de inicio, enlace externo,
  recarga) y el SW no se ha registrado en esa sesión, Safari puede
  fallar la siguiente navegación con el mensaje genérico
  "Safari no puede abrir la página".
- **Sin CDNs de JavaScript.** Los scripts externos bloqueados por
  las políticas cross-origin de Safari son una fuente habitual de
  reportes del tipo "en Chrome va, en Safari no". Todo el código
  compartido está commiteado en `assets/js/` y se carga con rutas
  relativas.
- **La comprobación cross-browser es manual para cambios relevantes.**
  En actividades nuevas o cambios de navegación, service worker o
  layout, ejecuta `node scripts/browser/cross-browser.js <slug>` antes del
  merge. Comprueba Chromium, Firefox y WebKit en escritorio y tamaños
  móviles. CI instala Playwright y ejecuta la suite UI de Chromium,
  el crawler y los checks del service worker; consulta [`CI-CD.md`](https://github.com/miralante/apptonomia/blob/main/CI-CD.md).

---

## 2. Arquitectura y diseño modular

El proyecto tiene **tres niveles de modularidad**:

```
Routime/
├── index.html             # Nivel 0: redirección a index.html
├── index.html        # landing = menú de actividades (9 módulos) + entrada de la PWA
├── assets/                # Nivel 1: NÚCLEO COMPARTIDO
│   ├── css/tokens.css     #   variables de diseño (colores, tipografía, táctil)
│   ├── css/base.css       #   reset, foco visible, prefers-reduced-motion
│   ├── css/components.css #   componentes reutilizables (.btn, .card, …)
│   ├── js/utils.js        #   window.App.utils
│   ├── js/i18n.js         #   window.App.i18n
│   ├── js/tts.js          #   window.App.tts
│   ├── js/storage.js      #   window.App.storage
│   ├── js/feedback.js     #   window.App.feedback
│   ├── js/money.js       #   window.App.dinero (actividades de euros)
│   └── img/               #   pictogramas SVG e iconos PWA; la interfaz usa primero iconos del sistema y emojis para gráficos simples; si hace falta algo más, usar imágenes libres descargadas localmente desde fuentes CC0 o de uso libre
├── tools/<slug>/          # Nivel 2: una carpeta por ACTIVIDAD (65 actuales)
│   ├── index.html         #   estructura y carga de assets
│   ├── app.js             #   solo lógica
│   ├── data.js            #   solo datos
│   ├── strings.es.js      #   textos en español
│   ├── strings.en.js      #   textos en inglés
│   └── styles.css         #   solo estilos específicos (< 150 líneas)
├── manifest.json          # PWA
├── sw.js                  # Service worker: lista de caché + VERSION (§7)
├── firebase.json          # Hosting (despliegue)
└── .firebaserc            # Proyecto Firebase: Routime
```

### 2.1 Nivel 1 — Núcleo compartido (`assets/`)

Un cambio aquí afecta a **todas** las actividades. `i18n.js` debe cargar después de
`utils.js` y antes de `tts.js`/`feedback.js`, porque ambos leen el idioma activo.
Después del núcleo se carga **solo** `strings.<locale>.js`, seguido de `data.js` y
`app.js`. La carga condicional exacta está documentada en §6.2 y forma parte de la
anatomía estándar de §4.

### 2.2 Nivel 2 — Módulos terapéuticos (agrupación de la landing)

Las actividades se agrupan en **9 módulos** (áreas terapéuticas). Cada módulo es solo
una `<section class="module">` en `index.html` con dos variables CSS de acento —
no hay código por módulo:

| Módulo | Área | Token de color | Actividades |
|---|---|---|---|
| 🎯 Puntería y manos | Coordinación y motricidad | `--mod-coordinacion` (azul) | catch, connect-dots, tracing, coloring, piano-keys, builders |
| 📋 Mi día a día | Autonomía y hogar | `--mod-secuencia` (verde) | routines, house, situations, signs, times-of-day, what-first, what-do-i-need, where-to-store, task-list, my-agenda, emergencies, phone-numbers, my-details, healthy-food, education-norms |
| 🚶 Salir a la calle | Movilidad y vida fuera de casa | `--mod-calle` (ocre) | street, shopping, shop, what-to-wear |
| 💻 Actividades digitales | Uso seguro del móvil e internet | `--mod-digital` (índigo) | safe-chat, bullying-chat, post-or-not, social-safety, phishing-alert |
| 🧠 Memoria y atención | Memoria y atención | `--mod-memoria` (naranja) | pairs, differences, whats-missing, ecos, turns-mirrors, blocks, where-is, path, fit, theatre |
| 💬 Lenguaje y comprensión | Lenguaje y comunicación | `--mod-lenguaje` (frambuesa) | comedy-club, idioms, double-meaning, categories, sentence, words, vocabulary, dictionary, spelling, colored-spelling, word-search |
| 💜 Emociones | Emociones y relaciones | `--mod-emocional` (morado) | emotions, calm, friends, my-body, good-manners, self-esteem, resilience, trust-circle |
| 💗 Cuerpo y relaciones | Educación afectivo-sexual | `--mod-cuerpo` (terracota) | sexual-health |

> **Nota multi-área**: una actividad puede trabajar más de un área terapéutica
> (por ejemplo, una actividad puede entrenar coordinación y también lenguaje y
> escritura). En la landing aparece **una sola vez**, dentro de su **módulo
> principal**: el que mejor representa su objetivo principal. Los módulos
> terapéuticos sirven para navegar; las áreas se reflejan en la descripción de
> cada actividad en [`equipo.md`](equipo.md). El catálogo global se reconstruye a
> partir de los slugs reales en `tools/` (verificado por `scripts/checks/check.js`).

Cada token tiene su par suave: `--mod-<x>` y `--mod-<x>-suave` (fondos).

Cada página de actividad dice su módulo en el body, `<body data-module="<x>">`, y
`components.css` da al título de la cabecera el color de ese módulo. El `styles.css` de
una actividad nunca lo fija. `scripts/checks/check.js` compara el atributo con la
sección de la portada.

El aspecto de la pregunta (`.prompt`), del dibujo grande (`.pictogram-large`), de las
tarjetas de menú (`.card-tile-activity`) y de la pantalla final (`#endScreen`) se define
una sola vez en `components.css`. La hoja de una actividad solo tiene lo que es distinto en ella.

El catálogo funcional está en [`actividades.md`](actividades.md) y el propósito
terapéutico en [`equipo.md`](equipo.md).

### 2.3 Nivel 3 — Actividades (`tools/<slug>/`)

Cada actividad es **autónoma y aislada**:

- No comparte estado con otras actividades (cada una lee/escribe solo su clave de storage).
- No importa nada de otra carpeta `tools/`.
- Funciona si se abre su `index.html` directamente.
- Separación estricta: datos en `data.js` (formato documentado en comentario de
  cabecera), lógica en `app.js`, un archivo de texto por idioma
  (`strings.es.js` / `strings.en.js`) y estilos propios en `styles.css`
  (< 150 líneas, usando los tokens del núcleo).

### 2.4 Landing pública (raíz del proyecto)

El `index.html` raíz es la **cara pública** del proyecto: una landing estática,
apta para SEO, que presenta la app y enlaza hacia ella. **No** es la aplicación
en sí: cada actividad es una página independiente bajo `tools/<slug>/`.

Hasta el 7 de octubre de 2026 esta landing vivía en `site/`, y el `index.html`
raíz era un simple trampolín con `meta refresh` hacia `index.html`. Ahora la
landing **es** el `index.html` raíz y `site/` ya no existe: `/site/` devuelve 404.
Los cuatro ficheros que la componían viven en la raíz:

```
├── index.html        # marcado de la landing, meta SEO, JSON-LD, selector de idioma
├── styles.css        # estilos exclusivos de la landing (anclas, .tarjeta-cta, .pasos)
├── strings.es.js     # copia en español, registrada con App.i18n.register
└── strings.en.js     # copia en inglés (paridad obligatoria)
```

**Por qué en la raíz**: la landing necesita sus propias meta-etiquetas SEO
(canonical, Open Graph, Twitter Card, JSON-LD) que contaminarían el shell de
actividades. Al vivir en la raíz, cada sección sigue incluyendo su propio
`index.html` real y Cloudflare resuelve la portada automáticamente (ver §1.1).
Este es el mismo criterio que siguen ya `sinonimia`, `teclatlon` y `ludia` en la
suite.

Al estar en la raíz, sus rutas son relativas a la raíz y **no** llevan prefijo
`../`: `assets/css/base.css`, `tools/<slug>/`, `strings.es.js`, `styles.css`.

**Cuando añadas un archivo nuevo en la raíz** (por ejemplo, una sección nueva,
una ilustración o una variación de copia), añádelo al array `FILES`
de `sw.js` y bumpea `VERSION`. Sin el bump, los usuarios con la PWA instalada
siguen viendo el shell antiguo. Es la misma regla documentada en `CLAUDE.md`
y se aplica a cualquier archivo cacheado.

**Proyectos de la suite y dónde está su landing**:

| Proyecto | Landing | `tools/` | Notas |
|---|:---:|:---:|---|
| `routime` | raíz (`index.html`) | ✅ (64) | La landing hace de menú de actividades. |
| `calculia` | `site/` | ✅ (15) | Catálogo didáctico. |
| `memofun` | `site/` | ✅ (1) | Flashcards; el catálogo de barajas vive en `decks/concepts/`. |
| `okeymoney` | `site/` | ✅ (8) | App de finanzas; la landing lleva al `index.html` raíz. |
| `sinonimia` | raíz (`index.html`) | — | Sin catálogo `tools/<slug>/`. |
| `teclatlon` | raíz (`index.html`) | — | App de mecanografía a pantalla completa. |
| `ludia` | raíz (`index.html`) | — | Juegos de mesa y puzles. |
| `apptonomia` | raíz (`index.html`) | — | Metaproyecto: es la landing de la suite. |

---

## 3. API del núcleo compartido (referencia)

### 3.1 `window.App.utils` (`utils.js`)

| Función | Firma | Descripción |
|---|---|---|
| `shuffle` | `(array) → array` | Copia barajada (Fisher-Yates). **Nunca** `sort(() => Math.random()-0.5)` |
| `$` | `(selector) → Element` | Atajo de `querySelector` |
| `$$` | `(selector) → Array<Element>` | Atajo de `querySelectorAll` (devuelve Array real) |
| `hoy` | `() → 'YYYY-MM-DD'` | Fecha local de hoy (para rutinas diarias) |
| `reducedMotion` | `() → boolean` | true si el sistema pide menos animación |

### 3.2 `window.App.tts` (`tts.js`)

| Función | Firma | Descripción |
|---|---|---|
| `speak` | `(texto, [onEnd])` | Lee en el idioma activo (`App.i18n.lang()`: es-ES o en-US) a velocidad 0.9. Cancela la lectura anterior. Si no hay síntesis disponible, llama a `onEnd` igualmente |
| `stop` | `()` | Detiene la lectura |
| `disponible` | `boolean` | Si el navegador soporta speechSynthesis |

### 3.3 `window.App.i18n` (`i18n.js`)

Sistema ES/EN. Idioma activo: `?lang=`, después `localStorage['routime:locale']` y, si no
hay nada guardado, los idiomas del navegador (`navigator.languages`). Cambiar de idioma repinta
la página sin recargarla.
**Referencia completa de la arquitectura y receta para añadir un idioma nuevo: `i18n.md`.**

| Función | Firma | Descripción |
|---|---|---|
| `locale` | `() → 'es'\|'en'` | Idioma activo |
| `setLocale` | `(loc)` | Guarda el idioma. Recarga la página solo si no ha registrado `LocalePicker.repaint(fn)` |
| `lang` | `() → 'es-ES'\|'en-US'` | Código BCP-47 para `App.tts.speak` |
| `register` | `(dict, locale)` | Registra el diccionario de un solo idioma desde `strings.<locale>.js`. La firma antigua `({es:{…}, en:{…}})` sigue disponible por compatibilidad |
| `t` | `(clave) → string` | Busca `clave` (con puntos, p. ej. `'core.back'` o `'nivel.c1'`) en el idioma activo; si falta, cae a inglés (`DEFAULT_LOCALE`); si no existe, devuelve la propia clave |
| `pick` | `(clave) → string` | Como `t`, pero si el valor es un array devuelve un elemento al azar (devuelve `''` si la clave no existe o no es un array) |
| `apply` | `([raíz])` | Aplica `data-i18n` (textContent) y `data-i18n-aria` (aria-label) a todo el DOM bajo `raíz` (por defecto, `document`) |

Claves comunes ya registradas en `core.*` (no redefinir en los archivos de cada
actividad): `back`, `backToMenu`, `playAgain`, `next`, `listen`,
`listenInstructions`, `listenText`, `loading`, `roundComplete`, `rest`.

Cada `strings.<locale>.js` registra `{ title, instruccion, … }` con su locale, y
`strings.es.js` / `strings.en.js` deben conservar exactamente las mismas claves.
`scripts/checks/check.js` comprueba esa paridad. Los placeholders con llaves
(`'{n} veces'`) se sustituyen en `app.js` con `.replace('{n}', valor)`. La
arquitectura, los patrones de datos traducibles y las reglas para números y fechas
están desarrollados en [`i18n.md`](i18n.md).

### 3.4 `window.App.storage` (`storage.js`)

Clave interna: `routime:<toolId>`. Todas las funciones son tolerantes a fallos
(modo privado, storage lleno): nunca lanzan.

**Migración automática de claves heredadas.** Hasta el renombrado a `Routime`, el prefijo
era `apptonomia:` y las personas usuarias existentes acumularon progreso bajo ese prefijo.
La primera vez que el código nuevo lee una clave, una migración de un solo paso copia
`apptonomia:<id>` → `routime:<id>` (solo si la clave nueva está ausente) y borra la
heredada, así las personas usuarias existentes conservan su progreso sin hacer nada
manual. La migración se registra por id en una bandera en memoria para no re-escanear en
cada llamada; también es tolerante a fallos (modo privado, errores de cuota): cualquier
fallo deja la clave heredada legible y devuelve un progreso vacío. `remove()` limpia
ambos prefijos. `listaToolIds()` recorre ambos prefijos para que el cajón del engranaje cuente las
claves heredadas como "guardadas" hasta que el siguiente `get()` de cada una la migre.

| Función | Firma | Descripción |
|---|---|---|
| `get` | `(toolId) → object` | Progreso guardado, o `{}` si no hay nada o hay error. Migra `apptonomia:<toolId>` → `routime:<toolId>` en la primera lectura |
| `set` | `(toolId, data) → boolean` | Guarda JSON. `false` si falló |
| `remove` | `(toolId) → boolean` | Borra el progreso de la herramienta bajo ambos prefijos |
| `estrellasTotales` | `() → number` | Suma `datos.estrellas` de todas las claves `routime:*` (la usa la landing) |
| `listaToolIds` | `() → string[]` | Ids de las herramientas con algo guardado bajo cualquier prefijo (sin `'locale'`/`'prefs'`/`'achievements'`/`'activity-days'`); la usa el borrado de datos |

**Contrato de progreso**: el objeto guardado debe incluir `estrellas` (number) si la
actividad da estrellas — es lo que suma la landing. El resto del objeto es libre por
actividad. Ejemplo típico: `{ estrellas: 3, completado: { nivel1: true }, opciones: {...} }`.

### 3.5 `window.App.feedback` (`feedback.js`)

| Función | Firma | Descripción |
|---|---|---|
| `success` | `([zona]) → string` | Mensaje positivo fijo («¡Muy bien!») + sonido suave. Escribe en `zona` (elemento con `aria-live="polite"`) y le pone clase `.success` |
| `encourage` | `([zona]) → string` | Mensaje de ánimo tras fallo (nunca punitivo) + tono neutro. Clase `.encourage` |
| `celebrar` | `(mensaje, [despues])` | Capa de celebración a pantalla completa ≤ 2 s (1,2 s con reduced motion); llama a `despues` al ocultarse |
| `lockUntilAck` | `(botones, zona, [alConfirmar])` | Tras un fallo, oculta las opciones de la ronda mientras se ve la pista, bloquea las que no se han probado y muestra un botón "Entendido" (con foco automático) dentro de `zona`; al pulsarlo vuelven las opciones y la pista se oculta — pausa de lectura del método socrático (regla 12), nunca limita los reintentos |

Sonidos: generados con Web Audio (sin archivos), fallan en silencio.

### 3.6 `window.App.dinero` (`money.js`)

Módulo compartido para representar y explicar euros en El Monedero y La Tienda.
Todos los importes se expresan como **céntimos enteros**, nunca como decimales en
coma flotante. Las actividades que lo usan cargan `money.js` después de
`feedback.js` y antes de `strings.<locale>.js`. El aspecto visual vive en
`components.css`.

| Miembro | Descripción |
|---|---|
| `CATALOGO` | Denominaciones disponibles de 5 céntimos a 50 euros |
| `info(cent)` | Devuelve tipo y clase CSS de una denominación |
| `etiqueta(cent)` | Etiqueta corta impresa en la ficha (`2 €`, `50 cts`) |
| `formatear(cent)` | Importe localizado (`1,50 €` / `1.50 €`) |
| `hablado(cent)` | Importe escrito para TTS y explicaciones |
| `aria(cent)` | Nombre accesible de una moneda o billete |
| `crearFicha(cent, interactiva)` | Crea el elemento visual, decorativo o botón |
| `descomponer(cent)` | Descompone un importe en fichas de mayor a menor |
| `desglose(piezas)` | Explica verbalmente una colección de fichas |
| `pintarFichas(contenedor, piezas)` | Renderiza fichas decorativas con ARIA |

### 3.7 Componentes CSS (`components.css`)

Clases disponibles — **no duplicarlas** en los `styles.css` locales:

- Estructura: `.container` (máx. 900 px), `.stack-list` (columna con gap), `.row`
  (fila con wrap), `.centered-text`, `.oculto` (display none !important).
- Botones: `.btn` (primario, ≥ 64 px), `.btn-secondary-surface`, `.btn-success`, `.btn-option`
  (respuesta de opción múltiple; estados `.correct` / `.encourage`), `.back-link`.
- Juego: `.card`, `.progress-bar` + `.progress-fill` + `.progress-text`, `.stars`,
  `.feedback` (zona aria-live; estados `.success` / `.encourage`), `.celebration`
  (la crea feedback.js), `.tool-header`, `.grid-cards-large`.

**Tokens principales** (`tokens.css`): colores base (`--color-bg/superficie/texto/
texto-suave/borde`), 6 pares de módulo (`--mod-*` / `--mod-*-suave`), feedback
(`--color-success`, `--color-animo` — naranja, nunca rojo agresivo —, `--color-star`),
tipografía (`--texto-base` 20px, `--text-small` 17px, `--text-large`, `--texto-titulo`),
táctil (`--button-min` 64px, `--espacio` 16px, `--radius`, `--shadow`).

---

## 4. Anatomía de una actividad

Cada actividad en `tools/<slug>/` sigue este patrón:

### 4.1 `index.html`

```html
<!DOCTYPE html>
<html lang="es" data-i18n-title="title">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Routime</title>
    <link rel="stylesheet" href="../../assets/css/tokens.css">
    <link rel="stylesheet" href="../../assets/css/base.css">
    <link rel="stylesheet" href="../../assets/css/components.css">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <a href="../../" class="back-link" data-i18n="core.back">← Volver</a>
    <h1 data-i18n="title">Parejas</h1>
    <div id="app"></div>
    <script src="../../assets/js/utils.js"></script>
    <script src="../../assets/js/i18n.js"></script>
    <script src="../../assets/js/tts.js"></script>
    <script src="../../assets/js/storage.js"></script>
    <script src="../../assets/js/feedback.js"></script>
    <script src="strings.es.js"></script>
    <script src="strings.en.js"></script>
    <script src="data.js"></script>
    <script src="app.js"></script>
</body>
</html>
```

### 4.2 `data.js`

```javascript
// Los datos de la actividad van aquí.
// NO poner lógica ni texto de UI.
// Formato: documentado en comentario de cabecera según la actividad.

var DATA = {
    // Niveles de dificultad
    niveles: [
        { nombre: 'nivel.nivel1', pares: 3 },
        { nombre: 'nivel.nivel2', pares: 4 },
        { nombre: 'nivel.nivel3', pares: 6 }
    ]
};
```

### 4.3 `strings.es.js` y `strings.en.js`

Cada archivo contiene un solo idioma y ambos mantienen las mismas claves:

```javascript
// strings.es.js
(function () {
    'use strict';
    App.i18n.register({
        title: 'Parejas',
        instruction: 'Toca las cartas para encontrar las que son iguales.',
        nivel1: 'Fácil',
        nivel2: 'Medio',
        nivel3: 'Difícil'
    }, 'es');
})();
```

```javascript
// strings.en.js
(function () {
    'use strict';
    App.i18n.register({
        title: 'Pairs',
        instruction: 'Tap the cards to find the matching ones.',
        nivel1: 'Easy',
        nivel2: 'Medium',
        nivel3: 'Hard'
    }, 'en');
})();
```

### 4.4 `app.js`

```javascript
// Lógica de la actividad
(function() {
    'use strict';

    // Leer progreso guardado
    var saved = App.storage.get('parejas') || {};

    function init() {
        // Aplicar traducciones
        App.i18n.apply();

        // Generar contenido dinámico
        var instruction = App.i18n.t('instruction');
        // ... resto de la lógica
    }

    // Iniciar cuando el DOM esté listo
    document.addEventListener('DOMContentLoaded', init);
})();
```

### 4.5 `styles.css`

```css
/* Estilos específicos de la actividad */
/* Usar tokens CSS disponibles en tokens.css */

.actividad {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--espacio);
}
```

---

### 4.6 Esqueleto compartido: lo que recibe cada actividad

Las actividades de Routime son independientes: cada una es una mecánica con
sus propias rondas, y ninguna pasa por un flujo común de «enseñar → vida real
→ test». Lo que comparten es la parte que hace el código más sólido y más fácil
de reutilizar:

| Capa | Qué recibe la actividad | Dónde vive |
|---|---|---|
| Almacenamiento y progreso | `App.storage.get/set` bajo la clave de la actividad; `save()`, el recuento de estrellas y el nivel según el progreso, desde la ayuda común | `assets/js/storage.js`, `assets/js/activity-glue.js` |
| Retroalimentación | `App.feedback.success / encourage / celebrate / lockUntilAck` (nunca punitiva) | `assets/js/feedback.js` |
| Repetición de errores | `App.reinforce`: los elementos fallados de una ronda se repiten en una mini-ronda (4.7) | `assets/js/feedback.js` |
| Ayudas | `App.utils` (`shuffle`, `$`, `$$`, `hoy`, …). Está prohibida una copia local de un nombre compartido | `assets/js/utils.js` |
| Textos | `strings.<locale>.js` en ambos idiomas; ningún texto en `app.js` | actividad |
| Datos | `data.js`, disposiciones y contenido independientes del idioma | actividad |

#### La ayuda común: `App.activityGlue(host)`

Una actividad pide los ayudantes de progreso con una sola llamada y conserva sus
propias variables. El host pasa funciones que devuelven el valor, no los valores,
porque una actividad puede reasignar su objeto de progreso:

```js
var glue = App.activityGlue({
  toolId: TOOL_ID,
  progress: function () { return progress; },
  starsEl: function () { return starsEl; },
  levels: function () { return bank().niveles; }   /* solo para levelFromProgress */
});
var save = glue.save, renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;
```

- `save()` guarda el progreso bajo `toolId`.
- `paintStars()` escribe `⭐ n` en el elemento que devuelve `starsEl()`.
- `levelFromProgress()` devuelve `levels()[min(progress.roundsCompleted, último)]`.
  El campo es `roundsCompleted`, salvo que `roundsKey` indique otro.

El validador (`scripts/checks/check.js`, sección 8b) prohíbe un `save()` o un
`renderStars()` locales con el mismo cuerpo, y exige que `activity-glue.js` esté
en el `index.html` de toda actividad que llame a `App.activityGlue`.

### 4.7 Familia de juego y bucle de repetición de errores

Las actividades de Routime son todas actividades de *juego*: una mecánica
(elegir, tocar, arrastrar, ordenar), una ronda de elementos y retroalimentación
tras cada intento. Las reglas que todas siguen, y que el código compartido ya
soporta:

1. **Sin castigo.** Una respuesta equivocada da una pista y otro intento. Nunca
   un contador de fallos en pantalla, ni un temporizador, ni un «fin del juego».
2. **Las estrellas solo suman.** `save()` y `paintStars()` de la ayuda común.
3. **Los errores vuelven.** La actividad llama a `App.reinforce.add(clave, carga)`
   por cada elemento que la persona falló. Al terminar la ronda llama a
   `App.reinforce.consume()`: si hay fallos, la mini-ronda empieza con ellos, y
   el callback dado a `App.reinforce.start(cb)` la lanza. Cuando la mini-ronda
   termina llama a `App.reinforce.clear()`.
4. **Una pantalla final, un botón.** Al final de la ronda se muestra el resumen
   y un único botón principal de vuelta al inicio.

`App.reinforce` solo coordina *qué* se repite y *cuándo*. La mini-ronda la dibuja
la propia actividad, con sus opciones y su retroalimentación. La clave de `add`
debe ser estable (la identidad del elemento, no su posición en pantalla), para
que un elemento fallado dos veces se repita una sola vez.

#### 4.7.1 El bucle de juego (`assets/js/activity-play.js`)

`App.activityPlay(config)` lleva la ronda de una actividad de juego. La
actividad dibuja cada elemento y comunica cada intento; el bucle hace el resto:
los elementos en orden, la barra de progreso, la pista y la explicación, las
estrellas, el progreso guardado, la repetición de los fallos y la pantalla final.

```js
App.activityPlay({
  toolId: 'riddles', roundsKey: 'rounds', reinforce: true,
  ui: { game: '#gameScreen', end: '#endScreen', feedback: '#feedback',
        explanationWrap: '#explicacionWrap', explanation: '#explicacion',
        btnNext: '#btnNext', progressFill: '#progressFill', progressText: '#progressText',
        stars: '#stars', summary: '#resumenFinal', btnRepeat: '#btnRepeat' },
  items: function (progress) { return App.utils.shuffle(bank).slice(0, 7); },
  mount: function (item, play) {          /* dibuja un elemento, devuelve los controles a bloquear */
    /* ... */
    btn.addEventListener('click', function () {
      play.attempt(isCorrect, { control: btn, hint: textoPista, explanation: textoExplicacion });
    });
    return buttons;
  }
});
```

- `items(progress)` devuelve los elementos de la ronda, ya barajados y
  recortados. El progreso permite a la actividad elegir su nivel (lo hace `street`).
- `mount(item, play, info)` dibuja el elemento. `info` dice si es una repetición.
  Devuelve los controles que se bloquean mientras se lee una pista.
- `play.attempt(correcto, info)` comunica un intento. Intento acertado: la clase
  `correct`, el mensaje de acierto, una estrella, la explicación y el botón
  siguiente. Intento fallado: la clase `encourage`, el ánimo, la pista de inmediato,
  y los demás controles bloqueados hasta «Entendido»; la explicación llega tras
  la pista solo desde el segundo fallo (`secondMissAt`).
- `reinforce: true` guarda los fallos (`App.reinforce.add`); al terminar la ronda
  vuelven en una mini-ronda, y después la pantalla final.
- `roundsKey` nombra el campo del progreso que cuenta las rondas (`rounds` en
  adivinanzas; por defecto `roundsCompleted`).
- `autoStart: false` muestra primero la pantalla de inicio de la página
  (`ui.start`), y `ui.play` empieza la ronda (lo usan `street` y `trust-circle`).
- `summary(aciertos, estrellas)` y `onEnd(play)` permiten redactar la pantalla
  final y guardar lo propio de la actividad (por ejemplo, los niveles completados).
- La ronda empieza tras `DOMContentLoaded`, así que `App.i18n` ya ha traducido la
  página antes de dibujar el primer elemento.

Lo adoptan 23 actividades de elegir: `riddles`, `street`, `categories`,
`comedy-club`, `doctor-visit`, `first-aid-kit`, `friends`, `self-esteem`,
`resilience`, `my-body`, `what-first`, `what-to-wear`, `what-do-i-need`,
`trust-circle`, `where-to-store`, `where-is`, `post-or-not`, `sentence`, `signs`,
`times-of-day`, `healthy-food`, `idioms` y `double-meaning`. El resto conserva su
código: las que tienen un menú de subactividades o un chat (`be-prepared`,
`situations`, `emergencies`, `while-help-arrives`, `phishing-alert`,
`bullying-chat`, `social-safety`, `phone-numbers`, `safe-chat`), las mecánicas de
memoria y de ordenar (`whats-missing`, `turns-mirrors`), y las demás, que tienen
otra mecánica o aún no están revisadas.

#### 4.7.2 El simulador de chat (`assets/js/chat-activity.js`)

`App.chatActivity(host)` es el chat que comparten Chat Acoso, Chat Seguro y
Alerta Phishing: el menú, las normas, los mensajes, las opciones con su consejo y
la norma final. Sus estilos están en `assets/css/chat-activity.css`. Cada
actividad da su `toolId` y sus datos, y añade lo propio con las funciones que se
listan al principio del archivo; así añade Alerta Phishing la tarjeta del correo y
los enlaces. El primer fallo en una pregunta muestra `hint` y el segundo,
`notice`. Un contacto cuyo nombre indica que es un grupo (`grupo`, `chat`,
`team`…) muestra quién escribe cada mensaje.

### 4.8 Partir una actividad grande (`model.js`)

Cuando `app.js` pasa de unas pocas cientos de líneas y parte de él no toca la
página (los generadores de preguntas, los dibujos como texto HTML, las reglas de
nivel), la actividad se parte en dos. La parte sin DOM va a `model.js`, que solo
publica sus nombres como `App.<nombre>Model` y se puede comprobar en Node.
`app.js` conserva la página y lee los nombres del modelo mediante alias al
principio del fichero. El fichero del modelo se añade a la lista de módulos extra
del validador cuando se usa la división por primera vez (la referencia es
`EXTRA_MODULES` en `scripts/checks/check.js` de calculia), y a `sw.js`, y lo carga
`index.html` antes de `app.js`. Routime todavía no tiene ninguna actividad partida
así; es la convención para la primera que la necesite.

### 4.9 Estado del esqueleto compartido y sus excepciones

- **Ayuda común**: `save`, `paintStars` y `levelFromProgress` vienen de
  `App.activityGlue` en toda actividad con la forma común. Las excepciones
  conservan su código a propósito: `my-agenda` guarda solo una parte de su
  progreso y no muestra recuento, `sexual-health` no muestra estrellas, y
  `house` dibuja las estrellas con otro símbolo.
- **Repetición de errores**: `clock` guarda sus fallos en `App.reinforce`
  (4.7). El resto de actividades de juego todavía no repite los errores; añadirlo
  es una decisión por actividad, porque la repetición tiene que volver a dibujar
  el elemento.
- **Ayudas de progreso y de retroalimentación** (`showHint`, `showExplanation`,
  `endRound`, `renderProgress`): cada actividad escribe su propio texto, sus
  propias pantallas y sus propios campos de progreso, así que los cuerpos difieren
  aunque la forma sea la misma. No se comparten todavía, a propósito.
- **Bucle común de juego**: `App.activityPlay` (4.7.1) lleva la ronda de 23
  actividades de elegir (listadas en 4.7.1). Las demás siguen con su propio código
  de ronda y pueden pasar una a una.
- **Identificadores en inglés** (regla B.2): un renombrado por glosario convirtió
  los identificadores cuyas palabras están todas en el glosario. La comprobación
  por glosario todavía encuentra 58 identificadores declarados con una palabra
  española, sobre todo nombres compuestos con una parte que falta en el glosario
  (`respuestaTrasPista`, `pantallaChecklist`). Cada uno necesita su entrada en el
  glosario, y después las mismas comprobaciones y la prueba de interfaz.

## 5. Reglas de accesibilidad

Las 13 reglas están en [`accesibilidad.md`](accesibilidad.md) §4. Lo propio de Routime:

- **Sin voz para textos** (regla 4): ni botones 🔊 ni llamadas a `App.tts.speak()`. `App.tts.enabled` es `false`.
- **Repetición de refuerzo**: al acertar se mantiene el mensaje positivo y se oculta la explicación con la respuesta.

## 6. Internacionalización

Está en [`i18n.md`](i18n.md): cómo se elige el idioma, qué archivos hay y cómo se añade otro. Dos avisos para una actividad:

- `strings.es.js` y `strings.en.js` se cargan siempre, antes de `data.js` y `app.js`. **Nunca con `document.write`**: el
  navegador los cargaría tarde y `App.i18n.t()` devolvería la clave en vez del texto.
- Las claves `core.*` y `feedback.*` ya están en `assets/js/i18n.js`. No se redefinen.

## 7. Contratos transversales

- **Aislamiento**: una actividad nunca lee la clave de storage de otra. El único
  acoplamiento permitido es `estrellasTotales()` desde la landing.
- **El error nunca castiga**: no restar estrellas ni progreso; el fallo produce
  `encourage()` y se puede reintentar sin límite.
- **Pausa de lectura tras un fallo**: en toda actividad de opción múltiple, un fallo
  debe ocultar las opciones de esa ronda mientras se ve la pista, con
  `App.feedback.lockUntilAck()`, hasta que la persona pulse "Entendido"; las
  opciones vuelven entonces y la pista se oculta. Mientras tanto, las opciones
  sin probar quedan bloqueadas, y las ya probadas siguen deshabilitadas como hoy. El reintento sigue siendo
  ilimitado — es una pausa de lectura del método socrático (regla 12), nunca un
  castigo ni un bloqueo del progreso. Las actividades de chat
  (`bullying-chat`, `safe-chat`, `phishing-alert`) aplican el mismo bloqueo con la pista de cada
  opción arriesgada (ver «Pista por opción» abajo).
- **Pista por opción**: la pista del primer fallo explica por qué *esa* opción no encaja y apunta hacia la correcta. Hay dos formas, según cómo estén escritas las opciones: (a) *quiz*: `pistas: string[n]` alineado con `opciones`/`options`, con `''` en la correcta y texto en cada incorrecta (`post-or-not`, `friends`, `trust-circle`, `social-safety`); (b) *chat*: cada opción incorrecta lleva su propia `pista` (y `aviso` si procede), y la opción segura no lleva pista, aunque puede llevar `avisoSeguro` (`bullying-chat`, `safe-chat`, `phishing-alert`). En el segundo fallo, las actividades de quiz muestran su explicación: `explicacion` por caso en `trust-circle` y `social-safety`, y la explicación genérica de i18n en `post-or-not` y `friends`. Las de chat no tienen segunda fase en la app actual. Ninguna opción incorrecta puede quedar sin pista en ningún idioma.
- **Sin cronómetros visibles**: medir tiempos internamente está permitido (dato en
  storage), mostrarlos como presión no.
- **Textos de la UI**: español de España e inglés, Lectura Fácil en los dos, sin
  lenguaje clínico ("paciente", "terapia", "discapacidad"). El lenguaje clínico solo
  se permite en la documentación del repo. Todo texto vive en
  `strings.<locale>.js` (nunca hardcodeado en `app.js` ni como único contenido de un nodo HTML
  sin `data-i18n`).
- **Sin etiquetas sobre la persona usuaria**: la persona nunca debe leer en la
  app nada que la etiquete como "discapacitada", "con discapacidad" o similar.
  El objetivo terapéutico se entrena con situaciones de la vida cotidiana sin
  ponerle esa etiqueta. Lo mismo se aplica a compañeros o terceros
  mencionados en una situación. Las actividades pueden hablar de diferencias y
  de apoyos sin usar el término clínico (ver [`accesibilidad.md`](accesibilidad.md) §2).
- **Banco de casos en simulaciones**: una actividad de simulación o entrenamiento
  debe ofrecer al menos **25 casos** para evitar que las rondas se memoricen. En
  chats pueden ser variantes de tarjetas temáticas, siempre sin superar el máximo
  de opciones visibles de §5.
- **Contrato de simulación de la vida diaria**: toda actividad cuyo objetivo
  terapéutico pueda contextualizarse debe construirse como una simulación
  de la vida diaria (según [`producto.md`](producto.md) §3): una
  escena reconocible, una decisión, consecuencia inmediata con feedback,
  ayuda socrática y una línea `transferencia` al cierre. Mecánicamente la
  actividad **debe** exponer las claves i18n `contexto`, `instruccion`
  (ya parte de la anatomía estándar) y `transferencia` en la pantalla
  final, y **debe** mantener el patrón socrático (`mostrarPista()` en el
  primer fallo, `mostrarExplicacion()` en el segundo). Cuando el objetivo
  terapéutico es entrenar una habilidad pura (memoria, motricidad fina,
  lógica, puzzles, percepción), la actividad sigue el **vehículo de
  habilidad pura** (según [`producto.md`](producto.md) §4): `contexto` y
  `transferencia` se exigen cuando aporten, `pistas` (una por opción incorrecta) / `explicacion` se
  exigen cuando aporten, `App.feedback.success` y `App.feedback.encourage`
  se exigen **siempre**, y la decisión se documenta en este archivo
  como **decisión de diseño priorizada**, no como excepción. Los cuatro
  patrones mecánicos que el contrato reconoce hoy son: **escena +
  decisión**, **diálogo o chat seguro**, **rutina paso a paso** (ver
  [`guia-crear-elementos.md` §2.3](guia-crear-elementos.md)) y
  **entrenamiento de habilidad pura** (ver [`producto.md`](producto.md) §4).
- **Contrato de anclajes del aprendizaje significativo**: la simulación es
  el vehículo preferente; el aprendizaje significativo (Ausubel–Novak) es
  lo que hace que una ronda — simulada o de habilidad pura — se quede.
  Además del contrato de simulación o del vehículo de habilidad pura
  ([`producto.md`](producto.md) §3 y §4), el contenido de cada actividad
  **debe** respetar los cuatro anclajes definidos en
  [`guia-crear-elementos.md` §5.8](guia-crear-elementos.md):
  **(a)** vocabulario cotidiano que la persona ya usa en casa, nunca
  términos clínicos o taxonómicos; **(b)** estímulos tomados del entorno
  real de la persona (tienda cercana, su rutina matutina real, no
  ejemplos abstractos); **(c)** personalización ligera cuando proceda
  (avatar estable, campo de nombre — ver `tools/piano-keys/`);
  **(d)** práctica espaciada vía `localStorage`
  (nivel guardado) para que la landing reanude a la persona en el nivel
  alcanzado y no en uno aleatorio. Una actividad que cumple el contrato
  de simulación pero omite estos anclajes se considera "solo simulación"
  y la omisión se documenta en este archivo como decisión de diseño
  priorizada, no como excepción.
- **Contrato de comunicación persuasiva**: cada actividad debe comunicar
  bien, al servicio del aprendizaje, elevado a principio de producto en
  [`spec.md`](spec.md) §2.8. En concreto, cada actividad
  **debe** ser didáctica (objetivo visible + ejemplo modelado + pista
  permanente), aplicar art effects con cuidado (lentos ≥ 300 ms, de un
  solo elemento, sin destellos, respetando `prefers-reduced-motion`),
  usar un micro-relato cercano y buen copy, ofrecer un único CTA claro
  por pantalla y gamificación con moderación (estrellas progresivas que
  se suman, nunca se restan, sin leaderboards). El detalle operativo vive
  en [`guia-crear-elementos.md` §5 y §6](guia-crear-elementos.md).
  Igual de importante, la actividad **no debe** incluir ninguno de los
  patrones de mercado prohibidos listados en `spec.md` §2.8: escasez
  ("solo te queda 1"), falsa urgencia ("date prisa", cuentas atrás),
  prueba social como presión (rankings, "otros ya lo han hecho"),
  coste irrecuperable / FOMO ("no pierdas tu racha"), reciprocidad
  manipuladora / dark patterns (registros forzados, casillas
  premarcadas, costes ocultos, alertas falsas), ni aversión explotadora
  a la pérdida ("tenías 5 ⭐, has perdido 2"). La presión no es una
  técnica de persuasión en Routime.
---

## 8. Rutas ocultas

Páginas de administración (familia/profesorado/agente IA) que gestionan el dispositivo,
no para la persona usuaria. Reglas comunes a todas: **no enlazarlas nunca** desde
`index.html` ni desde las actividades (acceso solo por URL conocida), llevan
`<meta name="robots" content="noindex, nofollow">`, son las únicas páginas del
producto donde se permite lenguaje clínico o de administración del dispositivo, y
siguen el mismo patrón multiidioma que el resto del sitio (`strings.es.js` /
`strings.en.js`, `data-i18n`, selector de idioma) — verificado por `scripts/checks/check.js`
igual que en `tools/`.

### 8.2 Ajustes

No hay página de ajustes. El tamaño del texto, el tema, el idioma y el borrado de datos están en el cajón del engranaje de
la cabecera, que es código compartido (§C.2).

### 8.3 `/about/`

Página pública de presentación del proyecto, pensada para periodistas,
financiadores, nuevos colaboradores y cualquier persona que llega al sitio o al
repositorio y quiere entender qué es Routime sin abrir el código.

Tiene siete secciones: el origen del proyecto, los seis principios que no se
negocian (autonomía, sin presión, privacidad, Lectura Fácil, accesibilidad,
tecnología sobria), cómo está hecha la aplicación (PWA estática, sin backend,
`localStorage` único, GNU AGPL v3.0, sólo fuentes externas), las seis áreas terapéuticas
con el total de 68 actividades, las otras apps de la suite (Calculia,
Okeymoney, Sinonimia, Teclatlon — mismo equipo y filosofía, servicios
independientes con enlace externo a su propio dominio), autoría y cinco
formas de colaborar (probar, proponer, revisar, contribuir código,
difundir). El pie enlaza al menú de actividades y a la guía del equipo
de apoyo, pero ningún enlace público apunta a ella: solo se llega
escribiendo la URL.

Mantener la lista y las URLs de las otras apps de la suite sincronizadas
con `README.md`/`README.es.md` y con la sección equivalente de
`index.html` si cambia algún proyecto del grupo.

Actualizarla cuando se añadan módulos o cuando cambie el número total de
actividades, en los dos idiomas. No añadir aquí texto dirigido a la persona
usuaria: esa página no es para ella.

### 8.4 `/legal/`

Página de protección de datos: qué guarda Routime (solo `localStorage`
— ver `spec.md` §2.4), dónde, para qué, cómo verlo o borrarlo (el cajón
del engranaje) y cómo plantear una pregunta (el repositorio público de
GitHub). Es la única excepción a las reglas de "ruta oculta" de arriba:
**sí** está enlazada desde el pie de todas las demás páginas (la landing,
`about/` y todas las `tools/<slug>/`, mediante la
clave i18n compartida `core.dataProtection` en `assets/js/i18n.js` y el
pie compartido de `assets/js/suite-chrome.js`), no
lleva `noindex`, y su lenguaje se mantiene claro y accesible en vez de
clínico, porque cualquiera —incluida la persona usuaria— puede llegar a
ella. Sigue igualmente el patrón `strings.es.js`/`strings.en.js`
verificado por `scripts/checks/check.js`.

Mantenerla actualizada, en los dos idiomas, cada vez que cambie lo que la
aplicación guarda localmente (una herramienta nueva que pida un nombre o
datos personales, una acción nueva de borrado, etc.).

### 8.5 `/about/`

Página "Sobre la app": qué es la app y cómo se usa, con el esqueleto
estándar de la suite (plantilla de Apptonomia). No muestra logros: la
cuadrícula de logros es solo una pieza de diseño, documentada en `producto.md` §6. Se enlaza desde el pie compartido (`data-suite-footer`, clave
`core.chrome.about`), justo antes de "Configuración".

- Catálogo, reglas de desbloqueo y dibujo de insignias:
  `assets/js/achievements.js` (`App.achievements.list` / `unlocked()` /
  `achieve(id)` / `evaluate()` / `render(container)`). Estilos de las
  insignias: `.achievements-grid` / `.achievement-badge*` en
  `assets/css/components.css`.
- Los logros **se deducen del progreso guardado** (estrellas por
  actividad, actividades con estrellas, módulos del menú con estrellas),
  así que quien ya jugaba los recibe con efecto retroactivo. `evaluate()`
  se ejecuta cada vez que carga `site/` o `about/`. Los ids
  desbloqueados se guardan como `{ id: timestamp }` en
  `routime:achievements` (idempotente: se conserva la primera fecha).
- `activity-days` es una clave heredada: versiones anteriores anotaban los días
  con estrella para un logro de racha que se retiró (producto.md §6). Ahora nadie la
  escribe ni la lee; el restablecimiento de ajustes sigue borrándola.
- `MODULES` en `achievements.js` relaciona cada módulo del menú con los
  ids de guardado (`TOOL_ID`) de sus actividades: mantenlo al día al
  añadir una actividad. El módulo "Cuerpo y relaciones" queda fuera a
  propósito, para que el logro "Todos los módulos" nunca exija esa
  actividad.
- El borrado de datos del cajón del engranaje borra también
  `achievements` y `activity-days`.

---

## 9. Receta: desarrollar una actividad nueva

1. **Elegir módulo y objetivo terapéutico.** Consultar la cobertura en
   [`equipo.md`](equipo.md). Las prioridades pendientes, si las hay, viven
   en issues de GitHub; el plan del proyecto cerrado se reconstruye con
   `git log`.
2. **Crear `tools/<slug>/`** con los 6 archivos de §4: `index.html`, `app.js`,
   `data.js`, `strings.es.js`, `strings.en.js` y `styles.css`. Copiar la estructura
   HTML y el pie de scripts de una actividad existente del mismo módulo.
3. **`data.js`**: `var DATA = {...}` — solo datos, con el formato documentado en un
   comentario de cabecera. Sin lógica ni textos de interfaz. En un quiz debe haber
   como máximo 3 opciones, una explicación para el segundo fallo y una pista por
   opción incorrecta (formato `pistas`, §7). Si hay niveles, cada uno cambia una sola variable de dificultad (§5).
4. **`strings.es.js` y `strings.en.js`**: registrar un diccionario por archivo con
   `App.i18n.register(dict, 'es' | 'en')`. Ambos deben tener las mismas claves (§6).
5. **`app.js`**: IIFE con `'use strict'`. Leer y guardar con
   `App.storage.get/set('<slug>')`; reutilizar las APIs de `App.*` antes de crear
   lógica compartida nueva.
6. **`styles.css`**: solo estilos específicos (< 150 líneas), usando tokens y el
   color de acento del módulo.
7. **Cumplir las 13 reglas de accesibilidad** (§5).
8. **Registrar la actividad en todos los puntos canónicos**:
   - Tarjeta en `index.html` y claves correspondientes en
     `strings.es.js` / `strings.en.js`.
   - Los 6 archivos de la actividad en `FILES` de `sw.js`, y subir `VERSION` (§11).
   - Entrada bilingüe en `actividades.md` / `activities.md`.
9. **Verificar** con los comandos y criterios de §12: estructura, ambos idiomas,
   persistencia, audio, teclado, objetivos táctiles y vista responsive.
10. **Crear un commit** pequeño y coherente, con mensaje en inglés.

---

## 10. Receta: añadir un módulo terapéutico nuevo

Solo si el área no encaja en los 9 módulos existentes (comprobar la cobertura en
[`equipo.md`](equipo.md)):

1. Añadir el par de tokens en `assets/css/tokens.css`:
   `--mod-<nombre>: <color AA sobre blanco>;` y `--mod-<nombre>-suave: <fondo claro>;`.
   Verificar contraste AA del color sobre `--color-surface`.
2. Añadir la `<section class="module">` en `index.html` con
   `style="--accent: var(--mod-<nombre>); --accent-soft: var(--mod-<nombre>-suave);"`,
   un `<h2>` con emoji + nombre en Lectura Fácil, y su `grid-cards-large`.
   Añadir el color de su título junto a las demás reglas `[data-module="…"]` de `components.css`.
3. Documentar el módulo en `actividades.md` / `activities.md`, `equipo.md` /
   `team.md` y §2.2 de esta documentación.
4. Crear la primera actividad del módulo (receta §9).

---

## 11. PWA y service worker

El contrato (`FILES`, `VERSION` y la estrategia de red primero) está en [`CI-CD.md`](../../CI-CD.md). Una actualización se aplica en la siguiente navegación, sin diálogo.

## 12. Ejecución, verificación y despliegue

### 12.1 Servidor local

```bash
# Opción 1: Python
python -m http.server 8080          # → http://localhost:8080/

# Opción 2: npx serve
npx serve .                         # alternativa si no hay Python
```

### 12.2 Comprobaciones de sintaxis y estructura

```bash
# Comprobación rápida de sintaxis de un archivo JS
node --check tools/<slug>/app.js

# Check estructural completo
node scripts/checks/check.js
```

`scripts/checks/check.js` comprueba, entre otros aspectos:
- Sintaxis JavaScript
- Estructura de carpetas de actividades
- Paridad de claves entre `strings.es.js` y `strings.en.js`
- Nombres de clase de cada actividad: toda clase que usa la página tiene una regla CSS, y
  toda clase o id que selecciona su `styles.css` existe en la página o en sus scripts. Una
  clase que solo lee JavaScript va en `HOOK_CLASSES`

### 12.3 Smoke test

```bash
node scripts/browser/smoke.js
```

Abre las 68 actividades en Chromium (ES y EN) y verifica que no hay errores de consola.

### 12.4 Pruebas automatizadas

```bash
npm install --no-audit --no-fund
npx playwright install --with-deps chromium
npm run lint
npm run lint:markup
node scripts/checks/check-version-bump.js
npm run test:ui
npm run test:crawl
npm run test:sw
npm run test:sw-redirects
```

Son los checks de validación y navegador de `.github/workflows/validate.yml`.
El escaneo de secretos (`node scripts/checks/check-secrets.js`) se ejecuta dentro de
`npm run lint`. Las pruebas de navegador usan las dependencias de desarrollo del repo;
no son dependencias de ejecución de la app. La matriz completa de la suite y el
flujo de publicación están en [`CI-CD.md`](https://github.com/miralante/apptonomia/blob/main/CI-CD.md).

### 12.5 Despliegue

Está en [`CI-CD.md`](../../CI-CD.md): cómo se publica, las cabeceras y la caché.

<!-- suite:technical:begin -->
## C. Técnica común de la suite

Este bloque es el mismo en todas las apps y está bloqueado: se cambia en
`apptonomia/doc/templates/doc/es/tecnico.md` y se replica. Lo que una app hace de otra manera está en el resto
de este documento, con su motivo.

### C.1 La forma

- Cada app es un **sitio estático**: HTML, CSS y JavaScript sin frameworks y sin paso de build. La raíz del
  repositorio es lo que se publica.
- **Cada página es una dirección real.** Se navega con enlaces `<a>`. Las pantallas internas de una app de una
  sola página siguen el contrato de `apptonomia/doc/es/app-una-pagina.md`.
- `about/`, `legal/`, `celebration/` y `404.html` tienen la misma forma en todas. No hay página de ajustes: los
  ajustes y el borrado de datos están en el cajón del engranaje.
- El tipo de la app está en `shape`, dentro de `app.config.json`; `check-shape.js` comprueba lo que exige.

### C.2 El código compartido

- Un componente que usan dos apps se define **una vez** en `apptonomia/scripts/suite/` y se copia. La copia
  nunca se edita a mano: `scripts/checks/suite.lock.json` guarda su registro y el lint falla si cambia.
- Hay dos tipos de copia: el fichero entero y el bloque entre las marcas `suite:<nombre>:begin` y
  `suite:<nombre>:end`. Lo que queda fuera de las marcas es de la app.
- Los scripts son clásicos y cuelgan de `window.App`. El orden de carga es parte del contrato: primero el
  núcleo, luego los textos, luego los datos y al final la lógica.

### C.3 Datos en el dispositivo

- Solo `localStorage`, `sessionStorage` o IndexedDB. Sin servidor, sin cuentas y sin cookies.
- Todas las claves llevan el prefijo propio de la app. El borrado se limita a ese prefijo; nunca se usa
  `localStorage.clear()`, porque borraría datos de otras.
- Qué se guarda y qué no lo decide [`spec.md`](spec.md) §2.4.

### C.4 Qué no se hace

| No | Por qué |
|---|---|
| Dependencias de ejecución. `package.json` solo tiene herramientas de prueba | La app tiene que seguir funcionando sin mantenimiento |
| Recursos de otros dominios: CDN, letras, analítica o API | Privacidad y uso sin conexión |
| Módulos ES (`<script type="module">`) | La app se puede abrir desde `file://` |
| Fundir `about/` o `legal/` dentro de `index.html` | Se probó y se retiró: rompía la navegación |
| Textos de interfaz dentro del HTML o de la lógica | Van en `strings.<idioma>.js` |
| Repetir aquí `i18n.md` o `CI-CD.md` | Dos copias acaban diciendo cosas distintas |

### C.5 Navegadores

Las versiones actuales de Chrome, Edge, Firefox y **Safari, también en iPhone y iPad**. Una función que
Safari no tenga necesita una alternativa que haga lo mismo.

### C.6 Antes de dar un cambio por bueno

`npm run lint` mientras se edita y `npm run validate` antes de integrar. Después se abre en el navegador lo que
se ha tocado.
<!-- suite:technical:end -->

## 13. Licencia

Este proyecto es de código abierto bajo licencia GNU AGPL v3.0. Consulta el repositorio para más detalles.
