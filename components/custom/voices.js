'use client';
/* All seven clients, one voice at a time. Swipe, use the arrows, or pick a name. */
import { useEffect, useRef, useState } from 'react';
import { calm, gsap, SplitText } from './motion';
import { useInView } from './ui';

const TIME = 7;
export function Voices({ people: PEOPLE }) {
  const [i, set] = useState(0), [box, seen] = useInView('-25% 0px'), quote = useRef(null), dir = useRef(1), hold = useRef(false), bar = useRef(null), x0 = useRef(null), p = PEOPLE[i];
  const go = (n) => { dir.current = n > i ? 1 : -1; set((n + PEOPLE.length) % PEOPLE.length); };
  useEffect(() => { if (calm()) return undefined; const s = SplitText.create(quote.current, { type: 'words' }), t = gsap.fromTo(s.words, { opacity: 0, y: 26 * dir.current, rotate: 5 * dir.current, filter: 'blur(9px)' }, { opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)', duration: .9, ease: 'power3.out', stagger: .035 }); return () => { t.kill(); s.revert(); }; }, [i]);
  useEffect(() => { if (calm() || !seen) return undefined; const t = gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: TIME, ease: 'none', onComplete: () => { dir.current = 1; set((n) => (n + 1) % PEOPLE.length); } }); const id = setInterval(() => t.paused(hold.current), 120); return () => { clearInterval(id); t.kill(); }; }, [i, seen]);
  return (
    <section className="voices" ref={box} aria-roledescription="carousel" aria-label="What clients say" onPointerEnter={(e) => { hold.current = e.pointerType === 'mouse'; }} onPointerLeave={() => { hold.current = false; }} onFocus={() => { hold.current = true; }} onBlur={() => { hold.current = false; }}
      onPointerDown={(e) => { x0.current = e.clientX; }} onPointerUp={(e) => { const d = e.clientX - (x0.current ?? e.clientX); if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); }}>
      <div className="wrap">
        <figure><blockquote key={i} ref={quote}>“{p.say}”</blockquote><figcaption key={`c${i}`}><b>{p.n}</b><a href={p.url} target="_blank" rel="noopener">{p.site}</a></figcaption></figure>
        <div className="voice-nav"><button type="button" aria-label="Previous client" onClick={() => go(i - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7l-7 7 7 7" /></svg></button><ul>{PEOPLE.map((q, n) => <li key={q.n}><button type="button" aria-current={n === i} onClick={() => go(n)}>{q.n}{n === i ? <i ref={bar} aria-hidden="true" /> : null}</button></li>)}</ul><button type="button" aria-label="Next client" onClick={() => go(i + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7l7 7-7 7" /></svg></button></div>
      </div>
    </section>);
}
