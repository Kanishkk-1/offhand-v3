/* The pieces every page is made of: the page itself, sections with a folder tab, headings, buttons and lists. */
import Link from 'next/link';
import { Children, cloneElement } from 'react';

// Words that carry a little HTML, such as <mark> in a heading. Only ever used with text from this project
export const Html = ({ as: Tag, html, ...rest }) => <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;

// The blinking eye. The pupil follows the pointer, see shell.js
export const Eye = ({ follow = true }) => <span className="eye" data-eye={follow ? '' : undefined} aria-hidden="true"><i /></span>;

// A gap only Offhand can fill, shown in [square brackets]. Never make one up
export const Ph = ({ children }) => <span className="ph">{`[${children}]`}</span>;

// `sub` leaves room for the on-this-page strip under the menu
export const Page = ({ sub, children }) => <main id="view" className={sub ? 'has-sub enter' : 'enter'}>{children}</main>;

// The coloured top of a page. `side` sits next to the words, otherwise a big eye peeks in
export const Phead = ({ h, p, crumb, className = '', side, eye = !side, children }) => (
  <section className={`phead ${className}`}>
    <div className={side ? 'wrap ph-grid' : 'wrap'}>
      <div>
        {crumb && <p className="crumb">{crumb}</p>}
        <Html as="h1" html={h} />
        {p && <p className="lede">{p}</p>}
        {children}
      </div>
      {side}
    </div>
    {eye && <span className="over" aria-hidden="true"><Eye /></span>}
  </section>
);

// Wrap a page's sections in this. It moves each folder tab along a little, so sections can be added or reordered freely
const TAB_STOPS = [0, 26, 52, 13, 39, 62];
export const Bands = ({ children }) => Children.toArray(children).map((band, i) => cloneElement(band, { at: TAB_STOPS[i % TAB_STOPS.length] }));

// One section: background, tab name and content. `wide` lets a part run full width
export const Band = ({ bg, tab, id, at, wide, children }) => (
  <section className={`band b-${bg}`} id={id} style={{ '--at': at }}>
    <div className="tabrow"><div className="wrap"><span className="tab">{tab}</span></div></div>
    {wide ? children : <div className="wrap">{children}</div>}
  </section>
);

export const Hd = ({ h, p }) => <div className="hd"><Html as="h2" html={h} />{p && <p>{p}</p>}</div>;

export const Split = ({ h, p, children }) => <div className="split"><Hd h={h} p={p} /><div>{children}</div></div>;

// kind: ghost, hi, sm
export const Btn = ({ href, kind, children }) => <Link className={kind ? `btn ${kind}` : 'btn'} href={href}>{children}</Link>;

export const List = ({ items, kind = 'tick-list', style }) => <ul className={kind} style={style}>{items.map(x => <li key={x}>{x}</li>)}</ul>;

// items: [question, answer]
export const Faq = ({ items }) => (
  <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><Html as="p" html={a} /></details>)}</div>
);
