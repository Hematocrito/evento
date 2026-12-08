const INITIALS_BG = [
  'bg-navy-800',
  'bg-amber-500',
  'bg-slate-700',
  'bg-navy-600',
];

const SPEAKERS = [
  {
    name: 'Hon. Marcus Whitfield',
    role: 'Mayor, City of Riverside',
    bio: 'Serving his second term. Will present the 2027 city budget priorities and respond to public questions for a full 45 minutes.',
    initials: 'MW',
  },
  {
    name: 'Dr. Maya Chen',
    role: 'Superintendent, Riverside Unified',
    bio: 'Leads the district of 24,000 students. Presenting the school bond plan and the case for the new Eastside elementary.',
    initials: 'MC',
  },
  {
    name: 'Chief Daniel Alvarez',
    role: 'Chief of Police, Riverside PD',
    bio: 'Twenty-two years in community policing. Discussing the co-responder model and neighborhood response-time data.',
    initials: 'DA',
  },
  {
    name: 'Sofia Reyes',
    role: 'Moderator · Riverside Civic Forum',
    bio: 'Director of the nonpartisan Riverside Civic Forum. Keeps every question fair, on topic, and on the clock.',
    initials: 'SR',
  },
];

export default function Speakers() {
  return (
    <section id="speakers" className="bg-navy-950 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="section-label text-amber-400">
            <span className="h-px w-8 bg-amber-400" />
            Who you&apos;ll hear from
          </p>
          <h2 className="mt-4 font-display text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
            The people making the calls — in the same room as you
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Every speaker has agreed to take unscripted questions from the floor.
            No pre-screened questions, no talking-point-only panels.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SPEAKERS.map((speaker, i) => (
            <div
              key={speaker.name}
              className="group rounded-2xl border border-white/10 bg-navy-900/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:bg-navy-900"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full font-display text-xl font-black text-white ${INITIALS_BG[i % INITIALS_BG.length]}`}
              >
                {speaker.initials}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-white">{speaker.name}</h3>
              <p className="mt-1 text-sm font-semibold text-amber-400">{speaker.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{speaker.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
