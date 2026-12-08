import { useEffect, useState } from 'react';
import { Menu, X, CalendarDays, MapPin } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', label: 'Acerca de' },
  { href: '#faq', label: 'FAQ' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-navy-950/95 shadow-lg shadow-navy-950/30 backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="" className="flex items-center gap-3 text-white">
          <span className="font-display text-sm font-bold uppercase tracking-wider sm:text-base">
            Estadio Atenas 2026
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-amber-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href=""
            className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-navy-950 transition-all hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/25"
          >
            Reservá Tu Lugar
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy-950/95 px-5 pb-6 pt-2 backdrop-blur md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-medium text-white/85 transition-colors hover:text-amber-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#rsvp"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-full bg-amber-400 px-5 py-3 text-center text-sm font-bold text-navy-950"
          >
            Reservá Tu Lugar
          </a>
          <div className="mt-5 space-y-2 text-sm text-white/70">
            <p className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-amber-300" />
              Sábado, 12 de Diciembre de 2026 · 12:00 AM – 2:00 PM
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-300" />
              Estadio Atenas
            </p>
          </div>
        </nav>
      )}
    </header>
  );
}
