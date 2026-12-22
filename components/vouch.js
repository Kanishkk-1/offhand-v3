/* Client reviews and badges. The reviews are in content.js, the badges in settings.js. */
import { BADGES } from '@/settings';

// These clients know Kanishk by name, so every review carries it. Anybody who calls one of them knows who to ask about
export const Letters = ({ reviews }) => (
  <div className="letters">
    {reviews.map(r => (
      <figure className="letter" key={r.url}>
        <h3>{r.h}</h3>
        <blockquote className="q">{`“${r.q}”`}</blockquote>
        <figcaption className="sig">
          <b>{r.n}</b>
          <span>Client of Kanishk at Offhand</span>
          <a className="link" href={r.url} target="_blank" rel="noopener">{new URL(r.url).hostname}</a>
        </figcaption>
      </figure>
    ))}
  </div>
);

export const Seals = () => (
  <div className="seals">
    {BADGES.map(({ name, detail }) => (
      <div className="seal" key={name}>
        <svg viewBox="0 0 74 86" aria-hidden="true"><path d="M24 52L16 82l12-7 8 9 4-28M50 52l8 30-12-7-8 9-4-28" /><circle className="d" cx="37" cy="34" r="29" /><path d="M26 34l8 8 14-17" /></svg>
        <span><b>{name}</b><br />{detail}</span>
      </div>
    ))}
  </div>
);
