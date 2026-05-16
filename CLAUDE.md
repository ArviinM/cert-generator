# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Source of truth

`docs/SPEC.md` is the design and behaviour spec for the whole app — themes, layout, dimensions, fonts, gotchas. Read it before changing anything visual or structural. Token values (colors, gradients, accent palette) in `src/themes.js` are copied from the spec verbatim and should stay in sync.

## Commands

```bash
npm run dev      # Vite dev server on http://localhost:5173
npm run build    # production bundle to dist/
npm run preview  # serve dist/ locally
npm run lint     # eslint over **/*.{js,jsx}
```

No test runner is configured.

## Architecture

Single-page client-side React app. No backend, no router, no state library — all state lives in `App.jsx` via `useState`. Everything renders into one DOM node that html2canvas snapshots to PNG.

**The certificate renders at a fixed 1200×848 pixel box** — A4 landscape proportions (√2 : 1). It does not flex with the viewport. A wrapper (`.cert-scale`) applies `transform: scale(N)` based on the stage's available width so the preview fits the screen; the underlying `.certificate` element always reports 1200×848. PNG export at 2× scale yields 2400×1696; PDF export at 3× scale yields 3600×2544 placed onto a 297×210mm A4 page (~308 DPI — print quality).

**Themes drive everything through CSS variables.** `src/themes.js` exports `darkTheme` and `lightTheme` objects. `Certificate.jsx` spreads these onto the root `.certificate` element as inline `--var` properties; `src/index.css` consumes them. Adding theme-dependent styling means adding a token to *both* theme objects and referencing `var(--token)` in CSS — do not branch on `theme.id` in CSS. The one exception is the logo treatment: light theme wraps the logo in a `.logo-pill` (navy background, gold border) because the wordmark is white; that's a JSX branch on `theme.id === 'light'`, not a CSS one.

**Logo lives at `/public/church-logo.png`** and is referenced as `/church-logo.png` — no import, no bundling. Treat it as immutable: do not crop, recolor, or split the mark from the wordmark.

**Decorative assets live in `/public/assets/`** and are referenced as `/assets/<file>.png`:
- `cert-bg-dark.png` — composite background used by the **dark** theme only (covers the full cert; bakes in navy gradient, corner ribbons, scattered caps, confetti, and a faint church silhouette).
- `corner-ribbon-{tl,tr,bl,br}.png` — overlaid in each corner on the **light** theme.
- `confetti-scatter.png` — low-opacity multiply overlay on the light theme.
- `graduation-cap.png`, `church-building.png` — exported for completeness; not currently used in markup. Available if you want to selectively layer them later.

The TL and BR ribbons are horizontal flips of TR and BL (the source artwork only contained two of the four corners).

### Download pipeline (`src/useDownload.js`)

`captureCanvas()` is the shared internal: it (1) `await document.fonts.ready`, (2) resets `.cert-scale` to `scale(1)` at 1200×848, (3) calls `html2canvas` at the requested scale, (4) restores the previous transform/size in a `finally`. Skip any of those and the export silently corrupts (fallback fonts, wrong-size PNG, or stuck preview).

Three public functions consume `captureCanvas`:
- `downloadPng(filename)` — single PNG at 2× scale.
- `downloadPdf(filename)` — single-page A4 landscape PDF at 3× scale (JPEG-embedded at quality 0.92).
- `downloadBatchPdf(batch, themeId, advanceTo, filename)` — **one multi-page A4 PDF** containing every graduate. Calls `advanceTo(i)` to bump `activeIdx`, waits ~350ms for React to re-render, then captures. Recommended over per-cert PNGs for printing.

Batch PNG download (`handleDownloadAllPng` in `App.jsx`) still exists but Chrome's "allow multiple downloads" prompt makes it second-class; the multi-page PDF is the primary batch flow.

### State shape (in App.jsx)

`mode` (`'single' | 'batch'`), `themeId` (`'dark' | 'light'`), `name`, `level`, `year`, `locations`, `verseRef`, `verseText`, `batch` (`[{name, level}]`), `activeIdx`. The preview pulls `name`/`level` from `batch[activeIdx]` when in batch mode, otherwise from the single-mode fields.

## Gotchas worth remembering

- **No `background-clip: text` for gold effects** — html2canvas's support is unreliable. Gold dimensional look comes from solid color + `text-shadow` tokens (`nameShadow`, `titleShadow` in the theme).
- **Confetti must be memoized.** `Certificate.jsx` builds confetti and cap positions once via `useMemo`, keyed on `theme.id`. Generating on every render makes them jitter between previews and re-randomize mid-batch.
- **Browsers gate multi-download.** Chrome shows a one-time prompt on "Download All"; users must click Allow before subsequent files save automatically.
- **Filenames are sanitized** via `sanitizeFilename` in `useDownload.js` (strips non-alphanumerics) before being passed to the anchor download.

## Stack notes

React 19 + Vite 8 (newer than the spec's pinned 18 / 5; APIs used are compatible). `Certificate.jsx` uses `forwardRef` so `App.jsx` can hand its ref to html2canvas. Plain CSS only — no Tailwind, no UI library. JavaScript (`.jsx`), not TypeScript.
