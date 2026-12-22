/* npm run check-ai: does the AI still see what it should?
   It reads every sample twice: as it is, with the problem planted in it, and with that problem put right. The first has to raise the problem, the second has to pass.
   Run it after a change to lib/engine.js or to a sample. It needs a Claude key, and prints what it cost. For one or two samples: npm run check-ai po coa */
import { DOCS } from '../content.js';
import { read, sample } from '../lib/engine.js';

try { process.loadEnvFile(new URL('../.env.local', import.meta.url)); } catch { /* no such file. A sign-in on this computer works too */ }

// What puts the planted problem right. A quote request always asks for the price, so rfq has none
const RIGHT = {
  cert: 'AMS 4027', po: '$1.92', inv: '$0.00', tender: 'nothing extra', coa: '0.04 %', coaf: 'negative', coi: 'Marlow Build Inc', payapp: '10 %', policy: 'included', loss: 'November 20',
  cred: 'complete, no gaps', supply: '14 boxes', dhr: '510 issued, 500 used, 10 destroyed', steri: '25', batch: '9,760 of 10,000', kit: '2 to 25 °C',
};
// The extra on this one is on the rate sheet, so the AI may add it without asking. It has to end up in the price
const PRICED = { tender: '1,775' };
const PRICE = { in: 4 / 1e6, out: 20 / 1e6 };   // US dollars per token for claude-opus-5-6

const pick = process.argv.slice(2), ids = Object.keys(DOCS).filter(id => !pick.length || pick.includes(id));
const jobs = ids.flatMap(id => (RIGHT[id] ? [[id], [id, RIGHT[id]]] : [[id]]));
let wrong = 0, cost = 0;

// Gives back what is wrong with a reading, or nothing
function problem(r, planted, fixed, priced) {
  if (r.error) return r.error === 'off' ? 'no Claude key, or no credit left. See .env.example' : r.error;
  if (r.stop) return `it stopped: ${r.stop}`;
  const red = r.checks.filter(c => !c.ok), empty = r.fields.filter(f => !f.value).map(f => f.name), quoted = JSON.stringify(red).toLowerCase();
  if (fixed) return red.length ? `it should pass, but it says: ${red.map(c => c.why).join(' ')}` : empty.length ? `it did not find: ${empty.join(', ')}` : '';
  if (priced && JSON.stringify(r.answers).includes(priced)) return '';
  if (!r.question) return 'it asked nothing';
  if (planted.words && !quoted.includes(planted.words.toLowerCase())) return `it missed ${planted.words}. It says: ${red.map(c => c.why).join(' ')}`;
  return empty.filter(name => name !== planted.name).length ? `it did not find: ${empty.join(', ')}` : '';
}

async function work() {
  for (let job; (job = jobs.shift());) {
    const [id, right] = job, { k, l: name } = DOCS[id].fields.find(f => f.flag), t0 = Date.now();
    const words = k && DOCS[id].lines.join(' ').split(`[[${k}|`)[1].split(']]')[0];   // the planted words, as they stand on the page
    const r = await read(sample(id, right ? { [k]: right } : {})), said = problem(r, { name, words }, right, PRICED[id]);
    if (said) wrong++;
    if (r.usage) cost += (r.usage.input_tokens + (r.usage.cache_creation_input_tokens || 0)) * PRICE.in + r.usage.output_tokens * PRICE.out;
    console.log(`${said ? 'WRONG' : 'ok   '} ${id}${right ? `, ${name.toLowerCase()} set to ${right}` : ''} (${Math.round((Date.now() - t0) / 1000)} s) ${said || (r.question || 'It all matches')}`);
  }
}
await Promise.all(Array.from({ length: 4 }, work));   // four at a time
console.log(wrong ? `\n${wrong} need a look.` : '\nEvery sample was read the way it should be.', `Cost: about $${cost.toFixed(2)}`);
process.exitCode = wrong ? 1 : 0;
