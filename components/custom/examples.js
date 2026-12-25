'use client';
/* One small working example for each thing we build. All of them are made up, and the page says so. */
import { useEffect, useState } from 'react';
import { calm } from './motion';
import { useInView } from './ui';
import { wish } from './wish';

const Tabs = ({ names, i, set }) => <div className="ex-tabs">{names.map((n, k) => <button type="button" key={n} aria-pressed={k === i} onClick={() => set(k)}>{n}</button>)}</div>;

/* 1. three small shops, three different worlds */
const SITES = [
  { id: 'flora', name: 'Marigold & Sons', nav: ['Bouquets', 'Weddings', 'Visit'], h: 'Flowers by lunch, forgiven by dinner.', p: 'Order before eleven and they’re at the door by one.', b: 'Send some', pic: <svg viewBox="0 0 120 120"><g transform="translate(60 52)">{[...Array(12)].map((_, k) => <ellipse key={k} rx="9" ry="25" cy="-25" transform={`rotate(${k * 30})`} fill={k % 2 ? '#F2792B' : '#F9A826'} />)}<circle r="13" fill="#7A2E12" /></g><path d="M60 78c-3 18 2 26-4 42M58 98c10-10 20-9 26-5-6 7-16 9-26 5z" stroke="#2F6B3A" strokeWidth="4" fill="#2F6B3A" /></svg> },
  { id: 'velo', name: 'NIMBUS CYCLES', nav: ['Bikes', 'Repairs', 'Rides'], h: 'Light enough to argue with.', p: '7.9 kilos. Built to your height in Pune.', b: 'Get measured', pic: <svg viewBox="0 0 140 110" fill="none" stroke="#C8FF3D" strokeWidth="3.4"><circle cx="34" cy="76" r="26" /><circle cx="108" cy="76" r="26" /><path d="M34 76l22-40h40l12 40M56 36l16 40h-38M72 76l24-40M50 26h14M96 36l-3-13h13" /></svg> },
  { id: 'dent', name: 'Dr Rao, Dentist', nav: ['Worries', 'Prices', 'Book'], h: 'Been putting it off? So does everyone.', p: 'We tell you before we touch anything. Every time.', b: 'Find a quiet slot', pic: <svg viewBox="0 0 110 120"><path d="M28 14c14-7 18 4 27 4s13-11 27-4c17 9 12 34 6 50-5 14-5 44-17 44-10 0-6-32-16-32s-6 32-16 32C27 108 27 78 22 64 16 48 11 23 28 14z" fill="#fff" stroke="#2A6F77" strokeWidth="4" /><path d="M36 56c6 9 30 9 38 0" stroke="#2A6F77" strokeWidth="4" fill="none" strokeLinecap="round" /></svg> },
];
export function Sites() {
  const [i, set] = useState(0), s = SITES[i];
  return <div className="ex"><Tabs names={['A florist', 'A bike maker', 'A dentist']} i={i} set={set} /><div className={`browser b-${s.id}`}><div className="bar"><i /><i /><i /></div><div className="mini" key={s.id}><header><b>{s.name}</b><span>{s.nav.map((n) => <u key={n}>{n}</u>)}</span></header><div><div><h4>{s.h}</h4><p>{s.p}</p><em>{s.b}</em></div>{s.pic}</div></div></div></div>;
}

/* 2. an assistant that answers, speaks the way people speak, and knows when to stop */
const CHATS = [
  ['Books a table', [['in', 'Table for 6 on Friday? One of us uses a wheelchair'], ['out', 'Yes. Table 4 is by the door with no steps. 8:00 or 8:30?'], ['in', '8.30. its my dads 70th'], ['out', 'Booked for Friday 8:30, six people, table 4. Shall we keep a candle ready for the cake?'], ['note', 'Told the kitchen: birthday, 70, wheelchair.']]],
  ['Talks like people', [['in', 'bhai order kab aayega, kal bola tha'], ['out', 'Aaj shaam 6 baje tak aa jayega. Rider Mohit ke paas hai.'], ['in', 'pakka?'], ['out', 'Haan. 5:30 par ek message aur bhej dunga.'], ['note', 'Set a reminder for 5:30.']]],
  ['Knows when to stop', [['in', 'The ring you sold my mother has lost its stone. She’s in tears.'], ['out', 'I’m so sorry. This one needs a person. Farah will call you in the next few minutes.'], ['note', 'Passed to Farah with the bill, the photos and this chat.']]],
];
export function Chat() {
  const [i, set] = useState(0), [n, more] = useState(1), [box, on] = useInView('-25% 0px'), all = CHATS[i][1];
  useEffect(() => { if (calm()) { more(9); return undefined; } if (!on || n >= all.length) return undefined; const t = setTimeout(() => more(n + 1), all[n][0] === 'out' ? 1300 : 1000); return () => clearTimeout(t); }, [on, n, all]);
  return <div className="ex" ref={box}><Tabs names={CHATS.map((c) => c[0])} i={i} set={(k) => { set(k); more(1); }} /><div className="phone" aria-live="polite">{all.slice(0, n).map(([who, t]) => <p key={t} className={who}>{t}</p>)}{n < all.length ? <p className={`${all[n][0]} dots`} aria-hidden="true"><i /><i /><i /></p> : null}</div></div>;
}

