import { Build } from '@/components/custom/build';
import { OFFERS } from '@/content-custom';

export const metadata = {
  title: 'What we build: AI, sites, apps and more',
  description: 'Websites and stores, AI that answers, work that runs itself, apps, ads, private AI and rescue jobs. Every example on the page works, so you can try it.',
};

export default function Page() { return <Build offers={OFFERS} />; }
