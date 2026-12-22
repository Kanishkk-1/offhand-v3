'use client';
/* What a visitor typed, ticked and counted. It lives above the pages, so it is still there on the next one. A reload clears it. */
import { createContext, useContext, useState } from 'react';

const Site = createContext(null);
export const useSite = () => useContext(Site);

export function SiteState({ children }) {
  // the forms, by field name. docs holds the paperwork ticked for each industry: {freight: ['Carrier invoices', ...]}
  const [answers, setAnswers] = useState({ docs: {} });
  // the hours calculator. picks holds the numbers for each industry: {freight: {'Carrier invoices': [how many a week, minutes each]}}
  const [calc, setCalc] = useState({ ind: 'machine-shops', rev: 3, picks: {} });
  // which forms have been sent: {start: true}
  const [sent, setSent] = useState({});
  // goes up when the calculator fills in the start form, so the form begins again at step one
  const [startRun, setStartRun] = useState(0);

  const setAnswer = (name, value) => setAnswers(a => ({ ...a, [name]: value }));
  const setDocs = (slug, docs) => setAnswers(a => ({ ...a, docs: { ...a.docs, [slug]: docs } }));
  const markSent = (form, done) => setSent(s => ({ ...s, [form]: done }));

  // carries what was ticked in the calculator over to the start form
  function startWith(trade, ticked) {
    const names = trade.docs.map(d => d[0]);
    setDocs(trade.slug, names.filter(n => ticked.includes(n)));
    setAnswer('ind', trade.slug);
    const rest = ticked.filter(n => !names.includes(n)).join(', ');
    if (rest) setAnswer('other', rest);
    markSent('start', false);
    setStartRun(n => n + 1);
  }

  return <Site value={{ answers, setAnswer, setDocs, calc, setCalc, sent, markSent, startRun, startWith }}>{children}</Site>;
}
