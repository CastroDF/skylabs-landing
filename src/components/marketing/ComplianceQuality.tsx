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
    <section className="relative overflow-hidden bg-slate-900 py-24">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
              Cumplimiento
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trazabilidad para auditorías y estándares de calidad
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Diseñamos operaciones documentadas y evidenciables. Alineables a
              estándares utilizados en instituciones acreditadas.
            </p>

            {/* Reference badge */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
              <span className="text-sm text-slate-200">
                Compatible con estándares tipo Joint Commission
              </span>
            </div>

            <div className="mt-8">
              <Button
                size="lg"
                className="bg-white text-slate-900 hover:bg-slate-100"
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
            <div className="relative rounded-3xl bg-white/5 p-8 backdrop-blur-sm ring-1 ring-white/10">
              {/* Features grid */}
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="group rounded-xl bg-white/5 p-5 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:ring-white/20"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 ring-1 ring-white/10">
                      <feature.icon className="h-6 w-6 text-blue-400" />
                    </div>
                    <p className="mt-4 font-semibold text-white">
                      {feature.title}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -right-4 -top-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 px-6 py-3 shadow-xl">
              <p className="text-sm font-semibold text-white">
                Evidencias exportables
              </p>
              <p className="text-xs text-blue-100">PDF, CSV, API</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-12 text-center text-sm text-slate-500">
          No brindamos asesoramiento legal. Trabajamos con tu equipo para
          adaptar procesos a políticas internas y requisitos aplicables.
        </p>
      </div>
    </section>
  );
};
