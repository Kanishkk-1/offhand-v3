'use client';
/* What the AI read, checked, asked and drafted. reading: what read() in lib/engine.js gives back */
import { useLayoutEffect, useRef, useState } from 'react';

const STOPPED = {
  patient: 'This looks like it holds patient details, trial data or an injury report. We don’t take those, so it went no further.',
  export: 'This is marked as export-controlled. Offhand is based in India, so we can’t take it.',
  unreadable: 'Too little of this can be made out. A sharper photo or scan would help.',
};
const same = (a, b) => (a || '').trim().toLowerCase() === (b || '').trim().toLowerCase();

export function Reading({ reading: { stop, fields, checks, question, answers } }) {
  const [picked, setPicked] = useState(null), buttons = useRef(null), pressed = useRef(false);
  // the pressed button is gone, so the keyboard moves on to the one that took its place
  useLayoutEffect(() => { if (pressed.current) buttons.current.querySelector('button').focus({ preventScroll: true }); }, [picked]);
  if (stop) return <div className="notice"><p><b>The AI stopped here.</b> {STOPPED[stop]}</p></div>;

  const pick = i => { pressed.current = true; setPicked(i); };
  const chosen = answers[picked];
  return (
    <div className="sheet rd">
      <h3>What it read</h3>
      <dl>{fields.map((f, i) => (
        <div key={i}><dt>{f.name}</dt><dd>
          {f.value ? <b>{f.value}</b> : <span className="hand">not on the page</span>}
          {f.value && !f.sure && <em>check this</em>}
          {f.value && f.words && !same(f.value, f.words) && <small>{`from “${f.words}”`}</small>}
        </dd></div>
      ))}</dl>
      {checks.length > 0 && <>
        <h3>What it checked</h3>
        <ul>{checks.map((c, i) => <li className={c.ok ? 'ok' : 'no'} key={i}><b>{c.point}{c.ok ? '' : <span className="vh"> does not match</span>}</b> {c.why}</li>)}</ul>
      </>}
      <div className="rd-ask" aria-live="polite">
        <p className="ask-who">{chosen ? 'Done' : question ? 'The AI has a question for you' : 'Nothing to ask. It all matches'}</p>
        {chosen
          ? <div className="paper rd-draft"><p className="meta-l">To: {chosen.to}</p><p>{chosen.draft}</p><i className="stamp" aria-hidden="true">Decided<br />by you</i></div>
          : <p className="ask-h">{question || 'The draft is ready.'}</p>}
        <div className="ask-b" ref={buttons}>
          {chosen
            ? <button type="button" className="btn sm ghost" key="back" onClick={() => pick(null)}>{answers.length > 1 ? 'Try the other answer' : 'Go back'}</button>
            : answers.map((a, i) => <button type="button" className={i ? 'btn sm ghost' : 'btn sm'} key={i} onClick={() => pick(i)}>{a.button}</button>)}
          {chosen && <span className="eg">Nothing is sent from here.</span>}
        </div>
      </div>
    </div>
  );
}
