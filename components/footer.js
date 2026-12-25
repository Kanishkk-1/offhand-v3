/* The closing offer, the drawing and the footer links. */
import Link from 'next/link';
import { INDUSTRIES, SERVICES } from '@/content';
import { DOCUMENTS_OPEN, SITE } from '@/settings';
import { TeardownForm } from './forms/document-forms';
import { NewsForm } from './forms/news-form';

const LINKS = [['/demo', 'Demo'], ['/calculator', 'Hours calculator'], ['/systems', 'Your software'], ['/how-it-works', 'How it works'], ['/articles', 'Articles'], ['/about', 'About'], ['/data', 'Your documents'], ['/privacy', 'Privacy']];

const Links = ({ title, items }) => <div><h3>{title}</h3><ul>{items.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>;

export const Footer = () => (
  <footer className="foot">
    <section className="teardown"><div className="wrap td-grid">
      <div><h2>Send three documents. <em>Watch the AI read them.</em></h2><p>You get a two-minute video back within 24 hours: what it read, what it checked and what it would ask you. Free, and no call needed.</p></div>
      <TeardownForm open={DOCUMENTS_OPEN} />
    </div></section>
    <div className="fold" aria-hidden="true">fold here</div>
    <div className="wrap">
      <div className="fm">
        <div><div className="bigm" role="img" aria-label="Offhand"><span className="eye" data-eye=""><i /></span><span aria-hidden="true">ffhand.</span></div><p className="still">still keeping an eye on your paperwork</p></div>
        <Scene />
      </div>
      <div className="fcols">
        <Links title="Industries" items={INDUSTRIES.map(i => [`/industries/${i.slug}`, i.n])} />
        <Links title="What it does" items={SERVICES.map(s => [`/services/${s.slug}`, s.name])} />
        <Links title="Offhand" items={LINKS} />
        <div><h3>Talk to us</h3><ul>
          <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          <li><Link href="/book">Pick a time to talk</Link></li>
          <li><Link href="/start">Get a plan and a price</Link></li>
          <li><a href="/custom">Not paperwork? See custom builds</a></li>
        </ul></div>
        <div className="news"><h3>One teardown a month</h3><p>One real kind of document, taken apart: what the AI reads, what it checks and where it gets stuck.</p><NewsForm /></div>
      </div>
    </div>
  </footer>
);

// A desk at night: the lamp is on, the in tray is empty
const Scene = () => (
  <svg className="scene" viewBox="0 0 460 300" aria-hidden="true">
    <path className="lt" d="M288 150l60-26 34 138H176z" />
    <circle className="sh" cx="62" cy="62" r="36" /><path className="ln" d="M62 32v7M62 85v7M32 62h7M85 62h7M62 62V41M62 62l8 14" />
    <path className="ln" d="M6 262h448M40 262v34M420 262v34" />
    <path className="sh" d="M22 222h128l-10 40H32z" /><path className="ln" d="M26 236h120M22 222l12-14h104l12 14" /><text x="66" y="254">IN: empty</text>
    <g className="moth"><path className="ln" d="M84 196c-8-9-13 1-2 3-11 3-5 12 3 3 8 9 14 0 3-3 11-2 5-12-4-3z" style={{ stroke: '#FFD84A' }} /></g>
    <path className="pg" d="M206 212l112-5 3 9-113 5zM203 202l113-2 2 9-112 4zM208 193l111-6 3 9-112 5zM204 183l112-2 2 9-112 4zM207 174l112-5 3 9-113 5z" />
    <path className="pg" d="M214 132l98-6 10 42-112 8z" /><g transform="translate(-9 1) rotate(-6 262 152)"><path d="M228 138h70v24h-70z" fill="none" stroke="#C4281C" strokeWidth="2.6" /><text className="st" x="233" y="155">APPROVED</text></g>
    <path className="sh" d="M194 222h136l-10 40H204z" /><path className="ln" d="M198 236h128" /><text x="236" y="254">OUT</text>
    <path className="ln" d="M404 254l-26-76 36-58-62-26" /><circle className="sh" cx="378" cy="178" r="5" /><circle className="sh" cx="414" cy="120" r="5" />
    <path className="sh" d="M334 84l30 14-16 26-60 26 10-46z" /><path className="sh" d="M374 262c0-11 60-11 60 0z" />
  </svg>
);
