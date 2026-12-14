import './globals.css';

export const metadata = {
  title: 'CandleLab — Interactive Trading Academy',
  description: 'A bilingual, interactive academy for candlestick reading, technical analysis and simulated trading.',
  applicationName: 'CandleLab',
  keywords: ['candlestick', 'trading education', 'paper trading', 'technical analysis', 'کریپتو'],
};

export default function RootLayout({ children }) {
  return <html lang="fa" dir="rtl" suppressHydrationWarning><body>{children}</body></html>;
}
