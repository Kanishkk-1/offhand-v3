'use client';
/* How we do what we do, as one living picture. Light leaves the business, passes what we watch, goes through the ring,
   comes out as the fix, lands on the screen and loops back. Picking a problem lights only the path it needs. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { calm, gsap } from './motion';
import { Btn, useInView } from './ui';
import { Film } from './film';

const WATCH = [['Search', ['rankings', 'AI answers', 'content gaps']], ['Your site', ['speed', 'ease of use', 'enquiries']], ['Demand', ['cost per sale', 'ads', 'channels']], ['The daily grind', ['reply time', 'copying', 'manual hours']]];
const FIX = [['Get found', ['Google', 'ChatGPT'], 'found'], ['Get chosen', ['websites', 'brand'], 'chosen'], ['Get customers', ['ads', 'social', 'marketing'], 'bought'], ['Run itself', ['AI agents', 'apps', 'CRM'], 'done']];
const STAGES = ['Plug in', 'Watch', 'Find the leak', 'Fix it', 'See it work'];
const ASKS = [
  { q: 'Not sure. Find it for me', on: [0, 1, 2, 3], say: ['We connect to what you already use. Nothing to install.', 'We watch all four places where money and hours slip away.', 'Everything runs through one question: which leak costs you most?', 'Then we build the fix, starting with the biggest one.', 'You see it working on one screen. And we never stop checking.'] },
  { q: 'We don’t show up on Google or ChatGPT', on: [0], tag: 'Missing from AI answers for 7 of 10 questions buyers ask', say: ['We connect your site and Search Console.', 'We ask Google and ChatGPT what your buyers ask, and see who comes up.', 'We find the questions where you should be the answer, and aren’t.', 'We write and build the pages that make you the answer.', 'You watch yourself climb, question by question.'] },
  { q: 'Visitors come, but nobody enquires', on: [1], tag: 'Half of phone visitors leave before the form loads', say: ['We connect your site and your enquiries.', 'We follow what visitors do, and where they give up.', 'We find the exact step that loses them.', 'We rebuild that step so saying yes is easy.', 'You see enquiries arrive from the visitors you already had.'] },
  { q: 'Ads burn cash and leads don’t come', on: [2], tag: 'One ad brings most of the sales on a tenth of the money', say: ['We connect your ads and your till.', 'We follow each advert all the way to a sale.', 'We find what you’re paying for that never sells.', 'We move the money to what works, and make more of it.', 'You see what each new customer cost you.'] },
  { q: 'We’re drowning in manual work', on: [3], tag: '21 hours a week go on follow-ups done by hand', say: ['We connect your inbox, WhatsApp and spreadsheets.', 'We count every copy, chase and retype in a week.', 'We find the job that eats the most hours.', 'We build an agent or an app that does it for you.', 'You see the hours come back. Your people do too.'] },
];
const LONG = 11.5, AT = [0, 2, 4.3, 6.4, 8.9]; // seconds: the whole round, and when each stage begins

export function Machine() {
  const [ask, setAsk] = useState(0), [stage, setStage] = useState(0), [paused, setPaused] = useState(false), [box, seen] = useInView('-12% 0px');
  const pic = useRef(null), svg = useRef(null), cv = useRef(null), ring = useRef(null), clock = useRef(0), st = useRef({}); st.current = { ask, paused: paused || !seen, on: ASKS[ask].on };
  const still = useMemo(calm, []);
  const pick = (i) => { setAsk(i); clock.current = .01; setStage(still ? 2 : 0); setPaused(false); };

  useEffect(() => {
    const root = pic.current, S = svg.current, c = cv.current.getContext('2d'); let P = [], W = 0, H = 0, raf = 0, last = 0, now = -1;
    const at = (q, side) => { const e = root.querySelector(q).getBoundingClientRect(), o = root.getBoundingClientRect(); return [e.left - o.left + e.width / 2, (side === 'top' ? e.top : side === 'bottom' ? e.bottom : e.top + e.height / 2) - o.top]; };
    const curve = (a, b) => { const m = (b[1] - a[1]) * .55; return `M${a[0]} ${a[1]}C${a[0]} ${a[1] + m} ${b[0]} ${b[1] - m} ${b[0]} ${b[1]}`; };
    const lay = () => { // measure the boxes, draw the curves between them
      const o = root.getBoundingClientRect(); if (!o.width) return; W = o.width; H = o.height; const d = Math.min(2, devicePixelRatio || 1); cv.current.width = W * d; cv.current.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
      const top = at('.m-you', 'bottom'), core = at('.m-core'), R = root.querySelector('.m-core').offsetWidth * .33, end = at('.m-screen', 'top'), list = [];
      for (let i = 0; i < 4; i++) { const w1 = at(`.w${i}`, 'top'), w2 = at(`.w${i}`, 'bottom'), f1 = at(`.f${i}`, 'top'), f2 = at(`.f${i}`, 'bottom'), dx = (i - 1.5) * R * .5; list.push([curve([top[0] + (w1[0] - top[0]) * .25, top[1]], w1), i, .5], [curve(w2, [core[0] + dx, core[1] - R]), i, 2.7], [curve([core[0] + dx, core[1] + R], f1), i, 5.1], [curve(f2, [end[0] + (f2[0] - end[0]) * .25, end[1]]), i, 7.5]); }
      const y = at('.m-you'), z = at('.m-screen'), edge = W - 3; const zr = root.querySelector('.m-screen').getBoundingClientRect().right - o.left, yr = root.querySelector('.m-you').getBoundingClientRect().right - o.left; list.push([`M${zr} ${z[1]}C${edge + 6} ${z[1]} ${edge} ${z[1] - 40} ${edge} ${z[1] - 90}L${edge} ${y[1] + 90}C${edge} ${y[1] + 40} ${edge + 6} ${y[1]} ${yr} ${y[1]}`, -1, 9.7]);
      S.setAttribute('viewBox', `0 0 ${W} ${H}`); S.innerHTML = list.map(([p, i]) => `<path d="${p}" class="${i < 0 ? 'back' : `p${i}`}"/>`).join('');
      P = [...S.children].map((e, n) => { const L = e.getTotalLength(), k = 90, pts = Array.from({ length: k + 1 }, (_, j) => { const p = e.getPointAtLength(L * j / k); return [p.x, p.y]; }); return { pts, i: list[n][1], t: list[n][2], L }; });
    };
    const spot = (p, u) => { const v = Math.max(0, Math.min(.9999, u)) * (p.length - 1), i = Math.floor(v), f = v - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f]; };
    const comet = (p, u, size, a, tail = .3) => { for (let j = 0; j < 22; j++) { const v = u - tail * j / 22; if (v < 0 || v > 1) continue; const [x, y] = spot(p.pts, v), k = (1 - j / 22) ** 1.7; c.globalAlpha = a * k; c.fillStyle = j < 2 ? '#F2F6FF' : j < 7 ? '#7FA0FF' : '#2B50FF'; c.beginPath(); c.arc(x, y, size * (.3 + .7 * k), 0, 7); c.fill(); if (!j) { const g = c.createRadialGradient(x, y, 0, x, y, size * 6); g.addColorStop(0, 'rgba(90,130,255,.75)'); g.addColorStop(1, 'rgba(30,60,255,0)'); c.fillStyle = g; c.globalAlpha = a; c.beginPath(); c.arc(x, y, size * 6, 0, 7); c.fill(); } } };
    const draw = (t, w) => { c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; const on = st.current.on;
      P.forEach((p, n) => { const live = p.i < 0 || on.includes(p.i); // a slow drift of dust everywhere, and the comet itself where it matters
        if (p.i >= 0) for (let q = 0; q < 2; q++) { const u = (w * .11 + q * .5 + n * .137) % 1, [x, y] = spot(p.pts, u); c.globalAlpha = (live ? .55 : .14) * Math.sin(u * Math.PI); c.fillStyle = '#8FAAFF'; c.beginPath(); c.arc(x, y, 1.5, 0, 7); c.fill(); }
        if (!live) return; for (let q = 0; q < 3; q++) { const k = (t - p.t - (p.i < 0 ? 0 : p.i * .09) - q * .24) / (p.i < 0 ? 1.5 : 1.35); if (k > 0 && k < 1.35) comet(p, k * k * (3 - 2 * Math.min(1, k)), q ? 3 : 4.4, 1 - q * .28); } });
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; };
    const loop = (ts) => { raf = requestAnimationFrame(loop); const dt = last ? Math.min(.05, (ts - last) / 1000) : 0; last = ts; if (st.current.paused) return; clock.current = (clock.current + dt) % LONG; const t = clock.current; draw(t, ts / 1000); let s = 0; AT.forEach((a, i) => { if (t >= a) s = i; }); if (s !== now) { now = s; setStage(s); if (s === 2) { ring.current?.kick(9); } } };
    lay(); const ro = new ResizeObserver(lay); ro.observe(root); document.fonts.ready.then(lay); if (still) { setStage(2); } else raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [still]);

  // boxes answer when the light arrives
  useEffect(() => { if (still) return; const q = ['.m-you', '.m-watch .live', '.m-core .film', '.m-fix .live', '.m-screen'][stage], els = pic.current.querySelectorAll(q); gsap.fromTo(els, { scale: stage === 2 ? 1.16 : 1.05 }, { scale: 1, duration: 1.1, ease: 'elastic.out(1,.5)', stagger: .06, overwrite: true }); }, [stage, ask, still]);

  const A = ASKS[ask], live = (i) => (A.on.includes(i) ? ' live' : ' off');
  return (
    <section className={`machine s${stage}`} id="how" ref={box}>
      <div className="wrap machine-grid">
        <div className="machine-say">
          <h2 data-in="rise">Find the leak. Fix the leak. <em>Keep it fixed.</em></h2>
          <p className="lede">We plug into your business, find where money and hours are leaking, and build what stops it. Then we keep watching.</p>
          <fieldset className="asks"><legend>What’s going on in yours?</legend>{ASKS.map((a, i) => <button type="button" key={a.q} aria-pressed={i === ask} onClick={() => pick(i)}><i aria-hidden="true" /><span>{a.q}</span></button>)}</fieldset>
          <Btn href="/custom/the-96">Find my leak</Btn>
        </div>
        <div className="machine-side">
          <div className="say-now"><ol className="stages">{STAGES.map((s, i) => <li key={s} className={i === stage ? 'on' : i < stage ? 'past' : ''}><button type="button" onClick={() => { clock.current = AT[i] + .02; setStage(i); }}>{s}</button></li>)}</ol>
          <p className="caption" key={`${ask}${stage}`} aria-live="off">{A.say[stage]}</p></div>
          <div className="pic" ref={pic}>
            <svg ref={svg} aria-hidden="true" className={A.on.map((i) => `l${i}`).join(' ')} /><canvas ref={cv} aria-hidden="true" />
            <div className="node m-you"><h3>Your business</h3><p>{['Website', 'Google', 'Orders', 'Ads', 'CRM', 'Inbox', 'WhatsApp', 'Spreadsheets', 'Your team'].map((x) => <span key={x}>{x}</span>)}</p></div>
            <div className="m-row m-watch">{WATCH.map(([n, l], i) => <div key={n} className={`node w${i}${live(i)}`}><h3>{n}</h3><p>{l.map((x) => <span key={x}>{x}</span>)}</p></div>)}</div>
            <div className="m-core"><Film name="lens" fps={9} blend drive={ring} label="A ring of liquid chrome, where everything we learn passes through" /><b>Offhand</b>{A.tag ? <q key={ask}>For example: {A.tag}</q> : null}</div>
            <div className="m-row m-fix">{FIX.map(([n, l], i) => <div key={n} className={`node f${i}${live(i)}`}><h3>{n}</h3><p>{l.map((x) => <span key={x}>{x}</span>)}</p></div>)}</div>
            <div className="node m-screen"><h3>Your live screen</h3><p>{['money in', 'new leads', 'cost per customer', 'hours saved'].map((x, i) => <span key={x}><svg viewBox="0 0 40 14" aria-hidden="true"><path pathLength="1" d={['M1 12L9 9l7 2 8-6 7 1 8-5', 'M1 11l8 1 7-5 8 1 7-5 8-1', 'M1 2l8 2 7 0 8 4 7 1 8 3', 'M1 13l8-2 7 0 8-6 7 0 8-4'][i]} /></svg>{x}</span>)}</p></div>
            <small className="feeds">feeds the next check</small>
          </div>
          <div className="machine-foot"><span>Made-up findings, real method.</span><button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Play motion' : 'Pause motion'}</button></div>
        </div>
      </div>
    </section>);
}
