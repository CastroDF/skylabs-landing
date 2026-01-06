"use client";

import { useEffect, useRef, useState } from "react";
import { Stethoscope, GitBranch, Radio, FileSearch, TrendingUp } from "lucide-react";

const pasos = [
  {
    step: 1,
    icon: Stethoscope,
    title: "Relevamiento",
    subtitle: "Clínico-operativo",
    description: "Identificamos tipos de muestras, ventanas de tiempo y flujos entre sedes.",
    color: "blue",
  },
  {
    step: 2,
    icon: GitBranch,
    title: "Diseño",
    subtitle: "Cadena de custodia",
    description: "Definimos roles, handoffs mínimos y evidencias requeridas.",
    color: "cyan",
  },
  {
    step: 3,
    icon: Radio,
    title: "Operación",
    subtitle: "Monitoreo continuo",
    description: "Tracking en tiempo real, geocercas y alertas automáticas.",
    color: "green",
  },
  {
    step: 4,
    icon: FileSearch,
    title: "Evidencias",
    subtitle: "Auditoría",
    description: "Reportes por envío con KPIs, incidentes y trazabilidad.",
    color: "purple",
  },
  {
    step: 5,
    icon: TrendingUp,
    title: "Escala",
    subtitle: "Mejora continua",
    description: "Expansión de rutas y replicación a otras sedes.",
    color: "orange",
  },
];

const colorMap = {
  blue: "from-blue-500 to-blue-600",
  cyan: "from-cyan-500 to-cyan-600",
  green: "from-green-500 to-green-600",
  purple: "from-purple-500 to-purple-600",
  orange: "from-orange-500 to-orange-600",
};

const bgColorMap = {
  blue: "bg-blue-50 hover:bg-blue-100",
  cyan: "bg-cyan-50 hover:bg-cyan-100",
  green: "bg-green-50 hover:bg-green-100",
  purple: "bg-purple-50 hover:bg-purple-100",
  orange: "bg-orange-50 hover:bg-orange-100",
};

export const HowItWorksClinical = () => {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting) {
              // Add delay for staggered animation
              setTimeout(() => {
                setVisibleSteps((prev) => 
                  prev.includes(index) ? prev : [...prev, index]
                );
              }, index * 100);
              observer.disconnect();
            }
          },
          { threshold: 0.3, rootMargin: "0px 0px -50px 0px" }
        );
        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-24" id="proceso">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Proceso
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Así trabajamos
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Un proceso estructurado para operaciones documentadas, repetibles y
            auditables.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-blue-200 via-green-200 to-orange-200 lg:block" />

          <div className="space-y-8 lg:space-y-0">
            {pasos.map((paso, index) => {
              const isVisible = visibleSteps.includes(index);
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={paso.step}
                  ref={(el) => { stepRefs.current[index] = el; }}
                  className={`relative lg:flex lg:items-center lg:gap-8 ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`lg:w-1/2 ${
                      isEven ? "lg:pr-16 lg:text-right" : "lg:pl-16"
                    }`}
                  >
                    <div
                      className={`group inline-block rounded-2xl p-6 shadow-lg ring-1 ring-slate-200 transition-all duration-700 ease-out hover:shadow-xl hover:-translate-y-1 ${
                        bgColorMap[paso.color as keyof typeof bgColorMap]
                      } ${isEven ? "lg:ml-auto" : ""} ${
                        isVisible
                          ? "opacity-100 translate-x-0 translate-y-0"
                          : `opacity-0 ${isEven ? "translate-x-12" : "-translate-x-12"} translate-y-4`
                      }`}
                    >
                      <div
                        className={`mb-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${
                          colorMap[paso.color as keyof typeof colorMap]
                        } px-3 py-1 text-xs font-semibold text-white shadow-md transition-transform duration-300 group-hover:scale-105`}
                      >
                        <paso.icon className="h-3.5 w-3.5" />
                        Paso {paso.step}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {paso.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-500">
                        {paso.subtitle}
                      </p>
                      <p className="mt-2 text-slate-600">{paso.description}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div 
                    className={`absolute left-1/2 hidden h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white shadow-lg lg:flex transition-all duration-500 ${
                      isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                  >
                    <div
                      className={`h-full w-full rounded-full bg-gradient-to-r ${
                        colorMap[paso.color as keyof typeof colorMap]
                      }`}
                    />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
