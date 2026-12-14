'use client';

import { useEffect, useMemo, useState } from 'react';
import { CandlestickChart, CandleIllustration, PatternMiniChart } from '../components/CandlestickChart';
import { assets, glossary, lessons, patterns, quizQuestions, seedCandles } from '../data/market';
import { calculatePositionPnl, calculateRisk, DEFAULT_FEE, INITIAL_BALANCE, money, number, safeLoad, safeSave } from '../lib/trading';

const COPY = {
  fa: {
    dashboard:'داشبورد', learning:'مسیر یادگیری', basics:'مبانی کندل', patterns:'کتابخانه الگوها', chart:'آزمایشگاه نمودار', analysis:'تحلیل تکنیکال', trading:'مبانی معامله‌گری', simulator:'شبیه‌ساز معاملات', risk:'ماشین‌حساب ریسک', strategies:'استراتژی‌ها', quizzes:'آزمون‌ها', glossary:'واژه‌نامه', about:'درباره پروژه',
    overview:'نمای کلی', welcome:'به آزمایشگاه یادگیری بازار خوش آمدید', hero:'نمودار را بخوانید. تصمیم را تمرین کنید.', heroDesc:'از اولین کندل تا مدیریت ریسک؛ مفاهیم بازار را با مثال‌های بصری، تمرین تعاملی و معامله آزمایشی یاد بگیرید. بدون اتصال به صرافی و بدون پول واقعی.', startLearning:'شروع یادگیری', openSimulator:'ورود به شبیه‌ساز', marketSample:'نمونه بازار آموزشی', progress:'پیشرفت یادگیری', completed:'درس تکمیل‌شده', quizScore:'میانگین آزمون', simulatedTrades:'معاملات آزمایشی', virtualBalance:'موجودی مجازی', recentLessons:'درس‌های پیشنهادی', continue:'ادامه مسیر', quickTools:'ابزارهای سریع', viewAll:'مشاهده همه',
    candleBuilder:'سازنده تعاملی کندل', candleBuilderDesc:'چهار قیمت را تغییر دهید و اثر آن‌ها را روی شکل کندل ببینید.', open:'بازشدن', high:'بیشترین', low:'کمترین', close:'بسته‌شدن', timeframe:'بازه زمانی', bullish:'صعودی', bearish:'نزولی', body:'بدنه', upperWick:'سایه بالایی', lowerWick:'سایه پایینی', reset:'بازنشانی', ohlc:'چهار داده اصلی OHLC', ohlcDesc:'هر کندل خلاصه‌ای از رفتار قیمت در یک بازه زمانی مشخص است.',
    patternLibrary:'الگوهای کندلی', all:'همه', single:'تک‌کندلی', double:'دوکندلی', triple:'سه‌کندلی', search:'جست‌وجو...', neutral:'خنثی', bullishBias:'تمایل صعودی', bearishBias:'تمایل نزولی', trend:'وابسته به زمینه', definition:'تعریف', structure:'ساختار', context:'زمینه بازار', confirmation:'تأییدهای مهم', mistake:'اشتباه رایج',
    chartLab:'آزمایشگاه نمودار', chartLabDesc:'داده‌های ساختگی آموزشی را بررسی کنید. این نمودار به صرافی متصل نیست.', sampleData:'داده نمونه', replay:'بازپخش تاریخی', revealNext:'نمایش کندل بعدی', restart:'شروع دوباره', prediction:'پیش‌بینی شما برای کندل بعدی چیست؟', predictUp:'احتمال رشد', predictDown:'احتمال افت', predictSide:'حرکت خنثی', predictionResult:'نتیجه تمرین', revealed:'کندل‌های نمایش‌داده‌شده',
    technical:'مفاهیم تحلیل تکنیکال', technicalDesc:'ابزارهای تحلیل، زمینه تصمیم را فراهم می‌کنند؛ هیچ‌کدام به‌تنهایی آینده را تضمین نمی‌کنند.', marketStructure:'ساختار بازار', supportResistance:'حمایت و مقاومت', trendAnalysis:'تحلیل روند', volume:'حجم معاملات', indicators:'اندیکاتورها', limitation:'محدودیت',
    tradingBasics:'مبانی معامله‌گری', tradingBasicsDesc:'قبل از ثبت هر معامله، سازوکار سفارش و ریسک آن را بشناسید.', spot:'معاملات اسپات', futures:'معاملات آتی', marketOrder:'سفارش بازار', limitOrder:'سفارش محدود', stopOrder:'سفارش توقف', long:'خرید / Long', short:'فروش / Short', leverage:'اهرم', margin:'وجه تضمین', liquidation:'لیکوییدشدن', fees:'کارمزد', slippage:'لغزش قیمت', stopLoss:'حد ضرر', takeProfit:'حد سود', riskReward:'نسبت ریسک به بازده',
    paperTrading:'معامله آزمایشی', paperTradingDesc:'با پول مجازی تمرین کنید. هیچ سفارش واقعی ارسال نمی‌شود.', availableBalance:'موجودی آزاد', equity:'ارزش کل حساب', openPositions:'موقعیت‌های باز', realizedPnl:'سود/زیان تحقق‌یافته', markPrice:'قیمت شبیه‌سازی', positionSide:'جهت موقعیت', investment:'وجه تضمین (USDT)', execute:'بازکردن موقعیت', closePosition:'بستن موقعیت', openPosition:'موقعیت باز', history:'تاریخچه معاملات', total:'مجموع', pair:'جفت‌ارز', entry:'قیمت ورود', current:'قیمت فعلی', size:'اندازه موقعیت', pnl:'سود/زیان', status:'وضعیت', noPositions:'هنوز موقعیت بازی ندارید.', noHistory:'هنوز معامله بسته‌شده‌ای ثبت نشده است.', feeRate:'کارمزد هر سمت (%)', simulatorHint:'برای تمرین تغییر قیمت، قیمت شبیه‌سازی را تغییر دهید. حد سود و حد ضرر هنگام تغییر قیمت به‌صورت خودکار بررسی می‌شوند.', invalidTrade:'مقادیر معامله معتبر نیستند یا موجودی کافی ندارید.', tradeOpened:'موقعیت آزمایشی باز شد.', tradeClosed:'موقعیت بسته شد.',
    riskTitle:'ماشین‌حساب اندازه موقعیت', riskDesc:'مقدار سرمایه‌ای را محاسبه کنید که با فاصله حد ضرر، ریسک انتخابی شما را ایجاد می‌کند.', accountBalance:'موجودی حساب', riskPercent:'درصد ریسک', entryPrice:'قیمت ورود', stopPrice:'قیمت حد ضرر', targetPrice:'قیمت حد سود (اختیاری)', requiredMargin:'وجه تضمین موردنیاز', positionNotional:'ارزش کل موقعیت', maxLoss:'حداکثر زیان برنامه‌ریزی‌شده', possibleProfit:'سود احتمالی تا هدف', calculate:'محاسبه',
    learningPaths:'مسیرهای یادگیری', level1:'سطح ۱ · مقدماتی', level2:'سطح ۲ · متوسط', level3:'سطح ۳ · پیشرفته', minutes:'دقیقه', markComplete:'علامت‌گذاری به‌عنوان تکمیل‌شده', completedTag:'تکمیل‌شده', lessonCount:'درس',
    strategyTitle:'تمرین استراتژی‌ها', strategiesDesc:'هر استراتژی را به‌عنوان یک چارچوب آموزشی بررسی کنید، نه نسخه قطعی معامله.',
    quizTitle:'آزمون دانش بازار', quizDesc:'پاسخ دهید و بلافاصله توضیح هر گزینه را ببینید.', question:'سؤال', nextQuestion:'سؤال بعدی', finishQuiz:'پایان آزمون', tryAgain:'تلاش دوباره', yourScore:'امتیاز شما',
    glossaryTitle:'واژه‌نامه بازار', glossaryDesc:'اصطلاحات رایج بازار را به فارسی ساده مرور کنید.', term:'اصطلاح',
    aboutTitle:'درباره CandleLab', aboutDesc:'یک محیط آموزشی تعاملی برای درک بهتر نمودارها و تمرین تصمیم‌گیری در بازارهای مالی.', productPrinciples:'اصول محصول', educationFirst:'آموزش پیش از معامله', educationFirstDesc:'هدف اصلی افزایش سواد مالی و شناخت ریسک است؛ نه تشویق به معامله‌گری.', simulationOnly:'فقط شبیه‌سازی', simulationOnlyDesc:'این برنامه به کیف پول یا صرافی وصل نمی‌شود و همه موجودی‌ها و معاملات مجازی هستند.', privacy:'حریم خصوصی', privacyDesc:'تنظیمات، پیشرفت و معاملات آزمایشی روی همین مرورگر ذخیره می‌شوند.',
    theme:'پوسته', language:'زبان', dark:'تیره', light:'روشن', fa:'فارسی', en:'English', resetData:'پاک‌کردن داده‌های محلی', resetConfirm:'تمام پیشرفت و معاملات آزمایشی این مرورگر پاک شود؟', yesReset:'بله، پاک کن', cancel:'انصراف', disclaimer:'این محتوا صرفاً آموزشی است و توصیه مالی یا سیگنال خریدوفروش محسوب نمی‌شود. الگوها احتمالی‌اند و نتیجه معامله را تضمین نمی‌کنند.', sample:'نمونه آموزشی', noResults:'نتیجه‌ای پیدا نشد.',
  },
  en: {
    dashboard:'Dashboard', learning:'Learning Paths', basics:'Candlestick Basics', patterns:'Pattern Library', chart:'Chart Laboratory', analysis:'Technical Analysis', trading:'Trading Fundamentals', simulator:'Trading Simulator', risk:'Risk Calculator', strategies:'Strategies', quizzes:'Quizzes', glossary:'Glossary', about:'About',
    overview:'Overview', welcome:'Welcome to your market learning lab', hero:'Read the chart. Practice the decision.', heroDesc:'From your first candle to risk management, learn market concepts with visual examples, interactive exercises and paper trading. No exchange connection and no real money.', startLearning:'Start learning', openSimulator:'Open simulator', marketSample:'Educational market sample', progress:'Learning progress', completed:'Lessons completed', quizScore:'Quiz average', simulatedTrades:'Simulated trades', virtualBalance:'Virtual balance', recentLessons:'Suggested lessons', continue:'Continue learning', quickTools:'Quick tools', viewAll:'View all',
    candleBuilder:'Interactive candle builder', candleBuilderDesc:'Change the four prices and see how they shape a candle.', open:'Open', high:'High', low:'Low', close:'Close', timeframe:'Timeframe', bullish:'Bullish', bearish:'Bearish', body:'Body', upperWick:'Upper wick', lowerWick:'Lower wick', reset:'Reset', ohlc:'The four OHLC values', ohlcDesc:'Each candle summarizes price behavior over a defined period.',
    patternLibrary:'Candlestick patterns', all:'All', single:'Single candle', double:'Two candles', triple:'Three candles', search:'Search...', neutral:'Neutral', bullishBias:'Bullish bias', bearishBias:'Bearish bias', trend:'Context-dependent', definition:'Definition', structure:'Structure', context:'Market context', confirmation:'Confirmation', mistake:'Common mistake',
    chartLab:'Chart laboratory', chartLabDesc:'Explore synthetic educational data. This chart is not connected to an exchange.', sampleData:'Sample data', replay:'Historical replay', revealNext:'Reveal next candle', restart:'Restart', prediction:'What is your prediction for the next candle?', predictUp:'Potential rise', predictDown:'Potential fall', predictSide:'Sideways', predictionResult:'Exercise result', revealed:'Candles revealed',
    technical:'Technical analysis concepts', technicalDesc:'Analysis tools provide context; none of them can guarantee the future.', marketStructure:'Market structure', supportResistance:'Support & resistance', trendAnalysis:'Trend analysis', volume:'Volume', indicators:'Indicators', limitation:'Limitation',
    tradingBasics:'Trading fundamentals', tradingBasicsDesc:'Understand order mechanics and risk before placing a trade.', spot:'Spot trading', futures:'Futures trading', marketOrder:'Market order', limitOrder:'Limit order', stopOrder:'Stop order', long:'Long', short:'Short', leverage:'Leverage', margin:'Margin', liquidation:'Liquidation', fees:'Fees', slippage:'Slippage', stopLoss:'Stop Loss', takeProfit:'Take Profit', riskReward:'Risk-to-Reward',
    paperTrading:'Paper trading', paperTradingDesc:'Practice with virtual money. No real order is ever submitted.', availableBalance:'Available balance', equity:'Account equity', openPositions:'Open positions', realizedPnl:'Realized PnL', markPrice:'Simulation price', positionSide:'Position side', investment:'Margin (USDT)', execute:'Open position', closePosition:'Close position', openPosition:'Open position', history:'Trade history', total:'Total', pair:'Pair', entry:'Entry price', current:'Current price', size:'Position size', pnl:'PnL', status:'Status', noPositions:'You have no open positions yet.', noHistory:'No closed trades yet.', feeRate:'Fee per side (%)', simulatorHint:'Change the simulation price to practice price movement. Stop Loss and Take Profit are checked automatically when price changes.', invalidTrade:'Trade inputs are invalid or your available balance is insufficient.', tradeOpened:'Paper position opened.', tradeClosed:'Position closed.',
    riskTitle:'Position sizing calculator', riskDesc:'Calculate position size from your stop distance and selected account risk.', accountBalance:'Account balance', riskPercent:'Risk percentage', entryPrice:'Entry price', stopPrice:'Stop-loss price', targetPrice:'Take-profit price (optional)', requiredMargin:'Required margin', positionNotional:'Position notional', maxLoss:'Planned maximum loss', possibleProfit:'Potential profit to target', calculate:'Calculate',
    learningPaths:'Learning paths', level1:'Level 1 · Beginner', level2:'Level 2 · Intermediate', level3:'Level 3 · Advanced', minutes:'min', markComplete:'Mark as completed', completedTag:'Completed', lessonCount:'lessons',
    strategyTitle:'Strategy practice', strategiesDesc:'Treat each strategy as an educational framework, not a guaranteed trading recipe.',
    quizTitle:'Market knowledge quiz', quizDesc:'Answer each question and see an explanation immediately.', question:'Question', nextQuestion:'Next question', finishQuiz:'Finish quiz', tryAgain:'Try again', yourScore:'Your score',
    glossaryTitle:'Market glossary', glossaryDesc:'Review common market terms in plain language.', term:'Term',
    aboutTitle:'About CandleLab', aboutDesc:'An interactive learning environment for understanding charts and practicing decisions in financial markets.', productPrinciples:'Product principles', educationFirst:'Education before trading', educationFirstDesc:'The goal is to build financial literacy and risk awareness, not encourage speculation.', simulationOnly:'Simulation only', simulationOnlyDesc:'This app never connects to a wallet or exchange. All balances and trades are virtual.', privacy:'Privacy', privacyDesc:'Preferences, progress and paper trades are stored in this browser.',
    theme:'Theme', language:'Language', dark:'Dark', light:'Light', fa:'فارسی', en:'English', resetData:'Reset local data', resetConfirm:'Clear all progress and simulated trades in this browser?', yesReset:'Yes, reset', cancel:'Cancel', disclaimer:'Educational content only, not financial advice or a trading signal. Patterns are probabilistic and do not guarantee outcomes.', sample:'Educational sample', noResults:'No results found.',
  }
};

