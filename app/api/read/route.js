/* The live samples: a visitor changes a made-up page and the AI reads it. No real documents come through here. */
import { DOCS } from '@/content';
import { read, sample } from '@/lib/engine';
import { allow, clean, fromHere, no } from '@/lib/guard';

export const maxDuration = 100;   // seconds, for hosts that stop slow answers

export async function POST(request) {
  if (+request.headers.get('content-length') > 5000) return no('big');
  const body = await request.json().catch(() => null);
  if (!body || !fromHere(request) || !Object.hasOwn(DOCS, body.doc)) return no('bad');
  if (!allow(request, 'read', 12, 250)) return no('many');
  // short pieces of plain text only. Brackets go, because the AI gets the page between tags
  const changes = Object.fromEntries(Object.entries(body.changes ?? {}).slice(0, 20).map(([key, words]) => [key, clean(words, 60).replace(/[<>[\]{}|]/g, '')]));
  const { usage, ...reading } = await read(sample(body.doc, changes));
  return reading.error ? no(reading.error) : Response.json(reading);
}
