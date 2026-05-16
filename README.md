# Salute to the Graduates 2026 — Certificate Generator

A lightweight web app for generating printable A4 landscape recognition certificates for **The Potters House Christian Fellowship Church**'s graduation event.

## Features

- Two themes — **Dark** (navy + gold) and **Light** (cream + navy + gold)
- **Single** mode for one cert at a time, **Batch** mode that takes a pasted `Name | Level` list
- **Multi-page A4 PDF** batch export — one document containing every graduate, prints as N pages straight from any PDF viewer (no Chrome multi-download prompt)
- High-resolution PNG export (2× scale, print-ready) and per-cert PDF (3× scale, ~308 DPI on A4)
- Live preview, no backend, fully client-side
- Editable: graduate name, level/program, year, verse, recognition body copy, presentation date, pastor name and title

## Dev

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle → dist/
npm run preview  # serve dist/ locally
npm run lint
```

No test runner is configured.

## Stack

React 19 + Vite 8, plain CSS (no Tailwind, no UI library), `html2canvas` for canvas capture, `jspdf` for the A4 multi-page PDF export. State is local `useState` only.

The design spec — themes, layout, dimensions, fonts, gotchas — lives at [docs/SPEC.md](docs/SPEC.md). Working notes for future contributors are in [CLAUDE.md](CLAUDE.md).

## Deploy

Deployed on Vercel. Every push to `main` auto-deploys; Vercel auto-detects the Vite framework and runs `npm run build`.
