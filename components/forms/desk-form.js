'use client';
/* The form on /desk, your own desk. It has no limits and takes real records, and only works on your computer */
import { useState } from 'react';
import { Reading } from '../parts/reading';
import { Field } from './fields';
import { Trap, useSend } from './send';

const WRONG = {
  off: 'There is no Claude key yet, or no credit left. See .env.example.', kind: 'That is not a PDF, PNG or JPEG. Save Word and Excel files as a PDF first.',
  big: 'That file is too long for the AI.', busy: 'Claude is busy. Try again in a minute.', refused: 'The AI would not read this one.',
};

export function DeskForm({ trades }) {
  const [reading, setReading] = useState(null), [mail, post] = useSend();
  async function submit(e) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    setReading(null);
    const said = await post('/api/document?desk', body);
    if (!said.error) setReading(said);
  }
  return (
    <div className="cols">
      <form className="sheet form" onSubmit={submit}>
        <Field label="The document" id="d-file"><input type="file" id="d-file" name="file" accept=".pdf,.png,.jpg,.jpeg" required /></Field>
        <Field label="Whose paperwork is it?" id="d-trade"><select id="d-trade" name="trade"><option value="">Something else</option>{trades.map(([slug, name]) => <option value={slug} key={slug}>{name}</option>)}</select></Field>
        <Field label="The customer’s records to check it against" id="d-rec"><textarea id="d-rec" name="records" rows="9" placeholder={'Paste them here: a price list, a contract, a spec.\nCells copied from Excel work too.'} /></Field>
        <Trap />
        <div><button className="btn" disabled={mail.busy}>{mail.busy ? 'Reading…' : 'Read it'}</button></div>
        <div className="out-msg" aria-live="polite">{mail.error && <div className="notice"><p><b>That didn’t work.</b> {WRONG[mail.error] || 'Look in the terminal where the site is running for the reason.'}</p></div>}</div>
      </form>
      <div>{reading ? <Reading reading={reading} key={JSON.stringify(reading)} /> : <p className="eg">The reading shows up here, ready for your screen recording.</p>}</div>
    </div>
  );
}
