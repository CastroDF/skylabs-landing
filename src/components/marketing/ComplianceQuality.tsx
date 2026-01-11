"use client";

import Link from "next/link";
import {
  FileCheck,
  ClipboardList,
  AlertCircle,
  Lock,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const features = [
  {
    icon: FileCheck,
    title: "Cadena de custodia",
    description: "Registro completo de eventos, responsables y timestamps.",
  },
  {
    icon: ClipboardList,
    title: "Procedimientos",
    description: "SOPs documentados y checklists verificables.",
  },
  {
    icon: AlertCircle,
    title: "Gestión de incidentes",
    description: "Registro sistemático y acciones correctivas documentadas.",
  },
  {
    icon: Lock,
    title: "Privacidad",
    description: "Minimización de datos y controles de acceso estrictos.",
  },
];

export const ComplianceQuality = () => {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>();
  const [featuresRef, featuresVisible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="relative bg-[var(--background-dark)] text-[var(--background)]">
      {/* Main content */}
      <div className="section-viewport flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-16 lg:grid-cols-2">
            {/* Left content */}
            <div
              ref={headerRef}
              className={`scroll-animate ${headerVisible ? "scroll-animate-visible" : ""}`}
            >
              <p className="overline mb-6 text-[var(--accent-teal)]">
                Cumplimiento
              </p>
              <h2 className="display-md text-[var(--background)]">
                Trazabilidad para auditorías
                <br />
                <span className="text-[var(--muted-foreground)]">y estándares de calidad</span>
              </h2>
              <p className="body-lg mt-8 max-w-lg text-[var(--muted-foreground)]">
                Diseñamos operaciones documentadas y evidenciables. Alineables a 
                estándares utilizados en instituciones acreditadas.
              </p>

              {/* Compliance badge */}
              <div className="mt-10 inline-flex items-center gap-3 border border-[var(--background)]/20 px-5 py-3">
                <div className="h-2 w-2 rounded-full bg-[var(--accent-teal)]" />
                <span className="text-sm text-[var(--background)]">
                  Compatible con estándares tipo Joint Commission
                </span>
              </div>

              <div className="mt-10">
                <Link
                  href="/seguridad-y-cumplimiento"
                  className="inline-flex items-center gap-2 border-b border-[var(--background)] pb-1 text-sm font-medium text-[var(--background)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
                >
                  Ver más sobre cumplimiento →
                </Link>
              </div>
            </div>

            {/* Right - Features grid */}
            <div
              ref={featuresRef}
              className={`grid gap-6 sm:grid-cols-2 scroll-animate delay-200 ${
                featuresVisible ? "scroll-animate-visible" : ""
              }`}
            >
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="border border-[var(--background)]/10 bg-[var(--background)]/5 p-6"
                >
                  <feature.icon className="h-6 w-6 text-[var(--accent-teal)]" />
                  <h3 className="mt-4 font-semibold text-[var(--background)]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-[var(--background)]/10 px-6 py-8">
        <p className="mx-auto max-w-4xl text-center text-sm text-[var(--muted-foreground)]">
          No brindamos asesoramiento legal. Trabajamos con tu equipo para 
          adaptar procesos a políticas internas y requisitos aplicables.
        </p>
      </div>
    </section>
  );
};
