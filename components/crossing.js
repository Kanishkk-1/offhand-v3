/* Going from one side of the site to the other. The ring itself, and the animation library it needs, only load when somebody presses the switch. */
export const sideOf = path => (path === '/custom' || path.startsWith('/custom/') ? 'custom' : 'paperwork');

let busy = false, waiting = null;
// Shell calls this each time a new page is on the screen
export const arrived = () => waiting?.();

const open = () => import('./custom/portal');
// called when a pointer comes near the switch, so that everything is ready by the time it is pressed
export const getReady = (router, to) => { router.prefetch(to); open().then(p => p.fetchRing()).catch(() => {}); };

// spot: [x, y], where the ring opens
export async function cross(router, to, spot) {
  if (busy) return;
  busy = true;
  let gone = false;
  const go = () => new Promise(done => {
    const late = setTimeout(done, 8000);
    waiting = () => { clearTimeout(late); waiting = null; requestAnimationFrame(() => requestAnimationFrame(done)); };
    gone = true;
    router.push(to);
  });
  try { await (await open()).openPortal(spot, go); } catch { if (!gone) router.push(to); }
  busy = false;
}
