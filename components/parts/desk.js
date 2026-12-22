'use client';
/* A document is read, checked and approved as you scroll. docs: a few from DOCS in content.js */
import { useLayoutEffect, useRef, useState } from 'react';
import { marked } from '@/lib/marked';
import { clamp, ease, onFonts, onFrame, seg, still, stopAll, wire } from '@/lib/motion';
import { Eye, Html } from '../blocks';

const OK = ['Approve', 'Approved', 'Approved<br>by you'];
const highlight = (key, words) => <span className="hl" data-k={key} key={key}>{words}</span>;

export function Desk({ docs }) {
  const [cur, setCur] = useState(0), root = useRef(null), doc = docs[cur], ok = doc.ok || OK;
  useLayoutEffect(() => play(root.current, doc, ok), [doc, ok]);

  // key={cur} gives a new document fresh paper: nothing drawn on the last one is left behind
  return (
    <div className="desk" ref={root}><div className="desk-pin"><div className="wrap desk-stage">
      {docs.length > 1 && (
        <div className={docs.length > 5 ? 'seg many' : 'seg'} role="tablist" aria-label="Example document">
          {docs.map((d, i) => <button role="tab" aria-selected={i === cur} key={d.tab} onClick={() => setCur(i)}>{d.tab}</button>)}
        </div>
      )}
      <div className="desk-grid">
        <article className="paper in" aria-label="Incoming document">
          <div className="doc" key={cur}>
            <p className="meta-l">{doc.head[0]}<br />{doc.head[1]}</p>
            {doc.lines.map(l => <p key={l}>{marked(l, highlight)}</p>)}
          </div>
          <div className="scan"><Eye follow={false} /></div>
        </article>
        <article className="sheet out" aria-label="Draft made by the AI">
          <h3><span className="out-name">{doc.out}</span><small className="out-ref">{doc.ref}</small></h3>
          <div className="rows" key={cur}>
            {doc.fields.map(f => (
              <div className="row" key={f.l}>
                <span className="lab">{f.l}</span>
                <span className="val"><span className="v">{f.v}</span>{f.calc && <em className="from">{`from your ${doc.from}`}</em>}</span>
                {f.flag ? <span /> : <svg className="tick" viewBox="0 0 20 20"><path pathLength="1" d="M3 11l5 5L17 4" /></svg>}
              </div>
            ))}
          </div>
          <p className="note hand">{doc.note}</p>
          <div className="act">
            <span className="approve">{ok[0]}</span>
            <svg className="cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 9-6.5 1.6L9.6 20z" fill="#0B1F4B" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          </div>
          <Html as="div" className="stamp" html={ok[2]} />
        </article>
        <svg className="wires" aria-hidden="true" key={cur}>{doc.fields.map(f => <path pathLength="1" key={f.l} />)}<path className="ring" pathLength="1" /></svg>
      </div>
      <ol className="steps"><li>1. It lands in your inbox</li><li>2. The AI reads it</li><li>3. It checks your records</li><li>4. You say yes, then it goes out</li></ol>
      <p className="eg">Made-up example. Keep scrolling to play it.</p>
    </div></div></div>
  );
}

