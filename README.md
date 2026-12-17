# Victor Young · Portfolio

Static personal site: plain HTML, CSS and JavaScript, no build step. Live at https://uchija447.github.io.

## Run locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Publish

Push to `main`. GitHub Pages serves the repository root at https://uchija447.github.io.

## Edit

- English content lives in `index.html`. Spanish strings live in `i18n.js`, keyed by each element's `data-i18n` (text) or `data-i18n-attr` (attributes). Add both when you add copy.
- The language follows the visitor's browser on first visit, then their EN/ES choice is remembered.
- The intro plays once per browser session and is skipped when the visitor prefers reduced motion.
- Screenshots go in `assets/`. Blur any private content before adding one.