/* 3. one order, start to finish, with nobody touching it */
const STEPS = [['Order arrives', 'Two lamps, one shade, Kochi'], ['Stock checked', 'Shelf 3 has both. The count drops by itself'], ['Label printed', 'Fragile, because it’s glass'], ['Courier booked', 'Pickup at four'], ['Customer told', '“It leaves today. Here’s the link.”'], ['You did', 'Nothing. That’s the idea']];
export function Flow() {
  const [n, set] = useState(0), [box, on] = useInView('-25% 0px');
  useEffect(() => { if (calm()) { set(6); return undefined; } if (!on) return undefined; const t = setTimeout(() => set(n >= 6 ? 0 : n + 1), n >= 6 ? 3800 : n ? 850 : 500); return () => clearTimeout(t); }, [on, n]);
  return <div className="ex" ref={box}><ol className="line">{STEPS.map(([a, b], k) => <li key={a} className={k < n ? 'on' : ''}><i /><div><b>{a}</b><span>{b}</span></div><time>{`11:42:0${k + 1}`}</time></li>)}</ol></div>;
}

/* 4. the owner's screen: three things need you, everything else doesn't */
const NEEDS = [['Reva Inks raised the price of cyan by 9%', ['Accept it', 'Ask for last month’s price']], ['Job 2214 will miss Thursday by a day', ['Tell the customer', 'Add a night shift']], ['Imran asked for Friday off', ['Yes', 'Talk to him']]];
export function Owner() {
  const [done, set] = useState({}), left = NEEDS.length - Object.keys(done).length;
  return <div className="ex"><div className="owner"><p className="hello">Good morning. 41 jobs are running and 38 are fine.</p><h4>{left ? `${['', 'One thing needs', 'Two things need', 'Three things need'][left]} you.` : 'That’s everything. Go and have your tea.'}</h4>{NEEDS.map(([t, opts], k) => <div key={t} className={k in done ? 'did' : ''}><b>{t}</b>{k in done ? <span>{opts[done[k]]}. Done.</span> : <div>{opts.map((o, j) => <button type="button" key={o} onClick={() => set({ ...done, [k]: j })}>{o}</button>)}</div>}</div>)}{left ? null : <button type="button" className="again" onClick={() => set({})}>Show me again</button>}</div></div>;
}

/* 5. the ad everybody clicks isn't the ad that sells */
const ADS = [['The puppy video', 9400, 6], ['Founder talking to camera', 2100, 41], ['20% off this week', 5200, 17], ['Plain photo, plain price', 1300, 58]];
export function Ads() {
  const [till, set] = useState(0), top = Math.max(...ADS.map((a) => a[1 + till]));
  const order = [...ADS].sort((a, b) => b[1 + till] - a[1 + till]).map((a) => a[0]);
  return <div className="ex"><Tabs names={['What the ad screen says', 'What the till says']} i={till} set={set} /><ul className="ads">{ADS.map((a) => <li key={a[0]} style={{ '--row': order.indexOf(a[0]) }}><b>{a[0]}</b><i style={{ '--w': `${a[1 + till] / top * 100}%` }} /><span>{till ? `${a[2]} sales` : `${a[1].toLocaleString('en-US')} clicks`}</span></li>)}</ul><p className="ex-say">{till ? 'The plain photo pays the rent.' : 'Everybody loves the puppy.'}</p></div>;
}

/* 6 is in glove.jsx. 7. the same information, before and after */
export function Rescue() {
  const [v, set] = useState(46);
  const cells = ['ORD-771??', '3 (or 4)', 'see Ravi', '#REF!', 'OLD DONT USE', '12/11 or 11/12', 'paid?', '₹4,200', 'copy of copy', 'ask Meena', '#VALUE!', 'ORD-772', 'NEW final v7', '???', 'yes', '₹???', 'colour = late', 'ORD-773', 'dup', '#REF!'];
  return <div className="ex"><div className="rescue" style={{ '--v': `${v}%` }}><div className="mess" aria-hidden="true">{cells.map((c, k) => <span key={k} style={{ background: ['#FFF', '#FFE08A', '#FFC2C2', '#CDEBC0', '#FFF'][(k * 7) % 5] }}>{c}</span>)}</div><div className="tidy">{[['Order 771', 'Meena', 'Paid', 'Leaves today'], ['Order 772', 'Ravi', 'Paid', 'On the van'], ['Order 773', 'Ravi', '3 days late', 'Reminder sent']].map((r) => <div key={r[0]}><b>{r[0]}</b>{r.slice(1).map((c) => <span key={c}>{c}</span>)}</div>)}</div><i className="wipe" aria-hidden="true" /></div><input type="range" min="4" max="96" value={v} onChange={(e) => set(+e.target.value)} aria-label="Before and after" className="wiper" /></div>;
}

/* 8. the odd ones */
const ODD = ['A gas cylinder that sends a message when it’s nearly empty.', 'A bot that can read my grandfather’s handwriting.', 'A lobby screen that knows who’s waiting, and for how long.', 'Something that listens to the machine and says when it sounds wrong.'];
export function Odd() {
  const [i, set] = useState(0), [mine, say] = useState('');
  useEffect(() => { if (mine || calm()) return undefined; const t = setTimeout(() => set((i + 1) % ODD.length), 3600); return () => clearTimeout(t); }, [i, mine]);
  return <div className="ex odd"><p className="odd-q" key={mine ? 'me' : i}>{mine || ODD[i]}</p><p className="odd-a">{mine ? 'We like it already.' : 'Yes, probably.'}</p><label htmlFor="odd">Now yours</label><input id="odd" value={mine} maxLength={90} placeholder="I wish something could…" onChange={(e) => { say(e.target.value); wish.text = e.target.value; }} /><a href="/custom/start" className="btn">Ask you about it</a></div>;
}
