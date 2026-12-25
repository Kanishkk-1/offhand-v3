/* Everything that moves goes through here. With Reduce Motion on, pages show their finished look and only move when a visitor asks. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(ScrollTrigger, SplitText);
export { gsap, ScrollTrigger, SplitText };
// both are false while the page is made on the server
export const calm = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const touch = () => typeof window !== 'undefined' && matchMedia('(hover: none)').matches;

const cache = new Map();
/** The pictures of a 3D scene, loaded once and shared by every page. */
export function shots(name) {
  if (!cache.has(name)) cache.set(name, fetch(`/films/${name}.json`).then((r) => r.json()).then((l) => Promise.all(l.map((s) => createImageBitmap(new Blob([Uint8Array.from(atob(s), (k) => k.charCodeAt(0))], { type: 'image/webp' }))))));
  return cache.get(name);
}

const INTROS = {
  rise: (el, d) => { const s = SplitText.create(el, { type: 'lines,words', mask: 'lines', linesClass: 'ln' }); return gsap.from(s.words, { yPercent: 118, rotate: 4, duration: 1.15, ease: 'expo.out', stagger: .05, delay: d }); },
  focus: (el, d) => { const s = SplitText.create(el, { type: 'words,chars' }); return gsap.from(s.chars, { opacity: 0, filter: 'blur(16px)', y: 34, scale: 1.25, duration: 1.1, ease: 'power3.out', stagger: { each: .026, from: 'random' }, delay: d }); },
  drop: (el, d) => { const s = SplitText.create(el, { type: 'words,chars' }); return gsap.from(s.chars, { y: -innerHeight * .6, duration: 1.15, ease: 'bounce.out', stagger: .045, delay: d }); },
};

/** Brings a page to life by its data attributes. Returns a function that puts everything back.
    data-in: how a heading arrives. data-up: slides up. data-read: lights up word by word. data-marquee: runs sideways.
    data-pull: leans to the pointer. data-tilt: tips under it. Inside [data-hero] it plays at once, elsewhere when it comes on screen */
export function animate(root) {
  if (calm()) return () => {};
  const off = []; let dead = false;
  const ctx = gsap.context(() => {}, root);
  document.fonts.ready.then(() => { if (dead) return; root.classList.add('lit'); ctx.add(() => {
    const all = (q) => root.querySelectorAll(q), when = (el, extra) => (el.closest('[data-hero]') ? null : { trigger: el, start: 'top 87%', once: true, ...extra });
    all('[data-in]').forEach((el) => { const [k, d = 0] = el.dataset.in.split(' '); if (el.closest('[data-hero]')) INTROS[k](el, +d); else ScrollTrigger.create({ trigger: el, start: 'top 87%', once: true, onEnter: () => ctx.add(() => INTROS[k](el, +d)) }); });
    all('[data-up]').forEach((el) => gsap.from(el.dataset.up === 'kids' ? [...el.children] : el, { y: 48, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, delay: +(el.dataset.delay || 0), scrollTrigger: when(el), clearProps: 'transform,opacity' }));
    // words light up one by one as they are read
    all('[data-read]').forEach((el) => { const s = SplitText.create(el, { type: 'words' }); gsap.fromTo(s.words, { opacity: .13 }, { opacity: 1, ease: 'none', stagger: .1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: .5 } }); });
    all('[data-drift]').forEach((el) => gsap.fromTo(el, { yPercent: +el.dataset.drift }, { yPercent: -el.dataset.drift, ease: 'none', scrollTrigger: { trigger: el, scrub: .8 } }));
    all('[data-marquee]').forEach((el) => { const t = gsap.to(el, { xPercent: -50, duration: +el.dataset.marquee, ease: 'none', repeat: -1 }); ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { gsap.to(t, { timeScale: (s.direction < 0 ? -1 : 1) * (1 + Math.min(5, Math.abs(s.getVelocity()) / 350)), duration: .25, overwrite: true }); gsap.to(t, { timeScale: 1, duration: 1.4, delay: .25 }); } }); });
    ScrollTrigger.refresh(); }); });

  if (!touch()) {
    // buttons lean towards the pointer, cards tilt and catch its light
    root.querySelectorAll('[data-pull]').forEach((el) => { const x = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3' }), y = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3' }); const m = (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .28); y((e.clientY - r.top - r.height / 2) * .38); }, l = () => { x(0); y(0); }; el.addEventListener('pointermove', m); el.addEventListener('pointerleave', l); off.push(() => { el.removeEventListener('pointermove', m); el.removeEventListener('pointerleave', l); }); });
    const tilt = (e) => { const c = e.target.closest?.('[data-tilt]'); if (!c || !root.contains(c)) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--mx', `${x * 100}%`); c.style.setProperty('--my', `${y * 100}%`); gsap.to(c, { rotateY: (x - .5) * 9, rotateX: (.5 - y) * 9, transformPerspective: 900, duration: .5, ease: 'power3', overwrite: 'auto' }); };
    const rest = (e) => { const c = e.target.closest?.('[data-tilt]'); if (c && !c.contains(e.relatedTarget)) gsap.to(c, { rotateX: 0, rotateY: 0, duration: .9, ease: 'elastic.out(1,.5)' }); };
    root.addEventListener('pointermove', tilt); root.addEventListener('pointerout', rest); off.push(() => { root.removeEventListener('pointermove', tilt); root.removeEventListener('pointerout', rest); });
  }
  return () => { dead = true; root.classList.remove('lit'); off.forEach((f) => f()); ctx.revert(); };
}
