import Link from 'next/link';
import { Art } from '@/components/art';
import { Band, Bands, Faq, Hd, List, Page, Phead, Split } from '@/components/blocks';
import { DeskBand } from '@/components/desk-band';
import { StartForm } from '@/components/forms/start-form';
import { LiveBand } from '@/components/live-band';
import { Ask } from '@/components/parts/ask';
import { Hours } from '@/components/parts/hours';
import { Plug } from '@/components/parts/plug';
import { ScrollButton } from '@/components/parts/scroll-button';
import { Source } from '@/components/parts/source';
import { Sub } from '@/components/parts/sub';
import { Timeline } from '@/components/parts/timeline';
import { FAQ, INDUSTRIES, NOTES } from '@/content';
import { calcTrades, formTrades, industry } from '@/lib/trades';

// One page for each entry in INDUSTRIES. Any other address here is a 404
export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { title, desc } = industry((await params).slug);
  return { title, description: desc };
}

const PARTS = [
  ['s-say', 'Sound familiar?'], ['s-flow', 'How the work moves'], ['s-watch', 'Watch one'], ['s-try', 'Try it'], ['s-docs', 'Your paperwork'],
  ['s-hours', 'Your hours'], ['s-sys', 'Your software'], ['s-q', 'Questions'], ['s-start', 'Your plan'],
];

export default async function IndustryPage({ params }) {
  const i = industry((await params).slug), note = NOTES[i.note];
  return (
    <Page sub><div style={{ '--c': i.c, '--cd': i.cd, '--accent': i.cd }}>
      <Phead className="ind" h={i.h} p={i.p} crumb={<><Link href="/industries">Industries</Link>{` / ${i.n}`}</>} side={<Ask asks={i.asks} />}>
        <div className="row-btns"><ScrollButton to="s-start">Pick what comes off my desk</ScrollButton><ScrollButton to="s-hours" className="btn ghost">See the hours I’d get back</ScrollButton></div>
        <p className="for" style={{ margin: '28px 0 0' }}><Art name={i.art} /><span>{`For ${i.who}`}</span></p>
      </Phead>
      <Sub name={i.n} parts={PARTS} />
      <Bands>
        <Band bg="white" tab="Sound familiar?" id="s-say"><Hd h={i.sayT} /><ul className="says">{i.say.map(q => <li key={q}>{`“${q}”`}</li>)}</ul></Band>
        <Band bg="paper" tab="How the work moves" id="s-flow"><Split h={i.flowT} p={i.flowP}><Timeline items={i.flow} /></Split></Band>
        <DeskBand bg="white" tab="Watch one go through" id="s-watch" docs={i.sets}
          h="Watch the AI <mark>do one.</mark>" p="Scroll slowly. It reads the page, checks your records and waits for your yes." />
        <LiveBand bg="paper" id="s-try" docs={i.sets} />
        {note && <Band bg="sky" tab={note.band}><Hd h={note.h} p={note.p} /><Source notes={[note]} /></Band>}
        <Band bg="ind" tab="Your paperwork" id="s-docs">
          <div className="hd-art">
            <div className="hd"><h2 style={{ '--mk': '#fff' }}>The paperwork it can <mark>take off your desk</mark></h2><p>Start with one. Add the next when the first is running.</p></div>
            <Art name={i.art} />
          </div>
          <ul className="dlist2" style={{ '--c': '#fff' }}>{i.docs.map(([name, , , what]) => <li key={name}><b>{name}</b><span style={{ color: 'var(--ink)' }}>{what}</span></li>)}</ul>
        </Band>
        <Band bg="white" tab="Your hours" id="s-hours">
          <Hd h="How many hours is it <mark>eating?</mark>" p="Tick what you handle and set your own numbers. Nothing leaves this page unless you ask for the report by email." />
          <Hours trades={calcTrades(i.slug)} />
        </Band>
        <Band bg="sky" tab="Your software" id="s-sys">
          <Hd h="Keep the software <em>you have.</em>" p="Pick an example and follow the line." />
          <Plug data={i.plug} />
          <div className="sysbox">
            <h3>What we expect to hear when we ask what you run on</h3>
            <List kind="sysl" items={i.sys} />
            <p className="eg">{`${i.reg ? 'All of it stays, and your quality system stays the official record.' : 'All of it stays.'} How the drafts get into your system is settled with you in week one.`}</p>
          </div>
        </Band>
        <Band bg="white" tab="Questions" id="s-q"><Split h="Asked by people <em>in your line of work</em>"><Faq items={[...i.faq, FAQ[5], FAQ[6], FAQ[4]]} /></Split></Band>
        <Band bg="yellow" tab="Your plan" id="s-start"><div className="cols">
          <div>
            <Hd h="Start with <mark>one document.</mark>" p="Three short steps. You get a plan and a start date back." />
            <List items={i.reg
              ? ['Set up in 2 to 4 weeks, plus your own validation', 'Your quality team is welcome on the first call', 'Your people review, sign and release, always']
              : ['Running in 2 to 4 weeks', 'No new software for your people to learn', 'You approve every draft, always']} />
          </div>
          <StartForm trades={formTrades(i.slug)} />
        </div></Band>
      </Bands>
    </div></Page>
  );
}
