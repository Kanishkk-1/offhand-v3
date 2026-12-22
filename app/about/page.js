import Image from 'next/image';
import { Band, Bands, Hd, List, Page, Phead, Split } from '@/components/blocks';
import { Letters, Seals } from '@/components/vouch';
import { REVIEWS } from '@/content';
import photo from './kanishk.jpg';

export const metadata = {
  title: 'About Kanishk and the team',
  description: 'Kanishk takes your call and answers your emails, with a team of engineers who work on your business problem. No sales team and no ticket numbers.',
};

export default function AboutPage() {
  return (
    <Page>
      <Phead h="You deal with <mark>one person.</mark>" p="Kanishk takes your call and answers your emails. Behind that is a team of engineers who work on your business problem. No sales team, no account managers and no ticket numbers." />
      <Bands>
        <Band bg="white" tab="Who you’ll talk to"><div className="me">
          <Image className="face" src={photo} alt="Kanishk, who runs Offhand" loading="eager" sizes="(max-width: 620px) 280px, 360px" />
          <div>
            <h2>“My job was to catch AI <mark>making things up.</mark>”</h2>
            <p>I’m Kanishk, and I’m an AI expert. I’ve built AI systems and tested them, so I know what AI does well and where it goes wrong.</p>
            <p>The more I worked with AI, the clearer one problem became. AI reads a page in seconds, but it sounds just as sure when it’s wrong. In a business, one wrong price or date costs real money. No wonder so many owners still type their orders and bills in by hand.</p>
            <p>That’s why I started Offhand. The AI does the typing, and you make the decisions. If the page doesn’t say, it leaves a blank. If two papers disagree, it asks you. Nothing goes out until you say yes.</p>
            <p className="me-by"><b>Kanishk</b><br />Runs Offhand</p>
          </div>
        </div></Band>
        <Band bg="paper" tab="The team">
          <Hd h="And a team that works on <em>your problem.</em>" p="They are called forward deployed engineers. In plain words, they are engineers who work on your side of the desk. They start from how your business runs and build around that." />
          <ol className="three">
            <li><h3>They learn the job first</h3><p>How your orders, bills and certificates really move, including the rules nobody ever wrote down.</p></li>
            <li><h3>They build around it</h3><p>The AI is fitted to your price lists, your contracts and the software you already have.</p></li>
            <li><h3>They tell you straight</h3><p>If the real problem is somewhere else, or AI isn’t the answer, you hear it from us first.</p></li>
          </ol>
          <div className="sheet box how"><h3>How we work with you</h3><List items={['You see it work on your old documents before it touches new ones', 'One written price, agreed before work starts', 'Every example on this site is marked as made up', 'You are told plainly when your paperwork is not a fit']} /></div>
        </Band>
        <Band bg="sky" tab="What people say" id="a-say"><Hd h="People who will <em>vouch for us</em>" /><Letters reviews={REVIEWS} /><Seals /></Band>
        <Band bg="white" tab="Why Offhand"><Split h="Why it’s called <mark>Offhand.</mark>"><div className="article">
          <p>In a good shop, the hard parts look offhand. Somebody who has done it a thousand times prices a job, checks a bill or spots a wrong part number without making a fuss about it.</p>
          <p>Paperwork should feel like that. One document, one record you already trust, one person who says yes. Offhand takes the typing and the first check, so your people can get on with the part that needs them.</p>
          <p className="pull">Blank beats a guess.</p>
        </div></Split></Band>
      </Bands>
    </Page>
  );
}
