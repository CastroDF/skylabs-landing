import { AlertTriangle, CheckCircle2 } from "lucide-react";

export const ProblemaSolucion = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Del desafío a la solución
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Entendemos los retos operativos que enfrentan las organizaciones que
            necesitan mover cargas críticas o inspeccionar activos de difícil
            acceso.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Problema */}
          <div className="rounded-2xl border border-border/60 bg-muted/30 p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold">El problema</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-destructive/60" />
                <span className="text-muted-foreground">
                  Tiempos de entrega impredecibles en logística de última milla,
                  especialmente para insumos críticos.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-destructive/60" />
                <span className="text-muted-foreground">
                  Inspecciones manuales costosas, lentas y con riesgos para el
                  personal.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-destructive/60" />
                <span className="text-muted-foreground">
                  Falta de trazabilidad y documentación en operaciones de campo.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-destructive/60" />
                <span className="text-muted-foreground">
                  Incertidumbre sobre requisitos normativos y cómo cumplirlos.
                </span>
              </li>
            </ul>
          </div>

          {/* Solución */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Nuestra solución</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span className="text-muted-foreground">
                  Operaciones planificadas con tiempos definidos y monitoreo en
                  tiempo real.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span className="text-muted-foreground">
                  Inspección con drones que reduce tiempos, costos y exposición
                  del personal.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span className="text-muted-foreground">
                  Plataforma de trazabilidad con registros, evidencias y reportes
                  exportables.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span className="text-muted-foreground">
                  Acompañamiento en el proceso de habilitación según la categoría
                  operativa aplicable.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

