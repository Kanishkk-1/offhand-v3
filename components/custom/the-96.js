'use client';
import { useEffect, useRef } from 'react';
import { Film } from './film';
import { calm, gsap, ScrollTrigger } from './motion';
import { Btn, Page } from './ui';

const DAYS = [['Watch', 'We sit with your people and follow real jobs, from the first call to the last payment. No workshop, no slides.', 'A map of how work really moves'], ['Map', 'Every copy, chase and retype goes on one map, with the time it takes.', 'The leaks, with hours next to them'], ['Choose', 'What software should do, what people should keep, and what nobody needs to do at all.', 'Three clear lists'], ['Agree', 'We go through it with you, line by line. You decide what gets built first.', 'One page: what, in what order, by when']];
const FAQ = [['Is it paid?', 'Yes. It’s four days of real work, so it has a price. You get it in writing before we start.'], ['Where does it happen?', 'At your place if we can get there, on a video call if we can’t.'], ['Do we have to stop working?', 'Please don’t. We want to see an ordinary day, not a tidy one.'], ['What if you find nothing?', 'Then we’ll say so, and you’ll know the place is in good shape.'], ['Do we have to build with you afterwards?', 'No. The plan is yours. Take it to anyone you like.'], ['Will my team feel watched?', 'We count the work, not the workers. Nobody’s name goes next to a number.']];

export function The96() {
  const road = useRef(null), ball = useRef(null), line = useRef(null), hours = useRef(null);
  useEffect(() => { // one ball rolls down the road as you scroll, and the hours go with it
    const path = line.current, L = path.getTotalLength(), put = (p) => { const q = path.getPointAtLength(L * p), r = path.ownerSVGElement.getBoundingClientRect(); ball.current.style.transform = `translate(${q.x / 100 * r.width}px,${q.y / 1000 * r.height}px)`; path.style.strokeDashoffset = 1 - p; hours.current.textContent = Math.round(p * 96); [...road.current.querySelectorAll('li')].forEach((e, i) => e.classList.toggle('on', p > i / 4 + .03)); };
    if (calm()) { put(1); return undefined; } put(0); const o = { p: 0 }, t = gsap.to(o, { p: 1, ease: 'none', onUpdate: () => put(o.p), scrollTrigger: { trigger: road.current, start: 'top 62%', end: 'bottom 72%', scrub: .7 } }); const a = setTimeout(() => ScrollTrigger.refresh(), 700); return () => { clearTimeout(a); t.scrollTrigger?.kill(); t.kill(); };
  }, []);
  return (
    <Page className="p-96">
      <section className="hero hero-96"><Film name="runb" fps={26} x={.5} y={.6} mobile={[.74, .6]} depth={24} label="Glowing blue balls rolling by themselves through a dark, winding track" />
        <div className="wrap" data-hero><h1 data-in="drop .15">The 96</h1></div>
        <div className="wrap hero-foot" data-hero data-up="kids" data-delay="1.1"><p className="lede">Ninety-six hours inside your business, before we build anything. A paid, four-day assessment that sets the whole thing rolling.</p><Btn href="/custom/start" kind="white">Book my four days</Btn></div></section>
      <section className="wrap road-wrap"><div className="road-say"><h2 data-in="rise">Four days, <em>hour by hour.</em></h2><p className="hours"><span ref={hours}>0</span><small>hours in</small></p></div>
        <div className="road" ref={road}><svg viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true"><path className="rail" d="M50 0C50 60 14 70 14 125S86 250 86 375 14 500 14 625 86 750 86 875 50 940 50 1000" /><path ref={line} pathLength="1" d="M50 0C50 60 14 70 14 125S86 250 86 375 14 500 14 625 86 750 86 875 50 940 50 1000" /></svg><i className="ball" ref={ball} aria-hidden="true" /><ol>{DAYS.map(([n, p, g], i) => <li key={n}><em>{i + 1}</em><h3>{n}</h3><p>{p}</p><b>{g}</b></li>)}</ol></div></section>
      <section className="wrap statement"><p data-read="">You end with one page that says what to automate first, what to leave alone, and what it takes. It’s yours, whether or not we build it.</p></section>
      <section className="wrap questions"><h2 data-in="rise">Before you <em>say yes.</em></h2><div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>)}</div></section>
    </Page>);
}
