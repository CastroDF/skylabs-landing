import {
  Headphones,
  Wrench,
  RefreshCw,
  ShieldCheck,
  Clock,
  FileCheck,
} from "lucide-react";

const caracteristicas = [
  {
    icon: Headphones,
    title: "Monitoreo centralizado",
    description:
      "Centro de operaciones con seguimiento en tiempo real de todas las misiones activas.",
  },
  {
    icon: Clock,
    title: "Disponibilidad operativa",
    description:
      "Definimos ventanas operativas según tus necesidades, con tiempos de respuesta acordados.",
  },
  {
    icon: Wrench,
    title: "Mantenimiento preventivo",
    description:
      "Programa de mantenimiento que asegura disponibilidad y confiabilidad del equipamiento.",
  },
  {
    icon: RefreshCw,
    title: "Redundancia",
    description:
      "Equipos de respaldo y procedimientos alternativos para garantizar continuidad operativa.",
  },
  {
    icon: ShieldCheck,
    title: "Seguros",
    description:
      "Cobertura de responsabilidad civil según corresponda al tipo y alcance de la operación.",
  },
  {
    icon: FileCheck,
    title: "SLA personalizado",
    description:
      "Acordamos niveles de servicio específicos según la criticidad de tu operación.",
  },
];

export const OperacionSLA = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Operación y niveles de servicio
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Nos hacemos cargo de la operación de punta a punta. Vos te enfocás en
            tu negocio, nosotros en que las misiones se ejecuten de manera segura
            y confiable.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {caracteristicas.map((caracteristica) => (
            <div
              key={caracteristica.title}
              className="flex gap-4 rounded-xl border border-border/60 bg-background p-6"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <caracteristica.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{caracteristica.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {caracteristica.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

