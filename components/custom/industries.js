'use client';
import { useEffect, useRef, useState } from 'react';
import { calm, gsap, touch } from './motion';
import { Count, HeadRing, Page } from './ui';

// trades: [{ id, name, times, hot }]. hot: the three jobs done most often, as [name, times]
export function Industries({ trades }) {
  const [i, set] = useState(0), card = useRef(null), t = trades[i];
  useEffect(() => { if (touch() || calm()) return undefined; const x = gsap.quickTo(card.current, 'x', { duration: .7, ease: 'power3' }), y = gsap.quickTo(card.current, 'y', { duration: .7, ease: 'power3' }), r = gsap.quickTo(card.current, 'rotate', { duration: .9, ease: 'power3' }); let l = 0; const m = (e) => { x(Math.min(innerWidth - 390, e.clientX + 34)); y(Math.min(innerHeight - 330, e.clientY - 120)); r(Math.max(-9, Math.min(9, (e.clientX - l) * .6))); l = e.clientX; }; addEventListener('pointermove', m, { passive: true }); return () => removeEventListener('pointermove', m); }, []);
  return (
    <Page className="p-list">
      <section className="wrap head" data-hero><HeadRing /><h1 data-in="focus .1">Every business has work <em>nobody should do by hand.</em></h1><p className="lede" data-up="" data-delay=".7">Twelve we’ve mapped so far, fifteen everyday jobs in each.</p></section>
      <section className="wrap names"><ul onPointerLeave={() => card.current.classList.remove('on')}>{trades.map((x, n) => <li key={x.id} data-up=""><a href={`/custom/industries/${x.id}`} onPointerEnter={() => { set(n); card.current.classList.add('on'); }}><span>{x.name}</span><small>{x.times} times a day by hand</small></a></li>)}</ul></section>
      <div className="follow" ref={card} aria-hidden="true"><b>Takes the most hands</b><ol>{t.hot.map(([n, times]) => <li key={n}>{n}<i style={{ '--w': `${times / t.hot[0][1] * 100}%` }} /></li>)}</ol></div>
      <p className="wrap eg">Numbers are made up for a typical business of each kind.</p>
    </Page>);
}

// trade: one of TRADES with its totals, times and later. next: the industry after it
export function Industry({ trade: t, next, parts, sizes }) {
  const [on, set] = useState(false), [f, pick] = useState(1), top = Math.max(...t.jobs.flat().map((j) => j[3])), box = useRef(null);
  useEffect(() => { if (calm()) return; gsap.fromTo(box.current.children, { rotateX: -70, opacity: 0, y: 30 }, { rotateX: 0, opacity: 1, y: 0, transformPerspective: 900, transformOrigin: '50% 0%', duration: .8, ease: 'back.out(1.3)', stagger: .08, clearProps: 'transform' }); }, [f]);
  return (
    <Page className="p-one">
      <section className="wrap head" data-hero><h1 data-in="focus .1">{t.name}</h1><p className="lede" data-up="" data-delay=".6">Fifteen everyday jobs in {t.one}, by hand and by itself. Flip it over.</p></section>
      <section className={`wrap flipper${on ? ' auto' : ''}`}>
        <div className="flip-top"><button type="button" role="switch" aria-checked={on} aria-label="By itself" className="big-switch" onClick={() => set(!on)}><span>By hand</span><span>By itself</span><i aria-hidden="true" /></button><p><Count to={on ? t.later : t.times} className="huge" /><span>times a day,<br />somebody has to do something</span></p></div>
        <div className="tabs" role="tablist" aria-label="Parts of the business">{parts.map((x, i) => <button type="button" role="tab" key={x.id} aria-selected={i === f} onClick={() => pick(i)}>{x.name}</button>)}</div>
        <div className="jobs" ref={box} role="tabpanel">{t.jobs[f].map(([n, now, then, b, a, s]) => <article key={n} className="card" data-tilt=""><small>{sizes[s]} job</small><h3>{n}</h3><div className="two"><p aria-hidden={on}>{now}</p><p aria-hidden={!on}>{then}</p></div><div className="meter"><i style={{ '--w': `${Math.max(2, (on ? a : b) / top * 100)}%` }} /><Count to={on ? a : b} /><span>a day</span></div></article>)}</div>
        <p className="eg">Made-up numbers for {t.size}. Yours is what The 96 finds.</p>
      </section>
      <section className="wrap statement"><p data-read="">{t.note || 'The welcome, the judgement, the apology and the final yes always stay with your people. We only take away what gets in between.'}</p></section>
      <section className="wrap next"><a href={`/custom/industries/${next.id}`}><span>Next</span><h2>{next.name}</h2></a></section>
    </Page>);
}
