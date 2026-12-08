# Project memory

## Product intent & audience

- Political event promotion website — single-page landing for a community town hall
- Event: "The Future We Build Together," Saturday, January 24, 2026, Riverside Community Center
- Goal: drive RSVP sign-ups and inform attendees about topics, speakers, agenda, logistics
- Audience: local community members/residents; content is civic and nonpartisan in tone

## Brand personality & voice

- Civic, community-focused, hopeful, inclusive
- Clear and informative without partisan messaging
- Encouraging calls to action ("Reserve a seat")

## Visual design & UX direction

- Polished, production-quality landing page (not cookie-cutter)
- Section-based single-page layout: hero, topic cards, speakers, agenda timeline, RSVP form, FAQ accordion
- Hero prominently features date/time/venue plus a live attendee counter
- Four topic cards (housing, schools, community safety, ballot info)
- Speaker profiles with titles/roles
- Running agenda timeline (doors-open → closing)
- RSVP form fields: name, email, optional phone, ZIP code, guest count
- Success state shows confirmation with event details; clear inline error messages
- FAQ uses expandable accordion pattern
- Lucide React icons used throughout (per global instructions)

## Decisions, constraints & rationale

- Supabase chosen for lightweight backend (RSVP storage + public attendee count)
- RSVP table is write-only to the public — no read access to personal submissions, protecting privacy
- Public edge function or query returns only an aggregate count, never individual records
- Placeholders used for event name, date, speakers, topics — user will supply real details
- Build and type checks both pass

## Open questions & assumptions

- Real event details (name, date, venue, speakers, topics) still placeholders — awaiting user input
- No auth or admin dashboard for viewing submissions — user may need a private route or Supabase dashboard access
- Assumes single event; no multi-event support yet
- No email confirmation/notifications implemented beyond on-screen success state
- Accessibility specifics (WCAG level, screen reader testing) not yet confirmed
- Mobile responsiveness implemented but not explicitly tested across breakpoints