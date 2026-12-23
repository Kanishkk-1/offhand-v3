'use client';
/* The three short steps. trades: formTrades() from lib/trades.js. Given a single trade it stops asking for the industry */
import { useLayoutEffect, useRef, useState } from 'react';
import { only } from '@/lib/answers';
import { scrollToPart } from '@/lib/motion';
import { useSite } from '../site-state';
import { Answer, checkWho, Field, SentBox, Who } from './fields';
import { NotSent, Trap, useSend } from './send';

const STEPS = ['Your paperwork', 'How much', 'You'];
const NEXT = ['Next: how much arrives', 'Next: where to send it', 'Put my plan together'];   // the button under each step

export function StartForm({ trades }) {
  const { startRun } = useSite();
  return <div id="startbox"><Steps trades={trades} key={startRun} /></div>;
}

function Steps({ trades }) {
  const { answers, setDocs, sent, markSent } = useSite();
  const [step, setStep] = useState(0), [errs, setErrs] = useState({}), [mail, post] = useSend();
  const locked = trades.length === 1, trade = locked ? trades[0] : trades.find(t => t.slug === answers.ind);
  const picked = (trade && answers.docs[trade.slug]) || [];
  const told = { ...answers, industry: trade?.name, docs: [...picked, answers.other].filter(Boolean).join(', ') };

  // after a change of step: put the cursor in the first box, and bring the form back if its top has scrolled away
  const then = useRef(null);
  useLayoutEffect(() => {
    if (!then.current) return;
    const { focus } = then.current, box = document.getElementById('startbox');
    then.current = null;
    if (focus) box.querySelector('.notice,input,select,textarea')?.focus({ preventScroll: true });
    if (box.getBoundingClientRect().top < 90) scrollToPart(box);
  });

  const go = n => { then.current = { focus: true }; setErrs({}); setStep(n); };
  const tick = (doc, on) => setDocs(trade.slug, on ? [...picked, doc] : picked.filter(d => d !== doc));
  async function submit(e) {
    e.preventDefault();
    if (step < 2) return go(step + 1);   // Enter in a box on an earlier step
    const trap = e.currentTarget.trap.value;
    if (!checkWho(answers, setErrs)) return;
    if ((await post('/api/send', { ...only('start', told), form: 'start', trap })).error) return;
    then.current = { focus: true };
    markSent('start', true);
  }

  if (sent.start) return <SentBox form="start" answers={told} reg={trade?.reg} onAgain={() => { go(0); markSent('start', false); }} />;
  return (
    <form className="sheet form" noValidate onSubmit={submit} key={step}>
      <p className="stepbar">{STEPS.map((t, n) => (n === step ? <b key={t}>{`${n + 1}. ${t}`}</b> : <span key={t}>{`${n + 1}. ${t}`}</span>))}</p>
      {step === 0 && <>
        {!locked && (
          <Field label="What kind of business is it?" id="f-ind">
            <Answer as="select" name="ind" id="f-ind" onSet={() => { then.current = { focus: false }; }}>
              <option value="">Choose one</option>{trades.map(t => <option value={t.slug} key={t.slug}>{t.name}</option>)}
            </Answer>
          </Field>
        )}
        {trade && (
          <fieldset className="field"><legend>Which paperwork do you want off your desk?</legend><div className="dgrid">
            {trade.docs.map(doc => (
              <label className="dck" key={doc}><input type="checkbox" autoComplete="off" checked={picked.includes(doc)} onChange={e => tick(doc, e.target.checked)} /><span>{doc}</span></label>
            ))}
          </div></fieldset>
        )}
        <Field label="Something not on the list?" id="f-other"><Answer name="other" id="f-other" /></Field>
      </>}
      {step === 1 && <>
        <Field label="Roughly how many arrive?" id="f-vol">
          <Answer as="select" name="vol" id="f-vol">
            <option value="">Choose one</option><option>Fewer than 20 a week</option><option>20 to 100 a week</option><option>100 to 500 a week</option><option>More than 500 a week</option>
          </Answer>
        </Field>
        <Field label="What do you run the business on today?" id="f-sys"><Answer name="sys" id="f-sys" placeholder={trade?.systems || 'e.g. QuickBooks or a spreadsheet'} /></Field>
      </>}
      {step === 2 && <>
        <Who errs={errs} />
        <Field label="Anything else we should know? (optional)" id="f-note"><Answer as="textarea" name="note" id="f-note" rows="3" /></Field>
        <Trap /><NotSent error={mail.error} form="start" answers={told} />
      </>}
      <div className="form-nav">
        {step > 0 ? <button type="button" className="btn sm ghost" onClick={() => go(step - 1)}>Back</button> : <span />}
        {step < 2 ? <button type="button" className="btn sm" onClick={() => go(step + 1)}>{NEXT[step]}</button> : <button className="btn sm" disabled={mail.busy}>{mail.busy ? 'Sending…' : NEXT[step]}</button>}
      </div>
    </form>
  );
}
