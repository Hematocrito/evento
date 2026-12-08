import { CalendarDays, MapPin, Clock, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-950 pb-10 pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3">
              <span className="font-display text-base font-bold uppercase tracking-wider text-white">
                Estadio Atenas 2026
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Encuentro de fin de año de La Libertad Avanza. Juntos para celebrar los logros alcanzados y los desafíos que vienen.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
              Detalles del evento
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-amber-400" />
                Sábado, 12 de Diciembre de 2026
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-400" />
                12:00 AM – 2:00 PM
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                Estadio Atenas
                <br />
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
              ¿Tenés dudas? 
            </h3>
            <h3 className="font-display text-sm font-bold tracking-wider text-amber-400">
              Escribinos
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-400" />
                aussonia@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© 2026 <a href="https://www.hemadev.com.ar/" className="text-amber-300 hover:text-amber-200">
                  M. Hema.
                </a> All rights reserved.</p>
          <p>Organiza: La Libertad Avanza • Evento abierto al público</p>
        </div>
      </div>
    </footer>
  );
}
