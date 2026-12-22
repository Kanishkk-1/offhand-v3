/* A section with the reading desk in it. docs: keys from DOCS in content.js */
import { DOCS } from '@/content';
import { Band, Hd } from './blocks';
import { Desk } from './parts/desk';

export const DeskBand = ({ h, p, docs, ...band }) => <Band {...band} wide><div className="wrap"><Hd h={h} p={p} /></div><Desk docs={docs.map(d => DOCS[d])} /></Band>;
