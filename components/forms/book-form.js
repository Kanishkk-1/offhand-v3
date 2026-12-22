'use client';
/* For visitors who find no time in the calendar. When their time zone is not on the list, they type in where they are and when they are free */
import { useLayoutEffect, useRef, useState } from 'react';
import { only } from '@/lib/answers';
import { scrollToPart } from '@/lib/motion';
import { useSite } from '../site-state';
import { Answer, checkWho, Field, SentBox, Who } from './fields';
import { NotSent, Trap, useSend } from './send';

const OTHER = 'Another time zone';

export function BookForm() {
  const { answers, sent, markSent } = useSite();
  const [errs, setErrs] = useState({}), [mail, post] = useSend(), box = useRef(null), turned = useRef(false);
  const other = answers.time === OTHER;
  const told = { ...answers, ...(other ? { time: '' } : { zone: '', slot: '' }) };   // only what is on the screen

  // after sending the form, or going back to it: put the cursor in it, and bring it back if its top has scrolled away
  useLayoutEffect(() => {
    if (!turned.current) return;
    turned.current = false;
    box.current.querySelector('.notice,input').focus({ preventScroll: true });
    if (box.current.getBoundingClientRect().top < 90) scrollToPart(box.current);
  });

  const turn = done => { turned.current = true; setErrs({}); markSent('book', done); };
  async function submit(e) {
    e.preventDefault();
    const trap = e.currentTarget.trap.value;
    const missing = other && {
      zone: answers.zone?.trim() ? '' : 'Add your city or time zone, so we get the hour right.',
      slot: answers.slot?.trim() ? '' : 'Add a day and a time you’d like.',
    };
    if (checkWho(answers, setErrs, missing) && !(await post('/api/send', { ...only('book', told), form: 'book', trap })).error) turn(true);
  }

  return (
    <div ref={box}>
      {sent.book ? <SentBox form="book" answers={told} onAgain={() => turn(false)} /> : (
        <form className="sheet form" noValidate onSubmit={submit}>
          <Who errs={errs} />
          <Field label="Which document eats your week?" id="f-what"><Answer name="what" id="f-what" placeholder="e.g. customer purchase orders" /></Field>
          <Field label="Best time for you" id="f-time">
            <Answer as="select" name="time" id="f-time">
              <option value="">Choose one</option><option>Morning, US Eastern</option><option>Afternoon, US Eastern</option><option>Morning, US Central</option><option>Afternoon, US Central</option><option>Morning, US Pacific</option><option>Afternoon, US Pacific</option><option>{OTHER}</option>
            </Answer>
          </Field>
          {other && <>
            <Field label="Your city or time zone" id="f-zone" err={errs.zone || ''}><Answer name="zone" id="f-zone" placeholder="e.g. Denver" /></Field>
            <Field label="Day and time you’d like" id="f-slot" err={errs.slot || ''}><Answer name="slot" id="f-slot" placeholder="e.g. Tuesday at 3 in the afternoon" /></Field>
          </>}
          <Trap /><NotSent error={mail.error} form="book" answers={told} />
          <div><button className="btn" disabled={mail.busy}>{mail.busy ? 'Sending…' : 'Ask for a call'}</button></div>
        </form>
      )}
    </div>
  );
}
