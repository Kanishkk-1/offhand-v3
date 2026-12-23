import Link from 'next/link';
import { Band, Bands, Btn, Hd, Page, Phead } from '@/components/blocks';
import { DeskBand } from '@/components/desk-band';
import { WhenTable } from '@/components/when-table';
import { SERVICES } from '@/content';
import { industry } from '@/lib/trades';

export const metadata = {
  title: 'What it does: quotes, orders, invoices and checks',
  description: 'Four jobs you can hand to the AI: quote drafting, order entry, invoice matching and document checking. A person on your side says yes or no.',
};

export default function ServicesPage() {
  return (
    <Page>
      <Phead h="Four jobs you can <mark>hand to the AI.</mark>" p="They all work the same way. A document comes in, the AI checks it against something you already trust, and a person on your side says yes or no." />
      <Bands>
        <Band bg="white" tab="The four jobs">
          <div className="rows-list">{SERVICES.map(s => (
            <Link className="srow" href={`/services/${s.slug}`} key={s.slug}>
              <div><h3>{s.name}</h3><small>{s.inds.map(k => industry(k).n).join(', ')}</small></div>
              <p>{`${s.a} `}<b>→</b>{` ${s.b} `}<b>→</b>{` ${s.c}`}</p><span className="arr" aria-hidden="true">→</span>
            </Link>
          ))}</div>
          <div className="notice" style={{ marginTop: 44, maxWidth: 800 }}><h3>Don’t see yours?</h3><p>If it arrives often and somebody compares it with something, it probably fits. Tell us what it is and you will get a straight yes or no.</p><p><Btn href="/start" kind="sm">Get a straight yes or no</Btn></p></div>
        </Band>
        <Band bg="sky" tab="What you may have tried"><Hd h="What happens <em>when…</em>" p="Four ways to deal with the same pile of paper." /><WhenTable /></Band>
        <DeskBand bg="paper" tab="Watch one go through" h="Watch the AI <mark>do one.</mark>" p="Scroll slowly." docs={['rfq', 'po', 'inv', 'coi']} />
      </Bands>
    </Page>
  );
}
