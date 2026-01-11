"use client";

const pasos = [
  {
    step: "01",
    title: "Evaluación",
    subtitle: "Análisis de viabilidad",
    description:
      "Relevamiento de sus sedes, flujos de traslados críticos y ventanas operativas. Análisis de espacio aéreo y factibilidad regulatoria.",
  },
  {
    step: "02",
    title: "Diseño",
    subtitle: "Ingeniería de ruta",
    description:
      "Diseño técnico del corredor aéreo: puntos de despegue y aterrizaje, altitudes, procedimientos de contingencia y protocolos operativos.",
  },
  {
    step: "03",
    title: "Certificación",
    subtitle: "Habilitación ANAC",
    description:
      "Gestión del proceso de certificación ante la autoridad aeronáutica. Obtención de permisos y habilitación del corredor con estatus MEDEVAC.",
  },
  {
    step: "04",
    title: "Implementación",
    subtitle: "Despliegue de recursos",
    description:
      "Asignación de piloto certificado y aeronave configurada. Instalación de infraestructura de soporte en sus instalaciones.",
  },
  {
    step: "05",
    title: "Operación",
    subtitle: "Servicio activo",
    description:
      "Inicio de operaciones regulares. Monitoreo continuo, reportes de actividad y soporte técnico dedicado.",
  },
];

export const HowItWorksClinical = () => {
  return (
    <section className="relative bg-[var(--background-warm)]" id="proceso">
      {/* Section intro - full viewport */}
      <div className="section-viewport flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="overline mb-6 text-[var(--accent-teal)]">
            Proceso de Implementación
          </p>
          <h2 className="display-lg text-[var(--foreground)]">
            De evaluación inicial
            <br />
            <span className="text-[var(--foreground-muted)]">
              a corredor operativo.
            </span>
          </h2>
          <p className="body-lg mt-8 max-w-2xl text-[var(--foreground-secondary)]">
            Desarrollo integral de su infraestructura aérea: desde el análisis 
            de viabilidad hasta la operación certificada.
          </p>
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
