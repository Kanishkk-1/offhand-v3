import Link from 'next/link';
import { Band, Bands, Btn, Eye, Hd, List, Page, Phead } from '@/components/blocks';
import { DeskBand } from '@/components/desk-band';
import { Checks } from '@/components/parts/checks';
import { Sub } from '@/components/parts/sub';
import { SERVICES } from '@/content';
import { industry } from '@/lib/trades';

// One page for each entry in SERVICES. Any other address here is a 404
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

async function find(params) {
  const { slug } = await params;
  return SERVICES.find(s => s.slug === slug);
}

export async function generateMetadata({ params }) {
  const { title, desc } = await find(params);
  return { title, description: desc };
}

const PARTS = [['s-watch', 'Watch one go through'], ['s-checks', 'What gets checked'], ['s-gets', 'What you end up with']];

export default async function ServicePage({ params }) {
  const s = await find(params);
  return (
    <Page sub>
      <Phead h={s.h} p={s.p} eye={false} crumb={<><Link href="/services">What it does</Link>{` / ${s.name}`}</>}>
        <div className="row-btns"><Btn href="/start" kind="hi">{`Start with ${s.name.toLowerCase()}`}</Btn><Btn href="/demo" kind="ghost">Try the demo</Btn></div>
        <span className="over on-table" aria-hidden="true"><Eye /></span>
        <dl className="meta">{[['Comes in', s.a], ['Checked against', s.b], ['You get', s.c], ['Running in', '2 to 4 weeks']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Phead>
      <Sub name={s.name} parts={PARTS} />
      <Bands>
        <DeskBand bg="paper" tab="Watch one go through" id="s-watch" h="See one go <mark>through.</mark>" p="Scroll slowly." docs={s.set} />
        <Band bg="sky" tab="What gets checked" id="s-checks">
          <Hd h="Five checks, <em>every time.</em>" p="The document stays put while the checks go past. Each one leaves its mark on the paper." />
          <Checks checks={s.checks} />
        </Band>
        <Band bg="white" tab="What you end up with" id="s-gets"><div className="cols">
          <div><Hd h="Once it’s <mark>running,</mark> you have" /><List items={s.gets} /></div>
          <div>
            <Hd h="Set up for <em>your trade</em>" />
            <p>The same job, done with your industry’s own documents and words.</p>
            <p className="row-btns">{s.inds.map(industry).map(i => <Link className="btn sm ghost" style={{ background: i.c }} href={`/industries/${i.slug}`} key={i.slug}>{i.n}</Link>)}</p>
          </div>
        </div></Band>
      </Bands>
    </Page>
  );
}
