'use client';
/* Red pen checks that mark the paper as they scroll past. checks: see SERVICES in content.js */
import { useLayoutEffect, useRef } from 'react';
import { onFrame, still } from '@/lib/motion';

export function Checks({ checks: [title, lines, cards] }) {
  const root = useRef(null), kind = Object.fromEntries(lines.map(l => [l[0], l[2]]));
  useLayoutEffect(() => mark(root.current), []);
  return (
    <div className="chk-grid" ref={root}>
      <article className="paper chk-paper" aria-label="Example document">
        <h3>{`${title}, made-up example`}</h3>
        {lines.map(([key, line, result, note]) => (
          <div className="pl" data-line={key} data-kind={result} key={key}>
            <span className="t">{line}</span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d={result === 'ok' ? 'M3 11l5 5L17 4' : 'M10 2.5v10M10 17v.6'} /></svg>
            <em className="n hand">{note}</em>
          </div>
        ))}
      </article>
      <div className="chk-list">
        {cards.map(([key, question, rule, example]) => (
          <article className="chk" data-line={key} data-kind={kind[key]} key={key}>
            <h3>{question}</h3><p>{rule}</p><p className="ex"><b>Example:</b>{` ${example}`}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function mark(root) {
  const cards = [...root.querySelectorAll('.chk')], calm = still();
  const lines = cards.map(c => root.querySelector(`.pl[data-line="${c.dataset.line}"]`));
  function update() {
    const mid = innerHeight * .52;
    let at = -1, best = Infinity;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid);
      if (d < best) { best = d; at = i; }
    });
    if (cards[0].getBoundingClientRect().top > innerHeight * .78) at = -1;
    if (calm) at = cards.length - 1;
    cards.forEach((c, i) => {
      c.classList.toggle('on', calm || i === at);
      lines[i].classList.toggle('on', i <= at);
    });
  }
  update();
  return onFrame(update);
}
