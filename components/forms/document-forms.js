'use client';
/* The two forms about a visitor's own documents. `open` comes from settings.js: until every answer on the /data page is filled in, neither of them
   takes a file. They then only ask where to write, and we reply with how to send it. */
import Link from 'next/link';
import { useState } from 'react';
import { flushSync } from 'react-dom';
import { SITE } from '@/settings';
import { Reading } from '../parts/reading';
import { useSite } from '../site-state';
import { Answer, BAD_EMAIL, Field, isEmail } from './fields';
import { NotSent, Trap, useSend } from './send';

// Shared by both. onDone gets the server's answer and the address it went to
function useDocumentForm(form, open, onDone) {
  const { answers } = useSite(), [err, setErr] = useState(''), [noFile, setNoFile] = useState(''), [mail, post] = useSend();
  const told = { email: answers.email, what: answers.what };
  async function submit(e) {
    e.preventDefault();
    const box = e.currentTarget, trap = box.trap.value, email = (answers.email || '').trim(), ok = isEmail(email), files = open ? [...box.file.files] : [];
    flushSync(() => { setErr(ok ? '' : BAD_EMAIL); setNoFile(open && !files.length ? 'Choose a file first.' : files.length > 3 ? 'Three documents at most, please.' : ''); });   // the messages first, because they move the boxes
    if (!ok) return box.querySelector('input[type=email]').focus();
    if (open && (!files.length || files.length > 3)) return box.file.focus();
    onDone(null);
    if (!open) return onDone(await post('/api/send', { ...told, form, trap }), email);
    const body = new FormData();
    Object.entries({ form, email, trap }).forEach(([k, v]) => body.append(k, v));
    for (const f of files) body.append('file', await lighter(f), f.name);
    onDone(await post('/api/document', body), email);
  }
  return { err, noFile, mail, told, submit };
}

// Phone photos are far bigger than the AI needs. This makes them smaller before they leave the device
async function lighter(file) {
  if (!file.type.startsWith('image/') || file.size < 1e6) return file;
  try {
    const photo = await createImageBitmap(file), k = Math.min(1, 2400 / Math.max(photo.width, photo.height)), canvas = document.createElement('canvas');
    canvas.width = photo.width * k;
    canvas.height = photo.height * k;
    canvas.getContext('2d').drawImage(photo, 0, 0, canvas.width, canvas.height);
    return await new Promise(done => canvas.toBlob(b => done(b || file), 'image/jpeg', .85));
  } catch { return file; }
}

const Thanks = ({ children }) => <div className="notice"><p><b>Thank you. We have it.</b> {children}</p></div>;

// At the bottom of most pages. We read the documents and reply with a short video
export function TeardownForm({ open }) {
  const [names, setNames] = useState([]), [sentTo, setSentTo] = useState('');
  const { err, noFile, mail, told, submit } = useDocumentForm('teardown', open, (said, email) => setSentTo(said && !said.error ? email : ''));
  return (
    <form className="sheet form" noValidate onSubmit={submit}>
      <Field label="Work email" id="ft-email" err={err}><Answer name="email" id="ft-email" type="email" autoComplete="email" placeholder="you@yourcompany.com" /></Field>
      {open ? <>
        <label className="attach"><input id="ft-file" name="file" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.xlsx,.docx" onChange={e => setNames([...e.target.files].map(f => f.name))} /><span>{names.join(', ') || 'Attach up to three documents'}</span></label>
        {noFile && <p className="err" role="alert">{noFile}</p>}
      </> : <Field label="What kind of documents?" id="ft-what"><Answer name="what" id="ft-what" placeholder="e.g. purchase orders and supplier bills" /></Field>}
      <Trap />
      <button className="btn" style={{ justifyContent: 'center' }} disabled={mail.busy}>{mail.busy ? 'Sending…' : open ? 'Send them over' : 'Have mine read'}</button>
      <p>{open ? 'Black out anything private first.' : 'We’ll write back and tell you how to send them.'} Or <Link href="/book">{`book a ${SITE.call}-minute call`}</Link></p>
      <div className="out-msg" aria-live="polite">{sentTo && <Thanks>{`We’ll write to ${sentTo}.`}</Thanks>}</div>
      <NotSent error={mail.error} form="teardown" answers={told} />
    </form>
  );
}

// What went wrong when the AI could not read a file
const UNREAD = {
  off: 'The AI is not switched on at the moment.', busy: 'The AI is busy. Try again in a few minutes.', many: 'That is a lot of documents in one hour. Try again later.',
  big: 'That file is too big. The limit is 4 MB, so try fewer pages.', kind: 'That is not a PDF or a photo. For Word or Excel, save it as a PDF first.', refused: 'The AI would not read this one.',
};

// On the demo page. With `open` the AI reads the document right away
export function OwnDocumentForm({ open }) {
  const [out, setOut] = useState(null);   // { said, email }
  const { err, noFile, mail, told, submit } = useDocumentForm('own', open, (said, email) => setOut(said && { said, email }));
  return <>
    <form className="drop" noValidate onSubmit={submit}>
      <Field label={open ? 'Where should the draft go?' : 'Where should we write?'} id="f-own" err={err}><Answer name="email" id="f-own" type="email" autoComplete="email" placeholder="you@yourcompany.com" /></Field>
      {open
        ? <Field label="Your document" id="up" err={noFile}><input type="file" id="up" name="file" accept=".pdf,.png,.jpg,.jpeg" /></Field>
        : <Field label="What kind of document is it?" id="f-what"><Answer name="what" id="f-what" placeholder="e.g. a customer purchase order" /></Field>}
      <p className="eg" style={{ margin: 0 }}>{open ? 'PDF or photo, up to 4 MB. For Excel or Word, save it as a PDF first. Black out anything private.' : 'We’ll write back and tell you how to send it.'}</p>
      <Trap />
      <div><button className="btn" disabled={mail.busy}>{mail.busy ? (open ? 'Reading…' : 'Sending…') : open ? 'Read my document' : 'Ask to try one'}</button></div>
      <div className="out-msg" aria-live="polite">
        {out && !out.said.error && (open ? out.said.mailed && <p><b>A copy is on its way to {out.email}.</b></p> : <Thanks>{`We’ll write to ${out.email}.`}</Thanks>)}
        {open && mail.error && <div className="notice"><p><b>That didn’t work.</b> {UNREAD[mail.error] || 'Something went wrong on our side. Try again in a minute.'}</p></div>}
      </div>
      {!open && <NotSent error={mail.error} form="own" answers={told} />}
    </form>
    {open && out && !out.said.error && <Reading reading={out.said} />}
  </>;
}
