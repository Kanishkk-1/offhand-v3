import { Home } from '@/components/custom/home';
import { OFFERS, PEOPLE, TRADES } from '@/content-custom';

export const metadata = {
  title: { absolute: 'Offhand custom: AI, websites and software made for you' },
  description: 'Custom AI, websites and software, shaped around how your business already works. We find what keeps getting stuck, build what fixes it and keep watching.',
};

export default function Page() {
  return <Home trades={TRADES.slice(0, 5).map(({ id, name }) => ({ id, name }))} offers={OFFERS.slice(0, 7)} people={PEOPLE} />;
}
