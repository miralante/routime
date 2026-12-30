# Product — Routime

> What Routime is, what it offers and what it does not do. The principles of the suite are in
> [`spec.md`](spec.md), and who it is for, in [`accessibility.md`](accessibility.md): here is only what belongs
> to Routime.
>
> 🌐 **Other language:** [Español](../es/producto.md)

## 1. What Routime is

Routime is a **web application for occupational therapy activities** for
people with intellectual disability. It's designed so the end user can practice
daily living skills **autonomously**, without needing a professional present at
all times.

### 1.1 What it is and what it is not

**It is:**
- A tool for autonomous practice and reinforcement between sessions
- A complement to professional intervention (family, therapist, teacher)
- An application usable without technical knowledge
- A PWA installable on the user's device

**It isn't:**
- A substitute for the occupational therapy professional
- A standardized clinical assessment tool
- A record of personal data (doesn't save personally identifiable information)
- A social network nor a system that requires an internet connection

### 1.2 Who uses it

**End user (person with intellectual disability):**
- Practices activities autonomously or with point support
- Needs an accessible, clear, pressure-free interface

**Families:**
- Find a tool to work on at home
- Accompany and supervise daily use
- Observe progress through stars ⭐

**Occupational therapists and teachers:**
- Select activities that fit specific therapeutic objectives
- Use the application as a complement between sessions
- Can read the usage guide in [`team.md`](team.md)

## 2. The six areas

Routime works on **6 therapeutic areas** (modules):

| Module | Area | Main objective |
|--------|------|----------------|
| 🎯 Aiming and hands | Coordination and motor skills | Precise hand and finger movements, eye-hand coordination |
| 📋 My daily routine | Autonomy and home | Independent daily living skills |
| 🧠 Memory and attention | Memory and attention | Visual and auditory memory, attention and concentration |
| 🔢 Thinking and counting | Reasoning and math | Logic, math and strategies |
| 💬 Language and comprehension | Language and communication | Vocabulary, comprehension, expression |
| 💜 Emotions | Emotions and relationships | Emotional recognition and regulation, social skills |

The complete catalog, area by area and activity by activity, is in
[`activities.md`](activities.md). The specific therapeutic purpose of each
activity is in [`team.md`](team.md).

## 3. Training with daily-life simulation

Activities are **training tools**, not exercises isolated from real life. As
far as the therapeutic goal allows, each activity is built as a **daily-life
simulation**: a recognisable scene (kitchen, shop, street, a chat, a morning
routine, an emergency) in which the person makes a **decision** and sees its
**immediate consequence** in the safe space of the app. Simulation is the
**vehicle**; the underlying pedagogical principle is **meaningful learning**
(in the Ausubel–Novak sense): practice is anchored in what the person
already knows and is closed with an explicit transfer to their daily life,
so what is trained is actually retained and used outside the app.

This applies to all forms the catalogue already uses:

- **Scene + decision** (e.g. `situations`, `what-first`, `what-do-i-need`,
  `where-to-store`, `emergencies`, `street`).
- **Safe dialogue / chat** (e.g. `safe-chat`, `post-or-not`, `bullying-chat`).
- **Step-by-step routine** (e.g. `routines`, `house`, `task-list`, `my-agenda`).

The mandatory anatomy of a simulation round is:

1. **Context**: a recognisable scene (image + short sentence in
   `instruccion`) anchors the practice in daily life and in the prior
   knowledge the person already has at home.
2. **Decision**: 3–6 large options the person can act on.
3. **Consequence with feedback**: `App.feedback.success()` celebrates the
   good choice; `App.feedback.encourage()` accompanies the wrong one
   without scoring it as an error.
4. **Socratic help**: every mistake → `mostrarPista()`, which does not give the answer away; the
   explanation (`mostrarExplicacion()`) comes with the right answer (rule 12 of [`accessibility.md`](accessibility.md) §4).
5. **Transfer**: a closing line connects what was practised to the
   moment of the day it will be useful in (the `transferencia` string)
   — this is what turns a simulated round into meaningful learning.

In addition, every activity must obey the four **meaningful-learning
anchors** when designing its content:

- **Everyday vocabulary**: words and pictograms the person already uses
  at home (bread, t-shirt, dog) — never clinical or taxonomic
  vocabulary in the UI.
- **Connected to their life**: stimuli drawn from the person's actual
  environment (a nearby shop, a real morning routine), not abstract
  examples.
- **Light personalisation where appropriate**: a stable avatar or a
  name field increases ownership of what was learned
  (see `tools/piano-keys/`).
- **Spaced practice**: `localStorage` saves the level reached; the
  landing suggests resuming that level rather than a random one.

## 4. Training a pure skill

The product **explicitly** recognises a second vehicle alongside
simulation: **pure-skill training** (sequential memory, fine motor
skills, logic, puzzles, spatial perception). It is a **prioritised
design decision**, not an exception to justify case by case.

Operational difference between the two vehicles:

| | Simulation (§3) | Pure skill (§4) |
|---|---|---|
| Preferred vehicle | Yes — the product prefers simulation whenever the therapeutic goal allows it | Valid, not equivalent; occupies a justified second plane |
| Stimulus that **is** the context | A recognisable scene | The stimulus itself (piano, grid, pieces, sequence) **is** the context |
| When prioritised | When there is a daily-life decision worth training | When the goal **is** the skill (memory, motor, logic) without a plausible daily-life decision |
| Contract | Complete: `contexto` + `instruccion` + `pistas` + `explicacion` + `transferencia` + feedback + Socratic wiring | Relaxed: `contexto` and `transferencia` when they add value; `pistas` and `explicacion` when they add value; **feedback** (`success` + `encourage`) **always**; documented as a prioritised decision in [`technical.md`](technical.md) |
| Documented as | Default coverage | Prioritised design decision (not "exception") |

Activities in the catalogue that use this vehicle: `blocks`, `builders`,
`catch`, `coloring`, `connect-dots`, `differences`, `ecos`, `emotions`, `fit`,
`pairs`, `path`, `piano-keys`,
`tracing`, `turns-mirrors`, `where-is`.

> Forcing a scene where the stimulus is already the context saturates
> the screen and breaks accessibility rule 10 (maximum visible options).
> The product **rejects** forced simulations: adding a decoration to a
> pure-skill activity to "comply with the contract" is an antipattern.
> See §7.

## 5. How an activity speaks

The closed list of forbidden patterns is in [`spec.md`](spec.md) §2.8. On top of it, each activity follows these
disciplines. The practical guide is in [`creating-elements-guide.md`](creating-elements-guide.md) §5 and §6.

1. **Didactic.** `instruccion` announces the goal in one short sentence. There is an example before the first round and
   the "see hint" button is always at hand.
2. **Animation with care.** It guides the gaze, it does not decorate: slow (300 ms or more) and one element at a time.
3. **A close story.** The activity happens in a recognisable scene. The story adds no mandatory screens and does not delay
   the practice.
4. **Good copy.** Sentences of up to 12 words, active voice, second person and positive imperatives.
5. **Only one call to action per screen.** The last one invites the person to play again or go back to the menu, never to
   share a score.
6. **Rewards in moderation.** One star for each finished activity or round, also when it is repeated. A single
   answer earns none, and stars are never subtracted.

The tone is calm: the person practises because the activity is attractive, not because we push them.

## 6. Achievements

Achievements are milestones computed from saved progress (suite-wide policy, [`spec.md`](spec.md) §2.6). The achievements grid is a design artifact: it serves to design the achievements and their catalogue. No page of the app paints it, neither "About the app" nor the menu.

| Icon | Id | Name | Rule | Description |
|------|----|------|------|-------------|
| ⭐ | `firstStar` | First star | At least 1 star | Get your first star. |
| 🌟 | `tenStars` | Ten stars | At least 10 stars | Get ten stars in total. |
| 🧩 | `tenActivities` | Ten activities | Stars in 10 different activities | Get a star in ten different activities. |
| 🎓 | `allModules` | All modules | Stars in at least one activity of every menu module | Do at least one activity from every module on the menu. |
| 🌅 | `routineStar` | My routine | A star in the routines activity | Get a star in the routines activity. |

Notes:

- "All modules" does not require the body and relationships activity: a design decision so the achievement does not depend on it.
- Each achievement's texts (`achievement<Id>` and `achievement<Id>Desc`) must exist in `es` and `en` together (§B.2 of `CLAUDE.md`).
- There are no streak achievements: the suite policy does not use day streaks ([`spec.md`](spec.md) §2.6, point 3). The "three days in a row" achievement was removed for that reason.

## 7. What Routime does not do

On top of the common limits ([`spec.md`](spec.md) §2):

| No | Why |
|---|---|
| Replacing the occupational therapy professional | It is a complement between sessions |
| Working on gross motor skills or postural coordination | They need physical space and in-person support |
| Offering teamwork in real time | The app is individual and does not connect several people |
| Assessing spoken expression automatically | Speech recognition is not reliable enough to assess |
| Abstract exercises unrelated to real life | Training uses simulations (§3) or pure skill (§4) |
| Forced simulations in a pure skill | The scene overloads the screen when the stimulus is already the context (§4) |

## 8. When a change is right

On top of [`spec.md`](spec.md) §4:

1. The person can do that activity without help.
2. The activity chooses its vehicle: simulation (§3), the preferred one, or pure skill (§4).
3. The content respects the four anchors of §3 and closes with a `transferencia` when it adds value.
4. The other activities keep working the same.
