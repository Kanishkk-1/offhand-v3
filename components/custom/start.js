'use client';
/* The three questions. They go to our inbox the same way as every other form: useSend() here, then app/api/send, then Resend. */
import { useEffect, useRef, useState } from 'react';
import { asText, isPhone, subjectOf } from '@/lib/answers';
import { SITE } from '@/settings';
import { isEmail } from '../forms/fields';
import { Trap, useSend } from '../forms/send';
import { Film } from './film';
import { calm, gsap } from './motion';
import SlideCommit from './slide-commit';
import { Btn, Page } from './ui';
import { wish } from './wish';

const WHY = { off: 'This page isn’t connected to our inbox yet.', many: 'A lot was sent from here in a short time.', bad: 'Something in it was not accepted.' };

export function Start({ trades }) {
  const [step, setStep] = useState(0), [a, setA] = useState({ run: '', off: wish.text, name: '', reach: '' }), [err, setErr] = useState({}), [mail, post] = useSend();
  const ring = useRef(null), card = useRef(null), big = useRef(null), trap = useRef(null), first = useRef(true);
  const set = key => e => { setErr({}); setA(o => ({ ...o, [key]: e.target ? e.target.value : e })); ring.current?.kick(2.4); };

  // each step slides in, with the cursor in its first box
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    ring.current?.kick(8);
    if (!calm()) gsap.fromTo(card.current.children, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .06, clearProps: 'all' });
    (card.current.querySelector('input:not([name=trap]),textarea') || card.current.querySelector('h1')).focus({ preventScroll: true });
    if (card.current.getBoundingClientRect().top < 80) scrollTo({ top: 0, behavior: calm() ? 'instant' : 'smooth' });
  }, [step]);

  // says what is missing, next to the box it is missing from
  const need = (key, text) => { setErr({ [key]: text }); document.getElementById(key)?.focus(); return false; };
  const next = e => {
    e.preventDefault();
    if (step === 0 && !a.run.trim()) return need('run', 'Pick one, or type what you run.');
    if (step === 1 && a.off.trim().length < 3) return need('off', 'A few words are enough.');
    setErr({}); setStep(step + 1);
  };
  async function send() {
    if (!a.name.trim()) { need('name', 'We need a name, so we know who to ask for.'); throw new Error('name'); }
    if (!isEmail(a.reach.trim()) && !isPhone(a.reach)) { need('reach', 'We need an email, or a number with its country code.'); throw new Error('reach'); }
    const said = await post('/api/send', { ...a, form: 'custom', trap: trap.current?.querySelector('input').value });
    if (said.error) throw new Error(said.error);
  }
  const done = () => {
    setStep(3); wish.text = '';
    if (!calm()) gsap.timeline().to(big.current, { scale: .82, duration: .3, ease: 'power2.in' }).to(big.current, { scale: 1.12, duration: .5, ease: 'expo.out' }).to(big.current, { scale: 1, duration: 1.1, ease: 'elastic.out(1,.45)' });
  };
  // for anybody who would rather press a button, or Enter
  const press = e => { e.preventDefault(); if (!mail.busy) send().then(done, () => {}); };
  const box = (key, label, more) => <><label htmlFor={key}>{label}</label><input id={key} value={a[key]} maxLength={200} onChange={set(key)} aria-invalid={Boolean(err[key])} aria-describedby={err[key] ? 'no' : undefined} {...more} /></>;
  const letter = `mailto:${SITE.email}?subject=${encodeURIComponent(subjectOf('custom', a))}&body=${encodeURIComponent(asText('custom', a))}`;

  return (
    <Page className="p-start"><section className="wrap start">
      <div className="start-ring" ref={big}><Film name="lens" fps={9} blend drive={ring} label="A chrome ring that spins as you type" /><b aria-live="polite">{step < 3 ? `${3 - step} to go` : 'Got it'}</b></div>
      <div className="start-card" ref={card} key={step}>
        {step === 0 ? <form noValidate onSubmit={next}><h1>What do <em>you run?</em></h1><div className="picks">{trades.map(t => <button type="button" key={t.id} aria-pressed={a.run === t.name} onClick={() => { set('run')(t.name); setTimeout(() => setStep(1), calm() ? 0 : 280); }}>{t.name}</button>)}</div>{box('run', 'Or say it your way', { placeholder: 'A kite shop' })}<div className="row"><Btn type="submit" kind="white">Next</Btn></div></form> : null}
        {step === 1 ? <form noValidate onSubmit={next}><h1>What keeps <em>getting stuck?</em></h1><label htmlFor="off">Tell us the way you’d tell a friend</label><textarea id="off" rows="4" maxLength={3000} value={a.off} onChange={set('off')} aria-invalid={Boolean(err.off)} aria-describedby={err.off ? 'no' : undefined} placeholder="Every evening somebody copies the orders from WhatsApp into a sheet, and then…" /><div className="row"><Btn type="submit" kind="white">Next</Btn><button type="button" className="back" onClick={() => setStep(0)}>Go back</button></div></form> : null}
        {step === 2 ? <form noValidate onSubmit={press}><h1>Who do we <em>write to?</em></h1>{box('name', 'Your name', { autoComplete: 'name' })}{box('reach', 'WhatsApp number or email', { autoComplete: 'email', placeholder: '+91 98… or you@yourcompany.com' })}<div ref={trap}><Trap /></div><div className="slide"><SlideCommit label="Slide to send" doneLabel="Sent" errorLabel="Not sent" onConfirm={send} onDone={done} holdMs={250} width={330} height={64} radius={32} trackColor="#0E1B66" handleColor="#ffffff" successColor="#5C7CFF" dangerColor="#8AA0FF" /></div><div className="row"><button className="back" disabled={mail.busy}>{mail.busy ? 'Sending…' : 'Or press here to send'}</button><button type="button" className="back" onClick={() => setStep(1)}>Go back</button></div></form> : null}
        {step === 3 ? <div role="status"><h1 tabIndex={-1}>{`Thank you, ${a.name.trim().split(' ')[0]}. `}<em>Now let go.</em></h1><p className="lede">{`We have it. We’ll read it properly and write to ${a.reach.trim()} with a time to talk.`}</p></div> : null}
        {Object.values(err)[0] ? <p className="no" id="no" role="alert">{Object.values(err)[0]}</p> : null}
        {step === 2 && mail.error ? <div className="unsent" role="alert"><p><b>That didn’t send.</b> {WHY[mail.error] || 'Our mail service did not answer.'} Nothing you typed is lost. You can send it from your own email instead:</p><Btn href={letter} kind="white">{`Email ${SITE.email}`}</Btn></div> : null}
      </div>
    </section></Page>
  );
}
