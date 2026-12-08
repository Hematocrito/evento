import { CalendarDays, Clock, MapPin, ArrowDown } from 'lucide-react';

export default function Hero({ attendeeCount }: { attendeeCount: number | null }) {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-950">
      {/* Backdrop pattern */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, #a78bfa 0, transparent 40%), radial-gradient(circle at 80% 70%, #7c3aed 0, transparent 45%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #ffffff 0 1px, transparent 1px 120px)',
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pb-24 pt-32 sm:px-8">
        <img
          src="/images/Image-hero.jpeg"
          alt=""
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-[center_38%] opacity-30 lg:inset-y-0 lg:bottom-auto lg:left-auto lg:right-8 lg:top-1/2 lg:h-[78%] lg:max-h-[720px] lg:w-[36%] lg:max-w-[420px] lg:-translate-y-1/2 lg:opacity-100"
        />
        <div className="absolute inset-y-0 right-0 hidden w-[40%] bg-gradient-to-r from-navy-950 via-navy-950/20 to-transparent lg:block" />

        <div className="relative z-10 max-w-3xl lg:max-w-[52%]">
          <p className="animate-fade-up section-label text-lilac-300" style={{ animationDelay: '0ms' }}>
            <span className="h-px w-8 bg-lilac-300" />
            Gratuito &amp; abierto para todos
          </p>

          <h1
            className="animate-fade-up mt-6 font-display text-5xl font-black leading-[1.05] text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            El futuro lo 
            <span className="text-lilac-400"> Construimos Juntos</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl"
            style={{ animationDelay: '160ms' }}
          >
            Únete a tus vecinos, líderes locales y organizaciones comunitarias
            en una asamblea abierta sobre obras, escuelas y seguridad pública — las decisiones que darán forma 
            a nuestra ciudad para la próxima década.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10"
            style={{ animationDelay: '240ms' }}
          >
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-lilac-400" />
              <div>
                <p className="font-semibold text-white">Sábado, 12 de Diciembre de 2026</p>
                <p className="flex items-center gap-1.5 text-sm text-white/70">
                  <Clock className="h-3.5 w-3.5" /> 12:00 AM – 2:00 PM
                </p>
              </div>
            </div>
            <div className="hidden h-10 w-px bg-white/15 sm:block" />
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-lilac-400" />
              <div>
                <p className="font-semibold text-white">Estadio Atenas</p>
                <p className="text-sm text-white/70">Antonio Maria Gianelli 762 · Bo. General Bustos</p>
              </div>
            </div>
          </div>

          <div
            className="animate-fade-up mt-12 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{ animationDelay: '320ms' }}
          >
            <a
              href=""
              className="rounded-full bg-amber-400 px-8 py-4 text-center font-display text-base font-bold text-navy-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-xl hover:shadow-amber-400/25"
            >
              Reservá Tu Lugar
            </a>
            <a
              href="#about"
              className="rounded-full border border-white/25 px-8 py-4 text-center font-display text-base font-semibold text-white transition-colors hover:border-lilac-300 hover:text-lilac-300"
            >
              Por qué Es Importante
            </a>
          </div>

          {attendeeCount !== null && attendeeCount > 0 && (
            <p className="mt-10 flex items-center gap-2 text-sm text-white/60">
              <span className="flex h-2 w-2">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-bold text-emerald-400">{attendeeCount.toLocaleString()}</span>
              neighbors have already reserved a seat
            </p>
          )}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 transition-colors hover:text-lilac-300"
        aria-label="Scroll to learn more"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
