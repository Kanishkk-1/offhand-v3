import { notFound } from 'next/navigation';
import { Industry } from '@/components/custom/industries';
import { after, before, FIVE, SIZES, TRADES } from '@/content-custom';

export const dynamicParams = false;
export const generateStaticParams = () => TRADES.map(t => ({ slug: t.id }));

export async function generateMetadata({ params }) {
  const { slug } = await params, t = TRADES.find(x => x.id === slug);
  return t ? { title: `${t.name}: what can run itself`, description: `Fifteen everyday jobs in ${t.one}, by hand and by itself, from getting found to getting paid.` } : {};
}

export default async function Page({ params }) {
  const { slug } = await params, i = TRADES.findIndex(t => t.id === slug), t = TRADES[i];
  if (!t) notFound();
  const { id, name } = TRADES[(i + 1) % TRADES.length];
  return <Industry trade={{ ...t, times: before(t), later: after(t) }} next={{ id, name }} parts={FIVE} sizes={SIZES} />;
}
