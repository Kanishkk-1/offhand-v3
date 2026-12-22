import Link from 'next/link';
import { Band, Bands, Page, Ph, Phead } from '@/components/blocks';
import { COMPANY, SITE } from '@/settings';

export const metadata = {
  title: 'Privacy: what we keep about you',
  description: 'What this website collects when you send a form, who handles it, how long it is kept and how to have it deleted. In plain words.',
};

/* Every line here says what the site really does. When you change the site, for example by adding visitor counting, change this page too */
const mail = <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>;
const ROWS = [
  ['Who we are', <>Offhand is run by {COMPANY.name || <Ph>registered business name</Ph>}, {COMPANY.address || <Ph>registered address</Ph>}. We work from India, so that is where your details are handled. Write to {mail} about anything on this page.</>],
  ['When you send a form', 'We get what you typed, such as your name, email, phone number, company, city and notes. We use it to answer you.'],
  ['When you pick a time for a call', <>The calendar on our booking page is Calendly’s. It takes the booking for us: your name, your email, the time and anything you add. Calendly handles that in the United States and other countries where it works. More in <a className="link" href="https://calendly.com/legal/privacy-notice" target="_blank" rel="noopener">Calendly’s privacy notice</a>.</>],
  ['When you ask for the hours report', 'We send it to the address you gave. It only holds the numbers you put into the calculator.'],
  ['When you join the monthly teardown', 'Your email address goes on our list until you ask to come off it.'],
  ['When you try the live AI', 'The made-up page on your screen goes to Claude, an AI service from Anthropic in the United States, with any words you changed. Please don’t type in anything private.'],
  ['When you send us a document', <>That has a page of its own: <Link className="link" href="/data">what happens to your documents</Link>.</>],
  ['Who handles it for us', 'Resend sends our emails and keeps a copy for 30 days. Calendly runs our calendar. Anthropic runs the AI and keeps what it reads for up to 30 days, or longer if a safety check or the law calls for it. Our web host runs the website and keeps technical logs, such as your internet address.'],
  ['How long we keep it', COMPANY.keepMessages || <Ph>how long you keep messages</Ph>],
  ['Cookies and tracking', 'This site sets no cookies of its own and has no ads or visitor tracking. The booking page is the one exception: the Calendly calendar on it sets cookies and measures how it is used. You can turn down the ones it doesn’t need in the calendar’s cookie settings. To stop spam, our server counts how often the same internet address sends something.'],
  ['See it, fix it or delete it', <>Write to {mail}. You can ask what we hold about you, have it corrected or have it deleted.</>],
];

export default function PrivacyPage() {
  return (
    <Page>
      <Phead h="What we keep <mark>about you</mark>" p="What this website collects, who handles it and how to have it deleted. In plain words." />
      <Bands>
        <Band bg="white" tab="Privacy">
          <dl className="qa">{ROWS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
          <p className="eg">Last changed on December 23, 2026.</p>
        </Band>
      </Bands>
    </Page>
  );
}
