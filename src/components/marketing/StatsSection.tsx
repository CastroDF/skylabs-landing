"use client";

export const StatsSection = () => {
  return (
    <section id="problema" className="relative bg-[var(--background-dark)] text-[var(--background)]">
      {/* Opening statement */}
      <div className="min-h-screen flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-5xl animate-fade-in">
          <p className="overline mb-6 text-[var(--muted-foreground)]">
            El Problema
          </p>
          <h2 className="display-lg text-[var(--background)]">
            La logística clínica
            <br />
            <span className="text-[var(--accent-dramatic)]">
              no puede esperar.
            </span>
          </h2>
          <p className="body-lg mt-8 max-w-2xl text-[var(--muted-foreground)]">
            Las muestras biológicas y medicamentos críticos requieren 
            tiempos de entrega que la logística tradicional no puede garantizar.
          </p>
        </div>
      </div>

      {/* Key stat */}
      <div className="min-h-[80vh] relative flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <p className="overline mb-4 text-[var(--muted-foreground)]">
            El Problema
          </p>
          <p className="headline-lg text-[var(--background)]">
            El transporte terrestre de muestras puede demorar{" "}
            <span className="text-[var(--accent-dramatic)]">
              más de 1 hora y media
            </span>
            {" "}en zonas congestionadas.
          </p>
        </div>

        {/* Stat block */}
        <div className="absolute bottom-0 right-0 w-1/2 max-w-md lg:max-w-lg">
          <div className="bg-[var(--accent-dramatic)] px-8 py-10 lg:px-12 lg:py-16">
            <span className="display-xl text-[var(--background-dark)]">1.5h</span>
            <p className="mt-2 text-sm text-[var(--background-dark)]/70">
              Tiempo de espera promedio
            </p>
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="min-h-screen relative flex flex-col justify-center px-6 py-24">
        <div className="relative z-10 mx-auto w-full max-w-5xl">
          <p className="overline mb-4 text-[var(--muted-foreground)]">
            La Diferencia
          </p>
          <h3 className="display-md text-[var(--background)]">
            Con Skylabs:{" "}
            <span className="text-[var(--accent-teal)]">15 minutos</span>
            <br />
            <span className="text-[var(--muted-foreground)]">de punto a punto.</span>
          </h3>
        </div>

        {/* Visual comparison bars */}
        <div className="absolute bottom-0 right-0 flex w-full max-w-xl flex-col items-end">
          <div className="w-full bg-[var(--accent-dramatic)] px-8 py-8">
            <span className="display-md text-[var(--background-dark)]">1.5h</span>
            <p className="text-sm text-[var(--background-dark)]/70">Logística terrestre</p>
          </div>
          <div className="w-1/4 bg-[var(--accent-teal)] px-8 py-8">
            <span className="display-md text-[var(--background-dark)]">15m</span>
            <p className="text-sm text-[var(--background-dark)]/70">Skylabs</p>
          </div>
        </div>
      </div>
    </section>
  );
};
