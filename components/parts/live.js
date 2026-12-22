'use client';
/* The real AI on a made-up page. The visitor changes the marked words and presses the button, and the AI reads whatever is there now.
   docs: [{ id, tab, group, head, lines, fields, rec }], made by LiveBand */
import { useEffect, useRef, useState } from 'react';
import { marked } from '@/lib/marked';
import { scrollToPart } from '@/lib/motion';
import { Eye } from '../blocks';
import { send } from '../forms/send';
import { Reading } from './reading';

const WRONG = {
  off: 'The live AI isn’t switched on at the moment. You can still watch a sample being read on this page.',
  busy: 'The AI is busy right now. Try again in a minute.',
  many: 'That is as many readings as one visitor gets in an hour. Come back later, or book a call and we’ll go through one together.',
};

export function Live({ docs }) {
  const [cur, setCur] = useState(0), groups = [...new Set(docs.map(d => d.group))];
  return <>
    {docs.length > 4 ? (
      <p className="lv-pick field"><label htmlFor="lv-pick">Pick a document</label>
        <select id="lv-pick" autoComplete="off" value={cur} onChange={e => setCur(+e.target.value)}>
          {groups.map(g => <optgroup label={g} key={g}>{docs.map((d, i) => d.group === g && <option value={i} key={d.id}>{d.tab}</option>)}</optgroup>)}
        </select>
      </p>
    ) : docs.length > 1 && (
      <div className="seg lv-pick" role="group" aria-label="Pick a document">
        {docs.map((d, i) => <button type="button" aria-pressed={i === cur} key={d.id} onClick={() => setCur(i)}>{d.tab}</button>)}
      </div>
    )}
    {/* the key gives every document a fresh start, and drops an answer that is still on its way for the last one */}
    <Sample doc={docs[cur]} key={docs[cur].id} />
  </>;
}

function Sample({ doc }) {
  const [typed, setTyped] = useState({});   // {key: words} for what the visitor changed
  const [run, setRun] = useState({});       // { busy } while it reads, then { reading, secs } or { error }
  const [secs, setSecs] = useState(0), out = useRef(null);
  const { busy, reading, error } = run, wrong = reading?.checks.filter(c => !c.ok) || [];

  useEffect(() => {
    if (!busy) return;
    const t0 = Date.now(), timer = setInterval(() => setSecs(Math.round((Date.now() - t0) / 1000)), 1000);
    return () => clearInterval(timer);
  }, [busy]);

  // on a phone the draft lands below the screen, so bring it up
  useEffect(() => {
    if ((reading || error) && out.current.getBoundingClientRect().top > innerHeight * .7) scrollToPart(out.current);
  }, [reading, error]);

  async function start() {
    const t0 = Date.now();
    setSecs(0);
    setRun({ busy: true });
    const said = await send('/api/read', { doc: doc.id, changes: typed });
    setRun(said.error ? { error: said.error } : { reading: said, secs: Math.max(1, Math.round((Date.now() - t0) / 1000)) });
  }
  const change = (key, words) => { setTyped({ ...typed, [key]: words }); setRun({}); };

  function box(key, was) {
    const words = typed[key] ?? was, circled = words && wrong.some(c => c.page?.includes(words));
    return (
      <input className={circled ? 'no' : reading ? 'got' : undefined} aria-label={doc.fields.find(f => f.k === key).l} autoComplete="off" spellCheck={false} maxLength={60} key={key}
        value={words} readOnly={busy} style={{ width: `${Math.max(4, words.length) + 1.6}ch` }} onChange={e => change(key, e.target.value)} />
    );
  }

  return <>
    <div className="lv">
      <div>
        <article className={busy ? 'paper lv-doc busy' : 'paper lv-doc'} aria-label="The document">
          <p className="meta-l">{doc.head[0]}<br />{doc.head[1]}</p>
          {doc.lines.map(l => <p key={l}>{marked(l, box)}</p>)}
          <div className="scan"><Eye follow={false} /></div>
        </article>
        <div className="lv-rec"><b>{doc.rec[0]}</b><ul>{doc.rec[1].map(l => <li key={l}>{l}</li>)}</ul></div>
        <div className="row-btns">
          <button type="button" className="btn" disabled={busy} onClick={start}>{busy ? `Reading… ${secs} s` : reading ? 'Read it again' : 'Read this page'}</button>
          {Object.keys(typed).length > 0 && !busy && <button type="button" className="btn ghost" onClick={() => { setTyped({}); setRun({}); }}>Put it back</button>}
        </div>
      </div>
      <div ref={out}>
        <p className="lv-say" role="status">{busy ? 'The AI is reading the page and your records.' : reading ? `Read in ${run.secs} second${run.secs === 1 ? '' : 's'}. ${wrong.length ? `${wrong.length === 1 ? 'One thing needs' : `${wrong.length} things need`} you.` : 'It all matches.'}` : ''}</p>
        {reading ? <Reading reading={reading} />
          : error ? <div className="notice"><p>{WRONG[error] || 'That didn’t work. Try again in a minute.'}</p></div>
            : <div className="lv-wait"><Eye /><p className="hand">{busy ? 'reading…' : 'your draft lands here'}</p></div>}
      </div>
    </div>
    <p className="eg">Made-up page and records, real AI. Please don’t type in anything private.</p>
  </>;
}
