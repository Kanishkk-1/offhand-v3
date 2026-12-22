'use client';
/* An ink line that draws itself through a list of steps.
   items: [marker, title, paperwork, what happens, 1 = the AI, 0 = your people]. roles={false} leaves the owner tag out */
import { useLayoutEffect, useRef } from 'react';
import { clamp, onFonts, onFrame, onResize, still, stopAll } from '@/lib/motion';
import { Eye } from '../blocks';

export function Timeline({ items, roles = true }) {
  const root = useRef(null);
  useLayoutEffect(() => draw(root.current), []);
  return (
    <div className="tl" ref={root}>
      <svg className="rope" aria-hidden="true"><path className="guide" /><path className="ink" /></svg>
      <div className="pen" />
      {items.map(([marker, title, paperwork, what, ai]) => (
        <article className={ai || !roles ? 'ms ai' : 'ms you'} key={marker}>
          <span className="mk">{marker}</span>
          {roles && <span className="role">{ai ? <><Eye follow={false} />The AI</> : 'your people'}</span>}
          <h3 style={roles ? undefined : { padding: 0 }}>{title}</h3>
          <p className="pw">{paperwork}</p>
          <p>{what}</p>
        </article>
      ))}
    </div>
  );
}

function draw(root) {
  const $ = s => root.querySelector(s), svg = $('.rope'), guide = $('.guide'), ink = $('.ink'), pen = $('.pen');
  const items = [...root.querySelectorAll('.ms')], calm = still();
  let len = 0;
  function build() {
    const h = root.offsetHeight, n = Math.max(4, Math.round(h / 80));
    svg.setAttribute('viewBox', `0 0 40 ${h}`);
    svg.style.height = `${h}px`;
    let d = 'M20 4';
    for (let i = 0; i < n; i++) {
      const y0 = 4 + i * (h - 8) / n, y1 = 4 + (i + 1) * (h - 8) / n;
      d += `Q${i % 2 ? 34 : 6} ${(y0 + y1) / 2} 20 ${y1}`;
    }
    guide.setAttribute('d', d);
    ink.setAttribute('d', d);
    len = ink.getTotalLength();
    ink.style.strokeDasharray = len;
    update();
  }
  function update() {
    if (!len) return;
    const r = root.getBoundingClientRect(), p = calm ? 1 : clamp((innerHeight * .62 - r.top) / r.height);
    ink.style.strokeDashoffset = len * (1 - p);
    const pt = ink.getPointAtLength(len * p);
    pen.style.transform = `translate(${pt.x}px,${pt.y}px)`;
    items.forEach(it => it.classList.toggle('on', it.offsetTop <= pt.y + 4));
  }
  build();
  return stopAll(onResize(build), onFrame(update), onFonts(build));
}
