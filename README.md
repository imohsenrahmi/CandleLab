# CandleLab — Interactive Trading Academy

A bilingual (Persian/English), responsive learning environment for candlestick reading, technical analysis, trading fundamentals, risk management and simulated trading.

> **Education only.** CandleLab is not connected to a crypto exchange, broker, wallet or live market feed. All market prices and chart candles in this release are synthetic educational samples. The simulator uses virtual funds only and does not execute real orders.

## What is included

- Persian RTL and English LTR interface, with a persistent language preference.
- Dark and light themes, persisted locally.
- Learning dashboard and three structured learning levels with local completion tracking.
- Interactive OHLC candlestick builder with validation and live SVG visualization.
- Candlestick library with 22 single-, two- and three-candle pattern entries, bilingual descriptions, context, confirmation notes and common mistakes.
- Chart laboratory with synthetic candles, volume bars and a step-by-step replay exercise. Unrevealed candles are not drawn until revealed.
- Technical analysis reference: market structure, support/resistance, trends, volume and common indicators.
- Trading fundamentals reference with plain-language definitions and an example PnL calculation.
- Virtual paper-trading simulator with Long/Short positions, configurable leverage and fees, manual close, editable simulation prices, Stop Loss / Take Profit triggers, open positions and trade history.
- Risk calculator that sizes a position from account balance, risk percentage and stop distance.
- Strategy learning cards, knowledge quiz and searchable glossary.
- Local browser persistence with safe JSON parsing and a reset action.
- Static export configuration suitable for Render Static Sites.

## Screenshots

Screenshots are not included in this source archive. After starting the app locally, capture the dashboard, candlestick builder, pattern detail modal, chart replay, and paper-trading simulator in both Persian and English themes and add them under `docs/screenshots/`.

## Technology

- Next.js 16 App Router (static export)
- React 19.3 and JavaScript
- Tailwind CSS configuration plus a custom design system
- CSS variables for themes and responsive layouts
- SVG-based charts (no live chart feed or charting service required)
- Browser LocalStorage for preferences, learning progress and paper-trading records

## Architecture choice

CandleLab is intentionally **static-first**. This release does not need a backend or SQLite database. Educational content and sample market data are bundled with the frontend; personal progress and simulation records are stored in the user's browser.

This architecture means:

- No login or cloud synchronization is provided.
- LocalStorage is browser/device-specific and can be cleared by the user or browser.
- The app does not provide real-time prices, exchange connectivity, wallet support or real order execution.
- Next.js is built with `output: 'export'`; there are no API routes, server actions or runtime server dependencies.

If future requirements include accounts, cross-device synchronization, shared classrooms or centrally stored activity, add a separate authenticated backend and migrate persisted data through a versioned API. Do not assume Next.js API routes work in this static export configuration.

## Requirements

- Node.js 20.9+ (Node.js 22 LTS recommended)
- npm 10+

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

Next.js exports the static site to `out/`.

To inspect the output locally, you can use any static file server, for example:

```bash
npx serve out
```

## Deploy to Render (Static Site)

1. Push this repository to GitHub.
2. In Render, choose **New + → Static Site** and connect the repository.
3. Use the following settings:

| Setting | Value |
|---|---|
| Runtime | Static Site |
| Build command | `npm install && npm run build` |
| Publish directory | `out` |
| Environment variables | None required |

4. Deploy. The exported app is a single interactive page, so the app navigation is handled client-side and does not require server rewrites.

A `render.yaml` Blueprint file is included for the same static-site configuration.

## GitHub setup

Create an empty GitHub repository named `candlelab-trading-academy`, then run these commands from this project directory. The remote URL below uses the GitHub account `imohsenrahmi`.

```bash
git init
git add .
git commit -m "Initial release of CandleLab Trading Academy"
git branch -M main
git remote add origin https://github.com/imohsenrahmi/candlelab-trading-academy.git
git push -u origin main
```

For future updates:

```bash
git add .
git commit -m "Describe your update"
git push origin main
```

## Project structure

```text
candlelab-trading-academy/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   └── CandlestickChart.jsx
│   ├── data/
│   │   └── market.js
│   └── lib/
│       └── trading.js
├── docs/
│   ├── DEPLOYMENT.md
│   ├── QA.md
│   └── SIMULATOR-MODEL.md
├── .env.example
├── .gitignore
├── LICENSE
├── next.config.js
├── package.json
├── postcss.config.js
├── render.yaml
└── tailwind.config.js
```

## Key simulator assumptions

- Position quantity: `margin × leverage ÷ entry price`.
- Position notional: `quantity × entry price`.
- Long gross PnL: `(exit price − entry price) × quantity`.
- Short gross PnL: `(entry price − exit price) × quantity`.
- Entry fee and exit fee are each `notional × fee rate` (exit fee uses exit notional).
- Available balance is reduced by reserved margin and entry fee at entry. At close, reserved margin and gross PnL less exit fee are returned. The trade-history net PnL includes both entry and exit fees.
- A simulation price update checks configured Stop Loss / Take Profit levels and closes a matching position at the entered simulation price.
- The risk calculator uses a simplified stop-distance model: `risk cash = account balance × risk %`; `quantity = risk cash ÷ absolute(entry − stop)`; `notional = quantity × entry`; `required margin = notional ÷ leverage`.
- Funding, maintenance margin, exchange-specific liquidation rules, partial fills, order-book depth, spread, tax and market impact are not modeled. The displayed estimate must not be treated as an exchange liquidation price.

See [`docs/SIMULATOR-MODEL.md`](docs/SIMULATOR-MODEL.md) for detail.

See [`docs/QA.md`](docs/QA.md) for the checks actually completed in this environment.

## Quality notes and limitations

- The chart candles and market prices are generated/bundled sample values, not exchange data.
- Pattern illustrations are schematic, not scale-accurate training examples. Pattern descriptions emphasize context and confirmation.
- The simulator is a simplified paper-trading model. It does not replicate every exchange's margin and liquidation engine.
- Learning content is introductory and not a substitute for independent study or professional financial advice.
- No claim is made that profitability, accuracy or prediction performance can be achieved by any pattern or strategy.

## License

This project is distributed under the MIT License. See [`LICENSE`](LICENSE).
