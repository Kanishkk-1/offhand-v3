/* A ring of liquid chrome opens from the switch, and you pass through it to the other side.
   The old side stays on top as a still copy with a growing hole in it. The new page is already waiting underneath. */
import { calm, gsap, ScrollTrigger, shots } from './motion';

let still = null;
export function fetchRing() {
  if (!still) { still = new Image(); still.src = '/films/lens.webp'; }
  return shots('lens');
}

function copyOfSide() {
  const side = document.getElementById('side'), copy = side.cloneNode(true), box = document.createElement('div'), veil = document.createElement('div'), drawn = side.querySelectorAll('canvas');
  copy.removeAttribute('id');
  copy.style.width = `${document.documentElement.clientWidth}px`;   // as wide as it was, with or without a scroll bar
  copy.querySelectorAll('iframe,script').forEach(el => el.remove());
  copy.querySelectorAll('canvas').forEach((el, i) => { if (drawn[i].width) el.getContext('2d').drawImage(drawn[i], 0, 0); });
  box.className = 'crossing'; box.inert = true; veil.className = 'crossing-veil';
  box.append(copy, veil);
  document.body.append(box);
  box.scrollTop = scrollY;
  return [box, veil];
}

// go() opens the new page and resolves once it is on the screen
export async function openPortal([x, y], go) {
  const [old, veil] = copyOfSide(), top = () => scrollTo({ top: 0, behavior: 'instant' });
  if (calm()) {
    try { await go(); top(); await gsap.to(old, { opacity: 0, duration: .25 }); } finally { old.remove(); }
    return;
  }
  const cv = document.createElement('canvas'), c = cv.getContext('2d'), W = innerWidth, H = innerHeight, d = Math.min(1.5, devicePixelRatio || 1);
  cv.className = 'crossing-ring'; cv.width = W * d; cv.height = H * d; document.body.append(cv);
  let pics = null; fetchRing().then(l => { pics = l; }).catch(() => {});
  // MID and HOLE: how far the middle of the ring and its opening are from the centre, as a part of the picture's width
  const MID = .31, HOLE = .2, end = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) * MID / HOLE, o = { r: 0, a: 0 };
  let last = performance.now(), hurry = 1;
  const paint = () => {
    const now = performance.now(); o.a += Math.min(60, now - last) / 1000 * 4 * hurry; last = now;
    const r = Math.max(0, o.r);
    old.style.clipPath = `path(evenodd,"M0 0H${W}V${H}H0ZM${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z")`;
    const im = pics ? pics[Math.floor(o.a * 3.2) % pics.length] : still?.complete && still.naturalWidth ? still : null, s = r / MID;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
    if (!im || r < 1) return;
    c.translate(x, y); c.rotate(o.a * .55); c.drawImage(im, -s / 2, -s / 2, s, s);
  };
  gsap.ticker.add(paint);
  try {
    await Promise.all([gsap.to(o, { r: 58, duration: .55, ease: 'back.out(2.2)' }), go()]);
    top();
    const page = document.getElementById('side');
    hurry = 1.5;
    await gsap.timeline().to(o, { r: end, duration: 1.35, ease: 'expo.in' }, 0).to(veil, { opacity: .55, duration: 1, ease: 'power2.in' }, 0)
      .fromTo(page, { scale: 1.16, transformOrigin: `50% ${H / 2}px` }, { scale: 1, duration: 1.7, ease: 'power3.out', clearProps: 'transform,transformOrigin' }, 0)
      .call(() => { old.remove(); }, null, 1.36);
  } finally { gsap.ticker.remove(paint); cv.remove(); old.remove(); ScrollTrigger.refresh(); document.querySelector('main')?.focus({ preventScroll: true }); }
}
