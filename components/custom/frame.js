'use client';
/* What every page of the custom side shares: the background, the menu, the footer, smooth scrolling, and the blue wash between two pages. */
import Lenis from 'lenis';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { Footer } from './footer';
import { animate, calm, gsap, ScrollTrigger, touch } from './motion';
import { Nav } from './nav';

export function Frame({ fonts, trades, children }) {
  const path = usePathname(), router = useRouter(), box = useRef(null), wash = useRef(null), lenis = useRef(null), landed = useRef(null), busy = useRef(false);

  useEffect(() => {
    if (calm() || touch()) return undefined;
    const l = lenis.current = new Lenis({ lerp: .11 }), f = t => l.raf(t * 1000);
    l.on('scroll', ScrollTrigger.update); gsap.ticker.add(f); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(f); gsap.ticker.lagSmoothing(500, 33); l.destroy(); lenis.current = null; };
  }, []);

  useLayoutEffect(() => animate(box.current), [path]);
  useEffect(() => { lenis.current?.resize(); landed.current?.(); }, [path]);

  async function turn(to) {
    if (busy.current || to === path) return;
    busy.current = true;
    const go = () => new Promise(done => {
      const late = setTimeout(done, 8000);
      landed.current = () => { clearTimeout(late); landed.current = null; lenis.current?.scrollTo(0, { immediate: true, force: true }); scrollTo({ top: 0, behavior: 'instant' }); requestAnimationFrame(() => done()); };
      router.push(to);
    });
    try {
      if (calm()) await go();
      else {
        const e = wash.current, p = e.firstElementChild, o = { t: 0, b: 0 };
        const put = () => { const a = 100 - o.t * 100, c = 100 - o.b * 100, k = Math.sin(o.t * Math.PI) * 26, m = Math.sin(o.b * Math.PI) * 26; p.setAttribute('d', `M0 ${a}Q50 ${a - k} 100 ${a}V${c}Q50 ${c - m} 0 ${c}Z`); };
        put(); e.style.display = 'block';
        await gsap.to(o, { t: 1, duration: .55, ease: 'power3.inOut', onUpdate: put });
        await go();
        await gsap.to(o, { b: 1, duration: .7, ease: 'power3.inOut', onUpdate: put });
        e.style.display = 'none';
      }
      box.current?.querySelector('main')?.focus({ preventScroll: true });
    } finally { busy.current = false; }
  }
  const inside = e => { const a = e.target.closest('a[href^="/custom"]'); return a && !a.target ? a.getAttribute('href') : null; };
  function follow(e) {
    const to = inside(e);
    if (!to || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    turn(to);
  }
  return (
    <div className={`custom ${fonts}`} ref={box} onClick={follow} onPointerOver={e => { const to = inside(e); if (to) router.prefetch(to); }}>
      <div className="deep" aria-hidden="true"><i /><i /><i /></div>
      <Nav path={path} />
      {children}
      <Footer path={path} trades={trades} />
      <svg ref={wash} className="wash" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path /><defs><linearGradient id="washg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1238FF" /><stop offset="1" stopColor="#050A2A" /></linearGradient></defs></svg>
    </div>
  );
}
