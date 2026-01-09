import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  FileCheck,
  ClipboardList,
  AlertCircle,
  Lock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: FileCheck,
    title: "Cadena de custodia",
    description: "Registro de eventos, responsables y timestamps.",
  },
  {
    icon: ClipboardList,
    title: "Procedimientos",
    description: "SOPs documentados y checklists verificables.",
  },
  {
    icon: AlertCircle,
    title: "Gestión de incidentes",
    description: "Registro, análisis y acciones correctivas.",
  },
  {
    icon: Lock,
    title: "Privacidad",
    description: "Minimización de datos y accesos controlados.",
  },
];

export const ComplianceQuality = () => {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-16 sm:py-24">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400 sm:text-sm">
              Cumplimiento
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Trazabilidad para auditorías y estándares de calidad
            </h2>
            <p className="mt-3 text-base text-slate-300 sm:mt-4 sm:text-lg">
              Diseñamos operaciones documentadas y evidenciables. Alineables a
              estándares utilizados en instituciones acreditadas.
            </p>

            {/* Reference badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm sm:mt-6 sm:px-4 sm:py-2">
              <CheckCircle2 className="h-4 w-4 text-green-400 sm:h-5 sm:w-5" />
              <span className="text-xs text-slate-200 sm:text-sm">
                Compatible con estándares tipo Joint Commission
              </span>
            </div>

            <div className="mt-6 sm:mt-8">
              <Button
                size="lg"
                className="h-12 bg-white text-sm text-slate-900 hover:bg-slate-100 sm:h-auto sm:text-base"
                asChild
              >
                <Link href="/seguridad-y-cumplimiento">
                  Ver más sobre cumplimiento
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right - Features grid */}
          <div className="relative">
            {/* Main card */}
            <div className="relative rounded-2xl bg-white/5 p-4 backdrop-blur-sm ring-1 ring-white/10 sm:rounded-3xl sm:p-6 lg:p-8">
              {/* Features grid */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="group rounded-xl bg-white/5 p-3 ring-1 ring-white/10 transition-all duration-300 sm:p-4 lg:p-5 lg:hover:bg-white/10 lg:hover:ring-white/20"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 ring-1 ring-white/10 sm:h-12 sm:w-12 sm:rounded-xl">
                      <feature.icon className="h-5 w-5 text-blue-400 sm:h-6 sm:w-6" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-white sm:mt-4 sm:text-base">
                      {feature.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400 sm:mt-2 sm:text-sm">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge - positioned inside on mobile, outside on desktop */}
            <div className="absolute -top-3 right-2 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 px-4 py-2 shadow-xl sm:-right-4 sm:-top-4 sm:rounded-2xl sm:px-6 sm:py-3">
              <p className="text-xs font-semibold text-white sm:text-sm">
                Evidencias exportables
              </p>
              <p className="text-[10px] text-blue-100 sm:text-xs">PDF, CSV, API</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs text-slate-500 sm:mt-12 sm:text-sm">
          No brindamos asesoramiento legal. Trabajamos con tu equipo para
          adaptar procesos a políticas internas y requisitos aplicables.
        </p>
      </div>
    </section>
  );
};
