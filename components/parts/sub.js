'use client';
/* The on-this-page strip. parts: [id, label] */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { onFrame, scrollToPart, still } from '@/lib/motion';

export function Sub({ name, parts }) {
  const [at, setAt] = useState(-1), row = useRef(null);

  useLayoutEffect(() => {
    const places = parts.map(([id]) => document.getElementById(id));
    const update = () => setAt(places.findLastIndex(el => el && el.getBoundingClientRect().top < innerHeight * .42));
    update();
    return onFrame(update);
  }, [parts]);

  // keep the current part in the middle of the strip
  useEffect(() => {
    const b = row.current.querySelectorAll('button')[at];
    if (b) row.current.scrollTo({ left: b.offsetLeft - row.current.clientWidth / 2 + b.offsetWidth / 2, behavior: still() ? 'auto' : 'smooth' });
  }, [at]);

  return (
    <nav className="sub" aria-label="On this page"><div className="wrap" ref={row}>
      <b>{name}</b>
      {parts.map(([id, label], i) => <button type="button" aria-current={i === at ? 'true' : undefined} key={id} onClick={() => scrollToPart(id)}>{label}</button>)}
    </div></nav>
  );
}
