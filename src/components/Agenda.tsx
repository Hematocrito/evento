const AGENDA = [
  { time: '10:00 AM', title: 'Doors open & community fair', text: 'Meet local organizations, voter-registration help, coffee and snacks from neighborhood vendors.' },
  { time: '10:45 AM', title: 'Opening remarks', text: 'Moderator Sofia Reyes frames the day and the three questions the city must answer this year.' },
  { time: '11:00 AM', title: 'Housing & development panel', text: 'Mayor Whitfield and the planning department present the 2027 housing plan, followed by open Q&A.' },
  { time: '12:00 PM', title: 'Schools & the bond measure', text: 'Dr. Maya Chen walks through the school bond line by line, then takes questions from families.' },
  { time: '1:00 PM', title: 'Community safety discussion', text: 'Chief Alvarez on the co-responder model, with data on response times in every district.' },
  { time: '1:45 PM', title: 'Closing & next steps', text: 'How to stay involved: council calendars, comment periods, and the March ballot dates.' },
];

export default function Agenda() {
  return (
    <section id="agenda" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="section-label text-amber-600">
            <span className="h-px w-8 bg-amber-500" />
            How the day runs
          </p>
          <h2 className="mt-4 font-display text-3xl font-black leading-tight text-navy-950 sm:text-4xl lg:text-5xl">
            Agenda — Saturday, January 24
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-700">
            Come for one session or stay all day. Every session stands on its own,
            and questions from the floor are taken at each one.
          </p>
        </div>

        <ol className="mt-14 space-y-0">
          {AGENDA.map((item, i) => (
            <li key={item.time} className="relative flex gap-6 pb-10 last:pb-0">
              {i < AGENDA.length - 1 && (
                <span className="absolute left-[68px] top-12 h-full w-px bg-slate-200 sm:left-[76px]" />
              )}
              <span className="z-10 flex h-10 shrink-0 items-center rounded-full bg-navy-950 px-4 font-display text-xs font-bold text-amber-400 sm:h-11 sm:px-5 sm:text-sm">
                {item.time}
              </span>
              <div className="pt-1">
                <h3 className="font-display text-lg font-bold text-navy-950">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-slate-600">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
