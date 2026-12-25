import Link from 'next/link';
import { Art } from '@/components/art';
import { Band, Bands, Btn, Eye, Faq, Hd, Html, Page, Split } from '@/components/blocks';
import { Ask } from '@/components/parts/ask';
import { Compare } from '@/components/parts/compare';
import { DeskBand } from '@/components/desk-band';
import { Drawer } from '@/components/parts/drawer';
import { Hours } from '@/components/parts/hours';
import { Plug } from '@/components/parts/plug';
import { SideSwitch } from '@/components/side-switch';
import { ScrollButton } from '@/components/parts/scroll-button';
import { Timeline } from '@/components/parts/timeline';
import { Letters, Seals } from '@/components/vouch';
import { FAQ, INDUSTRIES, PLUG, REVIEWS, WEEKS } from '@/content';
import { calcTrades, MIXED_ASKS } from '@/lib/trades';

export const metadata = {
  title: { absolute: 'Offhand: hire an AI hand for your paperwork' },
  description: 'Offhand is AI that reads the quotes, orders, invoices and certificates in your inbox, checks every line against your own records and leaves a finished draft for you to approve.',
};

export default function Home() {
  return (
    <Page>
      <section className="hero">
        <div className="side-tab"><span>Not paperwork?</span><SideSwitch side="paperwork" /></div>
        <div className="wrap hero-grid">
        <div>
          <h1>Hire an <mark>AI hand</mark> for&nbsp;your <em>paperwork.</em></h1>
          <p className="lede">Offhand is AI that reads the quotes, orders, invoices and certificates landing in your inbox. It checks every line against your own prices and rules, then leaves a finished draft on your desk. You look it over and say yes.</p>
          <div className="row-btns"><ScrollButton to="h-find">See it in my line of work</ScrollButton><ScrollButton to="h-hours" className="btn ghost">See the hours I’d get back</ScrollButton></div>
          <ul className="sure"><li>Running in 2 to 4 weeks</li><li>No new software to learn</li><li>Nothing goes out without your OK</li></ul>
        </div>
        <Ask asks={MIXED_ASKS} />
      </div></section>
      <Bands>
        <Band bg="sky" tab="What people say" id="h-say">
          <Hd h="Don’t take <em>the AI’s</em> word for it." p="Take it from the people who have worked with us." />
          <Letters reviews={REVIEWS.slice(0, 3)} />
          <p className="row-btns"><Btn href="/about#a-say" kind="ghost">Read all the reviews</Btn></p>
          <Seals />
        </Band>
        <Band bg="white" tab="Find your industry" id="h-find">
          <Hd h="Pick your industry and <mark>pull the folder.</mark>" p="Each one is set up with its own paperwork, its own checks and its own words." />
          <Drawer folders={INDUSTRIES.map(i => ({ name: i.n, colors: { '--c': i.c, '--cd': i.cd }, inside: <Folder i={i} /> }))} />
        </Band>
        <DeskBand bg="paper" tab="Watch it work" id="h-watch" docs={['po', 'rfq', 'inv']}
          h="Watch the AI <mark>do one.</mark>" p="Scroll slowly. It reads the page, checks your records, finds the odd line and waits for your yes." />
        <Band bg="manila" tab="AI in plain words" id="h-plain">
          <div className="split">
            <Hd h="Think of it as a <em>new hire</em> who reads fast." p="You don’t type commands and you don’t learn a new program. Paperwork comes in the way it always has. The AI reads it, checks it and leaves a draft on the right desk. Your people keep the calls, the customers and the final say." />
            <div className="sheet hire">
              <div className="hire-top"><div><h3>New hire record</h3><p>Please keep on file</p></div><span className="snap"><Eye /></span></div>
              <dl>
                <div><dt>Name</dt><dd>Offhand</dd></div>
                <div><dt>Job</dt><dd>Paperwork clerk</dd></div>
                <div><dt>What it is</dt><dd>AI: software that can read a page the way a person does</dd></div>
                <div><dt>Can read</dt><dd>Typed, scanned, faxed, handwritten, phone photos</dd></div>
                <div><dt>Checks against</dt><dd>Your price lists, contracts, specs and past jobs</dd></div>
                <div><dt>When it isn’t sure</dt><dd>Marks it amber and asks you</dd></div>
                <div><dt>Not allowed to</dt><dd>Send, post or pay anything without your OK</dd></div>
                <div><dt>Reports to</dt><dd className="hand">you</dd></div>
              </dl>
              <i className="stamp" aria-hidden="true">Starts in<br />2 to 4 weeks</i>
            </div>
          </div>
        </Band>
        <Band bg="white" tab="Hours calculator" id="h-hours">
          <Hd h="How many hours is paperwork <mark>eating?</mark>" p="Pick your industry, tick the paperwork you handle and set your own numbers. Nothing leaves this page unless you ask for the report by email." />
          <Hours trades={calcTrades()} />
        </Band>
        <Band bg="sky" tab="Works with what you have" id="h-sys">
          <Hd h="Keep your software. <em>Keep your spreadsheet.</em>" p="The AI sits between the places paperwork comes from and the places it has to end up. Pick an example and follow the line." />
          <Plug data={PLUG} />
          <p className="row-btns"><Btn href="/systems" kind="ghost">See how it connects</Btn></p>
        </Band>
        <Band bg="white" tab="By hand or by AI" id="h-two">
          <Hd h="The same order, <mark>twice.</mark>" p="Drag the eye. On the left, typed in on a busy morning. On the right, read by the AI and waiting for you." />
          <Compare />
        </Band>
        <Band bg="paper" tab="Two to four weeks" id="h-weeks">
          <Split h="Up and running in <em>2 to 4 weeks.</em>" p="One simple document takes about two. A few of them, or a system we haven’t met before, takes closer to four."><Timeline items={WEEKS} roles={false} /></Split>
        </Band>
        <Band bg="white" tab="Straight answers" id="h-faq">
          <Split h="Fair questions, <em>straight answers.</em>"><Faq items={FAQ} /></Split>
        </Band>
      </Bands>
    </Page>
  );
}

// What you see when an industry's folder is open. pairs: [comes in, checked against, you get]
const Folder = ({ i }) => (
  <div className="fgrid">
    <div><Art name={i.art} /><Html as="p" className="fhd" html={i.h} /><p className="fwho">{`For ${i.who}.`}</p></div>
    <div>
      <div className="ptable">
        <div className="pr"><span>Comes in</span><span>Checked against</span><span>You get</span></div>
        {i.pairs.map(([from, against, get]) => <div className="pr" key={from}><span>{from}</span><span>{against}</span><span>{get}</span></div>)}
      </div>
      <p className="row-btns" style={{ marginTop: 20 }}><Link className="btn sm" href={`/industries/${i.slug}`}>{`Open the ${i.n.toLowerCase()} page`}</Link></p>
    </div>
  </div>
);
