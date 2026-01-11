"use client";

export const StatsSection = () => {
  return (
    <section id="problema" className="relative bg-[var(--background-dark)] text-[var(--background)]">
      {/* The product */}
      <div className="min-h-screen flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-5xl animate-fade-in">
          <p className="overline mb-6 text-[var(--muted-foreground)]">
            El Servicio
          </p>
          <h2 className="display-lg text-[var(--background)]">
            Un corredor aéreo exclusivo
            <br />
            <span className="text-[var(--accent-teal)]">
              entre sus instalaciones.
            </span>
          </h2>
          <p className="body-lg mt-8 max-w-2xl text-[var(--muted-foreground)]">
            Diseñamos y certificamos una ruta aérea dedicada para su red.
            Con piloto certificado, aeronave configurada y prioridad 
            de paso en espacio aéreo.
          </p>
        </div>
      </div>

      {/* Use cases */}
      <div className="min-h-[80vh] relative flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="overline mb-4 text-[var(--muted-foreground)]">
            Aplicaciones
          </p>
          <p className="headline-lg text-[var(--background)]">
            Muestras biológicas.{" "}
            <span className="text-[var(--accent-teal)]">Medicamentos de alto costo.</span>
            {" "}Reactivos. Insumos críticos.
          </p>
          <p className="body-lg mt-6 max-w-2xl text-[var(--muted-foreground)]">
            Todo lo que su operación necesita trasladar con urgencia, 
            trazabilidad y control de temperatura.
          </p>
        </div>
      </div>

      {/* What's included */}
      <div className="min-h-screen relative flex flex-col justify-center px-6 py-24">
        <div className="relative z-10 mx-auto w-full max-w-5xl">
          <p className="overline mb-4 text-[var(--muted-foreground)]">
            Infraestructura
          </p>
          <h3 className="display-md text-[var(--background)]">
            Ruta certificada.
            <br />
            <span className="text-[var(--accent-teal)]">Piloto dedicado.</span>
            <br />
            <span className="text-[var(--muted-foreground)]">Prioridad MEDEVAC.</span>
          </h3>
        </div>

        {/* Visual blocks showing what's included */}
        <div className="absolute bottom-0 right-0 flex w-full max-w-xl flex-col items-end gap-2">
          <div className="w-full bg-[var(--accent-teal)] px-8 py-6">
            <span className="display-md text-[var(--background-dark)]">Corredor</span>
            <p className="text-sm text-[var(--background-dark)]/70">Ruta aérea certificada ANAC</p>
          </div>
          <div className="w-3/4 bg-[var(--accent-teal)]/80 px-8 py-6">
            <span className="display-md text-[var(--background-dark)]">Piloto</span>
            <p className="text-sm text-[var(--background-dark)]/70">Operador certificado asignado</p>
          </div>
          <div className="w-1/2 bg-[var(--accent-teal)]/60 px-8 py-6">
            <span className="display-md text-[var(--background-dark)]">Aeronave</span>
            <p className="text-sm text-[var(--background-dark)]/70">Drone médico con control térmico</p>
          </div>
        </div>
      </div>
    </section>
  );
};
