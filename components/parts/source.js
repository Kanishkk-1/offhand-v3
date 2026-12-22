'use client';
/* Handwriting: point at a field and see where it came from. notes: one page, or a few to pick from, from NOTES in content.js */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { marked } from '@/lib/marked';
import { onFonts, onResize, onView, still, stopAll, wire } from '@/lib/motion';

const CONFIRMED = 'Confirmed by you. The dot turns green and your choice is kept with the order.';

export function Source({ notes }) {
  const [page, setPage] = useState(0), note = notes[page];
  const [at, setAt] = useState({ row: note.at });   // a new object every time, so pointing at the same row again draws its line again
  const [settled, setSettled] = useState({});       // rows the visitor has dealt with
  const root = useRef(null), touched = useRef(false);

  // once dealt with, a row turns green, or blue when it was sent back to somebody
  const fields = note.fields.map((f, i) => (settled[i] ? { ...f, s: f.done ? 'sent' : 'ok', why: f.done || CONFIRMED } : f));
  const field = fields[at.row];

  const pointAt = row => { touched.current = true; setAt({ row }); };
  // not onPointerEnter: the shade behind a row goes away as the pointer leaves it, and React then misses the pointer arriving at the next one
  const enter = (e, row) => { if (!e.currentTarget.contains(e.relatedTarget)) pointAt(row); };
  const turnTo = i => { touched.current = true; setPage(i); setSettled({}); setAt({ row: notes[i].at }); };
  function confirm() {
    setSettled({ ...settled, [at.row]: true });
    root.current.querySelectorAll('.fld')[at.row].focus();
  }

  // draw the line from the words to the row
  useLayoutEffect(() => {
    const $ = s => root.current.querySelector(s), path = $('.wires path'), key = field.k[field.k.length - 1];
    path.style.transition = 'none';
    path.style.strokeDashoffset = 1;
    if (!key) return;
    const paper = $('.lined'), stacked = $('.src-side').getBoundingClientRect().top > paper.getBoundingClientRect().bottom - 20;
    path.setAttribute('d', wire($('.wires'), paper.querySelector(`[data-k="${key}"]`).getBoundingClientRect(), $('.fld.on').getBoundingClientRect(), stacked));
    path.getBoundingClientRect();   // makes the browser notice the starting point before it moves
    path.style.transition = still() ? 'none' : 'stroke-dashoffset .45s ease-out';
    path.style.strokeDashoffset = 0;
  }, [at, field.k]);

  useEffect(() => {
    let inView = false;
    const again = () => setAt(a => ({ ...a }));
    // moves down the rows by itself until somebody points at one
    const timer = still() ? 0 : setInterval(() => { if (inView && !touched.current) setAt(a => ({ row: (a.row + 1) % notes[0].fields.length })); }, 2600);
    return stopAll(() => clearInterval(timer), onResize(again), onFonts(again), onView(root.current, .4, seen => { inView = seen; }));
  }, [notes]);

  return (
    <div data-oh="source" ref={root}>
      {notes.length > 1 && (
        <div className="seg" role="tablist" aria-label="Pick a page">
          {notes.map((n, i) => <button role="tab" aria-selected={i === page} key={n.tab} onClick={() => turnTo(i)}>{n.tab}</button>)}
        </div>
      )}
      <div className="src-grid">
        <article className="lined" aria-label="Handwritten page" key={page}>
          {note.lines.map(l => <p key={l}>{marked(l, (key, words) => <span className={field.k.includes(key) ? 'hl on' : 'hl'} data-k={key} key={key}>{words}</span>)}</p>)}
        </article>
        <div className="src-side sheet">
          <h3>What the AI read</h3>
          <div className="fields" key={page}>
            {fields.map((f, i) => (
              <button className={i === at.row ? 'fld on' : 'fld'} key={f.l} onPointerOver={e => enter(e, i)} onFocus={() => pointAt(i)} onClick={() => pointAt(i)}>
                <i className={f.s === 'ok' ? 'dot' : `dot ${f.s}`} /><span className="lab">{f.l}</span><span className={f.s === 'none' ? 'val blank' : 'val'}>{f.v}</span>
              </button>
            ))}
          </div>
          <div className="why" aria-live="polite"><p>{field.why}</p><button className="confirm" hidden={field.s !== 'warn'} onClick={confirm}>{field.btn || 'Looks right'}</button></div>
          <p className="legend"><span><i className="dot" />read cleanly</span><span><i className="dot warn" />check this</span><span><i className="dot none" />not on the page</span></p>
        </div>
        <svg className="wires" aria-hidden="true"><path pathLength="1" /></svg>
      </div>
      <p className="eg">Made-up page. Point at a row, or tap it.</p>
    </div>
  );
}
