# Offhand website

A Next.js site in plain JavaScript. Every page is built ahead of time and has its own address, title and description.

You need Node.js 20.9 or newer. In this folder:

- `npm install`, the first time only.
- `npm run dev` to work on the site at http://localhost:3000. Changes show as soon as you save.
- `npm run build`, then `npm start`, to see it the way visitors will. The build downloads the fonts from Google, so stay online for it.
- `npm run check-ai` after a change to the AI or to a sample document. It reads all the samples and says which ones went wrong. Needs Node.js 22.7 or newer and costs a little.

The AI needs a Claude key and the forms need a Resend key. Copy `.env.example` to `.env.local` and follow the notes in it. Without them the site still runs, and says plainly that a message didn't send or that the live AI is off.

Offhand is an AI paperwork service. The AI reads a document, checks it against the customer's own records and leaves a draft. A person approves it. Readers are older business owners who are not technical.

The site has a second side at `/custom`, for people who need something other than paperwork: AI, websites and software made to order. A switch on the home page leads there. The paperwork side is the main one and always opens first.

## Where things are

| Where | What it holds |
|---|---|
| `content.js` | All the words and data: industries, services, sample documents, questions, client reviews, articles. Start here for any text change |
| `settings.js` | Everything only Kanishk can decide: address of the site, email, Calendly link, length of a call, badges, the promises on `/data` and `/privacy`, whether uploads are open |
| `.env.local` | The keys. Never put it online |
| `app/` | The pages. The folders are the addresses: `app/about/page.js` is `/about`. A `[slug]` folder makes one page for each entry in `content.js` |
| `app/layout.js` | What every page shares: fonts, menu and footer. The tab icon and the picture for shared links are the image files next to it |
| `app/api/` | Where the browser sends things: `send` for the forms, `read` for the live samples, `document` for real documents |
| `components/blocks.js` | The pieces pages are made of: sections with a folder tab, headings, buttons, lists |
| `components/parts/` | The moving parts: the live reader (`live.js`) and its result (`reading.js`), question card, reading demo, handwriting, red pen checks, slider, folders, workflow line, connection map, hours calculator, on-this-page strip, the Calendly calendar (`calendar.js`) |
| `components/forms/` | The forms, and the boxes they share in `fields.js`. Sending is in `send.js`. The two that take a document are in `document-forms.js` |
| `components/` | Menu, footer, industry drawings (`art.js`), client reviews and badges (`vouch.js`) |
| `lib/engine.js` | The AI: its instructions, the call to Claude and the second look at its answer |
| `lib/` | Also email (`mail.js`), spam limits (`guard.js`), scrolling and drawing, and lists worked out from `content.js` |
| `site.css` | All styles of the paperwork side, with the colours at the top |
| `content-custom.js` | The words of the custom side: industries, services and client quotes |
| `app/custom/`, `components/custom/`, `custom.css` | The custom side: its pages, its parts and its styles |
| `components/crossing.js`, `components/side-switch.js`, `components/custom/portal.js` | The switch, and the ring that opens between the two sides |
| `app/styles.css` | Keeps the styles of the two sides apart |
| `public/films/` | The 3D animations, picture by picture |
| `AGENTS.md` | A note Next.js writes for AI tools. It comes back every time `npm run dev` starts, so leave it |

## Addresses

`/`, `/services`, `/industries`, `/demo`, `/calculator`, `/systems`, `/how-it-works`, `/articles`, `/about`, `/start`, `/book`, `/data` and `/privacy`, plus one page for each entry in `content.js`: `/services/quotes`, `/industries/machine-shops`, `/articles/first-read` and so on. The last part is the entry's `slug`. Any other address shows the "That page isn't here" page. A new general page also goes in `lib/pages.js`, for the sitemap. The custom side has `/custom`, `/custom/industries` with a page for each trade, `/custom/build`, `/custom/the-96`, `/custom/clients` and `/custom/start`.

`/desk` is Kanishk's own: drop in a customer's document and records, and the AI reads them. It only exists with `npm run dev`.

## Common changes

- **Text on a page:** edit `content.js`. Headings and intros of the general pages are in that page's own file in `app/`.
- **Title and description** (the browser tab and Google): `title` and `desc` in `content.js` for an industry or a service. An article uses its own `title` and `sum`. The general pages have `metadata` at the top of their file. " | Offhand" is added by itself. Every page needs its own. Keep new titles under about 50 characters and descriptions under about 160.
- **New industry:** copy one entry in `INDUSTRIES`, then change `slug`, `n`, `title`, `desc`, the colours `c` and `cd`, `art` and the words. Add its samples to `DOCS`, each with `rec`: the made-up customer records the AI checks the page against. Exactly one field has `flag: true`, the planted problem. The page, menu, folders, calculator, software page, forms, footer and the number words update themselves.
- **New article:** add an entry at the top of `POSTS`.
- **New client review:** add an entry to `REVIEWS`. The home page shows the first three and the about page shows all of them.
- **Home page headline:** the hero fills the whole screen, as Kanishk asked, so the size of the headline is worked out for the words it has now. After changing them in `app/page.js`, change the two `cqi` numbers under "home hero" in `site.css`. The note there says how.
- **Colours:** the `:root` block at the top of `site.css`. **Fonts:** `app/layout.js`.
- In headings, `<mark>` is the yellow highlighter and `<em>` is the accent colour.

