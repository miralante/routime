# Technical information

> Documentation for developers who want to understand, maintain or extend Routime.
>
> Repository documentation map:

Product scope, audience and product rules live in [`spec.md`](spec.md). This
document is the canonical source for technical and implementation decisions.

| Document | What it contains | When to read it |
|---|---|---|
| `CLAUDE.md` | Operational workflow and coordination for AI agents | Only when an AI agent performs the change |
| `doc/<en\|es>/technical.md` (this) | Architecture, core APIs, contracts and development recipes | When developing or modifying modules |
| Project history | Lives in Git (`git log`); no external roadmap is maintained. |
| `README.md` | Brief intro, how to run and deploy | First contact with the repo |
| `agent.md` | Compatibility pointer to `CLAUDE.md` | Don't use as source |

Each subject has one canonical source: product in `spec.md`, technical matters
in this document, i18n in `i18n.md`. The closed project roadmap lives in
`git log`. `CLAUDE.md` only defines the workflow for AI agents and does not
redefine these rules.

---

## 1. Product and constraints

Web application for occupational therapy for people with intellectual disability,
usable **autonomously** (without a professional next to them). Interface in Spain's
Spanish, in Easy Reading format.

### Non-negotiable technical constraints

- **HTML5 + CSS3 + Vanilla JavaScript.** No app frameworks, bundlers, build
  step, backend or runtime npm dependencies. The root `package.json` contains
  only development and CI checks, including Playwright; the app itself remains
  static. See [`CI-CD.md`](https://github.com/miralante/apptonomia/blob/main/CI-CD.md) for the test commands and
  [`CI-CD.md`](../../CI-CD.md) for deployment configuration.
- **Classic scripts**, not ES modules (compatibility with `file://` and old browsers).
  All shared code is exposed on `window.App.*`.
- **No JS CDNs.** Only external exception: Google Fonts (Atkinson Hyperlegible and Nunito).
- **Persistence only in `localStorage`.** No login, no cookies, no personal data,
  no analytics.
- **Offline-first PWA**: `manifest.json` + `sw.js` (network-first with a cache fallback for the app shell).
- **Code style**: ES5-style JS in tools (`var`, classic functions,
  IIFE with `'use strict'`); variable/function names and identifiers always in
  English whenever a file is touched — code belongs to the technology domain.
  Comments in English too. Exception: the UI text itself (`strings.es.js`,
  `data.js` content such as words or sentences) stays in the language it
  represents. Existing Spanish-named files (identifiers or comments) are
  migrated when touched, not all at once.

### 1.1 Hosting and deployment

The app is served as **Cloudflare Workers static assets** via the Git
connector. Workers Builds publishes pushes to `main`; GitHub Actions
validates separately. The repository root is the assets directory, with no
app build step. The canonical URL and operational details — `wrangler.toml`,
headers, routes, rollback and the optional Pages workflow — live in
[`CI-CD.md`](../../CI-CD.md). The full test matrix and release flow
are in [`CI-CD.md`](https://github.com/miralante/apptonomia/blob/main/CI-CD.md). Five things suffice here:

- **No build step.** The repo root *is* the build output. No
  bundler or transformer. The root `package.json` holds development
  and CI tooling only; the app has no runtime npm dependencies.
- **`wrangler.toml` defines the Worker and static assets.** Keep it;
  do not convert the project to Cloudflare Pages or add a catch-all
  `_redirects` rule. Per-directory `index.html` files provide deep links.
- **Cache headers live in `_headers`** at the repo root. Cloudflare
  reads it on every deploy. Every file is served
  `no-cache, must-revalidate`. When you change cache policy, edit `_headers`,
  not the dashboard.
- **`manifest.json` and `sw.js` must use relative paths** (start `./`)
  so the app works on any host without changes.
- **Dashboard settings** control the live domains and routes. The
  active Worker and canonical URLs are listed in `CI-CD.md`.

The service worker **never caches or serves redirects.** The `fetch`
handler in `sw.js` only caches responses with `status === 200` and
returns a small inline "Sin conexión" HTML (no `Location` header) as
its offline fallback. This is deliberate: Safari rejects a top-level
navigation served by a SW that carries a redirect ("Response served by
service worker has redirections") and Cloudflare never returns a
redirect for our static files anyway, so caching them would only risk
breaking the offline path.

### 1.2 Cross-browser support — Apple Safari is a first-class target

The intended audience uses **iPhones and iPads** as their primary device.
This means **Safari (WebKit) is a first-class target**, not a
best-effort fallback. Every change must be verified on WebKit before
landing, not just on Chromium.

Practical rules that follow from that:

- **Stay on classic scripts and ES5-style code.** No ES modules, no
  `import`/`export`, no top-level `let`/`const`, no arrow functions in
  `tools/`. Everything goes on `window.App.*`. This is also the rule
  that keeps the app working from `file://` for offline use.
- **Use `var`, classic function expressions, and IIFE-with-`'use strict'`.**
- **No modern Web APIs without a feature-check.** Prefer the smallest
  subset that works on the current Safari shipped with the oldest
  iOS version we still support. If you need a newer API, gate it
  with `'apiName' in navigator` (or the equivalent) and provide a
  graceful fallback.
- **Register the service worker from every entry point**, not only
  from `index.html`. The root `index.html`, `about/`,
  `legal/` and every `tools/<slug>/index.html` must call
  `navigator.serviceWorker.register(...)` with the correct relative
  path. Rationale: if a user lands on a page directly (bookmark, home
  screen icon, external link, refresh) and the SW has not been
  registered in that session, Safari can fail the next navigation
  with the generic "Safari cannot open the page" error.
- **No JavaScript CDNs.** External scripts blocked by Safari's
  cross-origin policies are a frequent source of "works on Chrome,
  broken on Safari" reports. All shared code is committed in
  `assets/js/` and loaded with relative paths.
- **Cross-browser verification is a manual check for relevant changes.**
  For a new activity or a change to navigation, the service worker, or
  layout, run `node scripts/browser/cross-browser.js <slug>` before merging.
  It covers Chromium, Firefox and WebKit on desktop and mobile sizes.
  CI separately installs Playwright and runs the Chromium UI suite,
  crawler and service-worker checks; see [`CI-CD.md`](https://github.com/miralante/apptonomia/blob/main/CI-CD.md).

---

## 2. Architecture and modular design

The project has **three levels of modularity**:

```
Routime/
├── index.html             # Level 0: redirect to index.html
├── index.html        # Level 0: landing = activity menu (9 modules)
├── assets/                # Level 1: SHARED CORE
│   ├── css/tokens.css     #   design variables (colors, typography, touch)
│   ├── css/base.css       #   reset, visible focus, prefers-reduced-motion
│   ├── css/components.css #   reusable components (.btn, .card, …)
│   ├── js/utils.js        #   window.App.utils
│   ├── js/i18n.js         #   window.App.i18n
│   ├── js/tts.js          #   window.App.tts
│   ├── js/storage.js      #   window.App.storage
│   ├── js/feedback.js     #   window.App.feedback
│   ├── js/money.js       #   window.App.dinero (euro activities)
│   └── img/               #   SVG pictograms and PWA icons; the UI uses system icons and emojis first for simple graphical elements; if more is needed, use free images downloaded locally from CC0/public-domain sources
├── tools/<slug>/          # Level 2: one folder per ACTIVITY (65 current)
│   ├── index.html         #   structure and asset loading
│   ├── app.js             #   logic only
│   ├── data.js            #   data only
│   ├── strings.es.js      #   Spanish text
│   ├── strings.en.js      #   English text
│   └── styles.css         #   specific styles only (< 150 lines)
├── manifest.json          # PWA
├── sw.js                  # Service worker: cache list + VERSION (§11)
└── _headers               # Cloudflare Workers cache and security headers
```

### 2.1 Level 1 — Shared core (`assets/`)

A change here affects **all** activities. `i18n.js` must load after `utils.js` and
before `tts.js`/`feedback.js`, because both read the active language. After the
core, load **only** `strings.<locale>.js`, followed by `data.js` and `app.js`.
The exact conditional loader is documented in §6.2 and is part of the standard
anatomy in §4.

### 2.2 Level 2 — Therapeutic modules (landing grouping)

Activities are grouped in **9 modules** (therapeutic areas). Each module is just
a `<section class="module">` in `index.html` with two CSS accent variables —
no code per module:

| Module | Area | Color token | Activities |
|---|---|---|---|
| 🎯 Aiming and hands | Coordination and motor skills | `--mod-coordinacion` (blue) | catch, connect-dots, tracing, coloring, piano-keys, builders |
| 📋 My daily routine | Autonomy and home | `--mod-secuencia` (green) | routines, house, situations, signs, times-of-day, what-first, what-do-i-need, where-to-store, task-list, my-agenda, emergencies, phone-numbers, my-details, healthy-food, education-norms |
| 🚶 Going out | Mobility and life outside the home | `--mod-calle` (ochre) | street, shopping, shop, what-to-wear |
| 💻 Digital activities | Safe use of phone and internet | `--mod-digital` (indigo) | safe-chat, bullying-chat, post-or-not, social-safety, phishing-alert |
| 🧠 Memory and attention | Memory and attention | `--mod-memoria` (orange) | pairs, differences, whats-missing, ecos, turns-mirrors, blocks, where-is, path, fit, theatre |
| 💬 Language and comprehension | Language and communication | `--mod-lenguaje` (raspberry) | comedy-club, idioms, double-meaning, categories, sentence, words, vocabulary, dictionary, spelling, colored-spelling, word-search |
| 💜 Emotions | Emotions and relationships | `--mod-emocional` (purple) | emotions, calm, friends, my-body, good-manners, self-esteem, resilience, trust-circle |
| 💗 Body and relationships | Affective-sexual education | `--mod-cuerpo` (terracotta) | sexual-health |

> **Multi-area note**: an activity may work on more than one therapeutic
> area (for example, an activity can train coordination as well as
> language and writing). In the landing it appears **once**, under its
> **main module**: the one that best represents its primary goal. The
> therapeutic modules exist for navigation; cross-area work is reflected
> in the description of each activity in [`team.md`](team.md). The global
> catalog is rebuilt from the actual slugs in `tools/` (checked by
> `scripts/checks/check.js`).

Each token has its soft pair: `--mod-<x>` and `--mod-<x>-suave` (backgrounds).

Each activity page says its module on the body, `<body data-module="<x>">`, and
`components.css` gives the title of the header the colour of that module. A tool's
`styles.css` never sets it. `scripts/checks/check.js` compares the attribute with
the section of the landing.

The look of the question (`.prompt`), the large picture (`.pictogram-large`), the menu
cards (`.card-tile-activity`) and the end screen (`#endScreen`) is set once in
`components.css`. A tool's sheet holds only what is different in that tool.

The functional catalog is in [`activities.md`](activities.md), and therapeutic
purpose is in [`team.md`](team.md).

### 2.3 Level 3 — Activities (`tools/<slug>/`)

Each activity is **autonomous and isolated**:

- It doesn't share state with other activities (each reads/writes only its own storage key).
- It doesn't import anything from another `tools/` folder.
- It works if you open its `index.html` directly.
- Strict separation: data in `data.js` (format documented in a header comment),
  logic in `app.js`, one text file per language (`strings.es.js` /
  `strings.en.js`), and own styles in `styles.css` (< 150 lines, using core tokens).

### 2.4 Public landing (project root)

The root `index.html` is the **public face** of the project: a static,
SEO-friendly landing page that markets the app and links into it. It is **not**
the application itself — each activity is a standalone page under
`tools/<slug>/`.

Until 7 October 2026 this landing lived in `site/`, and the root `index.html`
was a bare trampoline with a `meta refresh` to `index.html`. The landing
**is** now the root `index.html` and `site/` no longer exists: `/site/` returns
404. The four files that composed it now live at the root:

```
├── index.html        # landing markup, SEO meta, JSON-LD, language selector
├── styles.css        # landing-only styles (anclas, .tarjeta-cta, .pasos)
├── strings.es.js     # Spanish copy, registered via App.i18n.register
└── strings.en.js     # English copy (parity mandatory)
```

**Why it lives at the root**: the landing needs its own SEO meta tags
(canonical, Open Graph, Twitter Card, JSON-LD) that would pollute the activity
shell. At the root, each section still ships its own real `index.html` and
Cloudflare resolves the landing automatically (see §1.1). This is the same
approach `sinonimia`, `teclatlon` and `ludia` already follow in the suite.

Being at the root, its paths are root-relative and carry **no** `../` prefix:
`assets/css/base.css`, `tools/<slug>/`, `strings.es.js`, `styles.css`.

**When you add a new file at the root** (for example, a new section,
illustration or copy variation), add it to the `FILES` array in `sw.js` and
bump `VERSION`. Without the bump, users with the PWA installed keep seeing
the old shell. This is the same rule documented in `CLAUDE.md` and applies
to every cached file.

**Suite projects and where their landing lives**:

| Project | Landing | `tools/` | Notes |
|---|:---:|:---:|---|
| `routime` | root (`index.html`) | ✅ (64) | Landing doubles as the activity menu. |
| `calculia` | `site/` | ✅ (15) | Didactic catalog. |
| `memofun` | `site/` | ✅ (1) | Flashcards; deck catalogue lives in `decks/concepts/`. |
| `okeymoney` | `site/` | ✅ (8) | Finance app; landing has a CTA to the root `index.html`. |
| `sinonimia` | root (`index.html`) | — | No `tools/<slug>/` catalogue. |
| `teclatlon` | root (`index.html`) | — | Full-screen typing app. |
| `ludia` | root (`index.html`) | — | Board games and puzzles. |
| `apptonomia` | root (`index.html`) | — | Metaproject: the suite's landing. |

---

## 3. Shared core API (reference)

### 3.1 `window.App.utils` (`utils.js`)

| Function | Signature | Description |
|---|---|---|
| `shuffle` | `(array) → array` | Shuffled copy (Fisher-Yates). **Never** `sort(() => Math.random()-0.5)` |
| `$` | `(selector) → Element` | Shortcut for `querySelector` |
| `$$` | `(selector) → Array<Element>` | Shortcut for `querySelectorAll` (returns real Array) |
| `hoy` | `() → 'YYYY-MM-DD'` | Today's local date (for daily routines) |
| `reducedMotion` | `() → boolean` | true if the system requests less animation |

### 3.2 `window.App.tts` (`tts.js`)

| Function | Signature | Description |
|---|---|---|
| `speak` | `(text, [onEnd])` | Reads in the active language (`App.i18n.lang()`: es-ES or en-US) at speed 0.9. Cancels previous reading. If synthesis isn't available, calls `onEnd` anyway |
| `stop` | `()` | Stops reading |
| `disponible` | `boolean` | Whether the browser supports speechSynthesis |

### 3.3 `window.App.i18n` (`i18n.js`)

ES/EN system. Active language: `?lang=`, then `localStorage['routime:locale']` and, if nothing
is saved, the browser languages (`navigator.languages`). Changing language repaints the page
without a reload.
**Complete architecture reference and recipe for adding a new language: `doc/en/i18n.md`.**

| Function | Signature | Description |
|---|---|---|
| `locale` | `() → 'es'\|'en'` | Active language |
| `setLocale` | `(loc)` | Saves the language. Reloads the page only if it has not registered `LocalePicker.repaint(fn)` |
| `lang` | `() → 'es-ES'\|'en-US'` | BCP-47 code for `App.tts.speak` |
| `register` | `(dict, locale)` | Registers one language dictionary from `strings.<locale>.js`. The old `({es:{…}, en:{…}})` signature remains for compatibility |
| `t` | `(key) → string` | Looks up `key` (with dots, e.g. `'core.back'` or `'nivel.c1'`) in the active language; falls back to English (`DEFAULT_LOCALE`); returns the key if not found |
| `pick` | `(key) → string` | Like `t`, but if the value is an array returns a random element (returns `''` if the key is missing or is not an array) |
| `apply` | `([root])` | Applies `data-i18n` (textContent) and `data-i18n-aria` (aria-label) to all DOM under `root` (default, `document`) |

Common keys already registered in `core.*` (do not redefine them in activity
files): `back`, `backToMenu`, `playAgain`, `next`, `listen`,
`listenInstructions`, `listenText`, `loading`, `roundComplete`, `rest`.

Each `strings.<locale>.js` registers `{ title, instruccion, … }` with its locale,
and `strings.es.js` / `strings.en.js` must keep exactly the same keys.
`scripts/checks/check.js` checks that parity. Brace placeholders (`'{n} times'`) are
substituted in `app.js` with `.replace('{n}', value)`. Translatable data patterns
and rules for numbers and dates are documented in [`doc/en/i18n.md`](i18n.md).

### 3.4 `window.App.storage` (`storage.js`)

Internal key: `routime:<toolId>`. All functions are failure-tolerant
(private mode, full storage): they never throw.

**Legacy-key auto-migration.** Until the rename to `Routime`, the prefix
was `apptonomia:` and existing users accumulated progress under that
prefix. The first time the new code reads a key, a one-shot migration
copies `apptonomia:<id>` → `routime:<id>` (only if the new key is
absent) and removes the legacy one, so existing users keep their
progress without any manual step. The migration is tracked per-id in
an in-memory flag to avoid re-scanning on every call; it is also
fault-tolerant (private mode, quota errors): any failure leaves the
legacy key readable and returns an empty progress object. `remove()`
cleans both prefixes. `listaToolIds()` sweeps both prefixes so
the gear drawer counts legacy keys as "saved" until the next `get()` on
each one migrates it.

| Function | Signature | Description |
|---|---|---|
| `get` | `(toolId) → object` | Saved progress, or `{}` if nothing or error. Migrates `apptonomia:<toolId>` → `routime:<toolId>` on first read |
| `set` | `(toolId, data) → boolean` | Saves JSON. `false` if failed |
| `remove` | `(toolId) → boolean` | Deletes the tool's progress under both prefixes |
| `totalStars` | `() → number` | Sums `datos.stars` (or legacy `datos.estrellas`) of all `routime:*` keys (used by landing) |
| `listaToolIds` | `() → string[]` | Ids of tools with something saved under either prefix (without `'locale'`/`'prefs'`/`'achievements'`/`'activity-days'`); used by the data reset |

**Progress contract**: the saved object should include `estrellas` (number) if the
activity gives stars — that's what the landing sums. The rest of the object is free
per activity. Typical example: `{ estrellas: 3, completado: { nivel1: true }, opciones: {...} }`.

### 3.5 `window.App.feedback` (`feedback.js`)

| Function | Signature | Description |
|---|---|---|
| `success` | `([zone]) → string` | Fixed positive message ("¡Muy bien!") + soft sound. Writes to `zone` (element with `aria-live="polite"`) and adds `.success` class |
| `encourage` | `([zone]) → string` | Encouragement message after failure (never punitive) + neutral tone. Class `.encourage` |
| `celebrar` | `(message, [after])` | Fullscreen celebration layer ≤ 2s (1.2s with reduced motion); calls `after` when hidden |
| `lockUntilAck` | `(buttons, zone, [onConfirm])` | After a wrong answer, hides the round's option buttons while the hint shows, locks the not-yet-tried ones, and shows a "Got it" button (auto-focused) inside `zone`; tapping it brings the options back and hides the hint — a Socratic reading pause (rule 12), never a retry cap |

Sounds: generated with Web Audio (no files), fail silently.

### 3.6 `window.App.dinero` (`money.js`)

Shared module for representing and explaining euros in The Purse and The Store.
All amounts are expressed as **integer cents**, never floating-point decimals.
Activities that use it load `money.js` after `feedback.js` and before
`strings.<locale>.js`. Visual styles live in `components.css`.

| Member | Description |
|---|---|
| `CATALOGO` | Available denominations from 5 cents to 50 euros |
| `info(cent)` | Returns the type and CSS class for a denomination |
| `etiqueta(cent)` | Short label printed on the item (`2 €`, `50 cts`) |
| `formatear(cent)` | Localized amount (`1,50 €` / `1.50 €`) |
| `hablado(cent)` | Written amount for TTS and explanations |
| `aria(cent)` | Accessible name for a coin or banknote |
| `crearFicha(cent, interactiva)` | Creates a decorative element or button |
| `descomponer(cent)` | Breaks an amount into items, largest first |
| `desglose(piezas)` | Verbally explains a collection of items |
| `pintarFichas(contenedor, piezas)` | Renders decorative items with ARIA |

### 3.7 CSS Components (`components.css`)

Available classes — **don't duplicate them** in local `styles.css`:

- Structure: `.container` (max 900px), `.stack-list` (column with gap), `.row`
  (row with wrap), `.centered-text`, `.oculto` (display none !important).
- Buttons: `.btn` (primary, ≥ 64px), `.btn-secondary-surface`, `.btn-success`, `.btn-option`
  (multiple choice answer; states `.correct` / `.encourage`), `.back-link`.
- Game: `.card`, `.progress-bar` + `.progress-fill` + `.progress-text`, `.stars`,
  `.feedback` (aria-live zone; states `.success` / `.encourage`), `.celebration`
  (created by feedback.js), `.tool-header`, `.grid-cards-large`.

**Main tokens** (`tokens.css`): base colors (`--color-bg/superficie/texto/
texto-suave/borde`), 6 module pairs (`--mod-*` / `--mod-*-suave`), feedback
(`--color-success`, `--color-animo` — orange, never aggressive red —, `--color-star`),
typography (`--texto-base` 20px, `--text-small` 17px, `--text-large`, `--texto-titulo`),
touch (`--button-min` 64px, `--espacio` 16px, `--radius`, `--shadow`).

---

## 4. Activity anatomy

Each activity in `tools/<slug>/` follows this pattern:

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
    <a href="../../" class="back-link" data-i18n="core.back">← Back</a>
    <h1 data-i18n="title">Pairs</h1>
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
// Activity data goes here.
// NO logic or UI text here.
// Format: documented in header comment per activity.

var DATA = {
    // Difficulty levels
    niveles: [
        { nombre: 'nivel.nivel1', pares: 3 },
        { nombre: 'nivel.nivel2', pares: 4 },
        { nombre: 'nivel.nivel3', pares: 6 }
    ]
};
```

### 4.3 `strings.es.js` and `strings.en.js`

Each file contains one language, and both keep the same keys:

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
// Activity logic
(function() {
    'use strict';

    // Read saved progress
    var saved = App.storage.get('pairs') || {};

    function init() {
        // Apply translations
        App.i18n.apply();

        // Generate dynamic content
        var instruction = App.i18n.t('instruction');
        // ... rest of the logic
    }

    // Start when DOM is ready
    document.addEventListener('DOMContentLoaded', init);
})();
```

### 4.5 `styles.css`

```css
/* Activity-specific styles */
/* Use CSS tokens available in tokens.css */

.actividad {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--espacio);
}
```

---

### 4.6 Shared skeleton: what every activity gets

Routime's activities are independent: each one is a mechanic with its own
rounds, and none of them goes through a shared «teach → real life → test»
flow. What they share is the part that makes the code sturdier and easier to
reuse:

| Layer | What the activity gets | Where it lives |
|---|---|---|
| Storage and progress | `App.storage.get/set` under the activity's key; `save()`, the star count and the level from progress, from the shared glue | `assets/js/storage.js`, `assets/js/activity-glue.js` |
| Feedback | `App.feedback.success / encourage / celebrate / lockUntilAck` (never punitive) | `assets/js/feedback.js` |
| Error replay | `App.reinforce`: the items missed in a round are replayed in a mini-round (4.7) | `assets/js/feedback.js` |
| Helpers | `App.utils` (`shuffle`, `$`, `$$`, `hoy`, …). A local copy of a shared name is forbidden | `assets/js/utils.js` |
| Texts | `strings.<locale>.js` for both locales; no text in `app.js` | activity |
| Data | `data.js`, locale-neutral layouts and content | activity |

#### The activity glue: `App.activityGlue(host)`

An activity asks for the progress helpers with one call and keeps its own
variables. The host passes getters, not values, because an activity may
reassign its progress object:

```js
var glue = App.activityGlue({
  toolId: TOOL_ID,
  progress: function () { return progress; },
  starsEl: function () { return starsEl; },
  levels: function () { return bank().niveles; }   /* only for levelFromProgress */
});
var save = glue.save, renderStars = glue.paintStars, levelBasedOnProgress = glue.levelFromProgress;
```

- `save()` stores the progress under `toolId`.
- `paintStars()` writes `⭐ n` into the element `starsEl()` returns.
- `levelFromProgress()` returns `levels()[min(progress.roundsCompleted, last)]`.
  The field is `roundsCompleted` unless `roundsKey` says otherwise.

The validator (`scripts/checks/check.js`, section 8b) forbids a local `save()` or
`renderStars()` with the same body, and requires `activity-glue.js` in the
`index.html` of any activity that calls `App.activityGlue`.

### 4.7 Family of play, and the error-replay loop

Routime's activities are all *play* activities: a mechanic (choose, tap, drag,
order), a round of items, and feedback after each try. The rules that all of
them follow, and that the shared code already supports:

1. **No punishment.** A wrong answer gets a hint and a retry. Never a
   counter of failures on screen, a timer, or a «game over».
2. **Stars only add.** `save()` and `paintStars()` from the glue.
3. **Errors come back.** The activity calls `App.reinforce.add(key, payload)`
   for each item the person missed. When the round ends it calls
   `App.reinforce.consume()`: if there are misses, the mini-round starts with
   them, and the callback given to `App.reinforce.start(cb)` runs it. When the
   mini-round ends it calls `App.reinforce.clear()`.
4. **One closing screen, one button.** The end of a round shows the summary
   and one primary button back to the start.

`App.reinforce` only coordinates *what* is replayed and *when*. The mini-round
itself is drawn by the activity, with its own options and feedback. The key of
`add` must be stable (the item's identity, not its position on screen), so an
item that is missed twice is replayed once.

#### 4.7.1 The play loop (`assets/js/activity-play.js`)

`App.activityPlay(config)` runs the round of a play activity. The activity
draws each item and reports each try; the loop does the rest: the items in
order, the progress bar, the hint and the explanation, the stars, the saved
progress, the replay of the misses and the closing screen.

```js
App.activityPlay({
  toolId: 'riddles', roundsKey: 'rounds', reinforce: true,
  ui: { game: '#gameScreen', end: '#endScreen', feedback: '#feedback',
        explanationWrap: '#explicacionWrap', explanation: '#explicacion',
        btnNext: '#btnNext', progressFill: '#progressFill', progressText: '#progressText',
        stars: '#stars', summary: '#resumenFinal', btnRepeat: '#btnRepeat' },
  items: function (progress) { return App.utils.shuffle(bank).slice(0, 7); },
  mount: function (item, play) {          /* draws one item, returns the controls to lock */
    /* ... */
    btn.addEventListener('click', function () {
      play.attempt(isCorrect, { control: btn, hint: hintText, explanation: explanationText });
    });
    return buttons;
  }
});
```

- `items(progress)` returns the items of the round, already shuffled and cut.
  The progress lets an activity pick its level (`street` does).
- `mount(item, play, info)` draws the item. `info` tells whether it is a replay.
  It returns the controls to lock while a hint is read.
- `play.attempt(correct, info)` reports a try. A right try: the `correct`
  class, the success message, a star, the explanation, and the next button. A
  wrong try: the `encourage` class, the encouragement, the hint at once, the other
  controls locked until «Understood»; the explanation comes after the hint only
  from the second wrong try (`secondMissAt`).
- `reinforce: true` keeps the misses (`App.reinforce.add`); at the end of the
  round they come back in a mini-round, then the closing screen.
- `roundsKey` names the progress field that counts the rounds (`rounds` in
  riddles, `roundsCompleted` by default).
- `autoStart: false` shows the page's own start screen first (`ui.start`), and
  `ui.play` begins the round (`street`, `trust-circle`).
- `summary(hits, stars)` and `onEnd(play)` let the activity word its closing
  screen and keep what is its own (for example, the completed levels).
- The round starts after `DOMContentLoaded`, so `App.i18n` has translated the
  page before the first item is drawn.

Adopted by 23 choice activities: `riddles`, `street`, `categories`,
`comedy-club`, `doctor-visit`, `first-aid-kit`, `friends`, `self-esteem`,
`resilience`, `my-body`, `what-first`, `what-to-wear`, `what-do-i-need`,
`trust-circle`, `where-to-store`, `where-is`, `post-or-not`, `sentence`, `signs`,
`times-of-day`, `healthy-food`, `idioms` and `double-meaning`. The rest keep
their own code: the ones with a menu of sub-activities or a chat (`be-prepared`,
`situations`, `emergencies`, `while-help-arrives`, `phishing-alert`,
`bullying-chat`, `social-safety`, `phone-numbers`, `safe-chat`), the memory and
sort mechanics (`whats-missing`, `turns-mirrors`), and the rest, which have a
different mechanic or are not yet reviewed.

#### 4.7.2 The chat simulator (`assets/js/chat-activity.js`)

`App.chatActivity(host)` is the chat that Chat Acoso, Chat Seguro and Alerta
Phishing share: the menu, the rules, the messages, the choices with their advice
and the closing rule. Its styles are in `assets/css/chat-activity.css`. An
activity gives its `toolId` and its data, and adds its own parts with the
functions listed at the top of the file; Alerta Phishing adds the email card and
the links this way. The first mistake in a question shows `hint`, and the second
shows `notice`. A contact whose name says it is a group (`grupo`, `chat`, `team`…)
shows who writes each message.

### 4.8 Splitting a large activity (`model.js`)

When `app.js` grows past a few hundred lines and part of it does not touch the
page (the question generators, the drawings as HTML text, the level rules), the
activity splits in two. The non-DOM part goes to `model.js`, which only
publishes its names as `App.<name>Model` and can be checked in Node. `app.js`
keeps the page and reads the model's names through aliases at the top of the
file. The model file is added to the validator's list of extra modules when the split is first used (calculia's `EXTRA_MODULES` in `scripts/checks/check.js` is the reference), and to
`sw.js`, and loaded by `index.html` before `app.js`. Routime has no activity
split this way yet; it is the convention for the first one that needs it.

### 4.9 Status of the shared skeleton, and its exceptions

- **Glue**: `save`, `paintStars` and `levelFromProgress` come from
  `App.activityGlue` in every activity that keeps the common shape. The
  exceptions keep their own code on purpose: `my-agenda` stores only a part of
  its progress and shows no count, `sexual-health` shows no star count, and
  `house` draws its stars with a different glyph.
- **Error replay**: `clock` keeps its misses in `App.reinforce` (4.7). The rest
  of the play activities do not replay errors yet; adding it is a per-activity
  choice, because the replay has to draw the item again.
- **Progress and feedback helpers** (`showHint`, `showExplanation`, `endRound`,
  `renderProgress`): each activity writes its own text, its own screens and its
  own progress fields, so the bodies differ even when the shape is the same. They
  are not shared yet, on purpose.
- **Shared play loop**: `App.activityPlay` (4.7.1) runs the round for 23 choice
  activities (listed in 4.7.1). The other choice activities keep their own round
  code and can move over one by one.
- **Identifiers in English** (rule B.2): a glossary renamer converted the
  identifiers whose every word is in its glossary.
  The glossary check still finds 58 declared identifiers with a Spanish word,
  mostly compound names with a part missing from the glossary
  (`respuestaTrasPista`, `pantallaChecklist`). Each one needs its glossary entry, and
  then the same checks and the UI test.

## 5. Accessibility rules

The 13 rules are in [`accessibility.md`](accessibility.md) §4. What belongs to Routime:

- **No voice for texts** (rule 4): no 🔊 buttons and no calls to `App.tts.speak()`. `App.tts.enabled` is `false`.
- **Reinforcement repeat**: after a right answer the positive message stays and the explanation with the answer is hidden.

## 6. Internationalization

It is in [`i18n.md`](i18n.md): how the language is chosen, which files there are and how to add another one. Two warnings for an activity:

- `strings.es.js` and `strings.en.js` are always loaded, before `data.js` and `app.js`. **Never with `document.write`**: the
  browser would load them late and `App.i18n.t()` would return the key instead of the text.
- The `core.*` and `feedback.*` keys are already in `assets/js/i18n.js`. They are not redefined.

## 7. Cross-cutting contracts

- **Isolation**: an activity never reads another activity's storage key. The only
  allowed coupling is `estrellasTotales()` from the landing.
- **Error never punishes**: don't subtract stars or progress; failure produces
  `encourage()` and can be retried without limit.
- **Reading pause after a mistake**: in every multiple-choice activity, a wrong
  answer must hide the round's options while the hint shows, through
  `App.feedback.lockUntilAck()`, until the person taps "Got it"; the options
  come back and the hint hides then. Untried options are locked meanwhile and
  already-tried options stay disabled as today. Retries remain unlimited — this is a Socratic
  reading pause (rule 12), never a punishment or a progress block.
  Chat activities (`bullying-chat`, `safe-chat`, `phishing-alert`) apply the same lock
  with the hint of each risky option (see "Hint per option" below).
- **Hint per option**: the first-mistake hint explains why *that* option does not fit and points toward the right one. There are two shapes, depending on how the options are written: (a) *quiz*: `pistas: string[n]` aligned with `opciones`/`options`, with `''` at the correct option and text at each wrong one (`post-or-not`, `friends`, `trust-circle`, `social-safety`); (b) *chat*: each wrong option carries its own `pista` (and `aviso` where relevant), and the safe option carries no hint, though it may carry `avisoSeguro` (`bullying-chat`, `safe-chat`, `phishing-alert`). On the second mistake, quiz activities show their explanation: `explicacion` per case in `trust-circle` and `social-safety`, and the generic i18n explanation in `post-or-not` and `friends`. Chat activities have no second stage in the current app. No wrong option may be left without a hint in either locale.
- **No visible timers**: measuring times internally is allowed (data in storage),
  showing them as pressure isn't.
- **UI texts**: Spain's Spanish and English, Easy Reading in both, no clinical
  language ("patient", "therapy", "disability"). Clinical language is only
  allowed in repo documentation. All text lives in
  `strings.<locale>.js` (never hardcoded in `app.js` nor as sole content of an HTML node
  without `data-i18n`).
- **No labels on the end user**: the person must never read anything in the app
  that labels them as "disabled", "with a disability" or similar. The
  therapeutic goal is trained through everyday-life situations without putting
  that label on the reader. The same applies to a classmate or third party
  mentioned in a situation. Activities may speak about differences and everyday
  supports without using the clinical term (see [`accessibility.md`](accessibility.md) §2).
- **Case bank for simulations**: a simulation or training activity must provide
  at least **25 cases** so rounds cannot simply be memorized. Chats may use
  variants of thematic cards, while still respecting §5's maximum visible options.
- **Daily-life simulation contract**: any activity whose therapeutic goal can
  be contextualised must be built as a daily-life simulation (per
  [`product.md`](product.md) §3): a recognisable scene, a
  decision, immediate consequence with feedback, Socratic help and a
  `transferencia` closing line. Mechanically the activity **must** expose the
  i18n keys `contexto`, `instruccion` (already in the standard anatomy) and
  `transferencia` on the closing screen, and **must** keep the Socratic
  pattern (`mostrarPista()` on first mistake, `mostrarExplicacion()` on
  second). When the therapeutic goal is to train a pure skill (memory, fine
  motor, logic, puzzles, perception) the activity follows the
  **pure-skill vehicle** (per [`product.md`](product.md) §4): `contexto` and
  `transferencia` are required when they add value, `pistas` (one per wrong option) / `explicacion`
  are required when they add value, `App.feedback.success` and
  `App.feedback.encourage` are **always** required, and the decision is
  documented in this file as a **prioritised design decision**, not
  as an exception. The four mechanical patterns the contract recognises
  today are: **scene + decision**, **safe dialogue / chat**, **step-by-step
  routine** (see [`creating-elements-guide.md` §2.3](creating-elements-guide.md)),
  and **pure-skill training** (see §3.6.b).
- **Meaningful-learning anchors contract**: simulation is the preferred vehicle;
  meaningful learning (Ausubel–Novak) is what makes a round — simulated or
  pure-skill — actually stick. In addition to the simulation contract above
  (or to the pure-skill vehicle, see §3.6.b), each activity's content **must**
  honour the four meaningful-learning anchors defined in [`product.md`](product.md) §3
  and [`creating-elements-guide.md` §5.8](creating-elements-guide.md):
  **(a)** everyday vocabulary the person already uses at home, never clinical
  or taxonomic terms; **(b)** stimuli drawn from the person's own environment
  (nearby shop, real morning routine, not abstract examples); **(c)** light
  personalisation where appropriate (stable avatar, name field — see
  `tools/piano-keys/`); **(d)** spaced practice via
  `localStorage` (saved level) so the landing can resume the person at the
  level reached, not at a random one. Activities that satisfy the simulation
  contract but skip these anchors are considered "simulation only" and the
  omission is documented in this file as a prioritised design
  decision, not as an exception.
- **Persuasive-communication contract**: every activity must communicate well,
  in service of learning, as elevated to a product principle in
  [`spec.md`](spec.md) §2.8. Concretely, each activity **must**
  be didactic (visible goal + modelled example + permanent hint), apply art
  effects with care (slow ≥ 300 ms, single-element, no flashing, respects
  `prefers-reduced-motion`), use a warm micro-narrative and good copy,
  offer one clear CTA per screen, and use gamification in moderation
  (progressive stars added, never subtracted, no leaderboards). The full
  operational details live in [`creating-elements-guide.md` §5 and §6](creating-elements-guide.md).
  Equally important, the activity **must not** ship any of the forbidden
  marketing patterns listed in `spec.md` §2.8: scarcity ("only 1 left"),
  false urgency ("hurry", countdowns), social-proof pressure (ranks,
  "others already did it"), sunk-cost / FOMO ("don't lose your streak"),
  manipulative reciprocity / dark patterns (forced signups, pre-checked
  boxes, hidden costs, fake alerts), or exploitative loss aversion
  ("you had 5 ⭐, you lost 2"). Pressure is not a persuasion technique in
  Routime.
---

## 8. Hidden routes

Administration pages (family/teachers/AI agent) who manage the device, not for the
end user. Common rules to all: **never link them** from `index.html` or
from activities (access only by known URL), they carry
`<meta name="robots" content="noindex, nofollow">`, they're the only product
pages where clinical or device-administration language is allowed, and they
follow the same multi-language pattern as the rest of the site
(`strings.es.js` / `strings.en.js`, `data-i18n`, language selector) — checked
by `scripts/checks/check.js` the same way as `tools/`.

### 8.2 Settings

There is no settings page. Text size, theme, language and deleting the data are in the gear drawer of the header, which is
shared code (§C.2).

### 8.3 `/about/`

Public-facing presentation of the project, aimed at journalists, funders, new
contributors and anyone arriving from the repository or the site who wants to
understand what Routime is without opening the source code.

Seven sections: the project's origin, the six non-negotiable principles
(autonomy, no pressure, privacy, Easy Reading, accessibility, sober
technology), how the application is built (static PWA, no backend, single
`localStorage`, GNU AGPL v3.0, only external assets are the fonts), the other apps of
the suite (Calculia, Okeymoney, Sinonimia, Teclatlon — same team and
philosophy, independent services with an external link to their own
domain), authorship, and five ways to help (testing, proposing,
reviewing, contributing code, spreading the word). The footer links to
the activity menu and to the team guide, but no public link points at
it: it is only reached by typing the URL.

Keep it up to date, in both languages, when modules are added or when the
total activity count changes. Do not add text aimed at the end user here:
that page is not for them.

Keep the other-apps-of-the-suite list and URLs in sync with `README.md`/
`README.es.md` and with the equivalent section in `index.html` if
any project in the group changes.

### 8.4 `/legal/`

Data protection page: what Routime stores (`localStorage` only — see
`spec.md` §2.4), where, why, how to see or delete it (the gear drawer),
and how to raise a question (the public GitHub repository). It is the one
exception to the "hidden route" rules above: it **is** linked from every
other page's footer (`about/` and all
`tools/<slug>/`, via the shared `core.dataProtection` i18n key in
`assets/js/i18n.js` and the shared footer in
`assets/js/suite-chrome.js`), it carries no `noindex` meta, and its
language stays plain and accessible rather than clinical, since anyone —
including the end user — may land on it. Still follows the
`strings.es.js`/`strings.en.js` pattern checked by `scripts/checks/check.js`.

Keep it up to date, in both languages, whenever what the app stores
locally changes (new tool asking for a name/personal data, a new
reset action, etc.).

### 8.5 `/about/`

"About the app" page: what the app is and how it is used, following the
suite About template (Apptonomia). It shows no achievements: the achievements grid is
only a design artifact, documented in `product.md` §6. It is linked from the shared footer (`data-suite-footer`, `core.chrome.about` key),
right before "Configuración".

- Catalog, unlock rules and badge renderer: `assets/js/achievements.js`
  (`App.achievements.list` / `unlocked()` / `achieve(id)` / `evaluate()` /
  `render(container)`). Badge styles: `.achievements-grid` /
  `.achievement-badge*` in `assets/css/components.css`.
- Achievements are **derived from saved progress** (stars per activity,
  activities with stars, menu modules with stars), so existing users get
  them retroactively. `evaluate()` runs every time `site/` or
  `about/` loads. Unlocked ids are stored as `{ id: timestamp }` under
  `routime:achievements` (idempotent: the first date is kept).
- `activity-days` is a legacy key: older versions recorded the days with a new
  star for a streak achievement that was removed (product.md §6). Nothing writes or
  reads it now; the settings reset still removes it.
- `MODULES` in `achievements.js` maps each menu module to the activities'
  storage ids (`TOOL_ID`): keep it in sync when an activity is added.
  The "Body and relationships" module is left out on purpose, so the
  "Every group" badge never requires that activity.
- The data reset of the gear drawer also removes
  `achievements` and `activity-days`.

---

## 9. Recipe: developing a new activity

1. **Choose a module and therapeutic objective.** Check coverage in
   [`team.md`](team.md). Any open priorities live as GitHub issues; the
   closed project roadmap can be reconstructed with `git log`.
2. **Create `tools/<slug>/`** with the 6 files from §4: `index.html`, `app.js`,
   `data.js`, `strings.es.js`, `strings.en.js` and `styles.css`. Copy the HTML
   structure and script footer from an existing activity in the same module.
3. **`data.js`**: `var DATA = {...}` — data only, with its format documented in a
   header comment. No logic or UI text. A quiz has at most 3 options, one
   explanation for the second mistake and a hint per wrong option (`pistas`
   format, §7). If there are levels, each
   changes only one difficulty variable (§5).
4. **`strings.es.js` and `strings.en.js`**: register one dictionary per file with
   `App.i18n.register(dict, 'es' | 'en')`. Both must have the same keys (§6).
5. **`app.js`**: use an IIFE with `'use strict'`. Read and save with
   `App.storage.get/set('<slug>')`; reuse `App.*` APIs before creating new shared logic.
6. **`styles.css`**: activity-specific styles only (< 150 lines), using tokens and
   the module accent color.
7. **Meet all 13 accessibility rules** (§5).
8. **Register the activity in every canonical location**:
   - Card in `index.html` and matching keys in
     `strings.es.js` / `strings.en.js`.
   - All 6 activity files in `sw.js`'s `FILES`, and bump `VERSION` (§11).
   - Bilingual entry in `activities.md`.
9. **Verify** with §12 commands and criteria: structure, both languages,
   persistence, audio, keyboard, touch targets and responsive view.
10. **Create a small, coherent commit** with an English message.

---

## 10. Recipe: adding a new therapeutic module (area)

Only if the area does not fit the 9 existing modules (check coverage in
[`team.md`](team.md)):

1. Add the token pair in `assets/css/tokens.css`:
   `--mod-<name>: <AA color over white>;` and `--mod-<name>-suave: <light background>;`.
   Verify AA contrast of the color against `--color-surface`.
2. Add the `<section class="module">` in `index.html` with
   `style="--accent: var(--mod-<name>); --accent-soft: var(--mod-<name>-suave);"`,
   an `<h2>` with emoji + name in Easy Reading, and its `grid-cards-large`.
   Add its title colour next to the other `[data-module="…"]` rules of `components.css`.
3. Document the module in `activities.md`, `team.md` and
   §2.2 of this document.
4. Create the first activity of the module (recipe §9).

---

## 11. PWA and service worker

The contract (`FILES`, `VERSION` and the network-first strategy) is in [`CI-CD.md`](../../CI-CD.md). An update is applied on the next navigation, with no dialogue.

## 12. Execution, verification and deployment

### 12.1 Local server

```bash
# Option 1: Python
python -m http.server 8080          # → http://localhost:8080/

# Option 2: npx serve
npx serve .                         # alternative if no Python
```

### 12.2 Syntax and structure checks

```bash
# Quick syntax check for a JS file
node --check tools/<slug>/app.js

# Complete structural check
node scripts/checks/check.js
```

`scripts/checks/check.js` checks, among other things:
- JavaScript syntax
- Activity folder structure
- Key parity between `strings.es.js` and `strings.en.js`
- Service worker cache
- Class names of each activity: every class the page uses has a CSS rule, and every
  class or id its `styles.css` selects exists in the page or its scripts. A class that
  only JavaScript reads goes in `HOOK_CLASSES`

### 12.3 Smoke test

```bash
node scripts/browser/smoke.js
```

Opens all 68 activities in Chromium (ES and EN) and verifies there are no console errors.

### 12.4 Automated tests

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

These are the required validation and browser checks in
`.github/workflows/validate.yml`. `node scripts/checks/i18n-keys-smoke.js` is also run
there, and the secret scan (`node scripts/checks/check-secrets.js`) runs inside `npm run lint`.
The browser checks use the repository's
development dependencies; they are not app runtime dependencies. The complete
suite matrix and release flow are in [`CI-CD.md`](https://github.com/miralante/apptonomia/blob/main/CI-CD.md).

### 12.5 Deployment

It is in [`CI-CD.md`](../../CI-CD.md): how it is published, the headers and the cache.

<!-- suite:technical:begin -->
## C. Common technique of the suite

This block is the same in every app and is locked: it is changed in
`apptonomia/doc/templates/doc/en/technical.md` and replicated. What an app does differently is in the rest of
this document, with the reason.

### C.1 The shape

- Every app is a **static site**: HTML, CSS and JavaScript with no frameworks and no build step. The root of
  the repository is what gets published.
- **Every page is a real address.** Navigation uses `<a>` links. The inner screens of a single-page app follow
  the contract in `apptonomia/doc/en/single-page-app.md`.
- `about/`, `legal/`, `celebration/` and `404.html` have the same shape in all of them. There is no settings
  page: the settings and the data deletion are in the gear drawer.
- The type of the app is `shape`, in `app.config.json`; `check-shape.js` checks what it requires.

### C.2 The shared code

- A component that two apps use is defined **once** in `apptonomia/scripts/suite/` and copied. The copy is never
  edited by hand: `scripts/checks/suite.lock.json` holds its record and the lint fails if it changes.
- There are two kinds of copy: the whole file, and the block between the `suite:<name>:begin` and
  `suite:<name>:end` markers. What is outside the markers belongs to the app.
- Scripts are classic and hang from `window.App`. The load order is part of the contract: first the core, then
  the texts, then the data and last the logic.

### C.3 Data on the device

- Only `localStorage`, `sessionStorage` or IndexedDB. No server, no accounts and no cookies.
- Every key carries the app's own prefix. The deletion is limited to that prefix;
  `localStorage.clear()` is never used, because it would delete data of others.
- What is saved and what is not is decided in [`spec.md`](spec.md) §2.4.

### C.4 What is not done

| No | Why |
|---|---|
| Run-time dependencies. `package.json` only has test tools | The app has to keep working without maintenance |
| Resources from other domains: CDN, fonts, analytics or APIs | Privacy and offline use |
| ES modules (`<script type="module">`) | The app can be opened from `file://` |
| Merging `about/` or `legal/` into `index.html` | It was tried and withdrawn: it broke the navigation |
| Interface text inside the HTML or the logic | It goes in `strings.<locale>.js` |
| Repeating `i18n.md` or `CI-CD.md` here | Two copies end up saying different things |

### C.5 Browsers

The current versions of Chrome, Edge, Firefox and **Safari, on iPhone and iPad too**. A feature Safari does not
have needs an alternative that does the same.

### C.6 Before calling a change done

`npm run lint` while editing and `npm run validate` before integrating. Then open in the browser what was
touched.
<!-- suite:technical:end -->

## 13. License

This project is open source under GNU AGPL v3.0 license. See the repository for more details.
