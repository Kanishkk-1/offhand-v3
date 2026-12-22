/* Real documents. Closed until every line on the /data page has an answer: see DATA in settings.js.
   own: the AI reads one document, and the draft is shown and emailed to the visitor. The file is not stored here.
   teardown: up to three documents go to our inbox.
   desk: your own desk at /desk. Only works on your computer, with `npm run dev`. */
import { industry } from '@/lib/trades';
import { read } from '@/lib/engine';
import { allow, clean, fromHere, isEmail, no } from '@/lib/guard';
import { toTeam, toVisitor } from '@/lib/mail';
import { DOCUMENTS_OPEN } from '@/settings';

export const maxDuration = 100;   // seconds, for hosts that stop slow answers
const MOST = 4e6;                 // bytes for everything together. Many hosts refuse more than 4.5 MB

export async function POST(request) {
  const desk = process.env.NODE_ENV === 'development' && new URL(request.url).searchParams.has('desk');
  if (!desk && !DOCUMENTS_OPEN) return no('closed');
  if (!desk && +request.headers.get('content-length') > MOST + 4e5) return no('big');
  const form = await request.formData().catch(() => null);
  if (!form || form.get('trap') || !fromHere(request)) return no('bad');

  const files = form.getAll('file').filter(f => f.size), email = clean(form.get('email'), 254);
  if (!files.length || files.length > 3 || (!desk && !isEmail(email))) return no('bad');
  if (!desk && files.reduce((sum, f) => sum + f.size, 0) > MOST) return no('big');
  if (!desk && !allow(request, 'document', 4, 40)) return no('many');
  const pages = await Promise.all(files.map(async f => ({ name: clean(f.name, 120), data: Buffer.from(await f.arrayBuffer()) })));

  if (form.get('form') === 'teardown') {
    const wrong = await toTeam({ subject: `Three documents to read: ${email}`, text: `${email} sent ${pages.map(p => p.name).join(', ')}.`, from: email, files: pages.map(p => ({ filename: p.name, content: p.data.toString('base64') })) });
    return wrong ? no(wrong) : Response.json({ ok: true });
  }

  const [{ data }] = pages, type = kindOf(data), trade = desk && industry(form.get('trade'));
  if (!type) return no('kind');
  const { usage, ...reading } = await read({
    page: { type, data: data.toString('base64') },
    ...(desk && { records: (form.get('records') || '').slice(0, 60_000), trade: trade?.n, firstRead: Boolean(trade?.reg) }),
  });
  if (reading.error) return no(reading.error);
  const mailed = !desk && !reading.stop && !(await toVisitor({ to: email, subject: 'Your document, read by Offhand’s AI', text: asLetter(reading) }));
  return Response.json({ ...reading, mailed });
}

// What the file really is, from its first bytes. The name of a file can say anything
function kindOf(data) {
  if (data.subarray(0, 1024).includes('%PDF-')) return 'application/pdf';
  if (data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'image/jpeg';
}

// Goes to whatever address was typed in, so links from the document stay out of it
const asLetter = ({ fields, checks, question, answers }) => [
  'This is what the AI read in your document. The website did not store the file.', '',
  ...fields.map(f => `${f.name}: ${f.value ? f.value + (f.sure ? '' : ' (not sure, please check)') : 'not on the page'}`), '',
  ...(checks.length ? ['What it checked:', ...checks.map(c => `${c.ok ? 'OK' : 'LOOK AT THIS'}: ${c.why}`), ''] : []),
  ...(question ? [`It would ask you: ${question}`, ''] : []),
  ...answers.flatMap(a => [`A note it drafted, for ${a.to}:`, a.draft, '']), 'Questions? Just reply to this email.',
].join('\n').replace(/(https?:\/\/|www\.)\S+/gi, '(link left out)');
