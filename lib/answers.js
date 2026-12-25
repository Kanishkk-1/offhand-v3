/* What a visitor told us, as [label, answer] lines. The page shows them, the email carries them, and so does the "send it yourself" link. */
const LABELS = {
  start: { industry: 'Industry', docs: 'Documents', vol: 'How many', sys: 'Software', name: 'Name', email: 'Email', tel: 'Phone', co: 'Company', note: 'Note' },
  book: { name: 'Name', email: 'Email', tel: 'Phone', co: 'Company', what: 'Document', time: 'Best time', zone: 'City or time zone', slot: 'Preferred time' },
  teardown: { email: 'Email', what: 'Documents' },
  own: { email: 'Email', what: 'Document' },
  news: { email: 'Email' },
  custom: { run: 'Business', off: 'What keeps getting stuck', name: 'Name', reach: 'WhatsApp or email' },   // the custom side, at /custom/start
};
const SUBJECTS = { start: 'Plan and price', book: 'Call request', teardown: 'Three documents to read', own: 'Wants to try a document', news: 'Newsletter sign-up', custom: 'Custom build' };

// a phone number: 8 to 15 digits, and nothing in it that is not part of one
export const isPhone = v => /^[+()\d\s.-]+$/.test(v || '') && v.replace(/\D/g, '').length >= 8 && v.replace(/\D/g, '').length <= 15;
export const isForm = form => Object.hasOwn(LABELS, form);
export const fieldsOf = form => Object.keys(LABELS[form]);
// only what this form asks for, out of everything a visitor typed on the site
export const only = (form, a) => Object.fromEntries(fieldsOf(form).map(key => [key, a[key]]));
export const answerLines = (form, a) => Object.entries(LABELS[form]).map(([key, label]) => [label, a[key]]).filter(line => line[1]);
export const asText = (form, a) => answerLines(form, a).map(([label, answer]) => `${label}: ${answer}`).join('\n');
export const subjectOf = (form, a) => [SUBJECTS[form], a.co || a.name || a.email].filter(Boolean).join(': ');
