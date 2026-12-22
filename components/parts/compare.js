'use client';
/* The same order by hand and by AI. Drag the eye, or use the arrow keys on it */
import { useEffect, useRef, useState } from 'react';
import { clamp, onView, still } from '@/lib/motion';
import { Eye } from '../blocks';

const KEYS = { ArrowLeft: -4, ArrowRight: 4, Home: -100, End: 100 };

export function Compare() {
  const [x, setX] = useState(50), root = useRef(null), drag = useRef(false), touched = useRef(false);
  const slide = v => setX(clamp(v, 5, 95));
  const follow = e => { const r = root.current.getBoundingClientRect(); slide((e.clientX - r.left) / r.width * 100); };
  const drop = () => { drag.current = false; };

  function grab(e) {
    drag.current = touched.current = true;
    try { root.current.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ }
    follow(e);
  }
  function press(e) {
    const d = KEYS[e.key];
    if (!d) return;
    e.preventDefault();
    touched.current = true;
    slide(x + d);
  }

  // one small wiggle the first time it comes into view, so people see it moves
  useEffect(() => {
    let frame = 0;
    const stop = onView(root.current, .6, seen => {
      if (!seen || touched.current || still()) return;
      stop();
      const t0 = performance.now();
      (function step(t) {
        const k = (t - t0) / 1700;
        if (touched.current) return;
        if (k >= 1) return slide(50);
        slide(50 + Math.sin(k * Math.PI * 2) * 24);
        frame = requestAnimationFrame(step);
      })(t0);
    });
    return () => { stop(); cancelAnimationFrame(frame); };
  }, []);

  return <>
    <div className="cmp sheet" style={{ '--x': `${x}%` }} ref={root} onPointerDown={grab} onPointerMove={e => { if (drag.current) follow(e); }} onPointerUp={drop} onPointerCancel={drop}>
      <div className="cmp-a">
        <div className="cmp-top"><div><span className="who">Typed by hand</span><div className="big">3 slips, 1 blank</div></div></div>
        <div className="sticky" style={{ left: '37.5%', top: 18, transform: 'rotate(4deg)' }}>which price list??</div>
        <div className="sticky" style={{ left: '23%', top: 126, transform: 'rotate(-4deg)', background: '#FFB8A8', width: 176 }}>did Sam enter this already?</div>
        <div className="cmp-rows">
          <div className="cr"><span className="l">Customer</span><span>Kester HVAC <span className="typo">Suply</span><i className="side">sp?</i></span><span /></div>
          <div className="cr"><span className="l">Item</span><span>copper elbow <span className="typo">CE-27</span><i className="side">or CE-22?</i></span><span /></div>
          <div className="cr"><span className="l">Quantity</span><span><span className="typo">210</span><i className="side">120? check PDF</i></span><span /></div>
          <div className="cr"><span className="l">Unit price</span><span>$1.84<i className="side">old list?</i></span><span /></div>
          <div className="cr"><span className="l">Needed by</span><span><i className="side" style={{ marginLeft: 0 }}>forgot this one</i></span><span /></div>
        </div>
      </div>
      <div className="cmp-b">
        <div className="cmp-top"><div><span className="who">Read by the AI</span><div className="big">2 questions for you</div></div></div>
        <div className="cmp-rows">
          <div className="cr"><span className="l">Customer</span><span>Kester HVAC Supply</span><span className="ok">✓</span></div>
          <div className="cr"><span className="l">Item</span><span>copper elbow CE-22</span><span className="ok">✓</span></div>
          <div className="cr"><span className="l">Quantity</span><span>120</span><span className="flag">96 in stock</span></div>
          <div className="cr"><span className="l">Unit price</span><span>$1.84</span><span className="flag">contract $1.92</span></div>
          <div className="cr"><span className="l">Needed by</span><span>February 6</span><span className="ok">✓</span></div>
        </div>
      </div>
      <div className="cmp-h">
        <div className="knob" role="slider" tabIndex={0} aria-label="Slide between typed by hand and read by the AI" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(x)} onKeyDown={press}><Eye /></div>
      </div>
    </div>
    <p className="eg">Made-up example of one order, done both ways.</p>
  </>;
}
