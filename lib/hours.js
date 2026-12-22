/* The sum behind the hours calculator, and the report made from it. The page and the email both use this, so they always say the same. */
export const nf = v => Math.round(v).toLocaleString('en-US');

// rows: [how many a week, minutes each]. 52 weeks a year. Looking over a draft never counts for more than doing it by hand
export function hoursOf(rows, rev) {
  let now = 0, chk = 0;
  rows.forEach(([n, m]) => { now += n * m; chk += n * Math.min(rev, m); });
  now = Math.round(now * 52 / 60);
  chk = Math.round(chk * 52 / 60);
  return { now, chk, back: now - chk };
}

// picks: {document name: [how many a week, minutes each]}
export function reportText(name, picks, rev) {
  const r = hoursOf(Object.values(picks), rev);
  return ['Offhand hours report', `Industry: ${name}`, '', ...Object.entries(picks).map(([doc, v]) => `${doc}: ${v[0]} a week, ${v[1]} minutes each`), '',
    `Hours a year now: ${nf(r.now)}`, `Hours to look over the drafts, ${rev} min each: ${nf(r.chk)}`, `Hours back: ${nf(r.back)}, or ${(r.back / 40).toFixed(1)} working weeks`].join('\n');
}
