'use client';
/* Where paperwork comes from, what it is checked against and where it lands. data: see PLUG in content.js */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { onFonts, onResize, onView, still, stopAll, wire } from '@/lib/motion';
import { Icon } from '../art';

export function Plug({ data }) {
  const [at, setAt] = useState({ path: 0 });   // a new object every time, so picking the same example again draws its lines again
  const root = useRef(null), touched = useRef(false);
  const [, from, checks, to, sentence] = data.paths[at.path];

  const column = (title, col, names, on) => (
    <div className="pcol"><h3>{title}</h3>{names.map((name, i) => (
      <div className={on.includes(i) ? 'pit on' : 'pit'} data-c={col} key={name}><Icon of={name} /><span>{name}</span></div>
    ))}</div>
  );

  useLayoutEffect(() => connect(root.current, true), [at]);

  useEffect(() => {
    let inView = false;
    // moves on to the next example by itself until somebody picks one
    const timer = still() ? 0 : setInterval(() => { if (inView && !touched.current) setAt(a => ({ path: (a.path + 1) % data.paths.length })); }, 5200);
    const again = () => connect(root.current, false);
    return stopAll(
      () => clearInterval(timer), onResize(again), onFonts(again),
      onView(root.current, .35, seen => { if (seen && !inView) connect(root.current, true); inView = seen; }),
    );
  }, [data]);

  return (
    <div ref={root}>
      <div className="seg" role="tablist" aria-label="Pick an example">
        {data.paths.map(([label], i) => <button role="tab" aria-selected={i === at.path} key={label} onClick={() => { touched.current = true; setAt({ path: i }); }}>{label}</button>)}
      </div>
      <div className="plug">
        {column('It comes in from', 'a', data.in, [from])}
        {column('The AI checks it against', 'b', data.rec, checks)}
        {column('It lands in', 'c', data.out, [to])}
        <svg className="wires" aria-hidden="true" />
      </div>
      <p className="plug-say" aria-live="polite">{sentence}</p>
    </div>
  );
}

// Draws the lines between the lit boxes, left to right
function connect(root, animate) {
  const svg = root.querySelector('.wires');
  const boxes = col => [...root.querySelectorAll(`.pit.on[data-c=${col}]`)].map(el => el.getBoundingClientRect());
  svg.innerHTML = '';
  if (getComputedStyle(svg).display === 'none') return;   // small screens stack the columns and have no lines
  const [from] = boxes('a'), checks = boxes('b'), [to] = boxes('c');
  const lines = [...checks.map(c => wire(svg, from, c)), ...checks.map(c => wire(svg, c, to))];
  svg.innerHTML = lines.map(d => `<path pathLength="1" d="${d}"/>`).join('');
  [...svg.children].forEach((line, i) => {
    if (animate && !still()) {
      line.getBoundingClientRect();   // makes the browser notice the starting point before it moves
      line.style.transition = `stroke-dashoffset .5s ${i < checks.length ? 0 : .45}s ease-out`;
    }
    line.style.strokeDashoffset = 0;
  });
}
