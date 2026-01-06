import { TrendingDown, Clock, FileCheck, Repeat } from "lucide-react";

const stats = [
  {
    icon: TrendingDown,
    value: "–60%",
    label: "Interferencias",
    description: "Reducción de handoffs y esperas",
    color: "blue",
  },
  {
    icon: Clock,
    value: "45 min",
    label: "Tiempo promedio",
    description: "Entre retiro y entrega",
    color: "cyan",
  },
  {
    icon: FileCheck,
    value: "100%",
    label: "Documentado",
    description: "Evidencias por envío",
    color: "green",
  },
  {
    icon: Repeat,
    value: "99.2%",
    label: "Consistencia",
    description: "En rutas programadas",
    color: "purple",
  },
];

const colorMap = {
  blue: {
    bg: "bg-blue-50",
    icon: "text-blue-600",
    value: "text-blue-600",
  },
  cyan: {
    bg: "bg-cyan-50",
    icon: "text-cyan-600",
    value: "text-cyan-600",
  },
  green: {
    bg: "bg-green-50",
    icon: "text-green-600",
    value: "text-green-600",
  },
  purple: {
    bg: "bg-purple-50",
    icon: "text-purple-600",
    value: "text-purple-600",
  },
};

export const StatsSection = () => {
  return (
    <section className="relative bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Resultados medibles
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Métricas que importan
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Valores típicos de operaciones en redes de salud. Los resultados
            varían según geografía y tipo de institución.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const colors = colorMap[stat.color as keyof typeof colorMap];
            return (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition-all hover:border-slate-300 hover:shadow-lg"
              >
                {/* Background decoration */}
                <div
                  className={`absolute -right-8 -top-8 h-32 w-32 rounded-full ${colors.bg} opacity-50 transition-transform group-hover:scale-150`}
                />

                <div className="relative">
                  <div
                    className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${colors.bg}`}
                  >
                    <stat.icon className={`h-7 w-7 ${colors.icon}`} />
                  </div>

                  <p className={`text-4xl font-bold ${colors.value}`}>
                    {stat.value}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-sm text-slate-500">
          * Los valores presentados son promedios de operaciones típicas y
          pueden variar según las condiciones específicas de cada institución.
        </p>
      </div>
    </section>
  );
};

