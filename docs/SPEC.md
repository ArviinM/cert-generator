# Salute to the Graduates 2026 — Certificate Generator

A lightweight Vite + React app to generate printable certificates for The Potters House Christian Fellowship Church's graduation event.

---

## Goals

- Generate certificates one at a time or in batch from a pasted list.
- Two visual themes — **Dark** (navy + gold, matches event cover) and **Light** (cream + navy + gold).
- Export as high-resolution PNG (2x scale, print-ready).
- Live preview, no backend, all client-side.
- Shippable in a single afternoon.

---

## Tech Stack

- **Vite** + **React** (JavaScript, not TypeScript — keep it simple)
- **html2canvas** for PNG export
- Plain CSS + CSS variables for theming (no Tailwind, no UI library)
- No router, no state library — `useState` is enough

### Dependencies

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "html2canvas": "^1.4.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "vite": "^5.4.0"
  }
}
```

### Setup

```bash
npm create vite@latest cert-generator -- --template react
cd cert-generator
npm install html2canvas
npm run dev
```

---

## File Structure

```
cert-generator/
├── public/
│   └── church-logo.png           # provided — drop in as-is (horizontal banner)
├── src/
│   ├── components/
│   │   ├── Certificate.jsx        # the actual cert (themed)
│   │   ├── FormPanel.jsx          # all inputs
│   │   └── BatchList.jsx          # list of queued graduates
│   ├── themes.js                  # dark + light token objects
│   ├── useDownload.js             # html2canvas hook
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                  # global resets + CSS variables
├── index.html
├── package.json
└── vite.config.js
```

---

## Assets

The official church logo is provided as `church-logo.png` — a **horizontal banner** combining the globe-and-flame mark with the full wordmark "**THE POTTERS HOUSE / CHRISTIAN FELLOWSHIP CHURCH**" on a transparent background.

Drop it into `/public/church-logo.png`. The certificate references it as `<img src="/church-logo.png" />` so it works in dev and production builds without any import statement.

**Use the logo as-is — do not separate the icon from the wordmark, do not crop, do not recolor.** It renders correctly on both Dark (navy) and Light (cream) backgrounds because the wordmark is white and the mark is multicolor — but on the Light theme, wrap it in a dark navy pill or simply place it on a small navy band so the white text remains legible. See the layout notes below.

---

## Themes

Themes live in `src/themes.js` as plain objects. Switching themes swaps CSS variables on the `.certificate` root — no component changes needed.

### Dark theme (matches the event cover)

```js
export const darkTheme = {
  id: 'dark',
  label: 'Dark',
  bg: 'radial-gradient(ellipse at top, #1a3a8a 0%, #0a1849 55%, #040a24 100%)',
  text: '#ffffff',
  textMuted: 'rgba(255,255,255,0.75)',
  accent: '#d4af37',           // gold
  accentLight: '#f4e4a1',      // pale gold
  accentDeep: '#b8941f',       // dark gold (for text shadow)
  borderColor: '#d4af37',
  confettiColors: ['#d4af37', '#f4e4a1', '#e8c46e', '#ffffff'],
  scriptColor: '#f4e4a1',
  nameColor: '#e8c46e',
};
```

### Light theme

```js
export const lightTheme = {
  id: 'light',
  label: 'Light',
  bg: 'radial-gradient(ellipse at top, #fdfbf5 0%, #f5efe0 60%, #ebe2cc 100%)',
  text: '#0a1849',             // navy
  textMuted: 'rgba(10,24,73,0.7)',
  accent: '#b8941f',           // deeper gold for contrast on light
  accentLight: '#d4af37',
  accentDeep: '#8b6f17',
  borderColor: '#b8941f',
  confettiColors: ['#b8941f', '#d4af37', '#0a1849', '#15296b'],
  scriptColor: '#0a1849',      // navy script on light bg
  nameColor: '#b8941f',        // gold name pops on cream
};
```

---

## Certificate Layout

Render at fixed dimensions **1200 × 850px** (landscape). Preview scales down responsively via CSS `transform: scale()`; export runs at full size for crisp 2400×1700 PNGs.

```
┌─────────────────────────────────────────────┐
│  [gold double border]                       │
│                                             │
│   [── church-logo.png banner ──]            │  ← horizontal, ~420×80px
│                                             │
│           Salute to the                     │  ← Great Vibes 54px
│            Graduates                        │  ← Great Vibes 115px, gold
│              2026                           │  ← Playfair 22px
│                                             │
│        THIS IS AWARDED TO                   │
│           {Name}                            │  ← Allura 74px, gold
│       ─────────────────                     │
│        {Level / Program}                    │
│                                             │
│         Jeremiah 29:11                      │
│   "For I know the plans I have for you..."  │
└─────────────────────────────────────────────┘
```

### Logo treatment

- **Dark theme:** logo sits directly on the navy background, no wrapper. The white wordmark and multicolor mark read perfectly. Target width ~420px, auto height.
- **Light theme:** the wordmark is white, so on cream it disappears. Wrap the logo in a navy pill: a `<div>` with `background: #0a1849`, `padding: 14px 28px`, `border-radius: 8px`, and a subtle gold border `1px solid #b8941f`. The logo `<img>` sits inside at the same ~420px width.

```jsx
{theme.id === 'light' ? (
  <div className="logo-pill">
    <img src="/church-logo.png" alt="The Potters House Christian Fellowship Church" />
  </div>
) : (
  <img src="/church-logo.png" alt="The Potters House Christian Fellowship Church" className="logo-banner" />
)}
```

