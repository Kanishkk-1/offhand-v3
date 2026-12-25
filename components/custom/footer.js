'use client';
import { SITE } from '@/settings';
import { LINKS } from './nav';
import { Btn, Roll } from './ui';

// the big line at the bottom of each page
const LINES = { industries: 'Yours isn’t on the list? Good.', build: 'Bring us the odd one.', 'the-96': 'Give us four days.', clients: 'Be the eighth.', start: 'Or just write to us.' };

// key={path}: the letters are split up to animate them, so every page needs a fresh headline
export const Footer = ({ path, trades }) => {
  const page = path === '/custom/industries' ? 'industries' : path.split('/').length === 3 ? path.split('/')[2] : '', mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <footer className="foot">
      <div className="wrap">
        <h2 data-in="rise" key={path}>{LINES[page] || 'Tell us what keeps getting stuck.'}</h2>
        {page === 'start' ? <p className="mail">{mail}</p> : <Btn href="/custom/start" kind="white">Find me a time</Btn>}
        <div className="foot-links"><ul>{LINKS.map(([href, n]) => <li key={href}><a href={href}><Roll>{n}</Roll></a></li>)}</ul><ul className="many">{trades.map(t => <li key={t.id}><a href={`/custom/industries/${t.id}`}><Roll>{t.name}</Roll></a></li>)}</ul></div>
        <div className="foot-end"><span>Offhand, one company with two sides</span><a href="/"><Roll>Go to the paperwork side</Roll></a><a href="/privacy"><Roll>Privacy</Roll></a><span>{mail}</span></div>
      </div>
    </footer>
  );
};
