'use client';
import { useEffect, useRef, useState } from 'react';
import { calm } from './motion';
import { Film } from './film';

/** True while the element is on screen. */
export function useInView(margin = '-20% 0px') { const ref = useRef(null), [on, set] = useState(false); useEffect(() => { const o = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: margin }); o.observe(ref.current); return () => o.disconnect(); }, [margin]); return [ref, on]; }

/** A page. The frame around it (frame.js) makes its data attributes move */
export const Page = ({ className = '', children }) => <main tabIndex={-1} className={`page ${className}`}>{children}</main>;

/** A button whose colour floods in from where the pointer enters. */
export function Btn({ kind = '', children, ...p }) {
  const T = p.href ? 'a' : 'button', flood = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--bx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--by', `${e.clientY - r.top}px`); };
  return <T {...(p.href ? {} : { type: 'button' })} data-pull="" className={`btn ${kind}`} onPointerEnter={flood} onPointerLeave={flood} {...p}><i aria-hidden="true" /><span>{children}</span></T>;
}
/** A link whose letters roll over. */
export const Roll = ({ children }) => <span className="roll"><span>{children}</span><span aria-hidden="true">{children}</span></span>;

/** A number that counts to its value. */
export function Count({ to, className }) {
  const [n, set] = useState(to), last = useRef(to);
  useEffect(() => { if (calm()) { set(to); last.current = to; return undefined; } let raf = 0, t0 = 0; const from = last.current; const f = (t) => { t0 ||= t; const k = Math.min(1, (t - t0) / 700), v = Math.round(from + (to - from) * (1 - (1 - k) ** 3)); last.current = v; set(v); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf); }, [to]);
  return <span className={className}>{n}</span>;
}
/** The chrome ring beside a page's title. It spins up while you scroll. */
export function HeadRing() { const d = useRef(null); useEffect(() => { let y = scrollY; const f = () => { d.current?.kick(Math.min(7, Math.abs(scrollY - y) / 14)); y = scrollY; }; addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []); return <div className="head-ring"><Film name="lens" fps={9} blend drive={d} depth={34} label="A slowly turning chrome ring" intro={(g, b, st) => { g.fromTo(b, { scale: .2, rotate: -90, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform' }); st.kick(8); }} /></div>; }
export const Eye = () => <span className="eye" data-eye="" aria-hidden="true"><i /></span>;
