import Link from 'next/link';
import { Art } from '@/components/art';
import { Band, Bands, Hd, Html, Page, Phead } from '@/components/blocks';
import { Hours } from '@/components/parts/hours';
import { INDUSTRIES } from '@/content';
import { calcTrades, NUM } from '@/lib/trades';

export const metadata = {
  title: `${NUM} industries, each with its own paperwork`,
  description: 'Offhand’s AI set up for one trade at a time: its documents, its checks and its words. Find yours, from machine shops and freight to healthcare offices.',
};

export default function IndustriesPage() {
  return (
    <Page>
      <Phead h={`${NUM} industries. <mark>Which one is yours?</mark>`} p="Each folder is Offhand’s AI set up for one trade: its documents, its checks and its words. Open yours." />
      <Bands>
        <Band bg="white" tab="The folders"><div className="icards">
          {INDUSTRIES.map(i => (
            <Link className="icard" data-n={i.n} style={{ '--c': i.c, '--cd': i.cd }} href={`/industries/${i.slug}`} key={i.slug}><Html as="h2" html={i.h} /><Art name={i.art} /><p>{`For ${i.who}`}</p></Link>
          ))}
          <Link className="icard" data-n="Something else" style={{ '--c': '#E3E9F6' }} href="/start"><h2>Not here? Tell us what lands on <mark>your desk.</mark></h2><p>For any business where paper arrives and somebody has to check it</p></Link>
        </div></Band>
        <Band bg="sky" tab="Hours calculator">
          <Hd h="How many hours is it <mark>eating?</mark>" p="Pick your industry and tick the paperwork you handle." />
          <Hours trades={calcTrades()} />
        </Band>
      </Bands>
    </Page>
  );
}
