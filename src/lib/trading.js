export const INITIAL_BALANCE = 10000;
export const DEFAULT_FEE = 0.0006;

export function calculateRisk({ balance, riskPercent, entry, stop, target, leverage = 1 }) {
  const b = Number(balance), rp = Number(riskPercent), e = Number(entry), s = Number(stop), t = target === '' || target == null ? null : Number(target), lev = Number(leverage);
  if (![b, rp, e, s, lev].every(Number.isFinite) || b <= 0 || rp <= 0 || rp > 100 || e <= 0 || s <= 0 || lev < 1) return { valid: false, error: 'invalid' };
  const distance = Math.abs(e - s);
  if (distance === 0) return { valid: false, error: 'stop' };
  if (t !== null && (!Number.isFinite(t) || t <= 0 || (e > s && t <= e) || (e < s && t >= e))) return { valid: false, error: 'target' };
  const riskCash = b * rp / 100;
  const quantity = riskCash / distance;
  const notional = quantity * e;
  const margin = notional / lev;
  const reward = t === null ? null : quantity * Math.abs(t - e);
  return { valid: true, riskCash, quantity, notional, margin, reward, rr: reward === null ? null : reward / riskCash, stopDistancePct: distance / e * 100 };
}

export function calculatePositionPnl(position, markPrice, feeRate = DEFAULT_FEE) {
  const mark = Number(markPrice);
  const direction = position.side === 'long' ? 1 : -1;
  const gross = (mark - position.entry) * position.quantity * direction;
  const exitFee = Math.abs(mark * position.quantity) * feeRate;
  const entryFee = position.entryFee || 0;
  const net = gross - exitFee;
  return { gross, exitFee, entryFee, net, netAfterAllFees: gross - exitFee - entryFee, returnPct: position.margin > 0 ? ((gross - exitFee - entryFee) / position.margin) * 100 : 0 };
}

export function safeLoad(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

export function safeSave(key, value) {
  if (typeof window === 'undefined') return;
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be unavailable */ }
}

export function money(value, locale = 'en-US', currency = 'USD') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 2 }).format(Number(value) || 0);
}

export function number(value, locale = 'en-US', digits = 2) {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(Number(value) || 0);
}
