'use client';

export function CandlestickChart({ data = [], height = 290, showVolume = true, compact = false, highlightIndex = -1, emptyLabel = 'No chart data' }) {
  const rows = data.slice(-42);
  if (!rows.length) return <div className="chart-empty">{emptyLabel}</div>;
  const width = 840;
  const pad = { top: 18, right: 18, bottom: showVolume ? 54 : 24, left: 18 };
  const all = rows.flatMap(d => [d.high, d.low]);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const range = Math.max(max - min, 1);
  const chartBottom = height - pad.bottom;
  const chartHeight = chartBottom - pad.top;
  const xStep = (width - pad.left - pad.right) / rows.length;
  const candleWidth = Math.max(4, Math.min(12, xStep * 0.56));
  const y = value => pad.top + ((max - value) / range) * chartHeight;
  const maxVol = Math.max(...rows.map(d => d.volume || 0), 1);
  const labels = [0, Math.floor((rows.length - 1) / 2), rows.length - 1];
  return (
    <div className={`chart-wrap ${compact ? 'chart-compact' : ''}`}>
      <svg className="market-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Educational candlestick chart">
        {[0, 1, 2, 3].map(i => {
          const yy = pad.top + (chartHeight / 3) * i;
          return <line key={i} x1={pad.left} x2={width - pad.right} y1={yy} y2={yy} className="chart-gridline" />;
        })}
        {rows.map((d, i) => {
          const x = pad.left + xStep * i + xStep / 2;
          const bullish = d.close >= d.open;
          const top = y(Math.max(d.open, d.close));
          const bottom = y(Math.min(d.open, d.close));
          const bodyHeight = Math.max(2, bottom - top);
          const volHeight = showVolume ? ((d.volume || 0) / maxVol) * 38 : 0;
          const selected = i === highlightIndex;
          return <g key={`${d.time ?? i}-${i}`}>
            {selected && <rect x={x - xStep / 2 + 1} y={pad.top - 5} width={xStep - 2} height={chartBottom - pad.top + 8} rx="4" className="chart-selected" />}
            <line x1={x} x2={x} y1={y(d.high)} y2={y(d.low)} className={bullish ? 'wick-up' : 'wick-down'} strokeWidth="1.5" />
            <rect x={x - candleWidth / 2} y={top} width={candleWidth} height={bodyHeight} rx="1" className={bullish ? 'candle-up' : 'candle-down'} />
            {showVolume && <rect x={x - candleWidth / 2} y={chartBottom + 8 + (38 - volHeight)} width={candleWidth} height={volHeight} rx="1" className={bullish ? 'volume-up' : 'volume-down'} />}
          </g>;
        })}
        {showVolume && <line x1={pad.left} x2={width - pad.right} y1={chartBottom + 7} y2={chartBottom + 7} className="chart-axis" />}
        {labels.map((index, i) => {
          const x = pad.left + xStep * index + xStep / 2;
          return <text key={i} x={x} y={height - 10} textAnchor="middle" className="chart-time">{`C${index + 1}`}</text>;
        })}
      </svg>
    </div>
  );
}

export function CandleIllustration({ open = 100, high = 112, low = 92, close = 108, compact = false, labels = true, labelText = { high: 'High', body: 'Close / Open', low: 'Low' } }) {
  const values = [open, high, low, close].map(Number);
  const topValue = Math.max(...values);
  const lowValue = Math.min(...values);
  const span = Math.max(topValue - lowValue, 1);
  const top = 20;
  const bottom = 190;
  const map = v => bottom - ((v - lowValue) / span) * (bottom - top);
  const up = close >= open;
  const bodyTop = map(Math.max(open, close));
  const bodyBottom = map(Math.min(open, close));
  const bodyH = Math.max(4, bodyBottom - bodyTop);
  const color = up ? 'var(--green)' : 'var(--red)';
  return <svg viewBox="0 0 280 220" className={`candle-illustration ${compact ? 'candle-illustration-small' : ''}`} role="img" aria-label={up ? 'Bullish candlestick' : 'Bearish candlestick'}>
    <line x1="140" x2="140" y1={map(high)} y2={map(low)} stroke={color} strokeWidth="3" strokeLinecap="round" />
    <rect x="112" y={bodyTop} width="56" height={bodyH} rx="3" fill={color} />
    {labels && <g className="candle-labels">
      <path d={`M171 ${map(high)} H206`} /> <text x="212" y={map(high) + 4}>{labelText.high}</text>
      <path d={`M168 ${bodyTop + bodyH / 2} H206`} /> <text x="212" y={bodyTop + bodyH / 2 + 4}>{labelText.body}</text>
      <path d={`M171 ${map(low)} H206`} /> <text x="212" y={map(low) + 4}>{labelText.low}</text>
    </g>}
  </svg>;
}

