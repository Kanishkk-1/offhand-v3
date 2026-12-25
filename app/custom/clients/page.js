import { Clients } from '@/components/custom/clients';
import { PEOPLE } from '@/content-custom';

export const metadata = {
  title: 'Clients, in their own words',
  description: 'Seven business owners on what it is like to hand work to Offhand. Real people, each with a website you can visit.',
};

export default function Page() { return <Clients people={PEOPLE} />; }
