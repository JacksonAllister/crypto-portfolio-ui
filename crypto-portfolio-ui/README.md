# Crypto Portfolio UI

## Badges
![CI](https://img.shields.io/github/actions/workflow/status/YOUR_USERNAME/crypto-portfolio-ui/ci.yml?branch=main)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-demo-blue)


A lightweight, responsive crypto portfolio dashboard using **HTML/CSS/JS** and **Chart.js** (CDN). Uses local demo JSON for data — ideal as a quick frontend showcase.

![preview](./assets/preview.png)

## Features
- Responsive dashboard layout with clean cards and a donut allocation chart
- Search/filter positions by symbol or name
- Toggle fiat display (placeholder toggle — extend as you like)
- Refresh button that jitter-updates demo prices/values
- Zero build tooling; deployable on any static host (GitHub Pages, Netlify, Vercel)

## Quick Start
```bash
# 1) Clone
git clone https://github.com/JacksonAllister/crypto-portfolio-ui
cd crypto-portfolio-ui

# 2) Open locally
# Option A: double-click index.html
# Option B: serve with a tiny dev server (recommended)
python3 -m http.server 5173
# then visit http://localhost:5173
```

## Repo Structure
```
crypto-portfolio-ui/
  ├── assets/
  │   └── preview.png       
  ├── data/
  │   └── tokens.json       
  ├── index.html
  ├── script.js
  ├── styles.css
  ├── LICENSE
  ├── .gitignore
  └── README.md
```

## Notes
- Data is mocked in `data/tokens.json` for portfolio-like behavior.
- Chart.js is loaded via CDN for simplicity (no bundler).
- Good talking points: semantic HTML, accessible labels, responsive CSS, efficient DOM rendering, and state updates.

## License
MIT

## Why this repo
Hiring managers can quickly scan the structure, skim the code, and load the demo without any setup. It demonstrates practical UI patterns (cards, data table, search, chart) and attention to UX polish.

## Tech
- HTML/CSS/JS (no framework)
- Chart.js via CDN
- Small, modular JS with `render*` functions