export function PatternMiniChart({ pattern, locale = 'en' }) {
  const down = '#ef6464';
  const up = '#26b58a';
  const neutral = 'var(--chart-neutral)';
  const series = {
    doji: [[40,20,100,60,60]], dragonfly:[[40,20,100,20,20]], gravestone:[[40,100,100,100,100]], hammer:[[40,45,100,48,58]], 'inverted-hammer':[[40,20,100,85,95]], 'hanging-man':[[40,45,100,48,58]], 'shooting-star':[[40,20,100,85,95]], marubozu:[[40,30,100,95,95]], 'bull-engulf':[[35,40,90,40,80],[25,20,100,90,25]], 'bear-engulf':[[25,20,100,90,25],[35,40,90,40,80]], 'bull-harami':[[25,20,100,90,25],[40,42,78,48,55]], 'bear-harami':[[40,20,100,90,25],[25,42,78,48,55]], piercing:[[25,20,100,90,25],[35,20,100,65,35]], 'dark-cloud':[[35,20,100,90,25],[25,20,100,65,72]], 'tweezer-top':[[35,20,100,45,65],[25,20,100,70,42]], 'tweezer-bottom':[[25,20,100,75,42],[35,20,100,45,65]], 'morning-star':[[25,20,100,90,25],[48,44,60,50,52],[35,20,100,25,85]], 'evening-star':[[35,20,100,25,85],[48,44,60,50,52],[25,20,100,90,25]], 'three-soldiers':[[35,25,100,25,85],[42,22,92,22,82],[50,20,88,20,78]], 'three-crows':[[25,20,88,20,78],[42,22,92,22,82],[50,25,100,25,85]], 'three-inside-up':[[25,20,100,90,25],[42,45,78,48,55],[35,20,100,22,85]], 'three-inside-down':[[35,20,100,22,85],[42,45,78,48,55],[25,20,100,90,25]],
  };
  const candles = series[pattern?.id] || series.doji;
  return <svg viewBox="0 0 150 112" className="pattern-mini" role="img" aria-label={pattern?.name || 'Candlestick pattern'}>
    <line x1="8" x2="142" y1="96" y2="96" className="pattern-baseline" />
    {candles.map((c, i) => {
      const x = 34 + i * (candles.length === 1 ? 0 : 42);
      const [high, low, , open, close] = c;
      const yHigh = 10 + high * 0.78, yLow = 10 + low * 0.78;
      const yOpen = 10 + open * 0.78, yClose = 10 + close * 0.78;
      const bullish = close <= open;
      const top = Math.min(yOpen, yClose), h = Math.max(3, Math.abs(yOpen - yClose));
      return <g key={i}>
        <line x1={x} x2={x} y1={yHigh} y2={yLow} stroke={bullish ? up : down} strokeWidth="2" />
        <rect x={x - 8} y={top} width="16" height={h} rx="1.5" fill={bullish ? up : down} />
      </g>;
    })}
    <text x="10" y="108" className="pattern-mini-label">{locale === 'fa' ? 'نمای شماتیک' : 'illustrative · schematic'}</text>
  </svg>;
}