## The custom side

- Everything in `custom.css` is inside `.custom`, and `app/styles.css` wipes the paperwork styles off anything in there. So a change on one side can't break the other. Keep new rules inside `.custom { }`.
- The menu, footer and moving parts come from `components/custom/frame.js`. Pages say what moves with data attributes, explained above `animate()` in `components/custom/motion.js`.
- The switch makes a still copy of the page you are on, opens the new page under it and lets the ring grow. The animation library only loads for visitors who go near the switch.
- The four-day assessment is called The 96. It is paid, and the site says so without a price.
- Client quotes are cut from the full reviews in `content.js`, word for word. Keep it that way.
- `/custom/start` uses `/api/send` with `form: 'custom'`. It takes an email or a phone number.
- A new industry: add an entry to `TRADES` in `content-custom.js`. The page, lists, footer and sitemap update themselves.
- `slide-commit.js` is from React Bits. Keep the licence file next to it.

## The AI

- `read()` in `lib/engine.js` gets a page and the customer's records, and gives back fields, checks, one question and one or two drafts. It uses Claude Opus 5.6, and another Claude model steps in if that one turns a page down by mistake.
- `secondLook()` doesn't trust the answer. It looks every quote up again. Words that aren't on the page become a blank, and a check only stays green when both quotes are found. For drugs, test kits and devices it drops any answer that would release something. Keep it.
- It stops at patient details, export-controlled papers and pages nobody could read.
- Visitors can only change the marked words of a made-up sample. Uploading real documents is closed while `DOCUMENTS_OPEN` in `settings.js` is false.
- It isn't connected to any customer's inbox or software yet.

## How the code works

- Pages are made on the server. A file that starts with `'use client'` also runs in the browser, and so does everything it imports. Never let one of those reach `content.js`, or every visitor downloads all the words. Pass in just the part it needs, the way the pages do.
- The forms: `useSend()` in the browser, `app/api/send`, then Resend. If a message can't be sent, the visitor keeps the answers and gets a link to send them by email.
- The calendar on `/book` is Calendly's own script, loaded on that page only. It is the only outside service a visitor's browser talks to, and it sets cookies, so `/privacy` says so. Calendly emails both sides about a booking by itself. `SITE.call` in `settings.js` has to match the length of the event in Calendly.
- Spam limits are counted per visitor and per day in each route (`allow()`). They live in memory, so the spending limits in the Claude and Resend accounts are the real backstop.
- What a visitor types, ticks and counts is kept in `components/site-state.js` while they move between pages. A reload clears it.
- This is Next.js 16, which differs from older versions. Its guides are in `node_modules/next/dist/docs/`.

## Rules to keep

- Text in `[square brackets]` is a fact only Kanishk can give. Never invent testimonials, client names, logos, badges, numbers or security claims to fill it.
- The site speaks as Offhand, "we" and "us". Kanishk is named in two places only: under the client reviews, because that is the name those clients know, and on the about page, which Kanishk asked for. That page says in general words that Kanishk is an AI expert, and why Offhand was started. Keep it to that: no other personal details.
- No prices on the site. Setup time is "2 to 4 weeks".
- Short sentences and plain words. Use each trade's own terms.
- Headings are Offhand talking. Buttons are the visitor answering, so each one says what comes back or the next small step: "Get a plan and a price", "Find me a time". Never "Get started", "Contact us" or "Submit". It has to be true of what happens after the click.
- Every example is made up and says so on the page.
- Medical devices, and pharma and diagnostics, promise a first read only. Offhand never signs or releases anything there. No patient records, complaint files or trial data in any industry.
- Export-controlled (ITAR) drawings are turned away because Offhand is based in India.
- Every page must work at 375, 768 and 1440 px wide, by keyboard, and with reduced motion switched on.
- Do not copy layouts, wording or graphics from competitor sites.

## Going live

- The code is at github.com/Kanishkk-1/offhand-v3, which is public. Never commit a key, a customer's paper or a private remark.
- Vercel hosts the site as the project `offhand-v3`. A push to `main` puts the new version on https://offhand.tech.
- The keys are in the project's environment variables on Vercel, under the same names as in `.env.example`. A change there needs a new deployment.

## Still to do

1. **Spending limits.** Put a monthly limit on the Claude and Resend accounts, then run `npm run check-ai`.
2. **Promises.** Kanishk asked Claude to write the answers on `/data` and the 12 months on `/privacy`, and has to keep to them.
3. **File uploads.** Closed. Kanishk decides when to set `DOCUMENTS_OPEN` to true. The note next to it says what to change first.
4. **Privacy page.** It says what the site does today, so change it when that changes, for example when visitor counting is added.
5. **Safari.** The site has not been tried on an iPhone or a Mac.
