 <div align="center">

# CandleLab

### Interactive Trading Academy

**Learn the Market. Understand the Patterns. Practice Without Risk.**

<img src="https://img.shields.io/badge/Trading-Education-0D9488?style=for-the-badge" alt="Trading Education"/>
<img src="https://img.shields.io/badge/Learning-Interactive-2563EB?style=for-the-badge" alt="Interactive Learning"/>
<img src="https://img.shields.io/badge/Language-Persian%20%2F%20English-7C3AED?style=for-the-badge" alt="Bilingual"/>
<img src="https://img.shields.io/badge/Trading-Virtual%20Only-F59E0B?style=for-the-badge" alt="Virtual Trading"/>
<img src="https://img.shields.io/badge/Deployment-Static%20Export-16A34A?style=for-the-badge" alt="Static Export"/>

**A structured learning environment for understanding technical analysis and practicing trading concepts.**

</div>

---

## About CandleLab

**CandleLab** is a bilingual (Persian/English), interactive trading education platform designed to help learners understand candlestick patterns, technical analysis, trading fundamentals, and risk management.

It combines structured educational content with interactive chart exercises, practical calculators, knowledge assessments, and a virtual paper-trading simulator.

The platform provides a hands-on learning experience without requiring exchange connectivity, real funds, or financial accounts.

<details>
<summary><strong>Important — Educational Use Only</strong></summary>

CandleLab is an educational application. It is not connected to any cryptocurrency exchange, broker, wallet, or live market feed.

- All market prices and candlestick data are synthetic educational samples.
- The paper-trading simulator uses virtual funds only.
- No real orders are executed.
- No live market data or real-time trading services are provided.

</details>

## Core Features

<table>
<tr>
<td width="50%" valign="top">

### Learning Environment

- Three structured learning levels.
- Interactive learning dashboard.
- Local learning progress tracking.
- Strategy learning cards.
- Knowledge quizzes.
- Searchable trading glossary.
- Persian RTL and English LTR.
- Persistent language preference.

</td>
<td width="50%" valign="top">

### Visual Experience

- Dark and light themes.
- Responsive layouts.
- Persistent theme preference.
- Interactive SVG visualizations.
- Dynamic chart exercises.
- Browser-based data persistence.
- Mobile-friendly interface.

</td>
</tr>
<tr>
<td valign="top">

### Candlestick Analysis

- Interactive OHLC candlestick builder.
- Input validation.
- Live SVG visualization.
- Library of 22 candlestick patterns.
- Single-, two-, and three-candle formations.
- Bilingual descriptions and explanations.
- Context, confirmation notes, and common mistakes.

</td>
<td valign="top">

### Chart Laboratory

- Synthetic candlestick charts.
- Volume bar visualization.
- Step-by-step chart replay.
- Interactive candle revelation.
- Unrevealed candles remain hidden until revealed.
- Practical chart-reading exercises.

</td>
</tr>
<tr>
<td valign="top">

### Trading Fundamentals

- Market structure.
- Support and resistance.
- Trend analysis.
- Volume analysis.
- Common technical indicators.
- Trading terminology.
- Example PnL calculations.

</td>
<td valign="top">

### Risk Management

- Risk calculator.
- Account-balance-based position sizing.
- Configurable risk percentage.
- Stop-distance calculations.
- Required margin estimation.
- Risk and position analysis.

</td>
</tr>
</table>

## Virtual Paper-Trading Simulator

CandleLab includes an interactive simulator designed to demonstrate basic trading mechanics using virtual funds.

### Simulator Capabilities

- Long and Short positions.
- Configurable leverage.
- Trading fee calculations.
- Manual position closing.
- Editable simulation prices.
- Stop Loss and Take Profit triggers.
- Open position management.
- Trade history.
- Virtual account balance management.

<blockquote>
<strong>Simulation Notice:</strong> The simulator is an educational model, not an exchange engine. Its calculations are simplified and should not be interpreted as actual brokerage or exchange execution results.
</blockquote>

