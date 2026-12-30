# <img src="assets/img/logo.svg" alt="" height="40"> Routime

> 🌐 **Other languages:** [Español](README.es.md)
>
> 🚀 **Try it live:** [routime.apptonomia.uk](https://routime.apptonomia.uk)

[![GNU AGPL v3.0 License](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![No dependencies](https://img.shields.io/badge/dependencies-none-success.svg)](#-features)
[![Static site](https://img.shields.io/badge/build-none-informational.svg)](#-features)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8.svg)](manifest.json)
[![i18n](https://img.shields.io/badge/i18n-es%20%7C%20en-yellow.svg)](#-project-documentation-bilingual)
[![CI](https://img.shields.io/badge/CI-node%20scripts%2Fcheck.js-blue.svg)](.github/workflows/validate.yml)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)

Routime is a multi-language web application of activities for occupational-therapy
practice, designed for users of the typical profile. It is used autonomously in the
browser, free of charge and without personal data.

- 🌐 **App**: [routime.apptonomia.uk](https://routime.apptonomia.uk)
- 📦 **Repository**: [github.com/miralante/routime](https://github.com/miralante/routime)
- 💻 **Run locally**: see [`doc/en/quick-guide.md`](doc/en/quick-guide.md) §1 — download
  the ZIP and open `index.html`, or run `python -m http.server 8080` for the full PWA experience.

---

## 📖 About

Routime is a **catalogue of daily-life activities**: routines, money handling, public
transport, reading the clock, the calendar and more. Each activity is self-contained, is
reachable from one landing page, and is designed to be used **autonomously between
sessions**, without a professional present at all times. The product definition is in
[`doc/en/product.md`](doc/en/product.md).

The landing page of the **Apptonomia** suite is bundled at the root, so one install
covers the whole suite for users who want it. Routime is part of the **Miralante** suite; see [🌐 The Miralante suite](#-the-miralante-suite--projects-in-the-suite) below.

---

## 🎯 Goals

- 🧠 **Offer daily-life activities** that can be done alone, between sessions.
- 📅 **Practise routine, money, time, the calendar and the public world** in short, visual activities.
- 🌐 **Stay bilingual**: Spanish is the source of truth, English keeps parity.
- 🔒 **Keep progress on the device**: stars live in `localStorage`, under the `routime:` prefix.
- 📦 **Work offline** as a PWA, and stay dependency-free.
- 🏠 **Bundle the Apptonomia landing**, so one install covers the suite.

Each goal is backed by a section of [`doc/en/spec.md`](doc/en/spec.md).

---

## 👥 Audience & roles

Routime is designed for the **typical user profile** (usuario/persona tipo): anyone who wants to practise daily-life skills on their own device, between sessions or classes, with no account and no pressure. The three roles are defined once, in [`doc/en/roles.md`](doc/en/roles.md). For this repository:

| Role | What they do here |
|---|---|
| 👤 **End user** | Practises activities in the app. Nothing else to read. |
| ❤️ **Support** | Family, therapist, teacher or caregiver. Accompanies the user and suggests content. See [`CONTRIBUTING.md`](CONTRIBUTING.md). |
| 💻 **Build** | Implements the code, keeps the architecture, reviews pull requests and deploys. Starts with [`doc/en/technical.md`](doc/en/technical.md). |

---

## ✨ Features

- 🧩 **Many short, visual activities**, each in its own folder under `tools/`. The list is in [`doc/en/activities.md`](doc/en/activities.md).
- ⭐ **One star per finished activity**: only ever added, never subtracted.
- 🪶 **No runtime dependencies**, offline use once installed, and keyboard and reduced-motion support.

How the app is built: [`doc/en/technical.md`](doc/en/technical.md).

---

## 📚 Project documentation (bilingual)

Start from this index and open the document that answers your question.

| I want to… | Read |
|---|---|
| Learn the general principles of the suite | [`doc/en/spec.md`](doc/en/spec.md) |
| Understand what Routime is and who it is for | [`doc/en/product.md`](doc/en/product.md) |
| See the design and the interface | [`doc/en/design.md`](doc/en/design.md) |
| Learn the accessibility rules and who the user is | [`doc/en/accessibility.md`](doc/en/accessibility.md) |
| Know who does what | [`doc/en/roles.md`](doc/en/roles.md) |
| See how the app is built | [`doc/en/technical.md`](doc/en/technical.md) |
| See every activity | [`doc/en/activities.md`](doc/en/activities.md) |
| Add or change a language | [`doc/en/i18n.md`](doc/en/i18n.md) |
| Create a new activity | [`doc/en/creating-elements-guide.md`](doc/en/creating-elements-guide.md) |
| Know how it is deployed | [`CI-CD.md`](CI-CD.md) |
| Browse every document | [`doc/en/index.md`](doc/en/index.md) |

The Spanish version of every document is in `doc/es/` (index: [`doc/es/indice.md`](doc/es/indice.md)).

### 📄 Other repo documents

| Document | Audience |
|---|---|
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Anyone who wants to contribute |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) | Contributor Covenant 2.1 |
| [`SECURITY.md`](SECURITY.md) | How to report a security issue privately |
| [`CLAUDE.md`](CLAUDE.md) | AI agents: operational workflow and approvals |

---

## 🛠️ Adding or expanding content

Routime grows by adding activities under `tools/<slug>/`. Each activity keeps the
canonical file set, and the same set of slugs must match across the landing page, the
progress rows and the service-worker file list. Read
[`doc/en/creating-elements-guide.md`](doc/en/creating-elements-guide.md) first, then
[`doc/en/technical.md`](doc/en/technical.md). Bump `VERSION` in `sw.js` for every shipped change.

---

## ✅ Validating changes

```bash
node scripts/checks/check.js
```

No `npm install` is needed: the script uses only Node's standard library. It checks JS
syntax, the activity structure, language parity, the service-worker file list and the
catalogue. Details in [`doc/en/technical.md`](doc/en/technical.md).

---

## ☁️ Deploying

This project is a fully static site (HTML/CSS/JS, no build step needed to run it), so it ships directly to **[Cloudflare Workers (static assets)](https://developers.cloudflare.com/workers/static-assets/)** through its built-in GitHub integration. The HTTP security headers live in [`_headers`](_headers), and the project metadata in [`wrangler.toml`](wrangler.toml). See [`CI-CD.md`](CI-CD.md) for the full runbook (rebuild, rollback, custom domain, credential rotation).

---


## 🛡️ Security

This project is a fully client-side static site: no backend, no database, no telemetry, no third-party runtime. The threat model is essentially "what a hostile offline page could do to the same origin", which the browser already sandboxes. See [`SECURITY.md`](SECURITY.md) (or [`SECURITY.es.md`](SECURITY.es.md)) for how to report a suspected issue privately.

---


## 📄 License

GNU AGPL v3.0 — see [`LICENSE`](LICENSE).

---

## 🤝 Contributing

Issues and pull requests are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the workflow (and [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) for the Spanish version). All participants are expected to follow [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

---


## 🧹 Housekeeping

`node_modules` and build artifacts are git-ignored and never committed. To clear the local PWA cache during development, unregister the service worker from DevTools (`Application → Service workers → Unregister`) and clear site data.

---


## 🌐 The Miralante suite — projects in the suite

This app is one of **seven apps** in the **Miralante** suite. Apptonomia is the portal that introduces the suite; the apps are peers, each with its own repository.

| Project | What it is | Repository |
|---|---|---|
| **Apptonomia** *(portal — landing only, no app)* | Landing page that introduces the Miralante suite | [github.com/miralante/apptonomia](https://github.com/miralante/apptonomia) |
| [Calculia](https://calculia.apptonomia.uk/) | Math and logical reasoning | [github.com/miralante/calculia](https://github.com/miralante/calculia) |
| [Ludia](https://ludia.apptonomia.uk/) | Adapted games with rules, exercises and matches | [github.com/miralante/ludia](https://github.com/miralante/ludia) |
| [Memofun](https://memofun.apptonomia.uk/) | Flashcards built around meaningful learning | [github.com/miralante/memofun](https://github.com/miralante/memofun) |
| [Okeymoney](https://okeymoney.apptonomia.uk/) | Personal finance and everyday autonomy | [github.com/miralante/okeymoney](https://github.com/miralante/okeymoney) |
| **Routime** *(this repo)* | Activities for routines and daily-life skills | [github.com/miralante/routime](https://github.com/miralante/routime) |
| [Sinonimia](https://sinonimia.apptonomia.uk/) | Easy-read dictionary | [github.com/miralante/sinonimia](https://github.com/miralante/sinonimia) |
| [Teclatlon](https://teclatlon.apptonomia.uk/) | Touch-typing with a physical keyboard | [github.com/miralante/teclatlon](https://github.com/miralante/teclatlon) |
