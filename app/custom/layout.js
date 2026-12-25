/* The custom side: AI, websites and software made to order, for people who did not come about paperwork. Its words are in content-custom.js. */
import { Geist, Instrument_Serif } from 'next/font/google';
import { Frame } from '@/components/custom/frame';
import { TRADES } from '@/content-custom';
import '@/custom.css';

const sans = Geist({ variable: '--font-geist', subsets: ['latin'] });
const serif = Instrument_Serif({ variable: '--font-serif', subsets: ['latin'], weight: '400', style: ['normal', 'italic'] });

export default function CustomLayout({ children }) {
  return <Frame fonts={`${sans.variable} ${serif.variable}`} trades={TRADES.map(({ id, name }) => ({ id, name }))}>{children}</Frame>;
}
