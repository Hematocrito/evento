/*
# Create RSVPs table for political event sign-ups

1. New Tables
- `rsvps`
  - `id` (uuid, primary key, auto-generated)
  - `first_name` (text, not null) — attendee's first name
  - `last_name` (text, not null) — attendee's last name
  - `email` (text, not null) — used for event confirmation and updates
  - `phone` (text, nullable) — optional contact number
  - `zip_code` (text, not null) — helps gauge local turnout
  - `guests` (integer, not null, default 0) — number of additional guests (0-4)
  - `wants_updates` (boolean, not null, default false) — opted in to future event news
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `rsvps`.
- Grant INSERT to `anon` and `authenticated` (the public RSVP form submits without sign-in).
- No SELECT grant: submitted RSVPs are personal data and must not be publicly readable.
- One INSERT policy for anon + authenticated allowing the public sign-up flow.
*/

CREATE TABLE IF NOT EXISTS rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  zip_code text NOT NULL,
  guests integer NOT NULL DEFAULT 0,
  wants_updates boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT rsvps_guests_range CHECK (guests BETWEEN 0 AND 4),
  CONSTRAINT rsvps_email_format CHECK (email LIKE '%_@_%._%')
);

ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

GRANT INSERT (first_name, last_name, email, phone, zip_code, guests, wants_updates) ON rsvps TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit an RSVP" ON rsvps;
CREATE POLICY "Anyone can submit an RSVP"
ON rsvps FOR INSERT
TO anon, authenticated
WITH CHECK (true);
