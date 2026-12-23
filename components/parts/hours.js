'use client';
/* The hours calculator. trades: calcTrades() from lib/trades.js. Given a single trade it stops asking for the industry */
import { useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { hoursOf, nf, reportText } from '@/lib/hours';
import { clamp, ease, scrollToPart, still } from '@/lib/motion';
import { Answer, BAD_EMAIL, CopyButton, isEmail } from '../forms/fields';
import { Trap, useSend } from '../forms/send';
import { useSite } from '../site-state';

const share = (v, min, max) => ({ '--p': `${(v - min) / (max - min) * 100}%` });   // how much of a slider is coloured in

export function Hours({ trades }) {
  const { calc, setCalc, startWith } = useSite(), router = useRouter();
  const [report, setReport] = useState(null);
  const locked = trades.length === 1, trade = trades.find(t => t.slug === calc.ind) || trades[0];
  const all = [...trade.docs, ...trade.office], [first] = trade.docs;
  // {document name: [how many a week, minutes each]}. Starts with the first document ticked
  const picks = calc.picks[trade.slug] || { [first[0]]: [first[1], first[2]] };
  const { now, chk, back } = hoursOf(Object.values(picks), calc.rev), weeks = back / 40;
  const total = useCountUp(back);

  // the calculator on an industry page also sets the industry everywhere else
  useEffect(() => { if (locked) setCalc(c => ({ ...c, ind: trade.slug })); }, [locked, trade.slug, setCalc]);

  const setPicks = next => setCalc(c => ({ ...c, picks: { ...c.picks, [trade.slug]: next } }));
  function tick([name, n, m], on) {
    const { [name]: _, ...rest } = picks;
    setPicks(on ? { ...picks, [name]: [n, m] } : rest);
  }
  function start() {
    startWith(trade, Object.keys(picks));
    if (locked) scrollToPart('s-start'); else router.push('/start');
  }

  const box = d => (
    <label className="dck" key={d[0]}><input type="checkbox" autoComplete="off" checked={d[0] in picks} onChange={e => tick(d, e.target.checked)} /><span>{d[0]}</span></label>
  );

  return (
    <div className="hours">
      <div className="sheet hl-c">
        {!locked && (
          <div className="hs"><p className="lg"><b>1</b>Your industry</p><div className="ichips">
            {trades.map(t => <button type="button" className="ichip" style={{ '--c': t.color }} aria-pressed={t === trade} key={t.slug} onClick={() => { setCalc(c => ({ ...c, ind: t.slug })); setReport(null); }}>{t.name}</button>)}
          </div></div>
        )}
        <div className="hs"><p className="lg"><b>{locked ? 1 : 2}</b>Tick the paperwork you handle</p>
          <div className="h-docs"><div className="dgrid">{trade.docs.map(box)}</div><p className="dsub">Office paperwork every business has</p><div className="dgrid">{trade.office.map(box)}</div></div>
        </div>
        <div className="hs"><p className="lg"><b>{locked ? 2 : 3}</b>Set your own numbers</p>
          {/* the key starts the boxes afresh whenever the list of documents changes */}
          <div className="h-nums" key={[trade.slug, ...Object.keys(picks)].join('|')}>
            {all.map(([name, n, m], i) => {
              if (!(name in picks)) return null;
              const v = picks[name], set = (k, x) => setPicks({ ...picks, [name]: k ? [v[0], x] : [x, v[1]] });
              return (
                <div className="dnum" key={name}><b>{name}</b>
                  <Dial id={`h-n${i}`} name={name} label="How many a week" min={0} max={Math.max(50, n * 4)} value={v[0]} onChange={x => set(0, x)} />
                  <Dial id={`h-m${i}`} name={name} label="Minutes each" min={1} max={Math.max(30, m * 3)} value={v[1]} onChange={x => set(1, x)} />
                </div>
              );
            })}
            {!Object.keys(picks).length && <p className="none">Tick at least one document above.</p>}
          </div>
          <p className="eg">The starting numbers are guesses. Yours are the ones that count.</p>
        </div>
      </div>
      <aside className="hr-c" aria-live="polite">
        <output id="h-back" ref={total}>0</output><p className="big-l">hours a year you could get back</p>
        <div className="wk" aria-hidden="true">{Array.from({ length: 52 }, (_, i) => <i className={i < Math.round(weeks) ? 'on' : undefined} key={i} />)}</div>
        <p id="h-wk">{weeks < 1 ? <><b>Less than one working week.</b> It may not be worth automating yet.</> : weeks > 52 ? <b>More than one person working all year.</b> : <><b>{`That is ${weeks.toFixed(1)} working weeks`}</b> for one person.</>}</p>
        <p className="dim" id="h-now">{`Doing it by hand takes ${nf(now)} hours a year. Looking over the drafts would take ${nf(chk)}.`}</p>
        <label htmlFor="h-rev">Minutes to look over each draft<span className="nv">
          <input id="h-rev" type="range" autoComplete="off" min="1" max="15" step="1" value={calc.rev} style={share(calc.rev, 1, 15)} onChange={e => { const rev = +e.target.value; setCalc(c => ({ ...c, rev })); }} />
          <b id="h-revn">{`${calc.rev} min`}</b>
        </span></label>
        <button type="button" className="btn hi" onClick={start}>Get a plan for these</button>
        <ReportForm trade={trade} picks={picks} rev={calc.rev} report={report} setReport={setReport} />
      </aside>
    </div>
  );
}

// A slider and a number box that move together
function Dial({ id, name, label, min, max, value, onChange }) {
  const [typed, setTyped] = useState(null);   // exactly what is in the number box, so it can be emptied on the way to a new number
  const at = clamp(value, min, max);
  return (
    <label htmlFor={id}>{label}<span className="nv">
      <input type="range" autoComplete="off" aria-label={`${name}: ${label}`} min={min} max={max} step="1" value={at} style={share(at, min, max)}
        onChange={e => { setTyped(null); onChange(+e.target.value); }} />
      <input id={id} type="number" autoComplete="off" min={min} max="2000" inputMode="numeric" value={typed ?? value}
        onChange={e => { setTyped(e.target.value); onChange(clamp(Math.round(+e.target.value) || 0, 0, 2000)); }} />
    </span></label>
  );
}

// report: { text, sentTo } once it has been asked for. Without sentTo the email did not go out, and the report can still be copied
function ReportForm({ trade, picks, rev, report, setReport }) {
  const { answers } = useSite(), [err, setErr] = useState(''), [mail, post] = useSend();
  async function submit(e) {
    e.preventDefault();
    const trap = e.currentTarget.trap.value, email = (answers.email || '').trim(), ok = isEmail(email) && Object.keys(picks).length;
    setErr(ok ? '' : isEmail(email) ? 'Tick at least one document first.' : BAD_EMAIL);
    setReport(null);
    if (!ok) return;
    const said = await post('/api/send', { form: 'report', email, ind: trade.slug, picks, rev, trap });
    setReport({ text: reportText(trade.name, picks, rev), sentTo: said.error ? '' : email });
  }
  return (
    <form className="rep" noValidate onSubmit={submit}>
      <label htmlFor="h-mail">Email me this report</label>
      <Answer name="email" id="h-mail" type="email" autoComplete="email" placeholder="you@yourcompany.com" />
      <Trap />
      <span className="err" role="alert">{err}</span>
      <button className="btn ghost" disabled={mail.busy}>{mail.busy ? 'Sending…' : 'Send me a copy'}</button>
      <div className="rep-out">{report && <>
        <p style={{ marginTop: 12 }}>{report.sentTo ? <><b>Sent to {report.sentTo}.</b> If it isn’t there in a few minutes, look in your junk folder.</> : <><b>The email didn’t go out.</b> Here is your report, so you can copy it:</>}</p>
        <pre>{report.text}</pre><CopyButton className="btn ghost" key={report.text}>Copy the report</CopyButton>
      </>}</div>
    </form>
  );
}

// Runs a number up or down to its new value. Hand the result to the element that shows it
function useCountUp(to) {
  const out = useRef(null), shown = useRef(0);
  useLayoutEffect(() => () => { shown.current = 0; }, []);   // on a new page it counts up from nothing again
  useLayoutEffect(() => {
    const from = shown.current, t0 = performance.now();
    let frame = 0;
    shown.current = to;
    if (still() || from === to) { out.current.textContent = nf(to); return; }
    (function step(t) {
      const k = clamp((t - t0) / 380);
      out.current.textContent = nf(from + (to - from) * ease(k));
      if (k < 1) frame = requestAnimationFrame(step);
    })(t0);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return out;
}
