'use client';
/* The menu, with its two drop-down panels and the Menu button for small screens. What is inside the panels comes from header.js */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [['/demo', 'Demo'], ['/calculator', 'Hours calculator'], ['/how-it-works', 'How it works'], ['/articles', 'Articles'], ['/about', 'About'], ['/book', 'Talk to us']];

export function Menu({ industries, services }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);   // the whole menu, on small screens
  const [panel, setPanel] = useState('');    // the drop-down that is open: its address, or nothing
  const close = () => { setOpen(false); setPanel(''); };

  // every new page starts with the menu closed
  const [shown, setShown] = useState(path);
  if (shown !== path) { setShown(path); close(); }

  useEffect(() => {
    const key = e => { if (e.key === 'Escape') close(); };
    const click = e => { if (!e.target.closest('.ddp,.ddb,.burger')) setPanel(''); };
    addEventListener('keydown', key);
    addEventListener('click', click);
    return () => { removeEventListener('keydown', key); removeEventListener('click', click); };
  }, []);

  // /industries/freight belongs to /industries
  const current = href => (`/${path.split('/')[1]}` === href ? 'page' : undefined);
  const dropdown = (href, label, id, inside) => <>
    <button className="ddb" aria-current={current(href)} aria-expanded={panel === href} aria-controls={id} onClick={() => setPanel(panel === href ? '' : href)}>{label}</button>
    <div className="ddp" id={id} hidden={panel !== href}>{inside}</div>
  </>;

  return (
    <header className={open ? 'nav open' : 'nav'}><div className="wrap">
      {/* on the home page itself, the logo goes back to the top */}
      <Link className="mark" href="/" aria-label="Offhand, home" onClick={() => { if (path === '/') scrollTo(0, 0); }}><span className="eye" data-eye=""><i /></span>ffhand<b>.</b></Link>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>Menu</button>
      <nav className="menu" id="menu" aria-label="Main">
        {dropdown('/industries', 'Industries', 'dd-ind', industries)}
        {dropdown('/services', 'What it does', 'dd-svc', services)}
        {LINKS.map(([href, label]) => <Link href={href} aria-current={current(href)} key={href}>{label}</Link>)}
        <Link className="btn sm" href="/start" style={{ marginLeft: 8 }}>Get started</Link>
      </nav>
    </div></header>
  );
}
