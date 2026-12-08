import { Home, GraduationCap, ShieldCheck, Vote } from 'lucide-react';

const TOPICS = [
  {
    icon: Home,
    title: 'Vivienda y Alquileres',
    text: 'Conoce propuestas para ampliar el acceso a la vivienda, fortalecer el mercado de alquileres y generar más oportunidades para propietarios e inquilinos.',
  },
  {
    icon: GraduationCap,
    title: 'Escuelas y Familias',
    text: 'Calidad educativa, infraestructura escolar y acceso a la tecnología. Conoce las propuestas para fortalecer la educación y preparar a nuestros jóvenes para los desafíos del futuro.',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad Comunitaria',
    text: 'Prevención del delito, tiempos de respuesta ante emergencias y seguridad en los barrios. Conoce las propuestas para construir una Córdoba más segura y protegida para todos.',
  },
  {
    icon: Vote,
    title: 'Ideas claras para una Córdoba mejor.',
    text: 'Explorá las propuestas y medidas concretas pensadas para generar más oportunidades, desarrollo y bienestar para todos los cordobeses.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="section-label text-amber-600">
            <span className="h-px w-8 bg-amber-500" />
            Por qué es importante esta asamblea
          </p>
          <h2 className="mt-4 font-display text-3xl font-black leading-tight text-navy-950 sm:text-4xl lg:text-5xl">
            Una ciudad mejor se construye escuchando a quienes la viven.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-700">
            Las próximas elecciones para gobernador son una oportunidad 
            para definir el futuro que queremos. Este encuentro busca acercar a la ciudadanía, 
            generar conversaciones abiertas y fortalecer la participación de quienes desean ser protagonistas del cambio.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {TOPICS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-navy-950/5"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-navy-950">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-navy-950">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