## Screenshots

Screenshots are not included in the current source archive.

After running the application locally, screenshots can be captured and added to `docs/screenshots/`.

Suggested screenshots:

| Screen | Description |
|---|---|
| Dashboard | Learning overview and progress |
| Candlestick Builder | Interactive OHLC construction |
| Pattern Library | Candlestick pattern explanations |
| Pattern Detail | Detailed pattern information |
| Chart Laboratory | Synthetic chart and replay |
| Paper Trading | Virtual trading interface |
| Risk Calculator | Position sizing and risk analysis |

Recommended screenshot coverage:

- Persian interface — RTL
- English interface — LTR
- Light theme
- Dark theme

## Technology Stack

<div align="center">

<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js"/>
<img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React"/>
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000000" alt="JavaScript"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3"/>
<img src="https://img.shields.io/badge/SVG-FFB13B?style=flat-square&logo=svg&logoColor=black" alt="SVG"/>

</div>

| Technology | Purpose |
|---|---|
| Next.js 16 App Router | Application framework and static export |
| React 19.3 | Component-based interface |
| JavaScript | Application logic and interactions |
| Tailwind CSS | Utility-based styling |
| Custom CSS Design System | Themes, variables, and responsive layouts |
| SVG | Candlestick charts and visualizations |
| Browser LocalStorage | Preferences, learning progress, and simulation records |

## Architecture & Design Decisions

CandleLab follows a **Static-First Architecture**.

The current release does not require a backend server or SQLite database. Educational content and sample market data are bundled with the frontend, while user preferences, learning progress, and simulation records are stored locally in the browser.

### Architecture Characteristics

| Component | Implementation |
|---|---|
| Application | Next.js static export |
| Rendering | Static frontend |
| Educational Content | Bundled with frontend |
| Sample Market Data | Synthetic local samples |
| User Preferences | Browser LocalStorage |
| Learning Progress | Browser LocalStorage |
| Simulation Records | Browser LocalStorage |
| Authentication | Not provided |
| Cloud Synchronization | Not provided |
| Live Market Data | Not provided |
| Backend Database | Not required |

### Current Limitations

- No user accounts or authentication.
- No cross-device synchronization.
- LocalStorage is specific to the browser and device.
- Browser storage can be cleared by the user or browser.
- No exchange connectivity, wallet integration, or live pricing.
- No real order execution.
- No API routes, server actions, or runtime server dependencies in the static export configuration.

### Future Backend Architecture

If future requirements include user accounts, synchronized progress, shared classrooms, or centrally managed learning activity, a separate authenticated backend should be introduced.

A versioned API can then be used to migrate and synchronize locally persisted data.

**Important:** Next.js API routes and server actions should not be assumed to work in this static export configuration.

## Requirements

| Requirement | Version |
|---|---|
| Node.js | 20.9+ |
| Recommended Node.js | 22 LTS |
| npm | 10+ |

## Local Development

Clone the repository:

```bash
git clone https://github.com/imohsenrahmi/candlelab-trading-academy.git
```

Navigate to the project directory:

```bash
cd candlelab-trading-academy
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

[http://localhost:3000](http://localhost:3000)

## Production Build

Generate the static production build:

```bash
npm run build
```

Next.js exports the static application into:

```text
out/
```

To inspect the exported application locally:

```bash
npx serve out
```

The generated output can be hosted on any compatible static web hosting platform.

## Deploy to Render

CandleLab is configured for deployment as a **Render Static Site**.

### Deployment Configuration

| Setting | Value |
|---|---|
| Service Type | Static Site |
| Build Command | `npm install && npm run build` |
| Publish Directory | `out` |
| Environment Variables | None required |

### Deployment Steps

1. Push the project repository to GitHub.
2. Open the Render dashboard.
3. Select **New + → Static Site**.
4. Connect the GitHub repository.
5. Apply the configuration shown above.
6. Start the deployment.

The exported application is a static interactive frontend. Navigation is handled client-side and does not require server rewrites.

A `render.yaml` Blueprint configuration is also included in the repository.

## GitHub Repository Setup

To create a new repository for this project, use the following name:

`candlelab-trading-academy`

Initialize Git:

```bash
git init
git add .
git commit -m "Initial release of CandleLab Trading Academy"
git branch -M main
```

Connect the remote repository:

```bash
git remote add origin https://github.com/imohsenrahmi/candlelab-trading-academy.git
```

Push the initial version:

```bash
git push -u origin main
```

### Future Updates

```bash
git add .
git commit -m "Describe your update"
git push origin main
```

## Project Structure

```text
candlelab-trading-academy/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   │
│   ├── components/
│   │   └── CandlestickChart.jsx
│   │
│   ├── data/
│   │   └── market.js
│   │
│   └── lib/
│       └── trading.js
│
├── docs/
│   ├── DEPLOYMENT.md
│   ├── QA.md
│   └── SIMULATOR-MODEL.md
│
├── .env.example
├── .gitignore
├── LICENSE
├── next.config.js
├── package.json
├── postcss.config.js
├── render.yaml
└── tailwind.config.js
```

## Simulator Model & Assumptions

The paper-trading simulator uses simplified financial calculations to demonstrate position management.

### Position Calculations

| Metric | Formula |
|---|---|
| Position Quantity | `margin × leverage ÷ entry price` |
| Position Notional | `quantity × entry price` |
| Long Gross PnL | `(exit price − entry price) × quantity` |
| Short Gross PnL | `(entry price − exit price) × quantity` |
| Entry Fee | `entry notional × fee rate` |
| Exit Fee | `exit notional × fee rate` |

### Balance Management

- Available balance is reduced by reserved margin and entry fee when a position is opened.
- When a position is closed, reserved margin and gross PnL after exit fees are returned.
- Trade-history net PnL accounts for both entry and exit fees.
- Simulation price updates check configured Stop Loss and Take Profit levels.
- A triggered position is closed at the entered simulation price.

### Risk Calculator

The risk calculator uses a simplified stop-distance model:

```text
Risk Cash = Account Balance × Risk Percentage

Quantity = Risk Cash ÷ |Entry Price − Stop Price|

Notional = Quantity × Entry Price

Required Margin = Notional ÷ Leverage
```

### What Is Not Modeled?

The simulator does not model:

- Funding payments.
- Maintenance margin.
- Exchange-specific liquidation rules.
- Partial order fills.
- Order-book depth.
- Bid/ask spread.
- Taxes.
- Market impact.

The displayed liquidation-related estimates must not be interpreted as actual exchange liquidation prices.

For the detailed calculation model, see [`docs/SIMULATOR-MODEL.md`](docs/SIMULATOR-MODEL.md).

For verification details, see [`docs/QA.md`](docs/QA.md).

## Quality Notes & Limitations

- Chart candles and market prices are generated or bundled synthetic samples, not exchange data.
- Candlestick pattern illustrations are schematic and are not scale-accurate market examples.
- Pattern explanations emphasize context and confirmation rather than treating formations as guaranteed signals.
- The simulator is a simplified paper-trading model and does not reproduce every exchange's margin or liquidation engine.
- Educational content is introductory and does not replace independent study or professional financial advice.
- No profitability, prediction accuracy, or guaranteed trading performance is claimed for any pattern or strategy.

## License

This project is distributed under the **MIT License**.

See [`LICENSE`](LICENSE) for the full license text.

---

<div align="center">

### Built for Learning. Designed for Practice.

**CandleLab — Understand the Charts. Master the Concepts.**

<br/>

<sub>Developed with an engineering-first approach by <a href="https://github.com/imohsenrahmi">MR | Mohsen Rahmi</a></sub>

<br/>

<img src="https://img.shields.io/badge/MR-Engineering%20Beyond%20Code-343C43?style=for-the-badge" alt="MR Engineering Beyond Code"/>

</div>