The locations subtitle from the original event cover (`CARMONA · STA. CRUZ · GMA · CABUYAO · PILA`) is **not** in the new logo. If the church still wants it, expose it as an optional `locations` input in the form panel that renders as a small letter-spaced line below the logo when non-empty.

Scattered 🎓 emojis behind text (low opacity) + ~90 confetti pieces randomly positioned with `Math.random()` seeded on mount.

### Fonts (Google Fonts, load in `index.html`)

```html
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Allura&family=Cormorant+Garamond:wght@300;400;500;600&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
```

- `Great Vibes` — "Salute to the" + "Graduates"
- `Allura` — graduate name
- `Playfair Display` — year, verse ref, level
- `Cormorant Garamond` — body text

---

## Components

### `App.jsx`

Holds all state. Renders `<FormPanel>` and `<Certificate>` side by side.

```js
const [mode, setMode] = useState('single');         // 'single' | 'batch'
const [theme, setTheme] = useState('dark');         // 'dark' | 'light'
const [name, setName] = useState('Juan Dela Cruz');
const [level, setLevel] = useState('Senior High School');
const [year, setYear] = useState('2026');
const [locations, setLocations] = useState('');     // optional subtitle under logo
const [verseRef, setVerseRef] = useState('Jeremiah 29:11');
const [verseText, setVerseText] = useState('"For I know the plans I have for you,"...');
const [batch, setBatch] = useState([]);             // [{ name, level }]
const [activeIdx, setActiveIdx] = useState(0);
```

The logo is hardcoded as `/church-logo.png` — no upload state needed.

Layout: CSS Grid, `380px 1fr` on desktop, single column under 900px.

### `FormPanel.jsx`

- Theme toggle (Dark / Light) — pill switcher at top
- Mode toggle (Single / Batch) — pill switcher
- **Single mode:** name + level inputs
- **Batch mode:** textarea (one per line, `Name | Level` format), "Load Names" button, list of loaded graduates (click to preview)
- Shared fields: year, locations (optional), verse ref, verse text
- Actions: "Download PNG", "Download All" (batch only)

### `Certificate.jsx`

Pure presentational. Receives `{ theme, name, level, year, locations, verseRef, verseText }`. Applies theme via inline styles or CSS variables on the root `.certificate` div. Reads the logo from the public path `/church-logo.png`.

```jsx
<div className="certificate" style={{ '--bg': theme.bg, '--accent': theme.accent, ... }}>
  {/* confetti, caps, border, content */}
</div>
```

Use `forwardRef` so the parent can pass a ref for html2canvas to grab.

### `BatchList.jsx`

Scrollable list, click an item to set as preview, active item gets gold left border.

---

## Download Hook

`src/useDownload.js`:

```js
import html2canvas from 'html2canvas';

export function useDownload(certRef) {
  async function downloadOne(filename) {
    await document.fonts.ready;
    const canvas = await html2canvas(certRef.current, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      width: 1200,
      height: 850,
    });
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }
  return { downloadOne };
}
```

For batch download, loop with a small `setTimeout` delay (~300ms) between captures so React can re-render the preview to the next name before html2canvas snapshots.

---

## Implementation Notes / Gotchas

1. **Scaling for preview vs export.** Wrap the certificate in a `<div class="cert-scale">` that gets `transform: scale(X)` via JS based on viewport width. Before calling html2canvas, reset transform to `scale(1)`, capture, then restore. (Or render the cert at full size off-screen and capture that — cleaner but more code.)

2. **No `background-clip: text` for gold gradients.** html2canvas has shaky support. Use solid colors + `text-shadow` for the gold dimensional look:
   ```css
   color: #f4e4a1;
   text-shadow: 1px 2px 0 #b8941f, 2px 4px 6px rgba(0,0,0,0.5);
   ```

3. **Wait for fonts before capturing.** `await document.fonts.ready` before every html2canvas call, or the PNG will use fallback fonts.

4. **Confetti deterministic per render.** Generate confetti positions once on mount with `useMemo`, not on every render — otherwise they'll jitter between previews.

5. **Filename sanitization.** Strip non-alphanumerics from graduate name before saving: `name.replace(/[^a-z0-9]/gi, '_')`.

6. **Browser multi-download prompt.** Chrome asks once per origin to "allow multiple downloads". User clicks Allow, then "Download All" works cleanly.

7. **Light theme `text-shadow` on gold text** needs softening — the dark navy shadow that looks great on dark bg will look heavy on cream. Use a lighter shadow for light theme:
   ```css
   /* light theme name */
   text-shadow: 1px 1px 0 rgba(184,148,31,0.4);
   ```
   Best to put shadow values into the theme object too.

---

## Sample Batch Input

For testing:

```
Juan Dela Cruz | Kinder
Maria Santos | Elementary
Pedro Reyes Jr. | Junior High School
Ana Marie Reyes | Senior High School
Carlos Mendoza | College
Sofia Garcia | Post-Graduate
```

---

## Stretch (only if time allows)

- PDF export (use `jspdf` + the canvas).
- ZIP download for batch (use `jszip`).
- Save form state to `localStorage` so a refresh doesn't lose work.
- Pastor signature line + uploadable signature image.

---

## Definition of Done

- `npm run dev` starts cleanly.
- Both themes render correctly in the preview.
- Single mode: type name → download → PNG opens with correct theme, name, level, verse.
- Batch mode: paste 5 names → Load → Download All → 5 PNGs land in downloads folder.
- Church logo (`/public/church-logo.png`) renders cleanly on both themes — on Light theme it sits inside a navy pill so the white wordmark stays legible.
- Looks decent on a phone (single column).
