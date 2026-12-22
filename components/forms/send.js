'use client';
/* Sends a form to our own server, and says plainly what happened. */
import { useRef, useState } from 'react';
import { asText, subjectOf } from '@/lib/answers';
import { SITE } from '@/settings';

const WHY = {
  off: 'This page is not connected to our inbox yet.',
  many: 'A lot was sent from here in a short time.',
  bad: 'Something in it was not accepted.',
  big: 'The files are too big together. The limit is 4 MB.',
  failed: 'Our mail service did not answer.',
};

// Returns what the server says: { ok: true }, a reading from the AI, or { error }
export async function send(url, body) {
  const isForm = body instanceof FormData;
  try {
    const r = await fetch(url, {
      method: 'POST', signal: AbortSignal.timeout(110_000),
      ...(isForm ? { body } : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    });
    const said = await r.json();
    return r.ok ? said : { error: said.error || 'failed' };
  } catch { return { error: 'failed' }; }
}

// [state, go]. state: { busy } while it is on its way, { error } when it did not arrive
export function useSend() {
  const [state, setState] = useState({}), busy = useRef(false);
  async function go(url, body) {
    if (busy.current) return { error: 'busy' };   // a second press while the first is still on its way
    busy.current = true;
    setState({ busy: true });
    const said = await send(url, body);
    busy.current = false;
    setState(said.error ? { error: said.error } : {});
    return said;
  }
  return [state, go];
}

// A box no person can see. Robots fill it in, and the server then turns the message away
export const Trap = () => <label className="trap" aria-hidden="true">Leave this empty<input name="trap" tabIndex={-1} autoComplete="off" /></label>;

// Shown when a message did not arrive. The answers are still there, so the visitor can send them from their own email
export function NotSent({ error, form, answers }) {
  if (!error) return null;
  const letter = `mailto:${SITE.email}?subject=${encodeURIComponent(subjectOf(form, answers))}&body=${encodeURIComponent(asText(form, answers))}`;
  return (
    <div className="notice" role="alert">
      <p><b>That didn’t send.</b> {WHY[error] || WHY.failed} Nothing you typed is lost. You can send it from your own email instead:</p>
      <p className="row-btns" style={{ margin: 0 }}><a className="btn sm ghost" href={letter}>{`Email ${SITE.email}`}</a></p>
    </div>
  );
}
