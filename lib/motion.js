/* Small helpers shared by the moving parts. They need a window, so only call them from effects and event handlers. */

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const seg = (p, a, b) => clamp((p - a) / (b - a));
export const ease = t => 1 - Math.pow(1 - t, 3);

// True when the visitor has asked their device for less motion
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Each of these starts something and returns the function that stops it, ready to hand back from an effect. */

// Everything that follows the scroll runs once per frame, however many parts are on the page
const frames = new Set();
let queued = false;
export function kick() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; frames.forEach(f => f()); });
}
export function onFrame(f) {
  if (!frames.size) {
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
  }
  frames.add(f);
  kick();
  return () => {
    frames.delete(f);
    if (frames.size) return;
    removeEventListener('scroll', kick);
    removeEventListener('resize', kick);
  };
}

export function onResize(f) {
  addEventListener('resize', f);
  return () => removeEventListener('resize', f);
}

// Lines drawn between words have to be measured again once the real fonts are in
export function onFonts(f) {
  let live = true;
  document.fonts.ready.then(() => { if (live) f(); });
  return () => { live = false; };
}

// Tells f whether el is on screen, each time that changes
export function onView(el, threshold, f) {
  const eye = new IntersectionObserver(seen => f(seen[0].isIntersecting), { threshold });
  eye.observe(el);
  return () => eye.disconnect();
}

export const stopAll = (...stops) => () => stops.forEach(stop => stop());

// Scrolls to a part of the page, clear of the menu and the on-this-page strip
export function scrollToPart(el) {
  if (typeof el === 'string') el = document.getElementById(el);
  if (!el) return;
  const stick = parseFloat(getComputedStyle(document.getElementById('view')).getPropertyValue('--stick')) || 66;
  scrollTo({ top: el.getBoundingClientRect().top + scrollY - stick - 46, behavior: still() ? 'auto' : 'smooth' });
}

// Curve from one box (a) to another (b), in the svg's own pixels
export function wire(svg, a, b, stacked) {
  const o = svg.getBoundingClientRect();
  if (stacked) {
    const ax = a.left + a.width / 2 - o.left, ay = a.bottom - o.top + 2, bx = b.left - o.left + 16, by = b.top - o.top - 3;
    const dy = Math.max(22, (by - ay) / 2);
    return `M${ax} ${ay}C${ax} ${ay + dy},${bx} ${by - dy},${bx} ${by}`;
  }
  const ax = a.right - o.left + 3, ay = a.top + a.height / 2 - o.top, bx = b.left - o.left - 7, by = b.top + b.height / 2 - o.top;
  const dx = Math.max(40, (bx - ax) / 2);
  return `M${ax} ${ay}C${ax + dx} ${ay},${bx - dx} ${by},${bx} ${by}`;
}
