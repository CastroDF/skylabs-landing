import { TrendingUp, Clock, Shield, FileCheck } from "lucide-react";

const metricas = [
  {
    icon: Clock,
    value: "Hasta 80%",
    label: "Reducción de tiempos",
    description:
      "En inspecciones que tradicionalmente requerían andamios o acceso manual.",
  },
  {
    icon: TrendingUp,
    value: "30-50%",
    label: "Ahorro en costos operativos",
    description:
      "Comparado con métodos tradicionales de inspección y logística terrestre en ciertos escenarios.",
  },
  {
    icon: Shield,
    value: "0",
    label: "Exposición de personal",
    description:
      "En zonas de riesgo: alturas, áreas confinadas o ambientes peligrosos.",
  },
  {
    icon: FileCheck,
    value: "100%",
    label: "Trazabilidad",
    description:
      "Registro completo de cada operación: rutas, tiempos, eventos y evidencias.",
  },
];

export const BeneficiosMedibles = () => {
  return (
    <section className="bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Beneficios medibles
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Resultados típicos que nuestros clientes obtienen. Los valores pueden
            variar según el tipo de operación y las condiciones específicas de
            cada caso.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {metricas.map((metrica) => (
            <div
              key={metrica.label}
              className="relative rounded-2xl border border-border/60 bg-background p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <metrica.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary">
                {metrica.value}
              </div>
              <div className="mt-2 text-lg font-semibold">{metrica.label}</div>
              <p className="mt-2 text-sm text-muted-foreground">
                {metrica.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          * Los resultados presentados son estimaciones basadas en operaciones
          típicas y pueden variar según las condiciones específicas de cada
          proyecto.
        </p>
      </div>
    </section>
  );
};

