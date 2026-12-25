/* The words of the custom side, at /custom. The paperwork side has its own in content.js.
   Pages pass their part on to the browser. Never import this file from a component that starts with 'use client'. */

/* What clients said, word for word, each cut from a longer review. All of them are real */
export const PEOPLE = [
  {
    "n": "Bhavesh Sidhpura",
    "url": "https://bhaveeshsidhpuura.com/",
    "site": "bhaveeshsidhpuura.com",
    "say": "Whenever I hand something over, I stop worrying about it because I know it will get done on time."
  },
  {
    "n": "Soumitra Jadhav",
    "url": "https://jadhavandco.com/",
    "site": "jadhavandco.com",
    "say": "It is rare to find a team that actually keeps its word without needing constant follow ups. Offhand is just dependable."
  },
  {
    "n": "Sanjay Salvi",
    "url": "https://sunshinepropertiespune.com/",
    "site": "sunshinepropertiespune.com",
    "say": "They are punctual, honest about timelines, and always pick up when I need them."
  },
  {
    "n": "Shrishti",
    "url": "https://shrishaaura.in/",
    "site": "shrishaaura.in",
    "say": "They take the stress out of day to day follow ups and give me back the time I need to focus on growing my brand."
  },
  {
    "n": "Kanhaiya",
    "url": "http://keurim.in/",
    "site": "keurim.in",
    "say": "Most teams overpromise and go quiet when you need them. Offhand is the exact opposite."
  },
  {
    "n": "Binoy",
    "url": "https://primeline.co.in/",
    "site": "primeline.co.in",
    "say": "If you want peace of mind, work with Offhand."
  },
  {
    "n": "Satyam Shukla",
    "url": "http://kaizenearth.in/",
    "site": "kaizenearth.in",
    "say": "Every commitment they make gets fulfilled on time, and whenever we need a quick response, they are right there."
  }
];

/* What we build. `like` is shown on the home page. The rest of each one is in components/custom/build.js */
export const OFFERS = [
  { id: 'sites', name: 'Websites and stores', short: 'Found, trusted, bought from', like: 'A shop that takes orders at two in the morning. A site that opens before they lose interest. A booking page that knows what’s free.' },
  { id: 'answers', name: 'AI that answers', short: 'WhatsApp, phone and web', like: '“Is there a table on Friday?” “Where’s my parcel?” “What do you charge?” Answered while you sleep.' },
  { id: 'flows', name: 'Work that runs itself', short: 'Between the apps you have', like: 'Order in, stock down, label printed. Bill in, checked, posted. Lead in, answered, booked.' },
  { id: 'apps', name: 'Apps made for you', short: 'Boards, portals and tools', like: 'One screen for the owner. A board for the factory floor. A login for your dealers.' },
  { id: 'growth', name: 'Google, ads and social', short: 'Search and marketing', like: 'Found for what you sell. Ads you can trace to a sale. Posts made from your real work.' },
  { id: 'private', name: 'Private AI', short: 'Never leaves your office', like: 'Ask your own files anything. No internet needed. Nothing goes outside.' },
  { id: 'rescue', name: 'Rescue jobs', short: 'Half-built or broken', like: 'The developer vanished. The site is slow. The spreadsheet has forty tabs.' },
  { id: 'odd', name: 'Something stranger', short: 'We like those', like: 'It doesn’t have a name yet. Nobody else would quote for it. Try us.' },
];

/* The five parts of any business. Each trade below has three jobs in each part, in this order */
export const FIVE = [
  { id: 'found', name: 'Get found', line: 'People who need you can find you.' },
  { id: 'answer', name: 'Answer', line: 'Nobody waits for a reply.' },
  { id: 'deliver', name: 'Do the work', line: 'Orders, stock, staff and schedules.' },
  { id: 'paid', name: 'Get paid', line: 'Money comes in without the chasing.' },
  { id: 'back', name: 'Bring them back', line: 'Happy people return and send others.' },
];

/* Twelve kinds of business. A job is [name, by hand, by itself, times a day by hand, times a day after, size].
   Size: 1 small, 2 medium, 3 big. The numbers are made up for a typical business of that size, and the page says so */
