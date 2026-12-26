# NORI & KATO ARCHITECTS

A Swiss architectural editorial landing page built with **pure Semantic HTML5, modular SCSS (BEM with `@use` / `@forward`), and zero-framework Vanilla JavaScript (ES6 modules)**.

## Design & Engineering Influences
- **Editorial Presentation (Pentagram-inspired):** Asymmetric 12-column broadsheet project grid (`7/5` then `5/7`, collapsing cleanly when filtered), stark hairline organization without card clutter, and an inverted `#0D0E10` colophon footer anchored by a monumental fluid wordmark.
- **Art Direction (Airshop-inspired):** Calm gallery canvas (`#FAFAFA`), mineral grey surface (`#F1F2F0`), strict `0px` architectural corners, neo-grotesque sans typography (`Plus Jakarta Sans` + `IBM Plex Mono` for measurements), and a singular Deep Forest Moss accent (`#1B4332`).
- **Interactive Craft (Framer / Emil Kowalski-inspired):**
  - Masked hero headline line reveal and GPU-only `clip-path` curtain image reveals via `IntersectionObserver`.
  - Framer-style sliding active tab indicator (`transform` + `width`) that glides smoothly on click and switches **instantaneously (`0ms`)** on keyboard navigation.
  - Self-pausing damped-lerp floating cursor pill (`View Dossier`) gated to fine-pointer desktop devices (`@media (hover: hover) and (pointer: fine)`).
  - Pointer-draggable interior study carousel with `setPointerCapture`, rubber-band edge damping (`0.28x`), velocity-flick advance, and smooth `$ease-drawer` settle.
  - Asymmetric enter/exit modal (`scale(0.96)`) with focus trap, `Escape` close, and opener focus restoration.
  - Live budget & timeline estimator with subtle blur-crossfade morph and inline-validated consultation form.
  - Full `prefers-reduced-motion: reduce` support across every animation.

## Directory Structure
```text
src/
├── scss/
│   ├── abstracts/       # _variables.scss, _mixins.scss, _index.scss
│   ├── base/            # _reset.scss, _base.scss
│   ├── layout/          # _header.scss, _footer.scss
│   ├── components/      # _button, _hero, _projects, _slider, _practice, _contact, _faq, _modal
│   └── main.scss
└── js/                  # nav.js, projects.js, slider.js, modal.js, accordion.js, contact.js, cursor.js, main.js
dist/css/                # Compiled main.css (+ source map) and main.min.css
assets/images/           # Editorial architectural photography
```

## Build & Local Preview
```bash
npm install
npm run build      # Compiles expanded + minified CSS from modular SCSS
npm run watch:css  # Watches SCSS during development
npm run preview    # Serves locally via HTTP (required for ES modules)
```
