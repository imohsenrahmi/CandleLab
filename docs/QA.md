# Quality assurance record

## Checks completed

- Parsed the five application JavaScript/JSX modules with the TypeScript parser: zero syntax diagnostics.
- Loaded the market-data and trading utility modules in an isolated Node test harness.
- Confirmed the bundled data contains 22 candlestick patterns (8 single-candle, 8 two-candle and 6 three-candle), 12 lessons, 22 glossary entries, 5 quiz questions and 64 base sample candles.
- Checked the risk-sizing example: a $10,000 account risking 1%, entry 100, stop 95 and target 110 calculates $100 risk, 20 units, $2,000 notional, $1,000 margin at 2x leverage and a 2:1 reward-to-risk ratio.
- Checked sample Long and Short PnL calculations with entry and exit fees; both returned the expected positive gross PnL and fee-adjusted net PnL.
- Inspected the static-export and Render configuration and confirmed the repository excludes generated build output and `node_modules`.

## Checks not completed

A full `npm install` and `next build` could not be completed in the authoring environment because DNS/network access to `registry.npmjs.org` failed (`EAI_AGAIN`). Consequently, this environment did not produce an `out/` directory, and no browser-based end-to-end test or Render deployment was performed. Do not interpret the source-level parser and formula checks as a successful production build.

## Run the remaining checks locally

```bash
npm install
npm run build
npx serve out
```

Then verify both languages and themes, navigation, the candlestick builder, pattern details, replay, learning progress, quiz feedback, risk calculator, opening/closing Long and Short simulation positions, Stop Loss / Take Profit exits, LocalStorage restoration, and mobile layouts.