const NAV_GROUPS = [
  { labelFa:'یادگیری', labelEn:'LEARN', items:[['dashboard','⌂'],['learning','▤'],['basics','◐'],['patterns','◇']] },
  { labelFa:'تحلیل بازار', labelEn:'MARKET ANALYSIS', items:[['chart','⌁'],['analysis','⌗'],['trading','⇄']] },
  { labelFa:'تمرین و سنجش', labelEn:'PRACTICE', items:[['simulator','◈'],['risk','⌖'],['strategies','↗'],['quizzes','✓']] },
  { labelFa:'منابع', labelEn:'REFERENCE', items:[['glossary','Aa'],['about','ⓘ']] },
];

function formatMoney(value, locale) { return money(value, locale === 'fa' ? 'fa-IR' : 'en-US'); }
function formatNumber(value, locale, digits = 2) { return number(value, locale === 'fa' ? 'fa-IR' : 'en-US', digits); }
function Field({ label, value, onChange, type = 'number', step = 'any', placeholder = '', min, max, suffix, dir = 'ltr' }) {
  return <label className="field-group"><span className="input-label">{label}{suffix ? ` (${suffix})` : ''}</span><input className="field" type={type} step={step} min={min} max={max} value={value} placeholder={placeholder} dir={dir} onChange={e => onChange(type === 'number' ? e.target.value : e.target.value)} /></label>;
}
function StatCard({ icon, label, value, foot, tone = '' }) {
  return <div className="card stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><div className={`stat-value ${tone}`}>{value}</div>{foot && <div className="stat-foot">{foot}</div>}</div>;
}
function PageHeading({ eyebrow, title, desc, right }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1 className="page-title">{title}</h1>{desc && <p className="page-desc">{desc}</p>}</div>{right}</div>;
}
function CardHeader({ title, subtitle, right }) {
  return <div className="card-head"><div><h2 className="section-title">{title}</h2>{subtitle && <div className="section-sub">{subtitle}</div>}</div>{right}</div>;
}

function Dashboard({ t, locale, progress, quizAverage, tradeCount, balance, onTab, completedIds }) {
  const suggested = lessons.filter(l => !completedIds.includes(l.id)).slice(0, 3);
  const donePct = Math.round(progress * 100);
  return <>
    <div className="card hero-card">
      <div className="hero-copy"><div className="eyebrow">CANDLELAB · INTERACTIVE TRADING ACADEMY</div><h1 className="hero-title">{t.hero}</h1><p>{t.heroDesc}</p><div className="btn-row"><button className="btn primary" onClick={() => onTab('learning')}>{t.startLearning} ↗</button><button className="btn" onClick={() => onTab('simulator')}>{t.openSimulator}</button></div></div>
      <div className="hero-visual"><CandleIllustration open={100} high={116} low={88} close={111} compact labels={false} /></div>
    </div>
    <div style={{height:14}} />
    <div className="market-ticker">{assets.map(a => <div className="ticker" key={a.symbol}><div className="ticker-name">{a.symbol} · {a.name}</div><div className="ticker-price">{formatMoney(a.price, locale)}</div><div className={`ticker-change ${a.change >= 0 ? 'positive' : 'negative'}`}>{a.change >= 0 ? '+' : ''}{a.change.toFixed(2)}%</div></div>)}</div>
    <div style={{height:15}} />
    <div className="grid grid-4">
      <StatCard icon="◷" label={t.progress} value={`${donePct}%`} foot={`${completedIds.length} / ${lessons.length} ${t.completed}`} tone="neutral" />
      <StatCard icon="✓" label={t.quizScore} value={`${quizAverage}%`} foot={t.sample} tone="positive" />
      <StatCard icon="⇄" label={t.simulatedTrades} value={tradeCount} foot={t.sample} />
      <StatCard icon="$" label={t.virtualBalance} value={formatMoney(balance, locale)} foot={t.sample} />
    </div>
    <div style={{height:15}} />
    <div className="grid grid-2">
      <div className="card"><CardHeader title={t.recentLessons} subtitle={t.continue} right={<button className="btn sm ghost" onClick={() => onTab('learning')}>{t.viewAll} ↗</button>} />
        <div className="grid" style={{gap:9}}>{suggested.map((lesson, i) => <div className="lesson-card" key={lesson.id} style={{padding:'10px 0',borderBottom:i < suggested.length - 1 ? '1px solid var(--border)' : 0}}><div className="lesson-top"><span className="pill blue">{locale === 'fa' ? `سطح ${lesson.level}` : `Level ${lesson.level}`}</span><span className="tiny muted">{lesson.minutes} {t.minutes}</span></div><h3>{locale === 'fa' ? lesson.title : lesson.enTitle}</h3><p>{locale === 'fa' ? lesson.desc : lesson.enDesc}</p><div className="lesson-meta"><span>{lesson.category}</span><button className="btn sm" onClick={() => onTab('learning')}>{t.continue} ←</button></div></div>)}</div>
      </div>
      <div className="card"><CardHeader title={t.quickTools} subtitle={t.marketSample} /><div className="grid" style={{gap:10}}>
        {[["◐",t.basics,'تعامل با چهار قیمت OHLC','Experiment with OHLC values','basics'],["⌁",t.chart,'بازپخش کندل به کندل','Reveal historical candles one by one','chart'],["⌖",t.risk,'محاسبه اندازه موقعیت','Calculate risk-based position size','risk'],["◈",t.simulator,'تمرین با موجودی مجازی','Practice using a virtual balance','simulator']].map(([icon,title,faDesc,enDesc,tab]) => <button className="feature-card" key={tab} onClick={() => onTab(tab)} style={{border:0,background:'transparent',color:'inherit',textAlign:'start',padding:5}}><span className="feature-icon">{icon}</span><span><h3>{title}</h3><p>{locale === 'fa' ? faDesc : enDesc}</p></span><span className="muted">↗</span></button>)}
      </div></div>
    </div>
  </>;
}

