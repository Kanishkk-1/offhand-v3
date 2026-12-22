import Link from 'next/link';
import { Band, Bands, Hd, List, Page, Phead } from '@/components/blocks';
import { Plug } from '@/components/parts/plug';
import { INDUSTRIES, PLUG } from '@/content';

export const metadata = {
  title: 'Your software: keep what you have',
  description: 'Nobody on your team has to learn a new program. Paperwork comes in the way it does now, and the draft lands where your people already work.',
};

export default function SystemsPage() {
  return (
    <Page>
      <Phead h="Keep the software <mark>you have.</mark>" p="Nobody on your team has to learn a new program. Paperwork comes in the way it does now, and the draft lands where your people already work." />
      <Bands>
        <Band bg="sky" tab="Follow the line"><Hd h="From the inbox to <em>the right place</em>" p="Pick an example." /><Plug data={PLUG} /></Band>
        <Band bg="white" tab="Three ways to hand it over">
          <Hd h="Three ways a draft <mark>reaches you</mark>" />
          <ol className="three">
            <li><h3>A reply in your drafts</h3><p>The quote, the question or the hold note is written and waiting. You read it and press send.</p></li>
            <li><h3>A file your system can import</h3><p>Most order, job and accounting programs can take one. Your people import it the way they would any other file.</p></li>
            <li><h3>A direct hookup</h3><p>Where your software allows it, the draft goes straight in, marked as waiting for approval. We find out in week one.</p></li>
          </ol>
        </Band>
        <Band bg="paper" tab="Names you will know">
          <Hd h="What businesses like yours <em>run on</em>" p="Whatever is on this list, or missing from it, stays. How the drafts get in is settled with you in week one." />
          <div className="sysg">{INDUSTRIES.map(i => (
            <div key={i.slug}><h3><Link className="link" style={{ textDecorationColor: i.c }} href={`/industries/${i.slug}`}>{i.n}</Link></h3><List kind="sysl" items={i.sys} /></div>
          ))}</div>
        </Band>
      </Bands>
    </Page>
  );
}
