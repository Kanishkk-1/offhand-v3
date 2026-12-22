/* Sends email through Resend (resend.com). Runs on the server only, and needs a key: see .env.example */
import { SITE } from '../settings.js';

const API = process.env.RESEND_BASE_URL || 'https://api.resend.com';   // only ever changed to test without sending
const TEAM = process.env.MAIL_TO || SITE.email;
const FROM = process.env.MAIL_FROM || `Offhand <${SITE.email}>`;

// Gives back undefined when it worked, and otherwise what went wrong: off (no key yet) or failed
async function post(path, body) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return 'off';
  try {
    const r = await fetch(API + path, {
      method: 'POST', signal: AbortSignal.timeout(20_000),
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    if (r.ok) return;
    console.error(`Resend turned down ${path} (${r.status}):`, (await r.text()).slice(0, 300));
  } catch (e) { console.error(`Resend could not be reached for ${path}:`, e.message); }
  return 'failed';
}

// To us. A reply goes straight to the visitor. files: [{ filename, content }] with content in base64
export const toTeam = ({ subject, text, from, files }) => post('/emails', { from: FROM, to: [TEAM], reply_to: from, subject, text, attachments: files });

// To a visitor who asked for it
export const toVisitor = ({ subject, text, to }) => post('/emails', { from: FROM, to: [to], reply_to: TEAM, subject, text });

// Adds a reader to the newsletter list in Resend. When that fails, the address comes to our inbox instead, so nobody is lost
export async function addReader(email) {
  const wrong = await post('/contacts', { email, unsubscribed: false });
  return wrong === 'failed' ? toTeam({ subject: 'Newsletter: please add a reader', text: `${email} asked for the monthly teardown, but could not be added to the list in Resend. Please add this address by hand.`, from: email }) : wrong;
}
