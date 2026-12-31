# Design — Routime

> What the screens of Routime are like and why. The principles are in [`spec.md`](spec.md); who the design is for
> and the 13 interface rules, in [`accessibility.md`](accessibility.md); what the app does, in
> [`product.md`](product.md).
>
> 🌐 **Other language:** [Español](../es/diseno.md)

<!-- suite:design:begin -->
## C. Common design of the suite

This block is the same in every app and is locked: it is changed in
`apptonomia/doc/templates/doc/en/design.md` and replicated.

### C.1 Every screen

1. **One main action per screen.** A single button stands out; the others are secondary.
2. **The button says what it does.** "See it in real life", not "Next". The screen it leads to keeps the
   promise.
3. **The same pieces, in the same order**: header, instruction, body, button bar and footer. Each piece has
   one shared definition; no app writes it again.
4. **All the content fits.** Nothing is cut off and there is no sideways scrolling at 320, 375, 768 and
   1280 px.
5. **The explanation comes before the practice**, above it on a phone. A screen explains or asks for an
   action, and it is clear which of the two it is.
6. **Nothing appears or disappears by surprise.** No carousels that move on their own and no windows that
   interrupt.

### C.2 Header, title and card

- The header and the footer are shared components. The header is compact to leave the room to the activity:
  brand, title, stars and gear.
- The language, the reading settings and the data deletion are in the gear drawer.
- The title of a page is the name of its card in the menu, and its icon is the icon of that card. The person
  sees the same thing before and after pressing.
- "Menu" and "Exit" always go one level up.

### C.3 Colour, type and size

- **Never a literal colour when there is a variable.** That is what makes the three themes work: light (the
  default), dark and high contrast. If the background changes with the theme, the text on it comes from a
  variable too.
- Each app has its **accent colour**, declared in its `brand.css`. The common look comes from the `--suite-*`
  variables.
- Two typefaces, served by the app itself: **Atkinson Hyperlegible** for reading and **Nunito** for titles. A
  third one is not added.
- The person can change the text size. No screen breaks at the largest size.

### C.4 Motion, sound and response

- One animation at a time, slow (300 ms or more), with no flashes. It is turned off with
  `prefers-reduced-motion`.
- Success, hint and mistake are told apart by shape, icon and text, as well as colour.
- Encouragement uses a warm colour, never an aggressive red.
- The celebration appears inside the page, does not cover it, has no clock and offers to go on or to leave.

### C.5 How it is checked

A screen that has not been opened in the browser is not checked. The code checks do not see an invisible
button.

1. Open the screen and go through it in the three themes and at 320, 375, 768 and 1280 px.
2. `npm run lint` and `npm run test:ui`.
3. From `apptonomia/`, `npm run test:contrast`.

The detail of the shared pieces is in `apptonomia/doc/en/shared-blocks.md`; the order of each kind of page,
in `apptonomia/doc/en/page-structure.md`; the navigation, in `apptonomia/doc/en/navigation-flow.md`.
<!-- suite:design:end -->

## 1. Explanation and practice on the same screen

Each screen explains or asks for an action, and it is clear which of the two it is:

- **The explanation** is read and looked at. It is not answered or scored.
- **The practice** is touched: dragging, placing, ordering or choosing. Each attempt gets ✓ or ✗.

On a desktop they go together: the explanation on the left and the practice on the right. On a phone they stack, with the
explanation first. The practice never appears before its explanation.

It applies to the 25 activities that have a start screen or an explanation. *In the street* and *Trust circle* use the
`pairedStart` option of the shared engine; the rest, `App.utils.pairStart`. When the start is a menu, the instruction stays
on the left and the choices are hidden during play. In the card and quiz ones, the cards stay on the left and the test on
the right.

**Width of an activity.** An activity screen is one centred column of at most
760 px (header, progress, card and buttons), with room at both sides on a computer.
On a phone it uses the whole width. The card is as tall as its content.

## 2. Type and theme

The base text is 20 px. The light theme is the starting one, and there are dark and high-contrast themes in the gear drawer.

## 3. No voice

The app does not read texts aloud and has no 🔊 buttons. Audio only appears when the content of the activity is sound, such
as the melodies of `piano-keys`, and it is decided case by case.

## 4. A pure skill has no scenery

In a pure-skill activity ([`product.md`](product.md) §4), the piano, the grid or the pieces are already the context. No
scene is added around them.
