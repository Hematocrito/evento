import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, CalendarCheck, Users, Lock } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClasses =
  'w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-navy-950 placeholder:text-slate-400 outline-none transition-all focus:border-amber-500 focus:ring-2 focus:ring-amber-400/40';

export default function Rsvp({ onRsvp }: { onRsvp: () => void }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [guests, setGuests] = useState(0);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      first_name: String(data.get('firstName') ?? '').trim(),
      last_name: String(data.get('lastName') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim() || null,
      zip_code: String(data.get('zipCode') ?? '').trim(),
      guests,
      wants_updates: data.get('wantsUpdates') === 'on',
    };

    if (!payload.first_name || !payload.last_name || !payload.email || !payload.zip_code) {
      setErrorMessage('Please fill in your name, email, and ZIP code.');
      setStatus('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setErrorMessage('That email address doesn\'t look right — please double-check it.');
      setStatus('error');
      return;
    }

    if (!supabase) {
      setErrorMessage('Reservations are temporarily unavailable because the database is not configured.');
      setStatus('error');
      return;
    }

    const { error } = await supabase.from('rsvps').insert(payload);

    if (error) {
      setErrorMessage('We couldn\'t save your reservation. Please try again in a moment.');
      setStatus('error');
      return;
    }

    setStatus('success');
    onRsvp();
  }

  if (status === 'success') {
    return (
      <section id="rsvp" className="bg-navy-900 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <div className="rounded-3xl border border-emerald-400/30 bg-navy-950/60 p-10 sm:p-14">
            <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-400" />
            <h2 className="mt-6 font-display text-3xl font-black text-white sm:text-4xl">
              You&apos;re on the list!
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Your seat is reserved for Saturday, January 24 at the Riverside Community
              Center. A confirmation with directions and parking details is on its way
              to your inbox.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-amber-300">
              <CalendarCheck className="h-4 w-4" />
              Doors open at 10:00 AM — arrive early for the community fair
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="bg-navy-900 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <div className="text-center">
          <p className="section-label justify-center text-amber-400">
            <span className="h-px w-8 bg-amber-400" />
            Save your spot
            <span className="h-px w-8 bg-amber-400" />
          </p>
          <h2 className="mt-4 font-display text-3xl font-black text-white sm:text-4xl lg:text-5xl">
            Reserve your free seat
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Seats are limited to 350. Reserving takes less than a minute and guarantees
            you a chair in the main hall.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-3xl border border-white/10 bg-navy-950/70 p-6 shadow-2xl shadow-navy-950/50 sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="mb-2 block text-sm font-semibold text-white">
                First name <span className="text-amber-400">*</span>
              </label>
              <input id="firstName" name="firstName" type="text" required autoComplete="given-name" placeholder="Jordan" className={inputClasses} />
            </div>
            <div>
              <label htmlFor="lastName" className="mb-2 block text-sm font-semibold text-white">
                Last name <span className="text-amber-400">*</span>
              </label>
              <input id="lastName" name="lastName" type="text" required autoComplete="family-name" placeholder="Rivera" className={inputClasses} />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-white">
              Email <span className="text-amber-400">*</span>
            </label>
            <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputClasses} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-white">
                Phone <span className="font-normal text-white/50">(optional)</span>
              </label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" className={inputClasses} />
            </div>
            <div>
              <label htmlFor="zipCode" className="mb-2 block text-sm font-semibold text-white">
                ZIP code <span className="text-amber-400">*</span>
              </label>
              <input id="zipCode" name="zipCode" type="text" required inputMode="numeric" pattern="[0-9]{5}" title="5-digit ZIP code" placeholder="90210" className={inputClasses} />
            </div>
          </div>

          <div>
            <label htmlFor="guests" className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
              <Users className="h-4 w-4 text-amber-400" />
              Additional guests
            </label>
            <select
              id="guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className={inputClasses}
            >
              {[0, 1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n === 0 ? 'Just me' : `Me + ${n} guest${n > 1 ? 's' : ''}`}
                </option>
              ))}
            </select>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-white/5 p-4">
            <input type="checkbox" name="wantsUpdates" className="mt-0.5 h-5 w-5 rounded border-navy-300 text-amber-500 focus:ring-amber-400/50" />
            <span className="text-sm leading-relaxed text-white/80">
              Email me about future town halls and public comment deadlines (no spam,
              unsubscribe anytime).
            </span>
          </label>

          {status === 'error' && (
            <p className="flex items-start gap-2 rounded-xl bg-red-500/15 p-4 text-sm font-medium text-red-300" role="alert">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-8 py-4 font-display text-base font-bold text-navy-950 transition-all hover:bg-amber-300 hover:shadow-xl hover:shadow-amber-400/25 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Reserving your seat…
              </>
            ) : (
              'Reserve My Free Seat'
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-white/50">
            <Lock className="h-3.5 w-3.5" />
            Your details are used only for this event and are never shared or sold.
          </p>
        </form>
      </div>
    </section>
  );
}
