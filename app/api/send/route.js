/* Where the forms send their messages: to our inbox, to the newsletter list, or to the visitor who asked for the hours report. */
import { asText, fieldsOf, isForm, isPhone, subjectOf } from '@/lib/answers';
import { allow, clean, fromHere, isEmail, no } from '@/lib/guard';
import { reportText } from '@/lib/hours';
import { addReader, toTeam, toVisitor } from '@/lib/mail';
import { calcTrades } from '@/lib/trades';
import { SITE } from '@/settings';

const LONGEST = { docs: 900, note: 3000, off: 3000 };   // every other answer is cut at 200 letters

export async function POST(request) {
  if (+request.headers.get('content-length') > 30_000) return no('big');
  const body = await request.json().catch(() => null), custom = body?.form === 'custom', email = clean(custom ? body.reach : body?.email, 254);
  // `trap` is a box no person can see, so only robots fill it in
  if (!body || body.trap || !fromHere(request) || !(isEmail(email) || (custom && isPhone(email)))) return no('bad');
  if (!allow(request, 'mail', 8, 90)) return no('many');
  const wrong = await deliver(body, email);
  return wrong ? no(wrong) : Response.json({ ok: true });
}

// Gives back undefined when it worked, and otherwise what went wrong
function deliver(body, email) {
  if (body.form === 'news') return addReader(email);
  if (body.form === 'report') return report(body, email);
  if (!isForm(body.form)) return 'bad';
  const answers = Object.fromEntries(fieldsOf(body.form).map(key => [key, clean(body[key], LONGEST[key] || 200, key === 'note' || key === 'off')]));
  if ('name' in answers && !answers.name) return 'bad';
  return toTeam({ subject: subjectOf(body.form, answers), text: asText(body.form, answers), from: isEmail(email) ? email : undefined });   // without an email there is nobody to reply to: the number is in the message
}

// Goes to whatever address was typed in, so it only holds our own words and numbers
function report({ ind, picks, rev }, email) {
  const trade = ind && calcTrades(ind)[0];
  if (!trade) return 'bad';
  const number = (v, least, most) => Math.min(most, Math.max(least, Math.round(+v) || 0));
  const known = [...trade.docs, ...trade.office].filter(([name]) => Array.isArray(picks?.[name])).map(([name]) => [name, [0, 1].map(i => number(picks[name][i], 0, 2000))]);
  if (!known.length) return 'bad';
  const text = `${reportText(trade.name, Object.fromEntries(known), number(rev, 1, 15))}\n\nThese are your own numbers, put into the calculator at ${SITE.url}/calculator\nQuestions? Just reply to this email.`;
  return toVisitor({ to: email, subject: 'Your Offhand hours report', text });
}
