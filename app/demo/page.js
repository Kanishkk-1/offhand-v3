import Link from 'next/link';
import { Band, Bands, Hd, Page, Phead } from '@/components/blocks';
import { DeskBand } from '@/components/desk-band';
import { OwnDocumentForm } from '@/components/forms/document-forms';
import { LiveBand } from '@/components/live-band';
import { Ask } from '@/components/parts/ask';
import { Source } from '@/components/parts/source';
import { INDUSTRIES, NOTES } from '@/content';
import { MIXED_ASKS, NUM } from '@/lib/trades';
import { DATA, DOCUMENTS_OPEN } from '@/settings';

const SAMPLES = INDUSTRIES.flatMap(i => i.sets), INTRO = `${SAMPLES.length} made-up documents from ${NUM.toLowerCase()} industries. Change one, press the button and the AI reads it while you watch.`;

export const metadata = {
  title: 'Demo: try the AI on a sample document',
  description: INTRO,
};

export default function DemoPage() {
  return (
    <Page>
      <Phead h="Try the AI <mark>on a sample.</mark>" p={INTRO} />
      <Bands>
        <LiveBand bg="white" id="live" docs={SAMPLES} />
        <DeskBand bg="paper" tab="Step by step" h="See each step. <mark>Scroll to play.</mark>" docs={['po', 'rfq', 'inv', 'coa', 'coi', 'policy', 'dhr', 'batch', 'cred']} />
        <Band bg="sky" tab="Handwriting">
          <Hd h="Point at a field. <em>See where it came from.</em>" p="These are filled in by hand. Amber means check this. A field that isn’t on the page stays empty." />
          <Source notes={[NOTES.order, NOTES.dhr, NOTES.batch]} />
        </Band>
        <Band bg="white" tab="Your turn to decide"><div className="ph-grid">
          <div><Hd h="It asks. <mark>You answer.</mark>" p="When something doesn’t match, the AI doesn’t pick for you. It shows you both sides and asks one plain question." /></div>
          <Ask asks={MIXED_ASKS} />
        </div></Band>
        <Band bg="manila" tab="Your own document"><div className="cols">
          <div>
            <Hd h="Now try <em>one of yours.</em>" p="Send one real document. The draft comes back to your email with every doubt marked." />
            {DOCUMENTS_OPEN && <><h3>What happens to the file</h3>{DATA.slice(0, 4).map(({ q, a }) => <p style={{ marginTop: 8 }} key={q}><b>{`${q}:`}</b> {a}</p>)}</>}
            <p style={{ marginTop: 14 }}><Link className="link" href="/data">How documents are handled</Link></p>
          </div>
          <div><OwnDocumentForm open={DOCUMENTS_OPEN} /></div>
        </div></Band>
      </Bands>
    </Page>
  );
}
