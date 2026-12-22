/* Everything only you can decide, in one place.
   Passwords and keys do not belong here, because parts of this file reach the visitor's browser. They go in .env.local: see .env.example. */

export const SITE = {
  url: 'https://offhand.tech',   // the address of the site. The sitemap and the picture shown with a shared link need it
  email: 'team@offhand.tech',    // shown on the site, and where the forms send their messages
  booking: 'https://calendly.com/offhand-info/30min',   // your Calendly calendar, shown on the booking page
  call: 'thirty',                // how many minutes a call takes, in words. Keep it the same as in Calendly
};

// For the privacy page. These are promises to visitors, so keep to them
export const COMPANY = {
  about: 'a small business in India, registered under the government’s MSME scheme (Udyam number UDYAM-UP-28-0257521)',
  keepMessages: 'We delete your messages 12 months after we last heard from you. If you become a customer, we keep them while we work together, and longer only where the law asks for it.',
};

// Real ones only, each with the number or date that proves it
export const BADGES = [
  { name: 'Udyam MSME registration', detail: 'UDYAM-UP-28-0257521' },
];

/* The "Your documents" page. These are promises too: change an answer the day it stops being true. */
export const DATA = [
  { q: 'Where files are stored', a: 'In our own mailbox at Zoho Mail, in India. This website does not store files.' },
  { q: 'Which AI service reads them', a: 'Claude, made by Anthropic in the United States. By default Anthropic does not train its AI on documents sent this way.' },
  { q: 'How long files are kept', a: 'We delete them 30 days after the work is done. Anthropic deletes its copy after 30 days, unless a safety check or the law makes it keep one longer.' },
  { q: 'Who can open them', a: 'The person you talk to and the engineer working on your documents. Nobody else at Offhand.' },
  { q: 'How to have them deleted', a: `Write to ${SITE.email}. We delete them within two working days and write back when it is done.` },
  { q: 'What is recorded', a: 'The draft we send you, what the AI flagged on it and what you answered. That stays in our emails with you.' },
  { q: 'What your quality team can ask for', a: 'Send us your supplier questionnaire and we will fill it in before you send any document. If we don’t have something you need, we will say so.' },
];

/* false: the two document forms only ask where to write, and we reply with how to send the file.
   true: visitors can upload real documents. Those then also pass through Resend, which keeps a copy for 30 days, so add that to the answers above first. */
export const DOCUMENTS_OPEN = false;
