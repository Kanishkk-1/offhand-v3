'use client';
/* The floating menu of the custom side */
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/settings';
import { SideSwitch } from '../side-switch';
import { calm, gsap } from './motion';
import { Btn, Eye, Roll } from './ui';

export const LINKS = [['/custom/industries', 'Industries'], ['/custom/build', 'What we build'], ['/custom/the-96', 'The 96'], ['/custom/clients', 'Clients']];

export function Nav({ path }) {
  const pill = useRef(null), blob = useRef(null), ring = useRef(null), [open, setOpen] = useState(false), [small, setSmall] = useState(false);
  const slide = (a, time) => gsap.to(blob.current, { x: a.offsetLeft, width: a.offsetWidth, opacity: 1, duration: calm() ? 0 : time, ease: 'elastic.out(1,.73)' });
  // the highlight goes back to the page you are on
  const rest = () => { const a = pill.current?.querySelector('nav [aria-current]'); if (a?.offsetWidth) slide(a, .6); else if (blob.current) gsap.to(blob.current, { opacity: 0, duration: .3 }); };
  useEffect(() => { setOpen(false); rest(); const t = setTimeout(rest, 500); return () => clearTimeout(t); }, [path]); // eslint-disable-line react-hooks/exhaustive-deps
  // smaller on the way down, whole again on the way up. The rim of the eye fills as you read
  useEffect(() => {
    let y = scrollY;
    const f = () => {
      const most = document.documentElement.scrollHeight - innerHeight, d = scrollY - y;
      ring.current?.style.setProperty('stroke-dashoffset', `${1 - Math.min(1, scrollY / Math.max(1, most))}`);
      if (scrollY < 120 || d < -24) { setSmall(false); y = scrollY; } else if (d > 24) { setSmall(true); y = scrollY; }
    };
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, [path]);
  useEffect(() => {
    const k = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', k); document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => { removeEventListener('keydown', k); document.documentElement.style.overflow = ''; };
  }, [open]);
  const here = href => (path === href || path.startsWith(`${href}/`) ? 'page' : undefined);
  return (<>
    <header className={`nav${small && !open ? ' small' : ''}${open ? ' open' : ''}`}>
      <div className="pill" ref={pill}>
        <a className="logo" href="/custom" aria-label="Offhand, custom builds, home"><span className="mark"><Eye /><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16.4" pathLength="1" ref={ring} /></svg></span>ffhand</a>
        <nav aria-label="Main" onPointerLeave={rest}><i className="blob" ref={blob} aria-hidden="true" />{LINKS.map(([href, n]) => <a key={href} href={href} aria-current={here(href)} onPointerEnter={e => slide(e.currentTarget, .55)} onFocus={e => slide(e.currentTarget, .55)} onBlur={rest}><Roll>{n}</Roll></a>)}</nav>
        <SideSwitch side="custom" />
        <Btn href="/custom/start" kind="tiny">Find me a time</Btn>
        <button type="button" className="burger" aria-expanded={open} aria-controls="sheet" aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
    </header>
    <div className={`sheet${open ? ' open' : ''}`} id="sheet" inert={!open}><ol>{[['/custom', 'Home'], ...LINKS, ['/custom/start', 'Find me a time']].map(([href, n], i) => <li key={href} style={{ '--i': i }}><a href={href} onClick={() => setOpen(false)}><em>{i + 1}</em>{n}</a></li>)}</ol><p>{SITE.email}</p></div>
  </>);
}
