"use client";

import Image from "next/image";

const beneficios = [
  {
    id: "prioridad",
    number: "01",
    title: "Categoría MEDEVAC",
    headline: "Prioridad de paso",
    highlight: "en espacio aéreo.",
    description:
      "Operación bajo categoría de evacuación médica. El mismo estatus regulatorio que ambulancias aéreas tripuladas ante la autoridad aeronáutica.",
    image: "/images/hero-drone.png",
  },
  {
    id: "temperatura",
    number: "02",
    title: "Cadena de frío",
    headline: "Control de temperatura",
    highlight: "durante el traslado.",
    description:
      "Monitoreo continuo de temperatura con sensores certificados. Registro completo del trayecto para cumplimiento de protocolos de conservación.",
    image: "/images/pod.png",
  },
  {
    id: "trazabilidad",
    number: "03",
    title: "Trazabilidad completa",
    headline: "Documentación",
    highlight: "para auditorías.",
    description:
      "Registro de cada operación: cadena de custodia, coordenadas de vuelo, condiciones de traslado. Reportes exportables para cumplimiento regulatorio.",
    image: "/images/close-up-manos.png",
  },
];

export const PrimaryUseCase = () => {
  return (
    <section className="relative bg-[var(--background)]" id="servicios">
      {/* Section intro - full viewport */}
      <div className="section-viewport flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="overline mb-6 text-[var(--accent-teal)]">
            Capacidades
          </p>
          <h2 className="display-lg text-[var(--foreground)]">
            Infraestructura aérea
            <br />
            <span className="text-[var(--foreground-muted)]">
              de grado clínico
            </span>
          </h2>
          <p className="body-lg mt-8 max-w-2xl text-[var(--foreground-secondary)]">
            Prioridad regulatoria, control de temperatura y trazabilidad completa.
            Los tres pilares que su operación de logística crítica requiere.
          </p>
        </div>
      </div>

      {/* Benefits - Each takes full viewport */}
      {beneficios.map((beneficio) => (
        <BenefitSection key={beneficio.id} beneficio={beneficio} />
      ))}
    </section>
  );
};

const BenefitSection = ({ beneficio }: { beneficio: typeof beneficios[0] }) => {
  return (
    <div className="section-viewport relative flex items-center overflow-hidden px-6 py-24">
      {/* Background number */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none">
        <span className="display-massive text-ghost">{beneficio.number}</span>
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Content */}
        <div className="relative z-10">
          <p className="overline mb-4 text-[var(--accent-teal)]">{beneficio.title}</p>
          <h3 className="display-md text-[var(--foreground)]">
            {beneficio.headline}
            <br />
            <span className="text-[var(--accent-teal)]">{beneficio.highlight}</span>
          </h3>
          <p className="body-lg mt-6 max-w-lg text-[var(--foreground-secondary)]">
            {beneficio.description}
          </p>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-dimensional">
            <Image
              src={beneficio.image}
              alt={beneficio.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
