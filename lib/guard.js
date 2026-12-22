/* Keeps robots and floods away from the forms and the AI. Runs on the server only.
   The counts live in memory: each server keeps its own, and a restart clears them. The spending limits in your Claude and Resend accounts are the real backstop. */
const HOUR = 36e5, DAY = 864e5;
const visitors = new Map(), everyone = new Map();

// Hosts put the visitor's own address first in this header
const visitor = request => request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

// Counts one use of `what`. each: how many a visitor gets per hour. all: how many everybody together gets per day. False when it is too many
export function allow(request, what, each, all) {
  if (process.env.NODE_ENV === 'development') return true;   // no limits on your own computer
  const now = Date.now(), who = `${what} ${visitor(request)}`;
  const mine = (visitors.get(who) || []).filter(t => now - t < HOUR), total = (everyone.get(what) || []).filter(t => now - t < DAY);
  if (mine.length >= each || total.length >= all) return false;
  if (visitors.size > 5000) visitors.clear();
  visitors.set(who, [...mine, now]);
  everyone.set(what, [...total, now]);
  return true;
}

// True when the request comes from a page of this site
export function fromHere(request) {
  const site = request.headers.get('sec-fetch-site'), origin = request.headers.get('origin');
  if (site) return site === 'same-origin';
  try { return new URL(origin).host === request.headers.get('host'); } catch { return false; }
}

// One line of plain text, cut to a sensible length. `lines` keeps the line breaks
export const clean = (v, max = 200, lines = false) =>
  String(v ?? '').replace(lines ? /[^\S\n]+/g : /\s+/g, ' ').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '').trim().slice(0, max);

export const isEmail = v => /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:".]+$/.test(v) && v.length < 255;

/* What every route answers with: { ok: true } or { error }. The words a visitor sees for each error are in components/forms/send.js */
const STATUS = { bad: 400, closed: 403, big: 413, kind: 415, many: 429, off: 503, busy: 503 };
export const no = error => Response.json({ error }, { status: STATUS[error] || 502 });
