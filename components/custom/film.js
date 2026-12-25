'use client';
/* A 3D scene played picture by picture on a canvas. A still shows until the pictures arrive, and stays with Reduce Motion on.
   `drive` is a ref: drive.current.speed changes how fast it turns, drive.current.kick(n) gives it a push. */
import { useEffect, useRef } from 'react';
import { calm, gsap, shots } from './motion';

export function Film({ name, small, fps = 24, x = .5, y = .5, mobile, blend = false, label, className = '', drive, depth = 0, intro }) {
  const box = useRef(null), canvas = useRef(null), still = useRef(null);
  useEffect(() => {
    const cv = canvas.current, c = cv.getContext('2d'), st = { at: 0, speed: 1, push: 0, seen: true, kick(n) { st.push = Math.max(st.push, n); } }; let l = null, dead = false; if (drive) drive.current = st;
    const draw = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!l || !w) return; const d = Math.min(1.75, devicePixelRatio || 1), W0 = Math.round(w * d), H0 = Math.round(h * d); if (cv.width !== W0 || cv.height !== H0) { cv.width = W0; cv.height = H0; }
      const n = l.length, i = ((st.at % n) + n) % n, a = l[Math.floor(i)], b = l[Math.floor(i + 1) % n], s = Math.max(W0 / a.width, H0 / a.height), W = a.width * s, H = a.height * s, px = innerWidth < 820 && mobile ? mobile : [x, y], X = (W0 - W) * px[0], Y = (H0 - H) * px[1];
      c.clearRect(0, 0, W0, H0); c.globalAlpha = 1; c.drawImage(a, X, Y, W, H); if (blend && i % 1 > .03) { c.globalAlpha = i % 1; c.drawImage(b, X, Y, W, H); } };
    const tick = (_, dt) => { if (!l || !st.seen || calm()) return; st.push *= Math.exp(-dt / 700); st.at += Math.min(60, dt) / 1000 * fps * (st.speed + st.push); draw(); };
    shots(small && innerWidth < 820 ? small : name).then((r) => { if (dead) return; l = r; draw(); if (still.current) still.current.style.visibility = 'hidden'; if (intro && !calm()) intro(gsap, box.current, st); }).catch(() => {});
    gsap.ticker.add(tick); const io = new IntersectionObserver(([e]) => { st.seen = e.isIntersecting; }); io.observe(cv); const ro = new ResizeObserver(draw); ro.observe(cv);
    let move; if (depth && !calm()) { const qx = gsap.quickTo(cv, 'x', { duration: 1.2, ease: 'power3' }), qy = gsap.quickTo(cv, 'y', { duration: 1.2, ease: 'power3' }); move = (e) => { qx((.5 - e.clientX / innerWidth) * depth); qy((.5 - e.clientY / innerHeight) * depth); }; addEventListener('pointermove', move, { passive: true }); }
    return () => { dead = true; gsap.ticker.remove(tick); io.disconnect(); ro.disconnect(); if (move) removeEventListener('pointermove', move); };
  }, [name]); // eslint-disable-line react-hooks/exhaustive-deps
  return <div ref={box} className={`film ${className}`}><img ref={still} src={`/films/${name}.webp`} alt="" style={{ objectPosition: `${x * 100}% ${y * 100}%` }} /><canvas ref={canvas} role="img" aria-label={label} /></div>;
}