// Moves every piece to where it belongs for the current scroll position. Styles are set straight on the elements, because this runs on every frame
function play(root, doc, ok) {
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const paper = $('.in'), out = $('.out'), svg = $('.wires'), scan = $('.scan'), steps = $$('.steps li'), pin = $('.desk-pin'), stage = $('.desk-stage');
  const note = $('.note'), approve = $('.approve'), cursor = $('.cursor'), stamp = $('.stamp');
  const rows = $$('.row'), paths = [...svg.children], loop = paths.pop(), calm = still();
  const spans = doc.fields.map(f => (f.k ? paper.querySelector(`[data-k="${f.k}"]`) : null)), linked = spans.filter(Boolean);

  function update() {
    const r = root.getBoundingClientRect(), pinned = pin.getBoundingClientRect().height, top = parseFloat(getComputedStyle(pin).top) || 0, room = r.height - pinned;
    const p = calm || room < 40 ? 1 : clamp((top - r.top) / room);
    // on a small screen the page is taller than the window, so it slides up from the document to the draft as you scroll
    const over = calm ? 0 : Math.max(0, stage.offsetHeight - pinned + 14);
    stage.style.transform = over ? `translateY(${(over * (.5 - seg(p, .12, .64))).toFixed(1)}px)` : '';
    const stacked = out.getBoundingClientRect().top > paper.getBoundingClientRect().bottom - 20;
    const n = linked.length, slot = .5 / n;
    let li = 0;
    doc.fields.forEach((f, i) => {
      const row = rows[i], v = row.querySelector('.v'), path = paths[i], sp = spans[i];
      if (sp) {
        const t = seg(p, .06 + li * slot, .06 + (li + 1) * slot), wt = seg(t, .25, .7);
        li++;
        sp.style.backgroundSize = `${clamp(t * 2.5) * 100}% 78%`;
        path.setAttribute('d', wire(svg, sp.getBoundingClientRect(), row.querySelector('.val').getBoundingClientRect(), stacked));
        path.style.strokeDashoffset = 1 - wt;
        path.style.opacity = t >= 1 ? .16 : wt > 0 ? 1 : 0;
        v.style.clipPath = `inset(0 ${(1 - seg(t, .6, 1)) * 100}% 0 0)`;
      } else {
        const t = seg(p, .56, .62);
        v.style.clipPath = `inset(0 ${(1 - t) * 100}% 0 0)`;
        row.classList.toggle('calc-on', t > .5);
        path.style.opacity = 0;
      }
      row.classList.toggle('done', p > .58 + i * .014);
    });
    // the blue reading line and its eye follow the words being read
    const f = clamp((p - .06) / .5) * (n - 1), i0 = Math.floor(f), s0 = linked[i0], s1 = linked[Math.min(n - 1, i0 + 1)];
    const y0 = s0.offsetTop + s0.offsetHeight / 2, y1 = s1.offsetTop + s1.offsetHeight / 2;
    scan.style.transform = `translateY(${y0 + (y1 - y0) * (f - i0)}px)`;
    scan.style.opacity = p < .58 ? 1 : 0;
    // red pen around the value that fails a check
    const fr = rows[doc.fields.findIndex(x => x.flag)].querySelector('.v').getBoundingClientRect(), o = svg.getBoundingClientRect();
    const cx = fr.left + fr.width / 2 - o.left, cy = fr.top + fr.height / 2 - o.top, rx = fr.width / 2 + 12, ry = fr.height / 2 + 7;
    loop.setAttribute('d', `M${cx - rx} ${cy + 2}c0 ${-ry * 1.4},${rx * 2} ${-ry * 1.5},${rx * 2} -2c0 ${ry * 1.5},${-rx * 2} ${ry * 1.4},${-rx * 2 + 6} -5`);
    loop.style.strokeDashoffset = 1 - seg(p, .62, .7);
    const nt = seg(p, .68, .74);
    note.style.opacity = nt;
    note.style.transform = `translateY(${(1 - nt) * 8}px)`;
    const ct = ease(seg(p, .76, .84));
    cursor.style.opacity = p > .755 && p < .99 ? 1 : 0;
    cursor.style.transform = `translate(${(1 - ct) * 110}px,${(1 - ct) * 80}px)`;
    approve.classList.toggle('press', p > .85);
    approve.textContent = ok[p > .85 ? 1 : 0];
    const st = seg(p, .88, .95);
    stamp.style.opacity = clamp(st * 3);
    stamp.style.transform = `rotate(-8deg) scale(${2.2 - 1.2 * ease(st)})`;
    const step = p < .06 ? 0 : p < .56 ? 1 : p < .76 ? 2 : 3;
    steps.forEach((s, i) => s.classList.toggle('on', i === step));
  }

  update();
  return stopAll(onFrame(update), onFonts(update));
}
