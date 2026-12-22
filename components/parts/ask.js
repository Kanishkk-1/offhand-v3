'use client';
/* The AI asks a question, the visitor answers. asks: see INDUSTRIES in content.js */
import { useLayoutEffect, useRef, useState } from 'react';
import { marked } from '@/lib/marked';
import { Eye, Html } from '../blocks';

const circled = (key, words) => <span className={words.length > 12 ? 'circ long' : 'circ'} key={key}>{words}</span>;

export function Ask({ asks }) {
  const [at, setAt] = useState({ i: 0 });   // i: which question. answer: which button was pressed. secs: how long that took
  const { i, answer, secs, dealt } = at, ask = asks[i], done = answer !== undefined;
  const clock = useRef(0), buttons = useRef(null);

  // the clock starts when the visitor reaches for the card
  const reach = () => { clock.current ||= performance.now(); };

  function reply(n) {
    const s = clock.current ? Math.max(1, Math.round((performance.now() - clock.current) / 1000)) : 0;
    setAt({ i, answer: n, secs: s <= 40 ? s : 0, moved: true });
  }
  function next() {
    clock.current = performance.now();
    setAt({ i: (i + 1) % asks.length, dealt: true, moved: true });
  }
  // the pressed button is gone, so the keyboard moves on to the one that took its place
  useLayoutEffect(() => { if (at.moved) buttons.current.querySelector('button').focus({ preventScroll: true }); }, [at]);

  return (
    <div className={done ? 'ask ok' : dealt ? 'ask deal' : 'ask'} onPointerOver={reach} onFocus={reach}>
      <span className="peek"><Eye /></span>
      <article className="paper ask-doc"><small>{ask.d}</small><p className="ask-l">{marked(ask.l, circled)}</p></article>
      <article className="ask-rec"><small>{`${ask.r[0]} says`}</small><p className="ask-rv">{ask.r[1]}</p></article>
      <div className="sheet ask-q" aria-live="polite">
        <p className="ask-who">{done ? 'Done' : 'The AI has a question for you'}</p>
        <p className="ask-h">{done ? ask.a[answer][1] : ask.q}</p>
        <div className="ask-b" ref={buttons}>
          {done
            ? <button className="btn sm ghost" key="next" onClick={next}>Next question</button>
            : ask.a.map(([label], n) => <button className={n ? 'btn sm ghost' : 'btn sm'} key={`${i}-${n}`} onClick={() => reply(n)}>{label}</button>)}
          {done && secs > 0 && <span className="hand ask-s">{`that took you ${secs} second${secs === 1 ? '' : 's'}`}</span>}
        </div>
      </div>
      <Html as="i" className="stamp" aria-hidden="true" html={ask.st || 'Approved<br>by you'} />
      <p className="eg">Made-up example. Go on, press a button.</p>
    </div>
  );
}
