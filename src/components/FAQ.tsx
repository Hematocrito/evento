import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: '¿Es gratuito este evento?',
    a: 'Sí, es totalmente gratuito; no se cobran entradas ni se solicitan donaciones en la entrada. Los asientos se ocupan por orden de llegada, por lo que se recomienda reservar plaza.',
  },
  {
    q: '¿Necesito estar registrado en algún partido político para asistir?',
    a: 'No. Esta es una asamblea comunitaria abierta y todos son bienvenidos, independientemente de su afiliación política o de si están registrados para votar.',
  },
  {
    q: '¿Es accesible el lugar?',
    a: 'Sí. El centro comunitario Riverside es completamente accesible en silla de ruedas, con aparcamiento accesible, baños y asientos reservados. Se proporcionan interpretación en lenguaje de señas y subtítulos en vivo en el salón principal.',
  },
  {
    q: '¿Es un evento apto para niños?',
    a: 'Sí. Aunque el contenido está pensado para un público adulto, los menores pueden asistir acompañados por un adulto responsable. No se dispone de servicio de cuidado infantil.',
  },
  {
    q: '¿Puedo traer invitados?',
    a: 'Sí — trae a tu familia, amigos y vecinos. Puedes agregar hasta cuatro invitados cuando reserves tu asiento para que podamos planificar la distribución de los asientos.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="section-label text-amber-600">
          <span className="h-px w-8 bg-amber-500" />
          Antes de que vengas
        </p>
        <h2 className="mt-4 font-display text-3xl font-black leading-tight text-navy-950 sm:text-4xl lg:text-5xl">
          Preguntas frecuentes
        </h2>

        <div className="mt-12 space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? 'border-amber-300' : 'border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-bold text-navy-950 sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-amber-600 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-slate-600">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
