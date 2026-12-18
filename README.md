# Venici – marketing website (front-end)

**Home** is a WebGL scene (three.js 0.160 + Lenis 1.1.13): one pinned glass bottle, four full-screen sections, a FUEL / MOVE flavour switch. Code lives in `src/immersive/` (config, profile, art, draw, bottle, engine) and `src/components/Immersive.jsx`. It is loaded lazily, so inner pages never download three.js. If WebGL is unavailable the page falls back to a static layout.

Information site for the Venici fitness and nutrition tracking app (phones and tablets). The app is not released yet.

`npm install && npm run dev`

Routes (hash): `/` Home (3D) · `/features` · `/features/:id` · `/activities` · `/activities/:id` · `/how-it-works` · `/body-age` · `/sessions` · `/about` · `/faq` · `/contact` · `/download`
- Copy: `src/data/content.js`. Sample data for the app illustrations: `src/data/mock.js`.
- Download links: add them to `src/config.js` when the app is published. Until then `/download` shows a launch-list form.
- The launch-list and contact forms are front-end only. Connect them to your mailing list / inbox before launch (see the TODO in `src/pages/Download.jsx`).
- Body Age: `src/lib/bodyAge.js` sums log relative-risk terms per factor and converts them to years (Gompertz law). Coefficients are rounded published figures; have them reviewed before calling the result validated.
- Photos: `public/images/runner.jpg`, `public/images/gym.jpg` (optimised, with explicit dimensions to avoid layout shift).
- Theme: light and dark, set before first paint in `index.html`, toggled in the header, remembered in localStorage. All colours are tokens at the top of `src/styles.css`.
- Motion: transform/opacity only. Scroll-linked effects (phone story, straight scroller, step line, progress bar) share one scheduler in `src/scroll.js`; everything stops for `prefers-reduced-motion`.

- Fonts: Anton (display), Newsreader (text), Archivo Narrow (small labels), from Google Fonts with `display=block`; the scene waits for them before drawing canvas text.
- Artwork for the scene (objects and bottle label) is drawn in code in `src/immersive/art.js`; the gym photo is the only image it loads.
- Motion follows Emil Kowalski's rules: strong ease-out curves (`--ease-out`), no `ease-in` for UI, press scale .97, hover effects only on real pointers, transform/opacity only, reduced-motion respected.
