"use client";

const pasos = [
  {
    step: "01",
    title: "Relevamiento",
    subtitle: "Clínico-operativo",
    description:
      "Identificamos tipos de muestras, ventanas de tiempo críticas y flujos de trabajo entre tus sedes.",
  },
  {
    step: "02",
    title: "Diseño",
    subtitle: "Cadena de custodia",
    description:
      "Definimos roles, puntos de handoff mínimos y evidencias requeridas para cada etapa.",
  },
  {
    step: "03",
    title: "Operación",
    subtitle: "Monitoreo continuo",
    description:
      "Tracking en tiempo real, geocercas definidas y alertas automáticas ante cualquier desviación.",
  },
  {
    step: "04",
    title: "Evidencias",
    subtitle: "Auditoría",
    description:
      "Reportes detallados por envío con KPIs, registro de incidentes y trazabilidad completa.",
  },
  {
    step: "05",
    title: "Escala",
    subtitle: "Mejora continua",
    description:
      "Expansión gradual de rutas, optimización de procesos y replicación a nuevas sedes.",
  },
];

export const HowItWorksClinical = () => {
  return (
    <section className="relative bg-[var(--background-warm)]" id="proceso">
      {/* Section intro - full viewport */}
      <div className="section-viewport flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="overline mb-6 text-[var(--accent-teal)]">
            El Proceso
          </p>
          <h2 className="display-lg text-[var(--foreground)]">
            Un proceso estructurado,
            <br />
            <span className="text-[var(--foreground-muted)]">
              documentado y repetible.
            </span>
          </h2>
        </div>
      </div>

      {/* Steps */}
      {pasos.map((paso) => (
        <StepSection key={paso.step} paso={paso} />
      ))}
    </section>
  );
};

const StepSection = ({ paso }: { paso: typeof pasos[0] }) => {
  return (
    <div className="section-viewport relative flex items-center px-6 py-24">
      {/* Background step number */}
      <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 select-none lg:right-20">
        <span className="display-massive text-ghost">{paso.step}</span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <p className="overline mb-4 text-[var(--accent-teal)]">{paso.subtitle}</p>
        <h3 className="display-md text-[var(--foreground)]">{paso.title}</h3>
        <p className="body-lg mt-6 max-w-xl text-[var(--foreground-secondary)]">
          {paso.description}
        </p>
      </div>
    </div>
  );
};