export const TRADES = [
  { id: 'restaurants', name: 'Restaurants and cafés', one: 'a restaurant', size: 'a restaurant with 30 tables', jobs: [
    [['Menu and prices', 'A price changes in five places: the website, Google, two apps and the printed card.', 'Change it once. The website and Google follow, and the apps get a ready list.', 6, 1, 2],
     ['Posts and offers', 'Somebody remembers to post on a slow Tuesday. Or doesn’t.', 'A week of drafts from your own photos. You tap yes.', 4, 1, 1],
     ['Your Google page', 'Old photos and the wrong holiday hours.', 'Hours, photos and holiday notes kept right.', 2, 0, 1]],
    [['Table bookings', 'Phone calls in the middle of dinner, written in a diary.', 'Booked on WhatsApp or the website, straight into one table plan.', 40, 4, 2],
     ['The same ten questions', 'Parking, timings, birthday cakes. Typed out again and again.', 'Answered in seconds. The odd ones come to you.', 45, 5, 1],
     ['Party enquiries', 'Half of them never get a call back.', 'Asked the right questions, sent a draft menu and put on your list to call.', 6, 2, 2]],
    [['Orders from the apps', 'Read off three tablets and typed into the billing machine.', 'Every order lands in one kitchen queue.', 60, 5, 3],
     ['Stock and reorders', 'Counted by eye at night, ordered by voice note.', 'Stock drops as dishes sell. Tomorrow’s order is drafted by ten.', 25, 3, 3],
     ['Shifts and leave', 'A whiteboard and a lot of phone calls.', 'Staff ask on WhatsApp and the roster updates. You settle the clashes.', 8, 2, 1]],
    [['App payouts', 'Checked against sales once a month, if anybody has time.', 'Matched every day. Missing orders are listed for you to claim.', 10, 1, 3],
     ['Supplier bills', 'Typed into the accounts from a pile of paper.', 'Photographed once, checked against the delivery, ready to post.', 12, 2, 2],
     ['End-of-day cash', 'Added up by hand at midnight.', 'Counted once, checked against the bills and sent to you.', 4, 1, 1]],
    [['Reviews', 'Read late and rarely answered.', 'A reply drafted for each one. You send it.', 6, 2, 1],
     ['Regulars', 'You know their faces, not their birthdays.', 'Birthdays and long gaps are noticed, with a message ready.', 2, 1, 2],
     ['Feedback', 'You hear about it when somebody is angry.', 'One question after the bill. Unhappy tables reach you that night.', 3, 1, 1]]] },

  { id: 'shops', name: 'Shops and online stores', one: 'a shop', size: 'a store with 60 orders a day', jobs: [
    [['Product pages', 'Photos, sizes and descriptions added one by one.', 'Photograph it and the page drafts itself in your words.', 9, 2, 2],
     ['Ads and sales', 'What you spent is on one screen, what it sold is on another.', 'One page every morning: which ad sold what.', 4, 0, 2],
     ['Being found on Google', 'New products wait weeks to show up.', 'Every page built the way Google reads it.', 2, 0, 1]],
    [['“Where is my order?”', 'Looked up on the courier’s site and typed back, fifty times a day.', 'The customer asks on WhatsApp and gets the live answer.', 50, 4, 1],
     ['Size and stock questions', 'Someone walks to the shelf to check.', 'Answered from live stock. Tricky ones go to your team.', 35, 4, 2],
     ['Left-behind baskets', 'Nobody has time to ask why.', 'A polite nudge with the answer they were missing.', 5, 0, 1]],
    [['Packing and labels', 'Addresses copied from the order into the courier’s site.', 'Labels print themselves when the order comes in.', 60, 6, 2],
     ['One stock, two places', 'The shop sells the last one and so does the website.', 'One count for the shelf and the site.', 20, 2, 3],
     ['Returns', 'Five messages to arrange one pickup.', 'The customer picks a reason and a time. You approve it.', 12, 3, 2]],
    [['Courier payouts', 'Cash on delivery checked against a spreadsheet.', 'Every parcel matched. Missing money is listed.', 15, 1, 3],
     ['Buying from suppliers', 'Orders written from memory.', 'Drafted from what’s running low. You send it.', 6, 1, 2],
     ['Monthly sales sheet', 'Two days of copying for the accountant.', 'Ready on the first of the month.', 4, 0, 1]],
    [['Reviews with photos', 'You ask when you remember.', 'Asked a week after delivery, when they’ve used it.', 5, 1, 1],
     ['Refills and repeats', 'They run out and buy from somebody else.', 'A reminder timed to when the bottle runs out.', 4, 0, 2],
     ['Complaints', 'Spread across email, Instagram and WhatsApp.', 'One list, oldest first, with the order next to it.', 8, 3, 2]]] },

  { id: 'real-estate', name: 'Real estate', one: 'a real estate office', size: 'an office with six agents', jobs: [
    [['Listings', 'The same flat typed into four portals and your own site.', 'Entered once. Your site updates and the portal copies are ready.', 16, 2, 2],
     ['Brochures', 'Made by hand for every property.', 'Made from the listing, in your design.', 5, 1, 1],
     ['Ads and leads', 'Leads arrive in a sheet that nobody opens on Sunday.', 'Each one reaches an agent with the property it’s about.', 6, 1, 2]],
    [['New enquiries', 'Called back hours later, after they’ve spoken to three others.', 'Answered in a minute, with budget, area and moving date noted.', 45, 5, 2],
     ['Which flat fits', 'You scroll a spreadsheet while the buyer waits.', 'The five best matches are ready before you call.', 20, 2, 3],
     ['Site visits', 'Nine messages to fix one time.', 'They pick a slot. The agent, the owner and the buyer all know.', 18, 2, 1]],
    [['Follow-ups', 'Kept in each agent’s head.', 'Every buyer has a next date. The day’s calls are listed at nine.', 40, 6, 2],
     ['Updates for owners', 'They ring to ask who came to see the flat.', 'A short note after every visit.', 8, 1, 1],
     ['Papers for a deal', 'One missing page holds up the whole week.', 'A checklist that asks for what’s missing until it’s there.', 6, 2, 2]],
    [['Payment stages', 'Dates kept in a diary.', 'Buyers are reminded before each stage. You see what’s late.', 5, 1, 2],
     ['Your own invoices', 'Written after the deal, sometimes weeks after.', 'Drafted the day the deal is signed.', 3, 1, 1],
     ['Rent', 'Thirty messages on the first of the month.', 'Sent, received and matched. You only see who hasn’t paid.', 12, 1, 2]],
    [['Past buyers', 'Forgotten the day they get the keys.', 'A hello at the right times, with something useful in it.', 2, 1, 1],
     ['Renewals', 'Noticed after the lease has ended.', 'Flagged two months ahead with a draft for both sides.', 3, 1, 1],
     ['Referrals', 'You mean to ask.', 'Asked once, politely, after a happy handover.', 2, 0, 1]]] },

  { id: 'clinics', name: 'Clinics and dentists', one: 'a clinic', size: 'a clinic with three doctors', note: 'Diagnosis and treatment always stay with the doctor. We only take on the front desk.', jobs: [
    [['Doctor timings', 'Right on the door, wrong on Google.', 'One place to change. The site and Google follow.', 3, 0, 1],
     ['Your website', 'It lists treatments. It doesn’t answer worries.', 'Pages that answer what patients ask before they book.', 1, 0, 2],
     ['Health posts', 'Started in January, stopped in February.', 'Drafts for the doctor to correct and approve.', 3, 1, 1]],
    [['Appointments', 'The phone rings while someone is standing at the desk.', 'Booked on WhatsApp or the site, into the doctor’s real diary.', 55, 6, 2],
     ['Common questions', 'Fees, timings, what to eat before a test.', 'Answered from words your doctors have approved.', 25, 3, 1],
     ['“Is my report ready?”', 'The patient calls three times.', 'They get a message the moment it is.', 18, 2, 2]],
    [['Forms at the desk', 'Written on paper, then typed again.', 'Filled in on their own phone in the waiting room.', 30, 3, 2],
     ['The queue', '“How long will it take?”', 'Everyone sees their place in line.', 20, 1, 2],
     ['Medicine stock', 'Found empty when it’s needed.', 'Counts down as it’s used. The reorder is drafted.', 8, 1, 2]],
    [['Bills and receipts', 'Typed for every visit.', 'Made from the visit and sent to the patient.', 25, 3, 1],
     ['Insurance papers', 'Four documents hunted down for one claim.', 'Collected and checked. A person signs.', 8, 3, 3],
     ['Dues', 'Nobody likes asking.', 'A gentle reminder that nobody has to make.', 5, 1, 1]],
    [['Follow-up visits', 'The slip gets lost.', 'A reminder on the right day, with one tap to book.', 15, 1, 1],
     ['Missed appointments', 'An empty chair and no call.', 'Offered a new time, and the empty slot goes to the waiting list.', 8, 1, 2],
     ['Reviews', 'You’re too busy to ask.', 'Asked after a good visit. You read each one.', 3, 1, 1]]] },

  { id: 'schools', name: 'Schools and coaching', one: 'a coaching centre', size: 'a centre with 400 students', jobs: [
    [['Course pages', 'Last year’s dates are still up.', 'Batches, dates and seats left, always right.', 3, 0, 1],
     ['Admission season', 'Ads run, and nobody knows which one filled the class.', 'Every admission traced back to where it came from.', 5, 1, 2],
     ['Results and events', 'Forty photos on somebody’s phone.', 'Sorted, captioned and ready to post.', 4, 1, 1]],
    [['Admission enquiries', 'Written in a register, called back on Monday.', 'Answered the same minute. Your counsellor gets the full story.', 40, 5, 2],
     ['Parents’ questions', 'Fees, holidays, homework. To five different teachers.', 'One number that knows the answers.', 35, 4, 2],
     ['Trial classes', 'Booked by phone and forgotten by Friday.', 'Booked, reminded and followed up.', 10, 1, 1]],
    [['Attendance', 'Called out, written down, typed in.', 'One tap in class. Parents know by nine.', 20, 1, 1],
     ['Timetable changes', 'A photo of a whiteboard sent to six groups.', 'Change it once and the right people are told.', 10, 2, 2],
     ['Tests and report cards', 'Marks copied three times.', 'Marked once. Cards and weak topics come out by themselves.', 18, 3, 3]],
    [['Fee reminders', 'One person’s whole first week.', 'Sent on time and stopped the moment it’s paid.', 25, 1, 1],
     ['Receipts', 'A receipt book and carbon paper.', 'Sent the second the money lands.', 20, 0, 1],
     ['Part payments', 'Remembered by one person.', 'Every plan written down, with the next date on it.', 6, 2, 2]],
    [['Students drifting away', 'You notice when they’ve gone.', 'Three missed classes and falling marks raise a flag.', 4, 2, 3],
     ['The next course', 'Announced to everybody at once.', 'Offered to the ones it suits.', 3, 1, 2],
     ['What parents think', 'Heard at the gate.', 'Two questions a term. You see the pattern.', 3, 1, 1]]] },

  { id: 'hotels', name: 'Hotels and travel', one: 'a hotel', size: 'a hotel with 40 rooms', jobs: [
    [['Direct bookings', 'Guests find you, then book through a site that takes a cut.', 'Your own site takes the booking and the payment.', 4, 0, 2],
     ['Rates everywhere', 'Changed by hand on every booking site.', 'Set once. Sent everywhere your booking system can reach.', 16, 2, 3],
     ['Photos and pages', 'Nobody has looked at them since you opened.', 'Kept fresh season by season.', 2, 1, 1]],
    [['Room enquiries', 'Answered in the morning, when they’ve booked elsewhere.', 'Price and photos in a minute, day or night.', 40, 5, 2],
     ['Trip plans', 'Every itinerary typed from scratch.', 'A first draft in minutes, built from your own past trips.', 12, 3, 2],
     ['Group quotes', 'Two hours for one answer.', 'Drafted from your rates. You set the discount.', 6, 2, 2]],
    [['Check-in', 'Forms and ID copies at midnight.', 'Done on the guest’s phone before they arrive.', 25, 3, 2],
     ['Housekeeping', 'A list on paper, updated by shouting.', 'Rooms change colour as they’re done.', 20, 2, 1],
     ['Guest requests', 'Told to one person, forgotten by the next.', 'Each one has a name and a time on it until it’s done.', 30, 4, 2]],
    [['Agents’ commission', 'Worked out by hand at month end.', 'Worked out per booking, ready to check.', 8, 1, 2],
     ['Advance and balance', 'Chased the day before arrival.', 'Reminded on time, with a link to pay.', 10, 1, 1],
     ['Vendor bills', 'Laundry, vegetables, repairs. All on paper.', 'Photographed, checked and ready to post.', 6, 1, 2]],
    [['Review replies', 'The bad ones sit there for weeks.', 'Drafted the same day in your voice.', 8, 2, 1],
     ['Returning guests', 'Asked again whether they want a high floor.', 'The desk already knows.', 3, 0, 2],
     ['Quiet months', 'A discount for everybody.', 'An offer for people who came in the same month last year.', 2, 1, 2]]] },

  { id: 'firms', name: 'CA, law and consulting firms', one: 'a firm', size: 'a firm of twelve people', jobs: [
    [['Your website', 'It says “trusted advisors”. So does everybody’s.', 'It says what you do, for whom, and what happens next.', 1, 0, 2],
     ['Articles', 'A partner’s good idea, never written up.', 'Talk for five minutes. Get a draft in your voice.', 3, 1, 1],
     ['Deadline notes', 'The same notice typed to two hundred clients.', 'Written once, sent to the ones it affects.', 4, 1, 1]],
    [['New enquiries', 'They wait until somebody is free.', 'The right questions asked, then onto the right desk.', 12, 2, 2],
     ['“What’s the status?”', 'You stop, look it up and write back.', 'Clients see it for themselves.', 25, 2, 2],
     ['Consultations', 'Back and forth over a time.', 'They pick from your real calendar.', 10, 1, 1]],
    [['Chasing for papers', 'The same reminder, forty times.', 'It asks, checks what arrived and asks again.', 40, 3, 2],
     ['Deadlines', 'A wall calendar and a good memory.', 'Every client, every date, with a warning in time.', 15, 1, 2],
     ['First drafts', 'Every letter starts from an old file.', 'A draft from your own past work, with the doubtful lines marked.', 12, 5, 3]],
    [['Timesheets', 'Filled in from memory on Friday.', 'Drafted from the day’s work. You correct it.', 20, 3, 2],
     ['Invoices', 'Partners write them at the weekend.', 'Drafted from the hours. A partner approves.', 8, 1, 2],
     ['Late fees', 'Awkward, so nobody asks.', 'Polite, on time and never awkward.', 10, 1, 1]],
    [['Yearly work', 'You remember them when they ring.', 'They hear from you a month before it’s due.', 4, 0, 1],
     ['Finding old matters', '“We did one like this in 2021.”', 'Ask in plain words and get the page. It runs inside your office.', 8, 1, 3],
     ['Keeping clients posted', 'Silence, then a bill.', 'A short note when something moves.', 5, 1, 1]]] },

  { id: 'factories', name: 'Factories and workshops', one: 'a factory', size: 'a factory with 80 people', jobs: [
    [['Product catalogue', 'A PDF from three years ago.', 'Online, searchable, with a button to ask for a price.', 2, 0, 2],
     ['Buyers far away', 'They can’t find you, so they don’t ask.', 'Pages built around what they actually search for.', 2, 0, 2],
     ['Certificates and profile', 'Attached by hand to every email.', 'One link that’s always up to date.', 3, 0, 1]],
    [['Quotes', 'The owner prices every one at night.', 'A draft from your own rates by lunchtime. You check it.', 18, 4, 3],
     ['“Has it shipped?”', 'A call to the office, then a walk to the floor.', 'The dealer sees it without calling.', 20, 2, 2],
     ['Dealer orders', 'Voice notes and photos of handwriting.', 'Read, checked against the price list and entered.', 25, 3, 2]],
    [['The production board', 'Chalk. Right until ten in the morning.', 'Every job, every machine, live on one screen.', 30, 3, 3],
     ['Machine stoppages', 'Written up at the end of the shift.', 'Logged in two taps, with the reasons added up.', 10, 2, 1],
     ['Raw material', 'You find out when it’s finished.', 'Counted against the orders you’ve taken.', 14, 2, 3]],
    [['Dispatch papers', 'The same details on four forms.', 'Entered once, printed four ways.', 15, 2, 2],
     ['Dealers who owe you', 'A list in one person’s diary.', 'Reminders go out. You get the ones worth a call.', 12, 1, 1],
     ['Purchase bills', 'Typed in at month end.', 'Matched to the order and the goods received.', 14, 2, 2]],
    [['Service calls', 'Sent to whoever answers.', 'Logged, assigned and closed, with the machine’s history.', 8, 2, 2],
     ['Repeat orders', 'You wait for them to ring.', 'You ring first, because you can see it’s time.', 4, 1, 2],
     ['Dealer schemes', 'Worked out in a spreadsheet nobody trusts.', 'Every dealer can see where they stand.', 3, 1, 2]]] },

  { id: 'builders', name: 'Builders and interiors', one: 'an interiors studio', size: 'a studio with six sites running', jobs: [
    [['Your best projects', 'Stuck in a phone gallery.', 'A site that shows the work the way it deserves.', 2, 0, 2],
     ['Instagram enquiries', '“Price?” under every photo.', 'Answered, sorted, and the serious ones passed on.', 10, 1, 1],
     ['Local search', 'The studio next door comes up first.', 'Real projects, real areas, real words.', 1, 0, 1]],
    [['First calls', 'Forty minutes to learn that the budget is wrong.', 'Budget, area and dates asked before you talk.', 15, 2, 1],
     ['Rough estimates', 'Two evenings each.', 'A first range from your own past jobs. You adjust it.', 8, 2, 3],
     ['Site visits', 'Arranged across three phones.', 'One link, one time, one pin on the map.', 6, 1, 1]],
    [['Daily site reports', 'Photos in a group, lost by evening.', 'Photos become a dated report for each site.', 20, 2, 2],
     ['Material requests', '“Send ten bags.” Which site? Which day?', 'Asked for on WhatsApp, approved in one tap.', 18, 3, 2],
     ['The latest drawing', 'The carpenter has last week’s.', 'One link that only ever shows the newest.', 10, 1, 1]],
    [['Running bills', 'Measured, typed and argued about.', 'Built from the site reports, with photos behind every line.', 5, 2, 3],
     ['Labour and wages', 'A notebook per site.', 'Marked on site and added up by Saturday.', 22, 2, 2],
     ['Vendor bills', 'Paid twice, once in a while.', 'Checked against what actually arrived.', 10, 1, 2]],
    [['Snag lists', 'Walked, written, forgotten.', 'Each one has a photo, a name and a date.', 10, 3, 1],
     ['Client updates', '“What’s happening?” every evening.', 'A Friday note with pictures, drafted for you.', 8, 1, 1],
     ['A year later', 'Nobody calls.', 'A check-in, and a natural moment to ask for a referral.', 1, 0, 1]]] },

  { id: 'salons', name: 'Salons and gyms', one: 'a salon', size: 'a salon with eight chairs', jobs: [
    [['Your booking page', 'A phone number and a hope.', 'Services, prices and free slots, open all night.', 2, 0, 2],
     ['Reels and offers', 'Filmed often, posted rarely.', 'Cut, captioned and lined up for your yes.', 5, 1, 1],
     ['“Near me”', 'You’re near them. Google doesn’t say so.', 'A page and photos that say so.', 1, 0, 1]],
    [['Bookings', 'The phone rings while your hands are wet.', 'Booked by message, into the right person’s chair.', 45, 4, 2],
     ['Price questions', 'The same rate card sent thirty times.', 'Sent in a second, with a slot to go with it.', 25, 2, 1],
     ['Cancellations', 'An empty hour.', 'Offered to the waiting list straight away.', 12, 1, 2]],
    [['Staff rota', 'Redone every Sunday night.', 'Drafted around leave and busy hours.', 6, 1, 2],
     ['Product stock', 'The colour runs out halfway through.', 'Counts down as it’s used.', 6, 1, 2],
     ['Client notes', '“What did we use last time?”', 'On screen before they sit down.', 15, 2, 1]],
    [['Memberships due', 'Noticed three weeks late.', 'Reminded before they lapse, with a link to pay.', 14, 1, 1],
     ['Staff commission', 'A long evening with a calculator.', 'Worked out per service. Everyone can see their own.', 10, 1, 2],
     ['Daily totals', 'Cash, card and transfers added up by hand.', 'Added up and sent to you at closing.', 4, 1, 1]],
    [['The next visit', 'You hope they remember.', 'A nudge when it’s time, not before.', 12, 0, 1],
     ['Members gone quiet', 'You notice at renewal.', 'Two weeks without a visit raises a flag.', 3, 1, 2],
     ['Reviews', 'Asked at the till, forgotten at the door.', 'Asked that evening, in one tap.', 3, 1, 1]]] },

  { id: 'events', name: 'Events and studios', one: 'an events company', size: 'a team doing six events a month', jobs: [
    [['Your portfolio', 'Every couple asks for photos again.', 'One beautiful page per event.', 3, 0, 2],
     ['Instagram enquiries', 'Buried under heart emojis.', 'Found, answered and put on your list.', 10, 1, 1],
     ['Listings', 'Five profiles, five different prices.', 'One set of facts, checked each month.', 3, 1, 1]],
    [['“Are you free on this date?”', 'Checked in a diary and typed back.', 'Answered from your real calendar.', 20, 1, 1],
     ['Quotes', 'Built from an old one, with the old name left in.', 'Built from your packages, right the first time.', 8, 2, 2],
     ['First meetings', 'Three people, two time zones.', 'One link that finds the time.', 6, 1, 1]],
    [['The run sheet', 'Version nine, on paper.', 'One live sheet. Everyone sees the change.', 12, 2, 2],
     ['Vendor confirmations', 'Twenty-five calls the week before.', 'Asked, confirmed and chased. You get the ones that said no.', 25, 3, 2],
     ['Choosing photos', 'Clients send you numbers in a chat.', 'They tap hearts in a private gallery. The edit list makes itself.', 10, 2, 3]],
    [['Advances', 'You start work before you’ve been paid.', 'The date is held when the advance arrives.', 6, 1, 1],
     ['Contracts', 'Changed by hand each time.', 'Filled in from the quote. Signed on a phone.', 5, 1, 2],
     ['Paying vendors', 'Worked out the morning after.', 'Ready before the event ends.', 8, 1, 2]],
    [['Albums and delivery', '“Is it ready yet?”', 'They can see which stage it’s at.', 6, 1, 2],
     ['Anniversaries', 'A nice idea.', 'A photo and a hello, a year later to the day.', 1, 0, 1],
     ['Reviews', 'Asked too late.', 'Asked while they’re still glowing.', 2, 1, 1]]] },

  { id: 'coaches', name: 'Coaches and creators', one: 'a coaching business', size: 'one coach and one helper', jobs: [
    [['A site with your name on it', 'A link page and a dream.', 'Who you help, how, and one clear way to start.', 1, 0, 2],
     ['One talk, ten posts', 'Recorded, uploaded, forgotten.', 'Cut into clips, posts and a newsletter. You pick.', 10, 2, 2],
     ['The newsletter', 'Written at midnight.', 'Drafted from your week. You make it sound like you.', 3, 1, 1]],
    [['Messages', 'Three hundred, on four apps.', 'One inbox. The easy ones answered, the real ones yours.', 30, 4, 2],
     ['Booking a session', 'Time zones, twice.', 'They pick, they pay, it’s in your calendar.', 15, 0, 1],
     ['Webinar sign-ups', 'Links sent by hand at five to seven.', 'Signed up, reminded and followed up.', 12, 0, 1]],
    [['Session notes', 'Scribbled, then lost.', 'Written up after the call, private to you both.', 10, 1, 2],
     ['Course access', '“I paid but I can’t get in.”', 'Paid means in, the same second.', 12, 0, 2],
     ['Community questions', 'The same ones, from every new batch.', 'Answered from your own lessons, with the link.', 18, 4, 3]],
    [['Payment links', 'Made and sent one at a time.', 'Sent, paid, thanked.', 10, 0, 1],
     ['Instalments', 'Tracked in your head.', 'Reminded on the day. You step in if it slips.', 5, 1, 1],
     ['Invoices', 'All of them, in March.', 'Made with every payment.', 4, 0, 1]],
    [['The next programme', 'Posted and prayed over.', 'Offered to people who finished the last one.', 3, 1, 1],
     ['Testimonials', 'Screenshots in a folder.', 'Asked at the right moment and saved with permission.', 2, 1, 1],
     ['Students gone quiet', 'You feel it later.', 'A kind nudge after a week away.', 4, 1, 2]]] },
];

export const before = (t) => t.jobs.flat().reduce((n, j) => n + j[3], 0);
export const after = (t) => t.jobs.flat().reduce((n, j) => n + j[4], 0);
export const SIZES = ['', 'Small', 'Medium', 'Big'];
