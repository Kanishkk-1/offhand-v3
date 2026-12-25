import { Start } from '@/components/custom/start';
import { TRADES } from '@/content-custom';

export const metadata = {
  title: 'Tell us what keeps getting stuck',
  description: 'Three short questions about your business. We read your answers and write back with a time to talk.',
};

export default function Page() { return <Start trades={TRADES.map(({ id, name }) => ({ id, name }))} />; }
