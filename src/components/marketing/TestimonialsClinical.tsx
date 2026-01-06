import { Quote, Star } from "lucide-react";

const testimonios = [
  {
    quote:
      "La trazabilidad de cada envío nos simplificó las auditorías internas. Ahora tenemos evidencia documentada de toda la cadena de custodia.",
    author: "Responsable de Calidad",
    company: "Red de laboratorios",
    location: "Buenos Aires",
    rating: 5,
  },
  {
    quote:
      "Redujimos la variabilidad en los tiempos de traslado entre sedes. Las ventanas horarias son predecibles y podemos planificar mejor.",
    author: "Director de Operaciones",
    company: "Centro de diagnóstico",
    location: "Córdoba",
    rating: 5,
  },
  {
    quote:
      "El monitoreo en tiempo real y las alertas nos permiten anticipar problemas antes de que impacten en la operación.",
    author: "Gerente de Logística",
    company: "Laboratorio clínico",
    location: "Rosario",
    rating: 5,
  },
];

export const TestimonialsClinical = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-blue-50 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Testimonios
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Lo que dicen nuestros clientes
            </h2>
          </div>

          {/* Trust badge */}
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 px-6 py-4">
            <div className="text-right">
              <p className="text-3xl font-bold text-slate-900">4.9</p>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
            </div>
            <div className="h-12 w-px bg-slate-200" />
            <div>
              <p className="text-sm font-medium text-slate-900">Satisfacción</p>
              <p className="text-sm text-slate-500">de clientes</p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonios.map((testimonio, index) => (
            <div
              key={index}
              className="group relative rounded-3xl bg-slate-50 p-8 transition-all hover:bg-white hover:shadow-xl hover:ring-1 hover:ring-slate-200"
            >
              {/* Quote icon */}
              <Quote className="mb-6 h-10 w-10 text-blue-200" />

              {/* Rating */}
              <div className="mb-4 flex gap-0.5">
                {[...Array(testimonio.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg text-slate-700">
                &ldquo;{testimonio.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="mt-8 flex items-center gap-4">
                {/* Avatar placeholder */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-lg font-bold text-white">
                  {testimonio.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {testimonio.author}
                  </p>
                  <p className="text-sm text-slate-500">
                    {testimonio.company} • {testimonio.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-sm text-slate-500">
          * Testimonios basados en experiencias reales. Por confidencialidad, no
          publicamos nombres específicos.
        </p>
      </div>
    </section>
  );
};

