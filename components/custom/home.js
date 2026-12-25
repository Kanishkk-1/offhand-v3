'use client';
import { useRef } from 'react';
import { Film } from './film';
import { Machine } from './machine';
import { Voices } from './voices';
import { Btn, Page } from './ui';

const BITS = ['WhatsApp assistants', 'Online stores', 'Order tracking', 'Booking pages', 'Dealer portals', 'Phone agents', 'Payment reminders', 'Google and ads', 'Owner dashboards', 'Private AI', 'Stock counts', 'Report writing'];
const LEAD = ['Orders from every app land in one kitchen queue. Tomorrow’s stock order writes itself.', 'Labels print themselves. Customers hear where their parcel is before they ask.', 'Every enquiry is answered in a minute, with a site visit already in the diary.', 'Booked by message, reminded on time, forms filled before the visit.', 'Fees, attendance and parents’ questions, handled without a phone tree.'];

export function Home({ trades, offers, people }) {
  const ring = useRef(null);
  return (
    <Page className="p-home">
      <section className="hero">
        <Film name="ring" small="ring-small" fps={24} blend x={.6} y={.4} mobile={[.74, .5]} depth={46} drive={ring} className="hero-ring" label="A ring of liquid chrome, slowly turning"
          intro={(g, box, st) => { g.fromTo(box, { scale: 1.5, opacity: 0, rotate: -16 }, { scale: 1, opacity: 1, rotate: 0, duration: 2.6, ease: 'expo.out', clearProps: 'transform' }); st.kick(9); }} />
        <div className="wrap" data-hero><h1><span data-in="focus .2">Work that</span><em data-in="focus .5">runs itself</em></h1>
          <div data-up="kids" data-delay=".95" className="hero-say"><p className="lede">Custom AI, websites and software, shaped around how your business already works.</p><div className="row"><Btn href="/custom/start" kind="white" onPointerEnter={() => ring.current?.kick(5)}>Find me a time</Btn><Btn kind="glass" onClick={() => document.getElementById('how').scrollIntoView({ behavior: 'smooth' })}>Show me how it works</Btn></div></div></div>
        <div className="ticker" data-hero><div data-marquee="48">{[...BITS, ...BITS].map((b, i) => <span key={i} aria-hidden={i >= BITS.length || undefined}>{b}</span>)}</div></div>
      </section>
      <section className="wrap statement"><p data-read="">You didn’t start a business to copy things from one screen to another. We find that work, build something that does it, and leave your people the part that needs a person.</p></section>
      <Machine />
      <section className="wrap five"><h2 data-in="rise">See yours <em>in it.</em></h2><ul data-up="kids">{trades.map((t, i) => <li key={t.id}><a href={`/custom/industries/${t.id}`} data-tilt="" className="card" style={{ '--d': i }}><h3>{t.name}</h3><p>{LEAD[i]}</p></a></li>)}</ul><p className="more"><Btn href="/custom/industries" kind="glass">Show me all twelve</Btn></p></section>
      <section className="wrap offers"><h2 data-in="rise">Whatever it takes <em>to get there.</em></h2><ul data-up="kids">{offers.map((o) => <li key={o.id}><a href="/custom/build"><h3>{o.name}</h3><p>{o.like}</p><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5M8 5h11v11" /></svg></a></li>)}</ul></section>
      <Voices people={people} />
    </Page>);
}
