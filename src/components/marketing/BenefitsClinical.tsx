import { Clock, GitMerge, FileSearch, Repeat } from "lucide-react";

const beneficios = [
  {
    icon: Clock,
    title: "Menos variabilidad en tiempos",
    description:
      "Reducción de desvíos y esperas según la ruta, con tiempos predecibles para cada operación.",
  },
  {
    icon: GitMerge,
    title: "Menos handoffs",
    description:
      "Menor cantidad de transferencias manuales, reduciendo puntos de fricción y riesgo operativo.",
  },
  {
    icon: FileSearch,
    title: "Más auditoría",
    description:
      "Reportes por envío y trazabilidad completa, con evidencias disponibles para revisiones de calidad.",
  },
  {
    icon: Repeat,
    title: "Más continuidad",
    description:
      "Rutas repetibles y escalables que facilitan la estandarización y expansión de la operación.",
  },
];

export const BenefitsClinical = () => {
  return (
    <section className="bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Beneficios operativos
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Resultados orientados a simplificar interferencias y estandarizar la
            logística clínica.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map((beneficio) => (
            <div
              key={beneficio.title}
              className="relative rounded-2xl border border-border/60 bg-background p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <beneficio.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{beneficio.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {beneficio.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Los resultados dependen de la geografía, la operación y las políticas de
          cada institución.
        </p>
      </div>
    </section>
  );
};

