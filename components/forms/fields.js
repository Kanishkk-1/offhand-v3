'use client';
/* What the forms have in common. */
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { answerLines } from '@/lib/answers';
import { useSite } from '../site-state';

export const isEmail = v => /^\S+@\S+\.\S+$/.test((v || '').trim());
export const BAD_EMAIL = 'That email address looks incomplete.';
const NO_NAME = 'Add your name so we know who to reply to.';

// A box tied to the visitor's answers. The same answer can sit in several forms: type an email once and it is filled in everywhere
export function Answer({ as: Tag = 'input', name, onSet, ...rest }) {
  const { answers, setAnswer } = useSite(), box = useRef(null), value = answers[name] ?? '';
  // keep anything typed or filled in by the browser before the page had finished loading
  useEffect(() => { if (box.current.value !== value) setAnswer(name, box.current.value); }, []);
  return <Tag ref={box} value={value} onChange={e => { setAnswer(name, e.target.value); onSet?.(); }} {...rest} />;
}

// A label with its box. `err` is the message underneath: leave it out for boxes that are never checked
export const Field = ({ label, id, err, children }) => (
  <div className={err ? 'field bad' : 'field'}><label htmlFor={id}>{label}</label>{children}{err !== undefined && <span className="err" role="alert">{err}</span>}</div>
);

export const Who = ({ errs }) => <>
  <Field label="Your name" id="f-name" err={errs.name || ''}><Answer name="name" id="f-name" autoComplete="name" /></Field>
  <Field label="Work email" id="f-email" err={errs.email || ''}><Answer name="email" id="f-email" type="email" autoComplete="email" /></Field>
  <Field label="Phone, if you would rather talk" id="f-tel"><Answer name="tel" id="f-tel" type="tel" autoComplete="tel" /></Field>
  <Field label="Company" id="f-co"><Answer name="co" id="f-co" autoComplete="organization" /></Field>
</>;

// Checks the name and email in Who. `more` adds a form's own messages, by field name. Shows what is missing, moves to the first problem and returns true when all is well
export function checkWho(answers, setErrs, more) {
  const errs = { name: (answers.name || '').trim() ? '' : NO_NAME, email: isEmail(answers.email) ? '' : BAD_EMAIL, ...more };
  flushSync(() => setErrs(errs));   // the messages first, because they move the boxes
  const first = Object.keys(errs).find(key => errs[key]);
  if (first) document.getElementById(`f-${first}`)?.focus();
  return !first;
}

// Copies the report or the answers it sits under
export function CopyButton({ className, children }) {
  const [label, setLabel] = useState(children);
  async function copy(e) {
    const text = e.currentTarget.closest('.notice,.rep-out').querySelector('.answers,pre').textContent;
    try { await navigator.clipboard.writeText(text); setLabel('Copied'); } catch { setLabel('Copying was blocked. Select the text instead.'); }
  }
  return <button type="button" className={className} onClick={copy}>{label}</button>;
}

// Shown in place of the start and book forms once they are sent. answers: what was sent. reg: true for drugs, test kits and medical devices
export function SentBox({ form, answers, reg, onAgain }) {
  return (
    <div className="notice" role="status" tabIndex={-1}>
      <h3>Thank you. We have it.</h3>
      <p>This is what happens next:</p>
      <ol>
        <li>{answers.tel ? 'We reply by email or phone.' : 'We reply by email.'}</li>
        <li>You send a few old documents, or go through them on a call.</li>
        <li>You get a plan, a written price and a start date.</li>
        <li>{reg ? 'Two to four weeks later it is set up, and your own validation can start.' : 'Two to four weeks later, the drafts are waiting for your OK.'}</li>
      </ol>
      <p className="answers"><b>Your answers:</b> {answerLines(form, answers).map(r => r.join(': ')).join('. ')}</p>
      <p className="row-btns" style={{ margin: 0 }}><CopyButton className="btn sm ghost">Copy my answers</CopyButton><button type="button" className="btn sm ghost" onClick={onAgain}>Change something</button></p>
    </div>
  );
}
