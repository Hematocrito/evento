/*
# Add public RSVP counter function

1. New Functions
- `rsvp_count()` (returns integer, SECURITY DEFINER): returns the total number
  of confirmed attendees = number of RSVPs plus their additional guests.
  Runs as the owner so it can read `rsvps` even though the table itself has
  no public SELECT access, and it exposes only an aggregate number — no
  personal data.

2. Security
- REVOKE EXECUTE from PUBLIC and anon by default.
- GRANT EXECUTE to `anon` and `authenticated` so the public site can display
  the live attendee count.
*/

CREATE OR REPLACE FUNCTION public.rsvp_count() RETURNS integer
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(SUM(1 + guests), 0)::integer FROM rsvps;
$$;

REVOKE EXECUTE ON FUNCTION public.rsvp_count() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.rsvp_count() TO anon, authenticated;
