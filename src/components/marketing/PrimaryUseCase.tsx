"use client";

import Image from "next/image";

const casos = [
  {
    id: "muestras",
    number: "01",
    title: "Muestras biológicas",
    headline: "Del laboratorio a diagnóstico,",
    highlight: "sin demoras.",
    description:
      "Transporte de muestras para diagnóstico, anatomía patológica y análisis clínicos entre sedes. Cadena de custodia documentada.",
    image: "/images/close-up-manos.png",
  },
  {
    id: "reactivos",
    number: "02",
    title: "Reactivos e insumos",
    headline: "Continuidad operativa",
    highlight: "garantizada.",
    description:
      "Reposiciones urgentes para mantener tu laboratorio funcionando. Entregas programadas y gestión de stock crítico.",
    image: "/images/pod.png",
  },
  {
    id: "rutas",
    number: "03",
    title: "Rutas programadas",
    headline: "Operación predecible",
    highlight: "y sistemática.",
    description:
      "Ventanas horarias definidas para envíos sistemáticos. Reportes automáticos de cada operación.",
    image: "/images/hero-drone.png",
  },
];

export const PrimaryUseCase = () => {
  return (
    <section className="relative bg-[var(--background)]" id="servicios">
      {/* Section intro - full viewport */}
      <div className="section-viewport flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="overline mb-6 text-[var(--accent-teal)]">
            La Solución
          </p>
          <h2 className="display-lg text-[var(--foreground)]">
            Transporte especializado
            <br />
            <span className="text-[var(--foreground-muted)]">
              para tu red de salud
            </span>
          </h2>
        </div>
      </div>

      {/* Use cases - Each takes full viewport */}
      {casos.map((caso) => (
        <UseCaseSection key={caso.id} caso={caso} />
      ))}
    </section>
  );
};

const UseCaseSection = ({ caso }: { caso: typeof casos[0] }) => {
  return (
    <div className="section-viewport relative flex items-center overflow-hidden px-6 py-24">
      {/* Background number */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none">
        <span className="display-massive text-ghost">{caso.number}</span>
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Content */}
        <div className="relative z-10">
          <p className="overline mb-4 text-[var(--accent-teal)]">{caso.title}</p>
          <h3 className="display-md text-[var(--foreground)]">
            {caso.headline}
            <br />
            <span className="text-[var(--accent-teal)]">{caso.highlight}</span>
          </h3>
          <p className="body-lg mt-6 max-w-lg text-[var(--foreground-secondary)]">
            {caso.description}
          </p>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-dimensional">
            <Image
              src={caso.image}
              alt={caso.title}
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
