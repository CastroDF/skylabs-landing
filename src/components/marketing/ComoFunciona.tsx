import { ClipboardList, Settings, Play, BarChart3, Repeat } from "lucide-react";

const pasos = [
  {
    step: 1,
    icon: ClipboardList,
    title: "Diagnóstico",
    description:
      "Analizamos tu operación actual, identificamos requerimientos y evaluamos la viabilidad técnica y normativa.",
  },
  {
    step: 2,
    icon: Settings,
    title: "Diseño de operación",
    description:
      "Definimos rutas, procedimientos, roles, equipamiento y plan de contingencia. Preparamos documentación según categoría operativa.",
  },
  {
    step: 3,
    icon: Play,
    title: "Ejecución",
    description:
      "Operamos las misiones con personal capacitado, equipos mantenidos y monitoreo en tiempo real desde nuestra plataforma.",
  },
  {
    step: 4,
    icon: BarChart3,
    title: "Reportes y evidencias",
    description:
      "Generamos reportes con trazabilidad completa: tiempos, rutas, eventos y evidencias fotográficas o térmicas según corresponda.",
  },
  {
    step: 5,
    icon: Repeat,
    title: "Mejora continua",
    description:
      "Revisamos métricas, ajustamos procedimientos y escalamos la operación según tus necesidades.",
  },
];

export const ComoFunciona = () => {
  return (
    <section className="bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Cómo funciona
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Un proceso estructurado que garantiza operaciones seguras,
            documentadas y repetibles.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid gap-8 md:grid-cols-5">
            {pasos.map((paso, index) => (
              <div key={paso.step} className="relative">
                {/* Connector line */}
                {index < pasos.length - 1 && (
                  <div className="absolute left-1/2 top-12 hidden h-0.5 w-full -translate-x-1/2 translate-y-1/2 bg-border md:block" />
                )}

                <div className="relative flex flex-col items-center text-center">
                  {/* Step circle */}
                  <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-primary bg-background">
                    <paso.icon className="h-8 w-8 text-primary" />
                    <span className="mt-1 text-xs font-medium text-muted-foreground">
                      Paso {paso.step}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mt-6 text-lg font-semibold">{paso.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {paso.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

