'use client';
/* One teardown a month, in the footer */
import { useState } from 'react';
import { useSite } from '../site-state';
import { Answer, BAD_EMAIL, isEmail } from './fields';
import { NotSent, Trap, useSend } from './send';

export function NewsForm() {
  const { answers } = useSite(), [err, setErr] = useState(''), [done, setDone] = useState(false), [mail, post] = useSend();
  async function submit(e) {
    e.preventDefault();
    const trap = e.currentTarget.trap.value, ok = isEmail(answers.news);
    setErr(ok ? '' : BAD_EMAIL);
    setDone(false);
    if (ok) setDone(!(await post('/api/send', { form: 'news', email: answers.news, trap })).error);
  }
  return (
    <form noValidate onSubmit={submit}>
      <label htmlFor="ft-news">Email</label>
      <div className="r"><Answer name="news" id="ft-news" type="email" autoComplete="email" placeholder="you@yourcompany.com" /><button className="btn sm hi" disabled={mail.busy}>{mail.busy ? 'Sending…' : 'Send me the next one'}</button></div>
      <Trap />
      <span className="err" role="alert">{err}</span>
      <div className="out-msg" aria-live="polite">{done && <div className="notice"><p><b>You’re on the list.</b> The next one comes to {answers.news}.</p></div>}</div>
      <NotSent error={mail.error} form="news" answers={{ email: answers.news }} />
    </form>
  );
}
