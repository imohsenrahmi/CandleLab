# Paper-trading and risk model

All figures in CandleLab are virtual. The simulator does not connect to an exchange and does not use live quotes.

## Position sizing

- `quantity = margin × leverage ÷ entryPrice`
- `notional = quantity × entryPrice`
- `entryFee = notional × feeRate`
- Long gross PnL: `(exitPrice − entryPrice) × quantity`
- Short gross PnL: `(entryPrice − exitPrice) × quantity`
- `exitFee = quantity × exitPrice × feeRate`
- `netPnl = grossPnl − entryFee − exitFee`

When opening a position, the simulator subtracts reserved margin and entry fee from available balance. When closing, it releases margin and adds gross PnL less exit fee. Entry fee has already been deducted from available balance, so it is not subtracted a second time during the close cash movement. Trade history reports net PnL after both fees.

## Stop Loss and Take Profit

The simulator checks the configured level only when the user applies a new simulation price for that symbol. A Long Stop Loss triggers when price is at/below the stop; a Long Take Profit triggers at/above target. For Short positions the comparisons are reversed. The close uses the newly entered simulation price, not the configured trigger price, so the behavior is a simplified educational trigger and not a model of gaps or real execution.

## Risk calculator

- `riskCash = accountBalance × riskPercent ÷ 100`
- `stopDistance = abs(entryPrice − stopPrice)`
- `quantity = riskCash ÷ stopDistance`
- `notional = quantity × entryPrice`
- `requiredMargin = notional ÷ leverage`
- If a target is supplied, `potentialReward = quantity × abs(targetPrice − entryPrice)` and `R:R = potentialReward ÷ riskCash`.

The direction is inferred by stop location: a stop below entry is treated as Long; a stop above entry is treated as Short. This simplified model excludes fees and slippage from the risk-sizing result.

## Not modeled

Maintenance margin, exchange-specific liquidation formula, funding payments, spread, partial fills, order-book depth, maker/taker tiers, price gaps, taxes and execution latency are not modeled. Do not use the simplified calculations as production trading, brokerage, accounting or liquidation logic.
