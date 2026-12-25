'use client';
import { Ads, Chat, Flow, Odd, Owner, Rescue, Sites } from './examples';
import { PrivateAI } from './private-ai';
import { Page } from './ui';

const MORE = {
  sites: ['The only member of staff who never sleeps. We design it, write it, build it and keep it running. It opens fast and says one clear thing.', ['Company sites and landing pages', 'Online stores', 'Booking and payment'], Sites],
  answers: ['It answers on WhatsApp, on your site or on the phone, the way your customers talk. When something needs a heart, it calls a person.', ['WhatsApp assistants', 'Phone agents', 'One inbox for all of it'], Chat],
  flows: ['Most work is moving the same fact from one screen to another. We connect the screens.', ['Orders, stock and dispatch', 'Leads and follow-ups', 'Reports that write themselves'], Flow],
  apps: ['When nothing you can buy fits, we make the one that does. Your words on the buttons, nothing you don’t need.', ['Dashboards for the owner', 'Boards for the shop floor', 'Logins for customers and dealers'], Owner],
  growth: ['Search, ads and posts, with one question behind all of them: did it bring in work?', ['Google and ChatGPT', 'Ads on Google and Meta', 'Posts from your real work'], Ads],
  private: ['Some files should never leave the building. We train a small open model on your papers and run it on a machine in your office.', ['Ask years of files anything', 'Works with the internet unplugged', 'Yours to keep'], PrivateAI],
  rescue: ['The developer vanished. The site takes nine seconds. The sheet has forty tabs. Send us the mess, and we’ll say if it’s worth saving.', ['Half-finished apps', 'Slow or hacked sites', 'Spreadsheets that grew too big'], Rescue],
  odd: ['It doesn’t have a name yet, and everybody else said no. We’ll tell you honestly whether it can be done.', [], Odd],
};
export function Build({ offers }) {
  return (
    <Page className="p-build">
      <section className="wrap head" data-hero><h1 data-in="focus .1">If it runs on a screen, <em>we can build it.</em></h1><p className="lede" data-up="" data-delay=".7">Eight things we do most. Every example below works, so play with them.</p></section>
      <div className="stack wrap">{offers.map((o, i) => { const [p, l, Demo] = MORE[o.id]; return <section key={o.id} className="slab" style={{ '--n': i }}><div className="slab-in"><div><h2>{o.name}</h2><p>{p}</p>{l.length ? <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul> : null}</div><Demo /></div></section>; })}</div>
      <p className="wrap eg">Every company, name and number in these examples is made up.</p>
    </Page>);
}
