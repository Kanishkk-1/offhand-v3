import { Band, Bands, Faq, Hd, List, Page, Phead, Split } from '@/components/blocks';
import { Timeline } from '@/components/parts/timeline';
import { WhenTable } from '@/components/when-table';
import { FAQ, WEEKS } from '@/content';

export const metadata = {
  title: 'How it works: two to four weeks, start to live',
  description: 'You send old documents first. New ones come later, once you have seen the AI get the old ones right.',
};

export default function HowPage() {
  return (
    <Page>
      <Phead h="Two to four weeks, <mark>start to live.</mark>" p="You send old documents first. New ones come later, once you have seen the AI get the old ones right." />
      <Bands>
        <Band bg="paper" tab="Week by week">
          <Split h="What happens <em>each week</em>" p="One simple document takes about two weeks. A few of them, or a system we haven’t met before, takes closer to four. If you make drugs or devices, your own validation comes on top."><Timeline items={WEEKS} roles={false} /></Split>
        </Band>
        <Band bg="white" tab="Who does what"><div className="cols">
          <div><Hd h="The AI <em>does</em>" /><List items={['Reads every document that lands', 'Looks up your prices, contracts, specs and past jobs', 'Compares line by line', 'Marks what doesn’t match and what it can’t read', 'Writes the draft']} /></div>
          <div><Hd h="You <mark>decide</mark>" /><List items={['Which price to honor', 'Which exception to allow', 'What to tell the customer', 'When to send, post or pay', 'When to overrule it']} /></div>
        </div></Band>
        <Band bg="sky" tab="What you may have tried"><Hd h="What happens <em>when…</em>" p="Four ways to deal with the same pile of paper." /><WhenTable /></Band>
        <Band bg="manila" tab="Three rules">
          <Hd h="Three rules it <em>never breaks</em>" />
          <ol className="three">
            <li><h3>Nothing leaves without a yes</h3><p>No email, order or payment goes out until a person on your side approves it.</p></li>
            <li><h3>A gap stays a gap</h3><p>If the page doesn’t say, the field stays empty and gets marked.</p></li>
            <li><h3>Every flag has a reason</h3><p>It says what the document was compared with, and where to look.</p></li>
          </ol>
        </Band>
        <Band bg="white" tab="Not for everyone"><div className="cols">
          <div><Hd h="It’s <mark>not a fit</mark> if" /><List kind="x-list" items={['The document turns up a few times a month. Do it by hand.', 'There is nothing to check it against. Reading alone rarely pays.', 'It holds patient records or clinical trial data.', 'It is export-controlled. Those drawings can’t be sent to us in India.']} /></div>
          <div><Hd h="Questions" /><Faq items={[FAQ[1], FAQ[2], FAQ[4], FAQ[6]]} /></div>
        </div></Band>
      </Bands>
    </Page>
  );
}
