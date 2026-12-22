import Link from 'next/link';
import { Band, Bands, Hd, List, Page, Phead } from '@/components/blocks';
import { BookForm } from '@/components/forms/book-form';
import { Calendar } from '@/components/parts/calendar';
import { SITE } from '@/settings';

export const metadata = {
  title: `Book a ${SITE.call}-minute call`,
  description: 'Bring one document that eats your week. You leave knowing whether the AI can take it on and how long it would take to set up.',
};

export default function BookPage() {
  return (
    <Page>
      <Phead className="sun" h={`${SITE.call[0].toUpperCase() + SITE.call.slice(1)} minutes. <mark>No slides.</mark>`} p="Bring one document that eats your week. You leave knowing whether the AI can take it on and how long it would take to set up." />
      <Bands>
        <Band bg="white" tab="Pick a time">
          <Calendar url={SITE.booking} />
          <p style={{ marginTop: 26 }}>The times are in your own time zone. None that suits you? <a className="link" href="#b-ask">Tell us when you’re free</a></p>
        </Band>
        <Band bg="sky" tab="Ask for a time" id="b-ask">
          <Hd h="No time that <em>suits you?</em>" p="Tell us where you are and when you’re free. We’ll write back with a time." />
          <div className="cols">
            <BookForm />
            <div className="box">
              <h3>What you’ll know after the call</h3>
              <List items={['Whether your document is a fit, said plainly', 'What the AI would check it against', 'What we would need from you in week one']} />
              <p style={{ marginTop: 22 }}>Prefer to look first? <Link className="link" href="/demo">Open the demo</Link></p>
            </div>
          </div>
        </Band>
      </Bands>
    </Page>
  );
}
