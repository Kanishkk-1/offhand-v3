import { Industries } from '@/components/custom/industries';
import { before, TRADES } from '@/content-custom';

export const metadata = {
  title: 'Automation for twelve kinds of business',
  description: 'Restaurants, shops, clinics, schools, factories and more: the everyday jobs people still do by hand, and what each one looks like when it runs by itself.',
};

const hot = t => t.jobs.flat().sort((a, b) => b[3] - a[3]).slice(0, 3).map(j => [j[0], j[3]]);

export default function Page() {
  return <Industries trades={TRADES.map(t => ({ id: t.id, name: t.name, times: before(t), hot: hot(t) }))} />;
}
