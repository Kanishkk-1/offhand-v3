'use client';
import { useEffect, useState } from 'react';

const ASKS = [
  ['What did we promise Orchid Mills on delivery?', 'Dispatch within 9 working days of the advance. It’s in clause 4 of the March agreement.', 'Orchid-Mills-agreement.pdf, page 2'],
  ['Which supplier raised prices twice this year?', 'Two did: Ganga Packaging in April and August, and Reva Inks in May and September.', '14 price letters'],
  ['Have we done a job like this before?', 'Yes. Job 2107 in 2023: same steel, same coating. It took 11 days, and you noted the primer was slow to dry.', 'Job-2107.xlsx and one photo'],
];
export function PrivateAI() {
  const [plug, setPlug] = useState(true), [i, setI] = useState(0), [n, setN] = useState(999), a = ASKS[i][1];
  useEffect(() => { if (n >= a.length) return undefined; const t = setTimeout(() => setN(n + 2), 22); return () => clearTimeout(t); }, [n, a]);
  return (
    <div className={`box-ai${plug ? '' : ' off'}`}>
      <div className="cable"><button type="button" role="switch" aria-checked={plug} className="plug" onClick={() => setPlug(!plug)}><i aria-hidden="true" />{plug ? 'Internet on' : 'Internet unplugged'}</button><span>{plug ? 'Go on, unplug it.' : 'Still answering. It lives on a computer in your office.'}</span></div>
      <div className="talk"><p className="q">{ASKS[i][0]}</p><p className="a">{a.slice(0, n)}<i className={n < a.length ? 'caret' : ''} /></p><p className="src">{n >= a.length ? `Found in: ${ASKS[i][2]}` : 'Looking through your files…'}</p></div>
      <div className="asks">{ASKS.map(([q], k) => <button type="button" key={q} aria-pressed={k === i} onClick={() => { setI(k); setN(0); }}>{q}</button>)}</div>
    </div>);
}
