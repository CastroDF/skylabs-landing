"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

const casos = [
  {
    title: "Muestras biológicas",
    description:
      "Diagnóstico, anatomía patológica y análisis clínicos entre sedes.",
    features: ["Cadena de custodia", "Tiempos controlados", "Evidencia de entrega"],
    image: "/images/close-up-manos.png",
  },
  {
    title: "Reactivos e insumos",
    description:
      "Reposiciones urgentes para continuidad operativa en laboratorio.",
    features: ["Entregas programadas", "Stock crítico", "Alertas automáticas"],
    image: "/images/pod.png",
  },
  {
    title: "Rutas programadas",
    description:
      "Ventanas horarias definidas para envíos sistemáticos y predecibles.",
    features: ["Horarios fijos", "Repetibilidad", "Reportes automáticos"],
    image: "/images/hero-drone.png",
  },
];

export const PrimaryUseCase = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24" id="caso-de-uso">
      {/* Background decoration */}
      <div className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-r from-blue-50/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Servicios
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Transporte especializado para tu red de salud
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Operaciones diseñadas para la realidad de laboratorios y clínicas.
            </p>
          </div>
          <Button variant="outline" size="lg" className="shrink-0" asChild>
            <Link href="/contacto">
              Consultar disponibilidad
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {casos.map((caso) => (
            <div
              key={caso.title}
              className="group relative h-[420px] overflow-hidden rounded-3xl bg-white shadow-sm transition-all hover:shadow-xl"
            >
              {/* Image Container - shrinks on hover */}
              <div className="absolute inset-0 transition-all duration-500 ease-out group-hover:bottom-[30%]">
                <Image
                  src={caso.image}
                  alt={caso.title}
                  fill
                  className="object-cover transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              </div>


              {/* Title & Description - always visible at bottom, stays white */}
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6 transition-all duration-500 group-hover:bottom-[30%]">
                <h3 className="text-xl font-bold text-white">
                  {caso.title}
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  {caso.description}
                </p>
              </div>

              {/* Drawer with features - slides up on hover */}
              <div className="absolute bottom-0 left-0 right-0 z-10 h-[30%] translate-y-full bg-white p-5 transition-transform duration-500 ease-out group-hover:translate-y-0">
                <ul className="space-y-2">
                  {caso.features.map((feature, featureIndex) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-700 opacity-0 transition-all duration-300 group-hover:opacity-100"
                      style={{
                        transitionDelay: `${150 + featureIndex * 75}ms`,
                      }}
                    >
                      <Check className="h-4 w-4 shrink-0 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
