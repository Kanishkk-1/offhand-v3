/* Lists worked out from content.js, so they follow by themselves when an industry is added. */
import { INDUSTRIES, OFFICE, OTHER } from '@/content';

// How many industries there are, as a word
export const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'][INDUSTRIES.length] || String(INDUSTRIES.length);

export const industry = slug => INDUSTRIES.find(i => i.slug === slug);

// The questions the AI asks on the home page and the demo, one from each industry
export const MIXED_ASKS = [
  ['distribution', 0], ['freight', 0], ['construction', 0], ['machine-shops', 0], ['medical-devices', 0],
  ['chemicals-food', 0], ['insurance', 0], ['pharma-diagnostics', 1], ['healthcare', 2],
].map(([slug, n]) => industry(slug).asks[n]);

// Office paperwork every business has, minus anything the industry already lists under its own name
function officeOf(trade) {
  const names = trade.docs.map(d => d[0]).join('|');
  return OFFICE.filter(([name]) => !(name === 'Timesheets' && /timesheets/i.test(names)) && !(name === 'New-hire paperwork' && /new-hire/i.test(names)));
}

/* What the calculator and the start form need to know. With a slug you get that industry alone, and the form or calculator stops asking which one you are in. */
const pick = slug => [...INDUSTRIES, OTHER].filter(t => !slug || t.slug === slug);

export const calcTrades = slug => pick(slug).map(t => ({ slug: t.slug, name: t.n, color: t.c, docs: t.docs.map(d => d.slice(0, 3)), office: officeOf(t) }));

export const formTrades = slug => pick(slug).map(t => ({
  slug: t.slug, name: t.n, reg: t.reg, docs: t.docs.map(d => d[0]),
  systems: t.sys && `${t.sys[0]}, ${t.sys[t.sys.length - 2]} or a spreadsheet`,
}));