function Basics({ t, locale }) {
  const [values, setValues] = useState({ open:'100', high:'116', low:'88', close:'111', timeframe:'1h' });
  const open = Number(values.open), high = Number(values.high), low = Number(values.low), close = Number(values.close);
  const valid = [open, high, low, close].every(Number.isFinite) && high >= Math.max(open, close) && low <= Math.min(open, close) && high > low;
  const set = (key, value) => setValues(prev => ({ ...prev, [key]: value }));
  const up = close >= open;
  return <>
    <PageHeading eyebrow="CANDLESTICK FUNDAMENTALS" title={t.basics} desc={t.candleBuilderDesc} />
    <div className="grid grid-2">
      <div className="card"><CardHeader title={t.candleBuilder} subtitle={t.candleBuilderDesc} right={<span className={`pill ${valid ? (up ? 'green' : 'red') : 'amber'}`}>{valid ? (up ? t.bullish : t.bearish) : 'OHLC error'}</span>} />
        <div className="field-grid">
          <Field label={t.open} value={values.open} onChange={v=>set('open',v)} />
          <Field label={t.high} value={values.high} onChange={v=>set('high',v)} />
          <Field label={t.low} value={values.low} onChange={v=>set('low',v)} />
          <Field label={t.close} value={values.close} onChange={v=>set('close',v)} />
        </div>
        <div style={{marginTop:12}}><label className="input-label">{t.timeframe}</label><select className="field" value={values.timeframe} onChange={e=>set('timeframe',e.target.value)}><option value="1m">1m</option><option value="5m">5m</option><option value="15m">15m</option><option value="1h">1h</option><option value="4h">4h</option><option value="1d">1D</option><option value="1w">1W</option></select></div>
        {!valid && <div className="callout warning" style={{marginTop:12}}>{locale==='fa'?'مقدار سقف باید از Open و Close کمتر نباشد و کف باید از هر دو بیشتر نباشد.':'High must be at least Open and Close; Low must be no greater than either.'}</div>}
        <div className="divider" />
        <div className="metric-line"><span>{t.body}</span><strong>{valid ? formatNumber(Math.abs(close-open),locale) : '—'}</strong></div>
        <div className="metric-line"><span>{t.upperWick}</span><strong>{valid ? formatNumber(high-Math.max(open,close),locale) : '—'}</strong></div>
        <div className="metric-line"><span>{t.lowerWick}</span><strong>{valid ? formatNumber(Math.min(open,close)-low,locale) : '—'}</strong></div>
        <button className="btn ghost" style={{marginTop:12}} onClick={()=>setValues({open:'100',high:'116',low:'88',close:'111',timeframe:'1h'})}>{t.reset}</button>
      </div>
      <div className="card"><CardHeader title={locale==='fa'?'پیش‌نمایش کندل':'Candle preview'} subtitle={`${t.timeframe}: ${values.timeframe}`} />
        <div style={{display:'grid',placeItems:'center',minHeight:240}}>{valid ? <CandleIllustration open={open} high={high} low={low} close={close} labelText={{high:t.high,body:`${t.close} / ${t.open}`,low:t.low}} /> : <div className="empty-state">{locale==='fa'?'برای نمایش، مقادیر OHLC را اصلاح کنید.':'Correct the OHLC values to preview the candle.'}</div>}</div>
        <div className="callout">{locale==='fa' ? `در بازه ${values.timeframe} قیمت از ${values.open} باز شده و در ${values.close} بسته شده است. ${up?'بسته‌شدن بالاتر از بازشدن است؛ کندل صعودی است.':'بسته‌شدن پایین‌تر از بازشدن است؛ کندل نزولی است.'}` : `During ${values.timeframe}, price opened at ${values.open} and closed at ${values.close}. ${up?'The close is above the open, so the candle is bullish.':'The close is below the open, so the candle is bearish.'}`}</div>
      </div>
    </div>
    <div style={{height:15}} />
    <div className="card"><CardHeader title={t.ohlc} subtitle={t.ohlcDesc} /><div className="grid grid-4">{[[t.open,locale==='fa'?'اولین قیمت معامله‌شده در بازه':'The first traded price in the period','O'],[t.high,locale==='fa'?'بالاترین قیمت ثبت‌شده در بازه':'The highest price reached in the period','H'],[t.low,locale==='fa'?'پایین‌ترین قیمت ثبت‌شده در بازه':'The lowest price reached in the period','L'],[t.close,locale==='fa'?'آخرین قیمت معامله‌شده در بازه':'The last traded price in the period','C']].map(([title,desc,letter])=><div className="feature-card" key={letter}><div className="feature-icon">{letter}</div><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div><div className="callout warning" style={{marginTop:15}}>{locale==='fa'?'رنگ سبز یا قرمز فقط رابطه Close و Open همان کندل را نشان می‌دهد. برای تحلیل، تایم‌فریم، روند و محل تشکیل کندل را نیز بررسی کنید.':'Green or red only reflects the relationship between Close and Open in that candle. Also consider timeframe, trend and location.'}</div></div>
  </>;
}

function PatternsPage({ t, locale }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const list = patterns.filter(p => (filter==='all' || p.group===filter) && `${p.name} ${p.fa} ${p.def} ${p.faDef}`.toLowerCase().includes(query.toLowerCase()));
  const biasLabel = p => p.bias==='bull' ? t.bullishBias : p.bias==='bear' ? t.bearishBias : p.bias==='neutral' ? t.neutral : t.trend;
  return <>
    <PageHeading eyebrow="CANDLESTICK PATTERN LIBRARY" title={t.patternLibrary} desc={locale==='fa'?'الگوها را همراه با ساختار، زمینه و روش تأیید بررسی کنید. شکل مشابه در شرایط متفاوت می‌تواند معنای متفاوتی داشته باشد.':'Explore patterns with their structure, context and confirmation. Similar shapes can mean different things in different conditions.'} right={<span className="pill blue">{patterns.length} patterns</span>} />
    <div className="filter-row"><button className={`filter-chip ${filter==='all'?'active':''}`} onClick={()=>setFilter('all')}>{t.all} · {patterns.length}</button><button className={`filter-chip ${filter==='single'?'active':''}`} onClick={()=>setFilter('single')}>{t.single}</button><button className={`filter-chip ${filter==='double'?'active':''}`} onClick={()=>setFilter('double')}>{t.double}</button><button className={`filter-chip ${filter==='triple'?'active':''}`} onClick={()=>setFilter('triple')}>{t.triple}</button><div className="search-box"><span className="search-icon">⌕</span><input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search} /></div></div>
    <div className="grid grid-3">{list.map(p=><div className="card pattern-card" key={p.id} onClick={()=>setSelected(p)} role="button" tabIndex={0} onKeyDown={e=>e.key==='Enter'&&setSelected(p)}><div className="pattern-visual"><PatternMiniChart pattern={p} locale={locale} /></div><div className="lesson-top"><span className="pattern-title">{locale==='fa'?p.fa:p.name}</span><span className={`pill ${p.bias==='bull'?'green':p.bias==='bear'?'red':'blue'}`}>{biasLabel(p)}</span></div><div className="pattern-desc">{locale==='fa'?p.faDef:p.def}</div><div className="lesson-meta"><span>{p.group==='single'?t.single:p.group==='double'?t.double:t.triple}</span><span>{locale==='fa'?'جزئیات':'Details'} ↗</span></div></div>)}</div>
    {!list.length && <div className="empty-state">{t.noResults}</div>}
    <div className="callout warning" style={{marginTop:15}}>{locale==='fa'?'نکته مهم: هیچ‌یک از الگوها سیگنال قطعی خرید یا فروش نیستند. کیفیت الگو به روند، سطح قیمت، حجم، تایم‌فریم و تأیید بعدی وابسته است.':'Important: no pattern is a guaranteed buy or sell signal. Context, trend, levels, volume, timeframe and follow-through matter.'}</div>
    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">PATTERN GUIDE</div><h2 className="section-title" style={{fontSize:18}}>{locale==='fa'?selected.fa:selected.name}</h2></div><button className="close-btn" onClick={()=>setSelected(null)}>×</button></div><div className="grid grid-2"><div className="pattern-visual" style={{height:150}}><PatternMiniChart pattern={selected} locale={locale}/></div><div><span className={`pill ${selected.bias==='bull'?'green':selected.bias==='bear'?'red':'blue'}`}>{biasLabel(selected)}</span><p className="small muted">{locale==='fa'?selected.faDef:selected.def}</p></div></div><div className="divider"/>{[[t.structure,selected.faStructure,selected.structure],[t.context,selected.faContext,selected.context],[t.confirmation,selected.faConfirm,selected.confirm],[t.mistake,selected.faMistake,selected.mistake]].map(([label,fa,en])=><div className="metric-line" style={{display:'block'}} key={label}><strong style={{display:'block',marginBottom:4}}>{label}</strong><span>{locale==='fa'?fa:en}</span></div>)}<div className="callout" style={{marginTop:12}}><strong>{locale==='fa'?'مثال کاربردی':'Practical context example'}</strong><div>{locale==='fa'?(selected.bias==='bull'?'فرض کنید این الگو پس از افت قیمت و نزدیک یک ناحیه حمایتی ظاهر شود؛ ابتدا واکنش کندل بعدی و سپس فاصله تا مقاومت بعدی را بررسی کنید.':'فرض کنید این الگو پس از رشد قیمت و نزدیک یک ناحیه مقاومتی ظاهر شود؛ ابتدا واکنش کندل بعدی و سپس فاصله تا حمایت بعدی را بررسی کنید.'):(selected.bias==='bull'?'Imagine this pattern forming after a decline near a support zone. First observe the next candle, then assess the distance to the next resistance area.':'Imagine this pattern forming after an advance near resistance. Observe the next candle, then assess the distance to the next support area.')}</div></div><div className="callout warning" style={{marginTop:12}}>{t.disclaimer}</div></div></div>}
  </>;
}

function ChartLab({ t, locale }) {
  const [shown, setShown] = useState(12);
  const [prediction, setPrediction] = useState('');
  const [results, setResults] = useState([]);
  const [timeframe, setTimeframe] = useState('1h');
  const interval = {'15m':1,'1h':2,'4h':4,'1D':8}[timeframe] || 2;
  const sample = useMemo(() => { const rows=[]; for(let i=0;i<seedCandles.length;i+=interval){const part=seedCandles.slice(i,i+interval);rows.push({time:i/interval,open:part[0].open,high:Math.max(...part.map(x=>x.high)),low:Math.min(...part.map(x=>x.low)),close:part[part.length-1].close,volume:part.reduce((sum,x)=>sum+x.volume,0)});} return rows; },[interval]);
  useEffect(()=>{setShown(Math.min(12,sample.length));setResults([]);setPrediction('');},[timeframe,sample.length]);
  const visible = sample.slice(0, Math.min(shown,sample.length));
  const last = visible[visible.length-1];
  const next = sample[shown];
  const reveal = () => {
    if (shown >= sample.length) return;
    if (prediction && last && next) {
      const actual = next.close > last.close ? 'up' : next.close < last.close ? 'down' : 'side';
      setResults(prev => [...prev, {prediction, actual, correct:prediction===actual}]);
    }
    setShown(v=>Math.min(sample.length,v+1));
    setPrediction('');
  };
  const restart = () => { setShown(Math.min(12,sample.length)); setPrediction(''); setResults([]); };
  return <>
    <PageHeading eyebrow="INTERACTIVE CHART LAB" title={t.chartLab} desc={t.chartLabDesc} right={<span className="pill amber">{t.sample}</span>} />
    <div className="grid grid-2">
      <div className="card"><CardHeader title={t.replay} subtitle={locale==='fa'?'هر بار فقط کندل‌های آشکارشده نمایش داده می‌شوند.':'Only revealed candles are displayed.'} right={<span className="pill blue">{timeframe}</span>} />
        <div className="lesson-top"><div><div className="position-symbol">BTC/USDT</div><div className="tiny muted">{t.sampleData}</div></div><div className="stat-value" style={{fontSize:17,margin:0}}>{last?formatMoney(last.close,locale):'—'}</div></div>
        <div style={{marginTop:10}}><CandlestickChart data={visible} height={290} showVolume /></div>
        <div className="chart-legend"><span><i className="legend-dot" style={{background:'var(--green)'}}/> {t.bullish}</span><span><i className="legend-dot" style={{background:'var(--red)'}}/> {t.bearish}</span><span className="muted">{t.revealed}: {Math.min(shown,sample.length)}/{sample.length}</span></div>{last && <div className="grid grid-4" style={{marginTop:10}}>{[['O',last.open],['H',last.high],['L',last.low],['C',last.close]].map(([label,value])=><div className="metric-line" key={label}><span>{label}</span><strong>{formatNumber(value,locale,2)}</strong></div>)}</div>}
        <div className="divider" />
        <div className="replay-controls"><button className="btn primary" onClick={reveal} disabled={shown>=sample.length}>{t.revealNext} →</button><button className="btn" onClick={restart}>{t.restart}</button><select className="field" style={{width:95}} value={timeframe} onChange={e=>setTimeframe(e.target.value)}><option>15m</option><option>1h</option><option>4h</option><option>1D</option></select></div>
        <div style={{marginTop:15}}><input className="range" type="range" min="1" max={Math.max(1,Math.min(shown,sample.length))} value={Math.min(shown,sample.length)} onChange={e=>{setShown(Number(e.target.value));setPrediction('')}}/><div className="lesson-meta"><span>1</span><span>{Math.min(shown,sample.length)} / {sample.length}</span><span>{sample.length}</span></div></div>
      </div>
      <div className="card"><CardHeader title={t.prediction} subtitle={locale==='fa'?'قبل از آشکارشدن کندل بعدی، جهت احتمالی را انتخاب کنید.':'Choose a possible direction before revealing the next candle.'}/>
        {shown < sample.length ? <><div className="grid grid-3"><button className={`quiz-option ${prediction==='up'?'selected':''}`} onClick={()=>setPrediction('up')}>↗<br/>{t.predictUp}</button><button className={`quiz-option ${prediction==='down'?'selected':''}`} onClick={()=>setPrediction('down')}>↘<br/>{t.predictDown}</button><button className={`quiz-option ${prediction==='side'?'selected':''}`} onClick={()=>setPrediction('side')}>→<br/>{t.predictSide}</button></div><button className="btn primary block" style={{marginTop:13}} disabled={!prediction} onClick={reveal}>{t.revealNext}</button></> : <div className="empty-state"><div className="empty-icon">✓</div>{locale==='fa'?'به انتهای داده نمونه رسیدید.':'You reached the end of the sample.'}<button className="btn" style={{marginTop:12}} onClick={restart}>{t.restart}</button></div>}
        <div className="divider"/><div className="grid grid-2"><div className="card flat" style={{background:'var(--surface-2)'}}><div className="tiny muted">{t.predictionResult}</div><div className="stat-value" style={{fontSize:21}}>{results.length?`${Math.round(results.filter(r=>r.correct).length/results.length*100)}%`:'—'}</div><div className="tiny muted">{results.filter(r=>r.correct).length} / {results.length} {locale==='fa'?'پاسخ درست':'correct'}</div></div><div className="card flat" style={{background:'var(--surface-2)'}}><div className="tiny muted">{t.revealed}</div><div className="stat-value" style={{fontSize:21}}>{Math.min(shown,sample.length)}</div><div className="tiny muted">{locale==='fa'?'از داده آموزشی':'of sample candles'}</div></div></div>
        <div className="callout warning" style={{marginTop:13}}>{locale==='fa'?'این داده‌ها ساختگی و برای تمرین هستند. نتیجه‌های قبلی، آینده را قابل پیش‌بینی نمی‌کنند. از کندل‌های آشکارنشده برای تصمیم قبلی استفاده نکنید.':'This is synthetic practice data. Past outcomes do not make future candles predictable. Never use unrevealed candles when making a prior decision.'}</div>
        {results.length>0 && <div style={{marginTop:10}}><div className="section-title">{locale==='fa'?'نتیجه‌های اخیر':'Recent results'}</div>{results.slice(-5).reverse().map((r,i)=><div className="metric-line" key={i}><span>{r.prediction} → {r.actual}</span><strong className={r.correct?'positive':'negative'}>{r.correct?(locale==='fa'?'درست':'Correct'):(locale==='fa'?'نادرست':'Miss')}</strong></div>)}</div>}
      </div>
    </div>
  </>;
}

const LESSON_CONTENT = {
  'market-intro': {
    fa:[['بازار چیست؟','بازار جایی است که خریداران و فروشندگان برای مبادله دارایی با یکدیگر روبه‌رو می‌شوند. قیمت از تعامل سفارش‌ها و معامله‌های انجام‌شده شکل می‌گیرد.'],['عرضه و تقاضا','وقتی خریداران حاضرند قیمت بالاتری بپردازند، قیمت می‌تواند رشد کند. وقتی فروشندگان با قیمت‌های پایین‌تر حاضر به فروش‌اند، فشار نزولی ایجاد می‌شود.'],['مثال ساده','اگر تعداد زیادی خریدار در قیمت ۱۰۰ وجود داشته باشند و فروشندگان کمی حاضر به فروش باشند، خریداران ممکن است برای انجام معامله قیمت بالاتری پیشنهاد کنند.'],['نکته کلیدی','قیمت آخرین معامله با ارزش ذاتی یا قیمت منصفانه یکسان نیست؛ فقط نشان می‌دهد آخرین مبادله در چه قیمتی انجام شده است.']],
    en:[['What is a market?','A market is where buyers and sellers meet to exchange an asset. Prices emerge from the interaction of orders and completed trades.'],['Supply and demand','When buyers are willing to pay more, price may rise. When sellers accept lower prices, downward pressure can develop.'],['Simple example','If many buyers want to buy at 100 but few sellers are willing to sell there, buyers may offer a higher price to get filled.'],['Key takeaway','The last traded price is not necessarily intrinsic or fair value; it simply marks the most recent transaction.']]
  },
  'crypto-intro': {
    fa:[['دارایی دیجیتال','رمزارز یا دارایی دیجیتال در شبکه‌های مبتنی بر فناوری دفترکل توزیع‌شده منتقل یا ثبت می‌شود. ویژگی‌ها و ریسک هر دارایی متفاوت است.'],['جفت‌ارز','در BTC/USDT، بیت‌کوین دارایی پایه و تتر دارایی مظنه است؛ قیمت نشان می‌دهد برای یک BTC چند USDT لازم است.'],['صرافی','صرافی محل ثبت سفارش و تطبیق خریدار و فروشنده است. کیفیت نقدشوندگی، کارمزد و قوانین پلتفرم اهمیت دارند.'],['نکته کلیدی','قیمت و داده نمونه این پروژه واقعی نیست. پیش از هر تصمیم واقعی، منبع داده و ریسک نگهداری دارایی را مستقل بررسی کنید.']],
    en:[['Digital assets','A cryptocurrency or digital asset is recorded or transferred on a digital network. Each asset has different properties and risks.'],['Trading pair','In BTC/USDT, BTC is the base asset and USDT is the quote asset. The price tells how many USDT one BTC costs.'],['Exchange','An exchange hosts orders and matches buyers with sellers. Liquidity, fees and platform rules matter.'],['Key takeaway','Prices in this project are not real market data. Verify data sources and custody risks independently before real decisions.']]
  },
  'ohlc': {
    fa:[['Open','قیمت اولین معامله ثبت‌شده در بازه زمانی کندل است.'],['High و Low','به‌ترتیب بالاترین و پایین‌ترین قیمت ثبت‌شده در همان بازه‌اند.'],['Close','قیمت آخرین معامله ثبت‌شده در بازه است. تا پایان بازه، مقدار Close می‌تواند تغییر کند.'],['مثال','اگر Open برابر ۱۰۰ و Close برابر ۱۰۶ باشد، کندل در آن بازه صعودی است؛ اما این موضوع جهت کندل بعدی را تعیین نمی‌کند.']],
    en:[['Open','The first traded price recorded during the candle period.'],['High and Low','The highest and lowest traded prices recorded during that same period.'],['Close','The last traded price in the period. Before the period ends, the close can still change.'],['Example','If Open is 100 and Close is 106, the candle is bullish for that period; it does not determine the next candle.']]
  },
  'candle-anatomy': {
    fa:[['بدنه','فاصله میان Open و Close است. بدنه بزرگ‌تر یعنی قیمت در آن بازه فاصله بیشتری میان شروع و پایان داشته است.'],['سایه‌ها','سایه بالایی از سقف بدنه تا High و سایه پایینی از Low تا کف بدنه امتداد دارد.'],['خواندن رفتار','سایه بلند می‌تواند نشان‌دهنده حرکت قیمت و بازگشت آن در همان بازه باشد؛ برای تفسیر باید محل و روند را هم دید.'],['تمرین','در سازنده کندل، High را افزایش دهید و سپس Close را تغییر دهید تا اثر هرکدام را روی سایه و بدنه ببینید.']],
    en:[['Body','The distance between Open and Close. A larger body means a wider difference between the period start and end.'],['Wicks','The upper wick extends from the body to High; the lower wick extends from Low to the bottom of the body.'],['Reading behavior','A long wick can show that price moved and then retraced during the period. Location and trend still matter.'],['Practice','Increase High in the candle builder, then change Close and observe how the wick and body change.']]
  },
  'single-patterns': {
    fa:[['دوجی','بدنه بسیار کوچک است و باز و بسته‌شدن به هم نزدیک‌اند. این وضعیت تردید یا تعادل موقت را نشان می‌دهد.'],['چکش','بدنه کوچک در بالا و سایه پایینی بلند دارد. معمولاً پس از افت و نزدیک حمایت بررسی می‌شود.'],['ستاره ثاقب','بدنه کوچک در پایین و سایه بالایی بلند دارد. معمولاً پس از رشد و نزدیک مقاومت بررسی می‌شود.'],['نکته کلیدی','شکل به‌تنهایی کافی نیست؛ روند قبل، سطح قیمت و واکنش کندل‌های بعدی را بررسی کنید.']],
    en:[['Doji','The body is very small and Open and Close are close together, showing temporary balance or indecision.'],['Hammer','A small body near the top with a long lower wick. Often studied after a decline near support.'],['Shooting Star','A small body near the low with a long upper wick. Often studied after an advance near resistance.'],['Key takeaway','Shape alone is insufficient. Consider the prior trend, price level and subsequent candles.']]
  },
  'structure': {
    fa:[['روند صعودی','معمولاً با سقف‌های بالاتر (HH) و کف‌های بالاتر (HL) شناخته می‌شود.'],['روند نزولی','معمولاً با سقف‌های پایین‌تر (LH) و کف‌های پایین‌تر (LL) شناخته می‌شود.'],['بازار خنثی','قیمت بین دو محدوده رفت‌وبرگشت می‌کند و سقف/کف‌های مشخصی برای ادامه روند نمی‌سازد.'],['تمرین','به‌جای یک کندل منفرد، چند نقطه چرخش متوالی را بررسی کنید و تایم‌فریم را ثابت نگه دارید.']],
    en:[['Uptrend','Often characterized by higher highs (HH) and higher lows (HL).'],['Downtrend','Often characterized by lower highs (LH) and lower lows (LL).'],['Range','Price moves between areas without establishing a sequence of directional swing points.'],['Practice','Study several consecutive swing points instead of a single candle, and keep the timeframe consistent.']]
  },
  'support': {
    fa:[['ناحیه، نه خط دقیق','حمایت و مقاومت بهتر است به‌صورت محدوده بررسی شوند؛ قیمت الزاماً به یک عدد دقیق واکنش نشان نمی‌دهد.'],['شکست','بسته‌شدن بیرون ناحیه می‌تواند نشانه شکست باشد، اما تثبیت و حجم نیز اهمیت دارند.'],['شکست کاذب','اگر قیمت دوباره به محدوده برگردد، حرکت قبلی ممکن است شکست کاذب بوده باشد.'],['مدیریت ریسک','پیش از ورود، مشخص کنید در چه شرایطی ایده شما بی‌اعتبار می‌شود.']],
    en:[['Zones, not exact lines','Support and resistance are better treated as areas; price does not always react to one exact number.'],['Breakout','A close beyond a zone may indicate a breakout, but acceptance and volume also matter.'],['False breakout','If price returns into the prior range, the move may have been a false breakout.'],['Risk management','Define the condition that invalidates your idea before entering.']]
  },
  'volume': {
    fa:[['حجم چیست؟','حجم مقدار دارایی معامله‌شده در یک بازه است؛ در بازارهای مختلف روش گزارش آن متفاوت است.'],['تأیید حرکت','افزایش حجم هنگام شکست ممکن است مشارکت بیشتری را نشان دهد، اما به‌تنهایی جهت آینده را تضمین نمی‌کند.'],['جهش حجم','جهش حجم نزدیک خبر یا سطح مهم می‌تواند نوسان را بالا ببرد؛ بدون زمینه آن را تفسیر نکنید.'],['نکته کلیدی','حجم را همراه با حرکت قیمت و محل تشکیل کندل بخوانید.']],
    en:[['What is volume?','Volume is the amount of an asset traded during a period; reporting conventions vary by market.'],['Confirming a move','Higher volume during a breakout may indicate participation, but does not guarantee future direction.'],['Volume spike','A spike near news or a key level can increase volatility; interpret it in context.'],['Key takeaway','Read volume alongside price movement and the location of the candle.']]
  },
  'indicators': {
    fa:[['SMA و EMA','میانگین متحرک قیمت را هموار می‌کنند. EMA وزن بیشتری به داده‌های جدید می‌دهد.'],['RSI','مومنتوم را در مقیاس ۰ تا ۱۰۰ نشان می‌دهد. اعداد ۷۰ و ۳۰ مرز قطعی برگشت نیستند.'],['MACD','رابطه دو میانگین نمایی و خط سیگنال را بررسی می‌کند و می‌تواند برای مشاهده تغییر مومنتوم مفید باشد.'],['محدودیت','اندیکاتورها از داده‌های گذشته ساخته می‌شوند و ممکن است دیر واکنش نشان دهند.']],
    en:[['SMA and EMA','Moving averages smooth price data. EMA gives more weight to recent observations.'],['RSI','Shows momentum on a 0–100 scale. Readings of 70 and 30 are not guaranteed reversal boundaries.'],['MACD','Compares two exponential averages and a signal line; it can help observe momentum shifts.'],['Limitation','Indicators are derived from past data and may react with a lag.']]
  },
  'orders': {
    fa:[['Market','برای اجرا با قیمت‌های در دسترس ارسال می‌شود؛ قیمت نهایی می‌تواند با انتظار شما فرق داشته باشد.'],['Limit','قیمت اجرا را محدود می‌کند، اما تضمینی برای پرشدن سفارش وجود ندارد.'],['Stop','با رسیدن قیمت به محرک فعال می‌شود. نوع سفارش پس از فعال‌شدن تعیین می‌کند چگونه اجرا شود.'],['تمرین','در شبیه‌ساز این نسخه سفارش واقعی ارسال نمی‌شود؛ هدف فقط آشنایی مفهومی با جهت معامله است.']],
    en:[['Market','Submits for execution against available prices; the final price can differ from expectations.'],['Limit','Constrains the execution price, but the order is not guaranteed to fill.'],['Stop','Activates when a trigger price is reached. The order type determines how it executes afterward.'],['Practice','This version does not submit real orders; the simulator only teaches trade direction and risk concepts.']]
  },
  'risk': {
    fa:[['بودجه ریسک','اگر موجودی ۱۰٬۰۰۰ و ریسک انتخابی ۱٪ باشد، زیان برنامه‌ریزی‌شده ۱۰۰ واحد است.'],['اندازه موقعیت','اندازه موقعیت از تقسیم بودجه ریسک بر فاصله ورود تا حد ضرر به‌دست می‌آید.'],['اهرم','اهرم وجه تضمین لازم را تغییر می‌دهد، اما ریسک قیمتی ناشی از اندازه موقعیت را حذف نمی‌کند.'],['هزینه‌ها','کارمزد، لغزش، گپ قیمت و قواعد صرافی می‌توانند زیان واقعی را بیشتر کنند.']],
    en:[['Risk budget','With a 10,000 balance and 1% risk, the planned loss budget is 100 units.'],['Position size','Position size is the risk budget divided by the entry-to-stop distance.'],['Leverage','Leverage changes required margin; it does not remove price risk from the position size.'],['Costs','Fees, slippage, gaps and exchange rules can make realized losses larger.']]
  },
  'strategies': {
    fa:[['شرایط بازار','پیش از انتخاب راهبرد مشخص کنید بازار رونددار است یا در محدوده نوسان می‌کند.'],['قواعد ورود و خروج','شرایط ورود، حد بی‌اعتباری، حد سود و شرایط لغو معامله را از قبل بنویسید.'],['اندازه موقعیت','ریسک مالی را ثابت نگه دارید و اندازه موقعیت را از فاصله حد ضرر محاسبه کنید.'],['بازبینی','پس از چندین نمونه، معاملات را بررسی کنید؛ یک نتیجه مثبت یا منفی برای قضاوت کافی نیست.']],
    en:[['Market conditions','First decide whether the market is trending or ranging.'],['Entry and exit rules','Write down entry conditions, invalidation, profit target and cancellation conditions in advance.'],['Position size','Keep financial risk controlled and calculate size from the stop distance.'],['Review','Review a meaningful sample of trades; one win or loss is not enough to judge a strategy.']]
  }
};

function Learning({ t, locale, completedIds, toggleLesson }) {
  const [selected,setSelected]=useState(null);
  const levels = [1,2,3];
  const labels = [t.level1,t.level2,t.level3];
  return <>
    <PageHeading eyebrow="STRUCTURED LEARNING" title={t.learningPaths} desc={locale==='fa'?'از مفاهیم پایه شروع کنید و پس از تکمیل هر درس، به مرحله بعد بروید.':'Start with the foundations and progress through each learning level.'} right={<span className="pill green">{completedIds.length}/{lessons.length} {t.completed}</span>} />
    <div className="card"><div className="lesson-top"><strong>{t.progress}</strong><strong className="positive">{Math.round(completedIds.length/lessons.length*100)}%</strong></div><div className="progress-track" style={{marginTop:10}}><div className="progress-fill" style={{width:`${completedIds.length/lessons.length*100}%`}}/></div></div>
    <div style={{height:15}}/>
    {levels.map((level,i)=>{const group=lessons.filter(l=>l.level===level);const done=group.filter(l=>completedIds.includes(l.id)).length;return <div className="card" style={{marginBottom:14}} key={level}><CardHeader title={labels[i]} subtitle={`${done} / ${group.length} ${t.completed}`} right={<span className="pill blue">{group.reduce((sum,l)=>sum+l.minutes,0)} {t.minutes}</span>}/><div className="grid grid-2">{group.map((lesson,j)=><div className="lesson-card" key={lesson.id} style={{padding:12,border:'1px solid var(--border)',borderRadius:11,background:'var(--surface-2)'}}><div className="lesson-top"><span className="pill">{locale==='fa'?({Foundations:'مبانی بازار',Candlesticks:'کندل‌شناسی',Patterns:'الگوها','Technical Analysis':'تحلیل تکنیکال',Trading:'معاملات','Risk Management':'مدیریت ریسک',Strategies:'استراتژی‌ها'}[lesson.category]||lesson.category):lesson.category}</span><span className="tiny muted">◷ {lesson.minutes} {t.minutes}</span></div><h3>{locale==='fa'?lesson.title:lesson.enTitle}</h3><p>{locale==='fa'?lesson.desc:lesson.enDesc}</p><div className="lesson-meta"><span>{completedIds.includes(lesson.id)?<span className="positive">✓ {t.completedTag}</span>:t.lessonCount}</span><div className="btn-row"><button className="btn sm" onClick={()=>setSelected(lesson)}>{locale==='fa'?'مطالعه درس':'Open lesson'}</button><button className={`btn sm ${completedIds.includes(lesson.id)?'ghost':'primary'}`} onClick={()=>toggleLesson(lesson.id)}>{completedIds.includes(lesson.id)?(locale==='fa'?'بازگردانی':'Undo') : t.markComplete}</button></div></div></div>)}</div></div>})}
    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">LESSON · {selected.minutes} {t.minutes}</div><h2 className="section-title" style={{fontSize:17}}>{locale==='fa'?selected.title:selected.enTitle}</h2></div><button className="close-btn" onClick={()=>setSelected(null)}>×</button></div><p className="muted small">{locale==='fa'?selected.desc:selected.enDesc}</p>{(LESSON_CONTENT[selected.id]?.[locale]||[]).map(([heading,body],i)=><div className="metric-line" style={{display:'block'}} key={i}><strong style={{display:'block',marginBottom:4}}>{heading}</strong><span>{body}</span></div>)}<div className="btn-row" style={{marginTop:14}}><button className="btn primary" onClick={()=>{toggleLesson(selected.id);setSelected(null)}}>{completedIds.includes(selected.id)?(locale==='fa'?'بازگردانی وضعیت درس':'Mark as not completed'):t.markComplete}</button><button className="btn" onClick={()=>setSelected(null)}>{t.cancel}</button></div></div></div>}
  </>;
}

function Technical({ t, locale }) {
  const sections = [
    {title:t.marketStructure,icon:'⌗',items:[['Higher High / سقف بالاتر',locale==='fa'?'سقف جدید از سقف قبلی بالاتر است.':'A new swing high is above the previous swing high.'],['Higher Low / کف بالاتر',locale==='fa'?'کف جدید بالاتر از کف قبلی شکل می‌گیرد.':'A new swing low forms above the previous swing low.'],['Lower High / سقف پایین‌تر',locale==='fa'?'سقف جدید پایین‌تر از سقف قبلی است.':'A new swing high forms below the previous one.'],['Lower Low / کف پایین‌تر',locale==='fa'?'کف جدید پایین‌تر از کف قبلی شکل می‌گیرد.':'A new swing low forms below the previous one.'],['Break of Structure (BOS)',locale==='fa'?'شکست یک سقف یا کف ساختاری؛ معنا به زمینه و تایم‌فریم وابسته است.':'A break of a structural swing level; meaning depends on context and timeframe.'],['Change of Character (CHoCH)',locale==='fa'?'نشانه احتمالی تغییر رفتار روند، نه اثبات قطعی تغییر روند.':'A possible shift in trend behavior, not definitive proof of reversal.']]},
    {title:t.supportResistance,icon:'⌖',items:[['Support / حمایت',locale==='fa'?'ناحیه‌ای که پیش‌تر تقاضا در آن ظاهر شده است.':'A zone where demand has previously appeared.'],['Resistance / مقاومت',locale==='fa'?'ناحیه‌ای که عرضه پیش‌تر مانع رشد شده است.':'A zone where supply has previously limited advances.'],['Breakout / شکست',locale==='fa'?'عبور قیمت از سطح؛ حجم و تثبیت می‌توانند به ارزیابی کمک کنند.':'Price moving beyond a level; volume and acceptance can help assess it.'],['False breakout / شکست کاذب',locale==='fa'?'عبور کوتاه‌مدت که قیمت دوباره به محدوده قبلی برمی‌گردد.':'A brief move beyond a level followed by a return into the prior range.'],['Retest / آزمون مجدد',locale==='fa'?'بازگشت قیمت برای بررسی دوباره سطح شکسته‌شده.':'Price revisits a recently broken level.']]},
    {title:t.trendAnalysis,icon:'↗',items:[['Trendline / خط روند',locale==='fa'?'خطی برای نمایش تقریبی جهت سقف‌ها یا کف‌های نوسانی.':'A line connecting swing highs or lows to visualize direction.'],['Channel / کانال',locale==='fa'?'دو خط موازی تقریبی که دامنه حرکت را نشان می‌دهند.':'Two approximate parallel lines containing price action.'],['Momentum / مومنتوم',locale==='fa'?'سرعت و قدرت حرکت قیمت، نه جهت قطعی آینده.':'The speed and strength of price movement, not a certain forecast.'],['Multi-timeframe',locale==='fa'?'بررسی روند کلی در تایم‌فریم بالاتر و جزئیات در تایم‌فریم پایین‌تر.':'Use higher timeframes for context and lower ones for detail.']]},
    {title:t.volume,icon:'▥',items:[['Volume confirmation',locale==='fa'?'افزایش حجم می‌تواند میزان مشارکت را نشان دهد؛ به‌تنهایی جهت را تضمین نمی‌کند.':'Higher volume can indicate participation, but does not guarantee direction.'],['Volume spike',locale==='fa'?'افزایش غیرعادی حجم که باید در ارتباط با محل قیمت تفسیر شود.':'An unusually high volume reading interpreted alongside price location.'],['Price-volume divergence',locale==='fa'?'ناهماهنگی حرکت قیمت و حجم که ممکن است هشدار کاهش مشارکت باشد.':'A mismatch between price movement and volume that may suggest fading participation.']]},
    {title:t.indicators,icon:'⌁',items:[['SMA / EMA',locale==='fa'?'میانگین قیمت؛ EMA به داده‌های جدیدتر وزن بیشتری می‌دهد.':'Moving averages; EMA weights recent data more heavily.'],['RSI',locale==='fa'?'مومنتوم را در مقیاس ۰ تا ۱۰۰ می‌سنجد؛ سطوح ۷۰ و ۳۰ قانون قطعی نیستند.':'Measures momentum from 0 to 100; 70/30 are not hard rules.'],['MACD',locale==='fa'?'رابطه دو میانگین نمایی و خط سیگنال را بررسی می‌کند.':'Compares two exponential averages and a signal line.'],['Bollinger Bands',locale==='fa'?'پهنای باندها نوسان را منعکس می‌کند؛ لمس باند به معنی برگشت قطعی نیست.':'Band width reflects volatility; touching a band is not an automatic reversal.'],['Stochastic RSI',locale==='fa'?'جایگاه RSI را نسبت به دامنه اخیر خودش نشان می‌دهد و حساس است.':'Shows RSI relative to its recent range and can be sensitive.'],['ATR',locale==='fa'?'میانگین دامنه واقعی را برای سنجش نوسان می‌سنجد، نه جهت قیمت.':'Measures average true range to estimate volatility, not direction.']]},
  ];
  return <><PageHeading eyebrow="TECHNICAL ANALYSIS" title={t.technical} desc={t.technicalDesc}/><div className="grid grid-2">{sections.map(s=><div className="card" key={s.title}><CardHeader title={s.title} right={<span className="feature-icon">{s.icon}</span>}/>{s.items.map(([term,desc])=><div className="metric-line" style={{display:'block'}} key={term}><strong style={{display:'block',marginBottom:3}}>{term}</strong><span>{desc}</span></div>)}</div>)}</div><div className="callout warning" style={{marginTop:14}}>{locale==='fa'?'اندیکاتورها از داده‌های گذشته محاسبه می‌شوند و ممکن است با تأخیر واکنش نشان دهند. استفاده هم‌زمان از چند اندیکاتور مشابه، لزوماً اطلاعات مستقل بیشتری ایجاد نمی‌کند.':'Indicators are derived from past data and may lag. Combining multiple similar indicators does not necessarily add independent information.'}</div></>;
}

function TradingBasics({ t, locale }) {
  const concepts = [
    [t.spot,locale==='fa'?'خرید یا فروش دارایی بدون استفاده از ساختار قرارداد اهرمی.':'Buying or selling an asset without a leveraged contract structure.'],
    [t.futures,locale==='fa'?'قراردادی که ارزش آن از دارایی پایه مشتق می‌شود؛ می‌تواند اهرمی و پرریسک باشد.':'A contract deriving value from an underlying asset; it can involve leverage and substantial risk.'],
    [t.marketOrder,locale==='fa'?'سفارش برای اجرا با بهترین قیمت‌های در دسترس؛ قیمت نهایی تضمین‌شده نیست.':'An order to execute against available prices; the final price is not guaranteed.'],
    [t.limitOrder,locale==='fa'?'سفارشی با قیمت تعیین‌شده یا بهتر؛ ممکن است اصلاً اجرا نشود.':'An order at a specified price or better; it may never fill.'],
    [t.stopOrder,locale==='fa'?'با رسیدن قیمت محرک فعال می‌شود؛ نحوه اجرا به نوع سفارش بستگی دارد.':'Activates when a trigger price is reached; execution depends on order type.'],
    [t.leverage,locale==='fa'?'اهرم اندازه موقعیت را نسبت به وجه تضمین افزایش می‌دهد و زیان را هم تشدید می‌کند.':'Leverage increases exposure relative to margin and amplifies losses as well as gains.'],
    [t.margin,locale==='fa'?'سرمایه‌ای که برای پشتیبانی از موقعیت کنار گذاشته می‌شود.':'Capital set aside to support an open position.'],
    [t.liquidation,locale==='fa'?'در صورت ناکافی‌شدن وجه تضمین، موقعیت ممکن است طبق قوانین پلتفرم بسته شود.':'If margin becomes insufficient, the platform may forcibly close the position.'],
    [t.fees,locale==='fa'?'کارمزد می‌تواند هنگام ورود و خروج جداگانه محاسبه شود.':'Fees may be charged separately when opening and closing a position.'],
    [t.slippage,locale==='fa'?'اختلاف قیمت مورد انتظار و قیمت اجرا؛ در بازار پرنوسان بیشتر می‌شود.':'The difference between expected and executed price; it can widen in volatile markets.'],
    [t.stopLoss,locale==='fa'?'سطح از پیش تعیین‌شده برای کنترل زیان؛ اجرای دقیق آن در بازار واقعی تضمین نیست.':'A predefined level for loss control; exact execution is not guaranteed in live markets.'],
    [t.takeProfit,locale==='fa'?'سطح هدف برای خروج؛ رسیدن قیمت و اجرای سفارش به شرایط بازار بستگی دارد.':'A target exit level; reaching and filling it depend on market conditions.'],
  ];
  return <><PageHeading eyebrow="TRADING FOUNDATIONS" title={t.tradingBasics} desc={t.tradingBasicsDesc}/><div className="grid grid-3">{concepts.map(([title,desc],i)=><div className="card feature-card" key={title}><div className="feature-icon">{['◉','⌁','↗','⌖','◷','×','▣','!','%','≈','↓','↑'][i]}</div><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div><div className="card" style={{marginTop:14}}><CardHeader title={locale==='fa'?'مثال ساده سود و زیان':'A simple PnL example'} subtitle={locale==='fa'?'مثال آموزشی بدون کارمزد و لغزش':'Educational example excluding fees and slippage'}/><div className="grid grid-3"><div><div className="tiny muted">{locale==='fa'?'قیمت ورود':'Entry'}</div><div className="stat-value">100</div></div><div><div className="tiny muted">{locale==='fa'?'قیمت خروج':'Exit'}</div><div className="stat-value">105</div></div><div><div className="tiny muted">{locale==='fa'?'تغییر قیمت':'Price change'}</div><div className="stat-value positive">+5%</div></div></div><div className="callout" style={{marginTop:12}}>{locale==='fa'?'اگر ۲ واحد دارایی در قیمت ۱۰۰ خریداری و در قیمت ۱۰۵ فروخته شود، سود ناخالص برابر ۱۰ واحد خواهد بود (۲ × ۵). کارمزد، لغزش و سایر هزینه‌ها سود خالص را کاهش می‌دهند.':'Buying 2 units at 100 and selling at 105 creates 10 units of gross profit (2 × 5). Fees, slippage and other costs reduce net profit.'}</div></div></>;
}

function RiskCalculator({ t, locale }) {
  const [balance,setBalance]=useState('10000'),[riskPct,setRiskPct]=useState('1'),[entry,setEntry]=useState('64000'),[stop,setStop]=useState('62800'),[target,setTarget]=useState('66400'),[leverage,setLeverage]=useState('3');
  const result=calculateRisk({balance,riskPercent:riskPct,entry,stop,target,leverage});
  const long=Number(entry)>Number(stop);
  return <><PageHeading eyebrow="RISK MANAGEMENT" title={t.riskTitle} desc={t.riskDesc}/><div className="grid grid-2"><div className="card"><CardHeader title={locale==='fa'?'ورودی‌های محاسبه':'Calculation inputs'}/><div className="field-grid"><Field label={t.accountBalance} value={balance} onChange={setBalance}/><Field label={t.riskPercent} value={riskPct} onChange={setRiskPct} suffix="%"/><Field label={t.entryPrice} value={entry} onChange={setEntry}/><Field label={t.stopPrice} value={stop} onChange={setStop}/><Field label={t.targetPrice} value={target} onChange={setTarget}/><Field label={t.leverage} value={leverage} onChange={setLeverage} suffix="x"/></div><div className="callout" style={{marginTop:13}}>{locale==='fa'?'جهت معامله از جایگاه حد ضرر نسبت به ورود به‌صورت ساده تعیین می‌شود: حد ضرر پایین‌تر یعنی Long و بالاتر یعنی Short.':'Trade direction is inferred from the stop: below entry means Long; above entry means Short.'}</div></div>
    <div className="card"><CardHeader title={locale==='fa'?'خروجی محاسبه':'Calculation results'} right={<span className="pill green">{result.valid?'Calculated':'Check inputs'}</span>}/>{result.valid?<><div className="grid grid-2"><StatCard icon="$" label={t.maxLoss} value={formatMoney(result.riskCash,locale)} tone="negative"/><StatCard icon="◈" label={locale==='fa'?'تعداد واحد':'Quantity'} value={formatNumber(result.quantity,locale,6)}/><StatCard icon="▣" label={t.positionNotional} value={formatMoney(result.notional,locale)}/><StatCard icon="▤" label={t.requiredMargin} value={formatMoney(result.margin,locale)}/></div><div className="divider"/><div className="metric-line"><span>{t.possibleProfit}</span><strong className="positive">{result.reward===null?'—':formatMoney(result.reward,locale)}</strong></div><div className="metric-line"><span>{t.riskReward}</span><strong>{result.rr===null?'—':`1 : ${formatNumber(result.rr,locale,2)}`}</strong></div><div className="metric-line"><span>{locale==='fa'?'فاصله حد ضرر':'Stop distance'}</span><strong>{formatNumber(result.stopDistancePct,locale,3)}%</strong></div><div className="callout success" style={{marginTop:12}}>{locale==='fa'?`برای محدودکردن زیان نظری به ${formatMoney(result.riskCash,locale)}، اندازه موقعیت حدود ${formatNumber(result.quantity,locale,6)} واحد است. این محاسبه کارمزد، لغزش، گپ قیمت و قواعد مارجین صرافی را لحاظ نمی‌کند.`:`To cap theoretical loss at ${formatMoney(result.riskCash,locale)}, position size is about ${formatNumber(result.quantity,locale,6)} units. Fees, slippage, gaps and exchange margin rules are excluded.`}</div></>:<div className="empty-state"><div className="empty-icon">!</div>{locale==='fa'?'مقادیر را بررسی کنید. ورود و حد ضرر باید متفاوت باشند و ریسک بین ۰ تا ۱۰۰ درصد باشد.':'Check inputs. Entry and stop must differ, and risk must be between 0 and 100%.'}</div>}</div></div><div className="callout warning" style={{marginTop:14}}>{t.disclaimer}</div></>;
}

function Simulator({ t, locale, positions, history, balance, prices, feeRate, setFeeRate, openTrade, closeTrade, changePrice, resetSim }) {
  const [symbol,setSymbol]=useState(assets[0].symbol),[side,setSide]=useState('long'),[margin,setMargin]=useState('250'),[leverage,setLeverage]=useState('2'),[sl,setSl]=useState(''),[tp,setTp]=useState(''),[marketPriceInput,setMarketPriceInput]=useState('');
  const price=prices[symbol] || assets.find(a=>a.symbol===symbol).price;
  useEffect(()=>setMarketPriceInput(String(price)),[symbol,price]);
  const qty=Number(margin)>0&&Number(leverage)>0&&price>0?Number(margin)*Number(leverage)/price:0;
  const entryFee=qty*price*feeRate;
  const livePnl=positions.reduce((sum,p)=>sum+calculatePositionPnl(p,prices[p.symbol]||p.entry,p.feeRate??feeRate).net,0);
  const equity=balance+positions.reduce((sum,p)=>sum+p.margin,0)+livePnl;
  const handleOpen=()=>openTrade({symbol,side,margin:Number(margin),leverage:Number(leverage),entry:price,stopLoss:sl===''?null:Number(sl),takeProfit:tp===''?null:Number(tp),feeRate});
  const stats=useMemo(()=>{
    const winners=history.filter(h=>h.netPnl>0),losers=history.filter(h=>h.netPnl<0);
    const grossWin=winners.reduce((s,h)=>s+h.netPnl,0);
    const grossLoss=Math.abs(losers.reduce((s,h)=>s+h.netPnl,0));
    const net=history.reduce((s,h)=>s+h.netPnl,0);
    const curve=[0];history.slice().reverse().forEach(h=>curve.push(curve[curve.length-1]+h.netPnl));
    return {wins:winners.length,losses:losers.length,rate:history.length?Math.round(winners.length/history.length*100):0,pf:grossLoss?grossWin/grossLoss:(grossWin?Infinity:0),net,avgWin:winners.length?grossWin/winners.length:0,avgLoss:losers.length?grossLoss/losers.length:0,best:winners.length?Math.max(...winners.map(h=>h.netPnl)):0,worst:losers.length?Math.min(...losers.map(h=>h.netPnl)):0,curve};
  },[history]);
  const curveMin=Math.min(0,...stats.curve),curveMax=Math.max(0,...stats.curve),curveRange=Math.max(curveMax-curveMin,1);
  const curvePoints=stats.curve.map((v,i)=>`${12+(i/Math.max(1,stats.curve.length-1))*476},${112-((v-curveMin)/curveRange)*94}`).join(' ');
  const dateLabel=(value)=>value?new Date(value).toLocaleString(locale==='fa'?'fa-IR':'en-US',{dateStyle:'short',timeStyle:'short'}):'—';
  return <><PageHeading eyebrow="PAPER TRADING" title={t.paperTrading} desc={t.paperTradingDesc} right={<span className="pill amber">{t.sample} · USDT</span>}/>
    <div className="grid grid-4"><StatCard icon="$" label={t.availableBalance} value={formatMoney(balance,locale)}/><StatCard icon="◈" label={t.equity} value={formatMoney(equity,locale)} tone={equity>=INITIAL_BALANCE?'positive':'negative'}/><StatCard icon="▣" label={t.openPositions} value={positions.length}/><StatCard icon="↗" label={t.realizedPnl} value={formatMoney(stats.net,locale)} tone={stats.net>=0?'positive':'negative'}/></div>
    <div style={{height:14}}/><div className="card"><CardHeader title={locale==='fa'?'عملکرد معاملات بسته‌شده':'Closed-trade performance'} subtitle={locale==='fa'?'آمار بر اساس تاریخچه همین مرورگر محاسبه می‌شود.':'Metrics are calculated from this browser’s closed-trade history.'}/><div className="grid grid-4"><StatCard icon="✓" label={locale==='fa'?'معاملات برنده':'Winning trades'} value={stats.wins} tone="positive"/><StatCard icon="×" label={locale==='fa'?'معاملات بازنده':'Losing trades'} value={stats.losses} tone="negative"/><StatCard icon="%" label={locale==='fa'?'نرخ برد':'Win rate'} value={`${stats.rate}%`}/><StatCard icon="∑" label={locale==='fa'?'ضریب سود':'Profit factor'} value={stats.pf===Infinity?'∞':stats.pf.toFixed(2)}/></div><div className="grid grid-4" style={{marginTop:10}}><StatCard icon="＋" label={locale==='fa'?'میانگین برد':'Average win'} value={formatMoney(stats.avgWin,locale)} tone="positive"/><StatCard icon="－" label={locale==='fa'?'میانگین باخت':'Average loss'} value={formatMoney(stats.avgLoss,locale)} tone="negative"/><StatCard icon="★" label={locale==='fa'?'بهترین معامله':'Largest win'} value={formatMoney(stats.best,locale)} tone="positive"/><StatCard icon="!" label={locale==='fa'?'بدترین معامله':'Largest loss'} value={formatMoney(stats.worst,locale)} tone="negative"/></div><div className="divider"/><div className="lesson-top"><strong className="section-title">{locale==='fa'?'منحنی سرمایه تحقق‌یافته':'Realized equity curve'}</strong><span className={`pill ${stats.net>=0?'green':'red'}`}>{stats.net>=0?'+':''}{formatMoney(stats.net,locale)}</span></div>{history.length>0?<svg viewBox="0 0 500 125" style={{width:'100%',height:'auto',marginTop:8}} role="img" aria-label="Realized PnL curve"><line x1="12" x2="488" y1={112-((0-curveMin)/curveRange)*94} y2={112-((0-curveMin)/curveRange)*94} stroke="var(--border)" strokeDasharray="4 4"/><polyline points={curvePoints} fill="none" stroke={stats.net>=0?'var(--green)':'var(--red)'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>:<div className="empty-state">{locale==='fa'?'پس از بستن معاملات، منحنی عملکرد نمایش داده می‌شود.':'Close trades to populate the performance curve.'}</div>}</div>
    <div style={{height:14}}/><div className="grid grid-2">
      <div className="card"><CardHeader title={locale==='fa'?'ثبت معامله آزمایشی':'Open a paper trade'} subtitle={locale==='fa'?'پیش از ثبت، اندازه موقعیت و کارمزد را مرور کنید.':'Review position size and fees before submitting.'}/>
        <div className="field-grid"><label className="field-group"><span className="input-label">{t.pair}</span><select className="field" value={symbol} onChange={e=>setSymbol(e.target.value)}>{assets.map(a=><option key={a.symbol}>{a.symbol}</option>)}</select></label><label className="field-group"><span className="input-label">{t.positionSide}</span><select className="field" value={side} onChange={e=>setSide(e.target.value)}><option value="long">{t.long}</option><option value="short">{t.short}</option></select></label><Field label={t.investment} value={margin} onChange={setMargin} min="1"/><Field label={t.leverage} value={leverage} onChange={setLeverage} min="1"/><Field label={t.stopLoss} value={sl} onChange={setSl} placeholder={locale==='fa'?'اختیاری':'Optional'}/><Field label={t.takeProfit} value={tp} onChange={setTp} placeholder={locale==='fa'?'اختیاری':'Optional'}/></div>
        <div className="divider"/><div className="metric-line"><span>{t.markPrice}</span><strong>{formatMoney(price,locale)}</strong></div><div className="metric-line"><span>{locale==='fa'?'اندازه موقعیت تخمینی':'Estimated position size'}</span><strong>{formatNumber(qty,locale,6)} {symbol.split('/')[0]}</strong></div><div className="metric-line"><span>{locale==='fa'?'ارزش اسمی':'Notional value'}</span><strong>{formatMoney(qty*price,locale)}</strong></div><div className="metric-line"><span>{locale==='fa'?'کارمزد ورود تخمینی':'Estimated entry fee'}</span><strong>{formatMoney(entryFee,locale)}</strong></div>
        <div className="field-grid" style={{marginTop:12}}><Field label={t.feeRate} value={(feeRate*100).toString()} onChange={v=>setFeeRate(Math.max(0,Math.min(0.05,(Number(v)||0)/100)))} suffix="%"/><div className="field-group"><span className="input-label">{locale==='fa'?'قیمت بازار فعلی':'Market simulation price'}</span><input className="field" type="number" value={marketPriceInput} onChange={e=>setMarketPriceInput(e.target.value)}/><button className="btn sm" style={{marginTop:5}} onClick={()=>changePrice(symbol,Number(marketPriceInput))}>{locale==='fa'?'اعمال قیمت':'Apply price'}</button></div></div>
        <button className="btn primary block" style={{marginTop:14}} onClick={handleOpen}>{t.execute}</button>
      </div>
      <div className="card"><CardHeader title={t.openPositions} subtitle={t.simulatorHint} right={<button className="btn sm ghost" onClick={resetSim}>{locale==='fa'?'بازنشانی حساب':'Reset account'}</button>}/>
        {positions.length?positions.map(p=>{const mark=prices[p.symbol]||p.entry;const pnl=calculatePositionPnl(p,mark,p.feeRate??feeRate);return <div className="position-card" key={p.id}><div><div className="position-symbol">{p.symbol} <span className={`pill ${p.side==='long'?'green':'red'}`}>{p.side==='long'?t.long:t.short}</span></div><div className="position-meta">{t.entry}: {formatMoney(p.entry,locale)} · {t.current}: {formatMoney(mark,locale)}</div><div className="position-meta">{formatNumber(p.quantity,locale,5)} · {p.leverage}x · {t.margin}: {formatMoney(p.margin,locale)}</div><div className="position-meta">{t.stopLoss}: {p.stopLoss?formatMoney(p.stopLoss,locale):'—'} · {t.takeProfit}: {p.takeProfit?formatMoney(p.takeProfit,locale):'—'}</div></div><div style={{textAlign:'end'}}><div className={`stat-value ${pnl.netAfterAllFees>=0?'positive':'negative'}`} style={{fontSize:15,margin:0}}>{pnl.netAfterAllFees>=0?'+':''}{formatMoney(pnl.netAfterAllFees,locale)}</div><div className="tiny muted">{pnl.returnPct.toFixed(2)}%</div><button className="btn danger sm" style={{marginTop:5}} onClick={()=>closeTrade(p.id,mark)}>{t.closePosition}</button></div></div>}) : <div className="empty-state"><div className="empty-icon">◈</div>{t.noPositions}</div>}
        <div className="divider"/><div className="grid grid-2"><div><div className="tiny muted">{locale==='fa'?'نرخ برد':'Win rate'}</div><div className="stat-value" style={{fontSize:19}}>{stats.rate}%</div></div><div><div className="tiny muted">{locale==='fa'?'ضریب سود':'Profit factor'}</div><div className="stat-value" style={{fontSize:19}}>{stats.pf===Infinity?'∞':stats.pf.toFixed(2)}</div></div></div>
      </div>
    </div>
    <div style={{height:14}}/><div className="card"><CardHeader title={t.history} subtitle={`${history.length} ${t.total}`}/>{history.length?<div className="table-wrap"><table><thead><tr><th>ID</th><th>{t.pair}</th><th>{t.positionSide}</th><th>{locale==='fa'?'زمان ورود':'Entry time'}</th><th>{locale==='fa'?'زمان خروج':'Exit time'}</th><th>{t.entry}</th><th>{t.current}</th><th>{t.margin}</th><th>{t.size}</th><th>{locale==='fa'?'کارمزد':'Fees'}</th><th>{t.pnl}</th><th>{t.status}</th></tr></thead><tbody>{history.map(h=><tr key={h.id}><td>#{String(h.id).slice(-5)}</td><td>{h.symbol}</td><td><span className={`pill ${h.side==='long'?'green':'red'}`}>{h.side}</span></td><td>{dateLabel(h.openedAt)}</td><td>{dateLabel(h.closedAt)}</td><td>{formatMoney(h.entry,locale)}</td><td>{formatMoney(h.exit,locale)}</td><td>{formatMoney(h.margin,locale)}</td><td>{formatNumber(h.quantity,locale,5)}</td><td>{formatMoney(h.entryFee+h.exitFee,locale)}</td><td className={h.netPnl>=0?'positive':'negative'}>{h.netPnl>=0?'+':''}{formatMoney(h.netPnl,locale)}</td><td><span className="pill">{h.auto?(locale==='fa'?'خروج خودکار':'Auto exit'):(locale==='fa'?'بسته‌شده':'Closed')}</span></td></tr>)}</tbody></table></div>:<div className="empty-state">{t.noHistory}</div>}</div>
    <div className="callout warning" style={{marginTop:14}}>{locale==='fa'?'مدل ساده‌شده آموزشی: اندازه موقعیت = وجه تضمین × اهرم ÷ قیمت ورود. کارمزد ورود هنگام بازکردن از موجودی آزاد کم و وجه تضمین هنگام بستن آزاد می‌شود. برآورد لیکوییدشدن، فاندینگ و قواعد دقیق صرافی در این نسخه شبیه‌سازی نشده‌اند.':'Simplified educational model: position size = margin × leverage ÷ entry price. Entry fee is deducted when opening; margin is released when closing. Liquidation price, funding and exchange-specific rules are not modeled in this version.'}</div>
  </>;
}

function Strategies({ t, locale, onTab }) {
  const examples = [
    ['Support & Resistance', 'معامله در حمایت و مقاومت', 'Identify a reaction zone, wait for evidence of rejection, define invalidation beyond the zone and size the position from the stop distance.', 'ناحیه واکنش را مشخص کنید، منتظر نشانه رد قیمت بمانید، نقطه بی‌اعتباری را پشت ناحیه تعیین کنید و اندازه موقعیت را با فاصله حد ضرر بسنجید.'],
    ['Trend Following', 'همراهی با روند', 'Define trend structure on a higher timeframe, wait for a pullback and avoid entries when price is extended far from the trend area.', 'ساختار روند را در تایم‌فریم بالاتر مشخص کنید، منتظر اصلاح بمانید و زمانی که قیمت بیش از حد از ناحیه روند فاصله گرفته وارد نشوید.'],
    ['Breakout & Retest', 'شکست و آزمون مجدد', 'Observe whether price closes beyond a level, then watch the retest. A breakout can fail, so define a clear invalidation point.', 'بررسی کنید قیمت بالای سطح بسته می‌شود یا نه؛ سپس آزمون مجدد را زیر نظر بگیرید. شکست می‌تواند ناموفق باشد، پس نقطه بی‌اعتباری روشن تعیین کنید.'],
    ['Moving Average Context', 'استفاده از میانگین متحرک', 'Use moving averages as context for trend and dynamic areas, not as a standalone buy/sell trigger.', 'از میانگین‌ها برای درک روند و ناحیه پویا استفاده کنید، نه به‌عنوان ماشه مستقل خریدوفروش.'],
    ['RSI Context', 'بررسی RSI', 'Compare RSI with price structure and momentum. Overbought or oversold readings can persist during strong trends.', 'RSI را در کنار ساختار قیمت و مومنتوم ببینید. وضعیت اشباع می‌تواند در روند قدرتمند مدت زیادی ادامه داشته باشد.'],
    ['Candlestick Confirmation', 'تأیید با کندل', 'Study a candle pattern at a meaningful level and wait for follow-through. A pattern in the middle of nowhere may have little value.', 'الگوی کندلی را در سطح معنادار بررسی کنید و منتظر تأیید بمانید. الگویی که در میانه هیچ محدوده مهمی تشکیل شود ممکن است ارزش کمی داشته باشد.'],
  ];
  return <><PageHeading eyebrow="STRATEGY WORKSHOP" title={t.strategyTitle} desc={t.strategiesDesc}/><div className="grid grid-2">{examples.map((s,i)=><div className="card" key={s[0]}><div className="lesson-top"><span className="pill blue">{locale==='fa'?`چارچوب ${i+1}`:`Framework ${i+1}`}</span><span className="feature-icon">{['⌖','↗','⌁','∿','◉','◐'][i]}</span></div><h3 style={{fontSize:14,margin:'12px 0 6px'}}>{locale==='fa'?s[1]:s[0]}</h3><p className="muted small" style={{margin:'0 0 13px'}}>{locale==='fa'?s[3]:s[2]}</p><div className="metric-line"><span>{locale==='fa'?'شرایط بازار':'Market condition'}</span><strong>{locale==='fa'?'زمینه‌محور':'Context-dependent'}</strong></div><div className="metric-line"><span>{locale==='fa'?'مدیریت ریسک':'Risk management'}</span><strong>{locale==='fa'?'حد ضرر و اندازه موقعیت':'Stop & position size'}</strong></div><button className="btn sm" style={{marginTop:12}} onClick={()=>onTab('simulator')}>{locale==='fa'?'تمرین در شبیه‌ساز':'Practice in simulator'} ↗</button></div>)}</div><div className="callout warning" style={{marginTop:14}}>{t.disclaimer}</div></>;
}

function Quiz({ t, locale, onScore }) {
  const [index,setIndex]=useState(0),[answer,setAnswer]=useState(null),[answers,setAnswers]=useState([]),[finished,setFinished]=useState(false);
  const q=quizQuestions[index];
  const options=locale==='fa'?q.options:q.enOptions;
  const explain=locale==='fa'?q.explain:q.enExplain;
  const finish=()=>{const all=[...answers,{correct:answer===q.a}];const score=Math.round(all.filter(a=>a.correct).length/all.length*100);onScore(score);setAnswers(all);setFinished(true);};
  const next=()=>{const all=[...answers,{correct:answer===q.a}];setAnswers(all);if(index===quizQuestions.length-1){const score=Math.round(all.filter(a=>a.correct).length/all.length*100);onScore(score);setFinished(true);}else{setIndex(v=>v+1);setAnswer(null);}};
  const reset=()=>{setIndex(0);setAnswer(null);setAnswers([]);setFinished(false);};
  if(finished){const score=Math.round(answers.filter(a=>a.correct).length/answers.length*100);return <><PageHeading eyebrow="KNOWLEDGE CHECK" title={t.quizTitle} desc={t.quizDesc}/><div className="card" style={{maxWidth:650,margin:'auto',textAlign:'center',padding:30}}><div className="empty-icon" style={{width:65,height:65,fontSize:25}}>✓</div><div className="eyebrow">CANDLELAB QUIZ</div><div className="stat-value" style={{fontSize:45,textAlign:'center'}}>{score}%</div><h2 className="section-title">{t.yourScore}</h2><p className="muted small">{answers.filter(a=>a.correct).length} / {quizQuestions.length} {locale==='fa'?'پاسخ صحیح':'correct answers'}</p><button className="btn primary" onClick={reset}>{t.tryAgain}</button></div></>}
  return <><PageHeading eyebrow="KNOWLEDGE CHECK" title={t.quizTitle} desc={t.quizDesc}/><div className="card" style={{maxWidth:720,margin:'auto'}}><div className="lesson-top"><span className="pill blue">{t.question} {index+1} / {quizQuestions.length}</span><span className="tiny muted">{locale==='fa'?'آموزش تعاملی':'Interactive learning'}</span></div><div className="quiz-progress" style={{margin:'12px 0 22px'}}>{quizQuestions.map((_,i)=><span key={i} className={i<=index?'done':''}/>)}</div><h2 style={{fontSize:17,lineHeight:1.8}}>{locale==='fa'?q.q:q.en}</h2>{options.map((o,i)=><button key={i} className={`quiz-option ${answer===i?'selected':''} ${answer!==null&&i===q.a?'correct':''} ${answer===i&&answer!==q.a?'wrong':''}`} onClick={()=>answer===null&&setAnswer(i)}>{String.fromCharCode(65+i)}. {o}</button>)}{answer!==null&&<><div className={`callout ${answer===q.a?'success':'warning'}`} style={{marginTop:13}}><strong>{answer===q.a?(locale==='fa'?'آفرین، پاسخ درست است.':'Correct!'):(locale==='fa'?'این پاسخ درست نیست.':'Not quite.')}</strong><div>{explain}</div></div><button className="btn primary block" style={{marginTop:13}} onClick={next}>{index===quizQuestions.length-1?t.finishQuiz:t.nextQuestion} →</button></>}</div></>;
}

const GLOSSARY_EN = {
  'OHLC':'The four prices describing a candle period: open, high, low and close.',
  'Bullish':'Describes upward price movement or a market condition showing buying pressure.',
  'Bearish':'Describes downward price movement or a market condition showing selling pressure.',
  'Support':'A price area where demand has previously slowed or stopped a decline.',
  'Resistance':'A price area where supply has previously slowed or stopped an advance.',
  'Volume':'The amount of an asset traded during a defined period.',
  'Spread':'The difference between the best available bid and ask prices.',
  'Slippage':'The difference between an expected price and the actual execution price.',
  'Leverage':'Exposure larger than posted margin; it magnifies both gains and losses.',
  'Margin':'Funds reserved to support an open leveraged position.',
  'Liquidation':'A forced position closure when available margin no longer meets platform requirements.',
  'Stop Loss':'A predefined level intended to limit the loss of a position.',
  'Take Profit':'A predefined level intended to close a position after a target is reached.',
  'PnL':'The profit or loss resulting from a position, realized or unrealized.',
  'Risk-to-Reward':'A comparison of potential reward with the amount at risk in a trade.',
  'RSI':'A momentum indicator that measures recent price changes on a scale from 0 to 100.',
  'EMA':'A moving average that gives greater weight to recent price observations.',
  'SMA':'The arithmetic average of prices over a selected number of periods.',
  'MACD':'An indicator comparing moving averages to help assess momentum and trend changes.',
  'Breakout':'Price moving beyond a defined level or zone; breakouts can fail.',
  'Retest':'A return to test a price level that was recently crossed or broken.',
  'Drawdown':'A decline in account value measured from a previous peak to a later trough.'
};

function Glossary({ t, locale }) {
  const [query,setQuery]=useState('');
  const items=glossary.filter(([en,fa,desc])=>`${en} ${fa} ${desc}`.toLowerCase().includes(query.toLowerCase()));
  return <><PageHeading eyebrow="REFERENCE DESK" title={t.glossaryTitle} desc={t.glossaryDesc} right={<span className="pill blue">{glossary.length} {locale==='fa'?'اصطلاح':'terms'}</span>}/><div className="card"><div className="search-box" style={{maxWidth:'100%',marginBottom:12}}><span className="search-icon">⌕</span><input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></div>{items.map(([en,fa,desc])=><div className="glossary-row" key={en}><div><div className="glossary-term">{en}</div><div className="glossary-fa">{fa}</div></div><div className="glossary-definition">{locale==='fa'?desc:(GLOSSARY_EN[en]||desc)}</div></div>)}{!items.length&&<div className="empty-state">{t.noResults}</div>}</div></>;
}

function About({ t, locale }) {
  const principles=[["◉",t.educationFirst,t.educationFirstDesc],["◈",t.simulationOnly,t.simulationOnlyDesc],["⌑",t.privacy,t.privacyDesc]];
  return <><PageHeading eyebrow="ABOUT THE PROJECT" title={t.aboutTitle} desc={t.aboutDesc}/><div className="card hero-card"><div className="hero-copy"><div className="eyebrow">CANDLELAB · LEARN BY EXPLORING</div><h2 className="hero-title">{locale==='fa'?'از مشاهده نمودار تا تصمیم آگاهانه':'From chart observation to informed decisions'}</h2><p>{locale==='fa'?'CandleLab مفاهیم کندل، تحلیل تکنیکال و معامله‌گری را در یک محیط امن و تعاملی کنار هم قرار می‌دهد. تمام داده‌های بازار در این نسخه نمونه‌های آموزشی هستند.':'CandleLab brings candlesticks, technical analysis and trading mechanics into one safe, interactive environment. All market data in this version is synthetic educational sample data.'}</p></div><div className="hero-visual"><CandleIllustration open={100} high={120} low={89} close={93} labels={false}/></div></div><div style={{height:14}}/><div className="card"><CardHeader title={t.productPrinciples}/><div className="grid grid-3">{principles.map(([icon,title,desc])=><div className="feature-card" key={title}><div className="feature-icon">{icon}</div><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div></div><div className="card" style={{marginTop:14}}><CardHeader title={locale==='fa'?'فناوری و معماری':'Technology & architecture'}/><div className="grid grid-3">{[['Next.js','Static export'],['React','JavaScript'],['Tailwind-ready','Custom CSS design'],['LocalStorage','Local persistence'],['SVG charts','Synthetic sample data'],['No exchange API','Paper trading only']].map(([a,b])=><div className="metric-line" key={a}><strong>{a}</strong><span>{b}</span></div>)}</div></div></>;
}

export default function Home() {
  const [locale,setLocale]=useState('fa');
  const [theme,setTheme]=useState('dark');
  const [tab,setTab]=useState('dashboard');
  const [mobileOpen,setMobileOpen]=useState(false);
  const [ready,setReady]=useState(false);
  const [completedIds,setCompletedIds]=useState([]);
  const [quizScores,setQuizScores]=useState([]);
  const quizAverage=quizScores.length?Math.round(quizScores.reduce((sum,score)=>sum+score,0)/quizScores.length):0;
  const [balance,setBalance]=useState(INITIAL_BALANCE);
  const [positions,setPositions]=useState([]);
  const [history,setHistory]=useState([]);
  const [prices,setPrices]=useState(Object.fromEntries(assets.map(a=>[a.symbol,a.price])));
  const [feeRate,setFeeRate]=useState(DEFAULT_FEE);
  const t=COPY[locale];
  const isFa=locale==='fa';
  useEffect(()=>{
    const pref=safeLoad('candlelab-prefs',{locale:'fa',theme:'dark'});
    setLocale(pref.locale==='en'?'en':'fa');setTheme(pref.theme==='light'?'light':'dark');
    const savedProgress=safeLoad('candlelab-progress',[]);
    const validLessonIds=new Set(lessons.map(lesson=>lesson.id));
    setCompletedIds(Array.isArray(savedProgress)?[...new Set(savedProgress.filter(id=>validLessonIds.has(id)))]:[]);
    const savedScores=safeLoad('candlelab-quiz-scores',null);
    if(Array.isArray(savedScores))setQuizScores(savedScores.filter(score=>Number.isFinite(score)&&score>=0&&score<=100));
    else {const legacyScore=safeLoad('candlelab-quiz-average',0);setQuizScores(Number.isFinite(legacyScore)&&legacyScore>0?[Math.min(100,legacyScore)]:[]);}
    const sim=safeLoad('candlelab-simulator',null);
    if(sim&&typeof sim==='object'){
      const defaults=Object.fromEntries(assets.map(a=>[a.symbol,a.price]));
      const allowedSymbols=new Set(assets.map(a=>a.symbol));
      const validNumber=(value,min=0)=>typeof value==='number'&&Number.isFinite(value)&&value>=min;
      const fee=validNumber(sim.feeRate)?Math.min(0.05,sim.feeRate):DEFAULT_FEE;
      const restoredPositions=Array.isArray(sim.positions)?sim.positions.filter(p=>p&&typeof p==='object'&&allowedSymbols.has(p.symbol)&&['long','short'].includes(p.side)&&validNumber(p.margin,0.000001)&&validNumber(p.leverage,1)&&p.leverage<=100&&validNumber(p.entry,0.000001)&&validNumber(p.quantity,0.00000001)&&validNumber(p.entryFee)&&typeof p.id!=='undefined'&&typeof p.openedAt==='string'&&Number.isFinite(Date.parse(p.openedAt))).map(p=>({...p,feeRate:validNumber(p.feeRate)?Math.min(0.05,p.feeRate):fee,stopLoss:validNumber(p.stopLoss,0.000001)&&(p.side==='long'?p.stopLoss<p.entry:p.stopLoss>p.entry)?p.stopLoss:null,takeProfit:validNumber(p.takeProfit,0.000001)&&(p.side==='long'?p.takeProfit>p.entry:p.takeProfit<p.entry)?p.takeProfit:null})):[];
      const restoredHistory=Array.isArray(sim.history)?sim.history.filter(h=>h&&typeof h==='object'&&allowedSymbols.has(h.symbol)&&['long','short'].includes(h.side)&&validNumber(h.entry,0.000001)&&validNumber(h.exit,0.000001)&&validNumber(h.margin,0.000001)&&validNumber(h.quantity,0.00000001)&&Number.isFinite(h.netPnl)&&validNumber(h.entryFee)&&validNumber(h.exitFee)&&typeof h.openedAt==='string'&&Number.isFinite(Date.parse(h.openedAt))&&typeof h.closedAt==='string'&&Number.isFinite(Date.parse(h.closedAt))):[];
      const restoredPrices={...defaults};
      for(const asset of assets){if(validNumber(sim.prices?.[asset.symbol],0.000001))restoredPrices[asset.symbol]=sim.prices[asset.symbol];}
      setBalance(validNumber(sim.balance)?sim.balance:INITIAL_BALANCE);
      setPositions(restoredPositions);
      setHistory(restoredHistory);
      setPrices(restoredPrices);
      setFeeRate(fee);
    }
    setReady(true);
  },[]);
  useEffect(()=>{if(ready){safeSave('candlelab-prefs',{locale,theme});safeSave('candlelab-progress',completedIds);safeSave('candlelab-quiz-scores',quizScores);safeSave('candlelab-quiz-average',quizAverage);safeSave('candlelab-simulator',{balance,positions,history,prices,feeRate});document.documentElement.dataset.theme=theme;document.documentElement.lang=locale;document.documentElement.dir=locale==='fa'?'rtl':'ltr';}},[ready,locale,theme,completedIds,quizScores,quizAverage,balance,positions,history,prices,feeRate]);
  const tradeCount=history.length+positions.length;
  const learningProgress=completedIds.length/lessons.length;
  const setActiveTab=(key)=>{setTab(key);setMobileOpen(false);if(typeof window!=='undefined')window.scrollTo({top:0,behavior:'smooth'});};
  const toggleLesson=(id)=>setCompletedIds(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
  const setScore=(score)=>setQuizScores(prev=>[...prev,Math.max(0,Math.min(100,score))]);
  const openTrade=({symbol,side,margin,leverage,entry,stopLoss,takeProfit,feeRate:fee})=>{
    const quantity=margin*leverage/entry;const entryFee=quantity*entry*fee;
    const validStop=stopLoss==null||(Number.isFinite(stopLoss)&&stopLoss>0&&(side==='long'?stopLoss<entry:stopLoss>entry));
    const validTarget=takeProfit==null||(Number.isFinite(takeProfit)&&takeProfit>0&&(side==='long'?takeProfit>entry:takeProfit<entry));
    const valid=assets.some(a=>a.symbol===symbol)&&['long','short'].includes(side)&&Number.isFinite(quantity)&&quantity>0&&Number.isFinite(entryFee)&&Number.isFinite(margin)&&margin>0&&Number.isFinite(leverage)&&leverage>=1&&leverage<=100&&Number.isFinite(entry)&&entry>0&&Number.isFinite(fee)&&fee>=0&&fee<=0.05&&margin+entryFee<=balance&&validStop&&validTarget;
    if(!valid){window.alert(t.invalidTrade);return;}
    const p={id:Date.now()+Math.random(),symbol,side,margin,leverage,entry,quantity,stopLoss,takeProfit,entryFee,feeRate:fee,openedAt:new Date().toISOString()};
    setBalance(v=>v-margin-entryFee);setPositions(v=>[p,...v]);window.alert(t.tradeOpened);
  };
  const closeTrade=(id,exit,auto=false)=>{
    const p=positions.find(x=>x.id===id);if(!p)return;
    const pnl=calculatePositionPnl(p,exit,p.feeRate??feeRate);const exitFee=pnl.exitFee;
    setBalance(v=>v+p.margin+pnl.gross-exitFee);
    const h={...p,exit,exitFee,grossPnl:pnl.gross,netPnl:pnl.netAfterAllFees,closedAt:new Date().toISOString(),auto};
    setHistory(v=>[h,...v]);setPositions(v=>v.filter(x=>x.id!==id));
  };
  const changePrice=(symbol,newPrice)=>{
    if(!Number.isFinite(newPrice)||newPrice<=0)return;
    setPrices(prev=>({...prev,[symbol]:newPrice}));
    positions.filter(p=>p.symbol===symbol).forEach(p=>{
      const hitSL=p.stopLoss!==null&&(p.side==='long'?newPrice<=p.stopLoss:newPrice>=p.stopLoss);
      const hitTP=p.takeProfit!==null&&(p.side==='long'?newPrice>=p.takeProfit:newPrice<=p.takeProfit);
      if(hitSL||hitTP)closeTrade(p.id,newPrice,true);
    });
  };
  const resetSim=()=>{if(!window.confirm(t.resetConfirm))return;setBalance(INITIAL_BALANCE);setPositions([]);setHistory([]);setPrices(Object.fromEntries(assets.map(a=>[a.symbol,a.price])));setFeeRate(DEFAULT_FEE);};
  const resetAll=()=>{if(!window.confirm(t.resetConfirm))return;setCompletedIds([]);setQuizScores([]);setBalance(INITIAL_BALANCE);setPositions([]);setHistory([]);setPrices(Object.fromEntries(assets.map(a=>[a.symbol,a.price])));setFeeRate(DEFAULT_FEE);};
  const currentTitle=t[tab]||t.dashboard;
  const tabContent=()=>{
    switch(tab){
      case 'dashboard':return <Dashboard t={t} locale={locale} progress={learningProgress} quizAverage={quizAverage} tradeCount={tradeCount} balance={balance+positions.reduce((s,p)=>s+p.margin,0)} onTab={setActiveTab} completedIds={completedIds}/>;
      case 'learning':return <Learning t={t} locale={locale} completedIds={completedIds} toggleLesson={toggleLesson}/>;
      case 'basics':return <Basics t={t} locale={locale}/>;
      case 'patterns':return <PatternsPage t={t} locale={locale}/>;
      case 'chart':return <ChartLab t={t} locale={locale}/>;
      case 'analysis':return <Technical t={t} locale={locale}/>;
      case 'trading':return <TradingBasics t={t} locale={locale}/>;
      case 'simulator':return <Simulator t={t} locale={locale} positions={positions} history={history} balance={balance} prices={prices} feeRate={feeRate} setFeeRate={setFeeRate} openTrade={openTrade} closeTrade={closeTrade} changePrice={changePrice} resetSim={resetSim}/>;
      case 'risk':return <RiskCalculator t={t} locale={locale}/>;
      case 'strategies':return <Strategies t={t} locale={locale} onTab={setActiveTab}/>;
      case 'quizzes':return <Quiz t={t} locale={locale} onScore={setScore}/>;
      case 'glossary':return <Glossary t={t} locale={locale}/>;
      case 'about':return <About t={t} locale={locale}/>;
      default:return <Dashboard t={t} locale={locale} progress={learningProgress} quizAverage={quizAverage} tradeCount={tradeCount} balance={balance} onTab={setActiveTab} completedIds={completedIds}/>;
    }
  };
  return <div className="app-shell min-h-screen" data-theme={theme}>
    <div className={`mobile-nav-overlay ${mobileOpen?'show':''}`} onClick={()=>setMobileOpen(false)}/>
    <aside className={`sidebar ${mobileOpen?'open':''}`}>
      <div className="brand"><div className="brand-mark">C</div><div><div className="brand-name">CandleLab</div><span className="brand-sub">INTERACTIVE TRADING ACADEMY</span></div></div>
      {NAV_GROUPS.map(group=><div key={group.labelEn}><div className="side-label">{isFa?group.labelFa:group.labelEn}</div><nav className="nav-list">{group.items.map(([key,icon])=><button key={key} className={`nav-btn ${tab===key?'active':''}`} onClick={()=>setActiveTab(key)}><span className="nav-icon">{icon}</span><span>{t[key]}</span>{key==='simulator'&&<span className="pill" style={{marginInlineStart:'auto',padding:'2px 6px'}}>SIM</span>}</button>)}</nav></div>)}
      <div className="side-bottom"><div className="disclaimer-mini"><strong>ⓘ {isFa?'یادآوری آموزشی':'Learning reminder'}</strong>{t.disclaimer}</div><div className="tiny muted" style={{padding:'13px 8px 0',direction:'ltr'}}>CandleLab v1.0 · Static-first</div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div style={{display:'flex',alignItems:'center',gap:11}}><button className="top-btn mobile-menu" onClick={()=>setMobileOpen(true)}>☰</button><div className="mobile-brand">CandleLab</div><div className="breadcrumb"><span>{t.overview}</span> / <strong>{currentTitle}</strong></div></div><div className="top-actions"><button className="top-btn" title={t.theme} onClick={()=>setTheme(v=>v==='dark'?'light':'dark')}>{theme==='dark'?'☼':'☾'} <span className="small">{theme==='dark'?t.dark:t.light}</span></button><button className="top-btn" title={t.language} onClick={()=>setLocale(v=>v==='fa'?'en':'fa')}>{locale==='fa'?'EN':'فا'}</button><button className="top-btn" title={t.resetData} onClick={resetAll}>↺</button><button className="top-btn primary" onClick={()=>setActiveTab('simulator')}>{t.openSimulator} ↗</button></div></header>
      <div className="content">{tabContent()}<div className="footer-note">© 2026 CandleLab · {t.disclaimer}</div></div>
    </main>
    <nav className="mobile-bottom-nav">{[['dashboard','⌂'],['learning','▤'],['chart','⌁'],['simulator','◈'],['risk','⌖']].map(([key,icon])=><button className={tab===key?'active':''} key={key} onClick={()=>setActiveTab(key)}><b>{icon}</b><span>{t[key]}</span></button>)}</nav>
  </div>;
}
