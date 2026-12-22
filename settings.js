/* Everything only you can fill in, in one place. While something is empty, the site shows a marked gap or leaves that part out.
   Passwords and keys do not belong here, because parts of this file reach the visitor's browser. They go in .env.local: see .env.example. */

export const SITE = {
  url: 'https://offhand.tech',   // the address of the site. The sitemap and the picture shown with a shared link need it
  email: 'team@offhand.tech',    // shown on the site, and where the forms send their messages
  booking: 'https://calendly.com/offhand-info/30min',   // your Calendly calendar, shown on the booking page
  call: 'thirty',                // how many minutes a call takes, in words. Keep it the same as in Calendly
};

// For the privacy page
export const COMPANY = {
  name: '',           // the registered name of the business, as on the Udyam certificate
  address: '',        // the registered address
  keepMessages: '',   // how long you keep what people send through the forms, for example '12 months'
};

// Real ones only, each with the number or date that proves it
export const BADGES = [
  { name: 'Udyam MSME registration', detail: 'UDYAM-UP-28-0257521' },
];

/* The "Your documents" page. Write an answer in `a` only when it is true.
   The site takes no real documents while one of these is empty. Once every line has an answer, the two upload forms open by themselves.
   The suggestions fit the way the site is built. Change whatever is not true for you. */
export const DATA = [
  // Suggestion: 'In our own mailbox at (your mail provider), in (country). The instant reader on the demo page does not store your file.'
  { q: 'Where files are stored', need: 'storage provider and country', a: '' },
  // Suggestion: 'Claude, made by Anthropic in the United States. By default Anthropic does not train its AI on documents sent this way.'
  { q: 'Which AI service reads them', need: 'provider name, and whether it trains on your data', a: '' },
  // Suggestion: 'We delete them (30) days after the work is done. Anthropic deletes its copy after 30 days, unless a safety check or the law makes it keep one longer.'
  { q: 'How long files are kept', need: 'number of days', a: '' },
  // Suggestion: 'The person you talk to and the engineer working on your documents. Nobody else.'
  { q: 'Who can open them', need: 'names or roles', a: '' },
  // Suggestion: 'Write to team@offhand.tech. We delete them within (two) working days and write back when it is done.'
  { q: 'How to have them deleted', need: 'email address, and how fast it happens', a: '' },
  // Suggestion: 'What the AI read, what it flagged, who approved it and when.'
  { q: 'What is recorded', need: 'fields read, approvals, changes', a: '' },
  // Suggestion: 'A filled-in supplier questionnaire, a quality agreement, and the validation test cases with their results.'
  { q: 'What your quality team can ask for', need: 'supplier questionnaire, quality agreement, validation test cases and results', a: '' },
];
export const DOCUMENTS_OPEN = DATA.every(line => line.a.trim());
