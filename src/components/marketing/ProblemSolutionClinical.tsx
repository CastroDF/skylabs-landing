import { AlertTriangle, CheckCircle2, ArrowRight, X, Check } from "lucide-react";

const problemas = [
  "Demoras y variabilidad en traslados inter-sede",
  "Múltiples handoffs que rompen la trazabilidad",
  "Falta de evidencias para auditorías",
  "Costos por traslados manuales repetidos",
];

const soluciones = [
  "Rutas planificadas con tiempos definidos",
  "Cadena de custodia con registro de eventos",
  "Reportes exportables para auditoría",
  "Operación alineada a estándares de calidad",
];

export const ProblemSolutionClinical = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            El desafío
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            De las interferencias a la trazabilidad
          </h2>
        </div>

        {/* Visual comparison */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-4">
          {/* Problem side */}
          <div className="relative">
            <div className="rounded-3xl bg-gradient-to-br from-red-50 to-orange-50 p-8 lg:p-10">
              {/* Header */}
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100">
                  <AlertTriangle className="h-7 w-7 text-red-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-red-600">Sin Skylabs</p>
                  <h3 className="text-2xl font-bold text-slate-900">
                    El problema
                  </h3>
                </div>
              </div>

              {/* Image placeholder */}
              <div className="mb-8 overflow-hidden rounded-2xl bg-white/80">
                <div className="flex aspect-[4/3] flex-col items-center justify-center p-6 text-center">
                  <div className="rounded-full bg-red-100 p-3 mb-3">
                    <svg className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-xs text-slate-500 max-w-[200px]">
                    IMAGEN: Ilustración de logística caótica - múltiples handoffs, líneas cruzadas, íconos de reloj mostrando demoras, persona estresada. Estilo flat, colores rojos/naranjas.
                  </p>
                </div>
              </div>

              {/* Problems list */}
              <ul className="space-y-4">
                {problemas.map((problema) => (
                  <li key={problema} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-red-100">
                      <X className="h-4 w-4 text-red-600" />
                    </div>
                    <span className="text-slate-700">{problema}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Arrow for desktop */}
          <div className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xl ring-1 ring-slate-200">
              <ArrowRight className="h-8 w-8 text-blue-600" />
            </div>
          </div>

          {/* Solution side */}
          <div className="relative">
            <div className="rounded-3xl bg-gradient-to-br from-green-50 to-cyan-50 p-8 lg:p-10">
              {/* Header */}
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">
                  <CheckCircle2 className="h-7 w-7 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-green-600">Con Skylabs</p>
                  <h3 className="text-2xl font-bold text-slate-900">
                    La solución
                  </h3>
                </div>
              </div>

              {/* Image placeholder */}
              <div className="mb-8 overflow-hidden rounded-2xl bg-white/80">
                <div className="flex aspect-[4/3] flex-col items-center justify-center p-6 text-center">
                  <div className="rounded-full bg-green-100 p-3 mb-3">
                    <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-xs text-slate-500 max-w-[200px]">
                    IMAGEN: Ilustración de logística ordenada - ruta clara de A a B, checkpoints verdes, dashboard limpio mostrando tracking. Estilo flat, colores verdes/azules.
                  </p>
                </div>
              </div>

              {/* Solutions list */}
              <ul className="space-y-4">
                {soluciones.map((solucion) => (
                  <li key={solucion} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
                      <Check className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="text-slate-700">{solucion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-sm text-slate-500">
          No brindamos asesoramiento legal; trabajamos con tu equipo para
          adaptar el proceso a políticas internas y requisitos aplicables.
        </p>
      </div>
    </section>
  );
};
