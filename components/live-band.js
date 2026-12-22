/* A section where the real AI reads a sample. docs: keys from DOCS in content.js */
import { DOCS, INDUSTRIES } from '@/content';
import { Band, Hd } from './blocks';
import { Live } from './parts/live';

const forLive = id => {
  const { tab, head, lines, fields, rec } = DOCS[id];
  return { id, tab, head, lines, rec, fields: fields.filter(f => f.k).map(({ k, l }) => ({ k, l })), group: INDUSTRIES.find(i => i.sets.includes(id)).n };
};

export const LiveBand = ({ docs, ...band }) => (
  <Band tab="Try it live" {...band}>
    <Hd h="Change the page. <mark>Then let it read.</mark>" p="This one is not a recording. Change anything in yellow, or empty it, and press the button. The AI reads the page, checks the records and leaves a draft." />
    <Live docs={docs.map(forLive)} />
  </Band>
);
