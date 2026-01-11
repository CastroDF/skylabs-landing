"use client";

import Link from "next/link";
import {
  Shield,
  FileCheck,
  Radio,
  Plane,
} from "lucide-react";

const features = [
  {
    icon: Plane,
    title: "Categoría MEDEVAC",
    description: "Prioridad de paso en espacio aéreo para operaciones médicas.",
  },
  {
    icon: Shield,
    title: "Corredor certificado ANAC",
    description: "Ruta aérea habilitada por la autoridad aeronáutica argentina.",
  },
  {
    icon: Radio,
    title: "Comunicación aeronáutica",
    description: "Enlace directo con control de tráfico durante operaciones.",
  },
  {
    icon: FileCheck,
    title: "Trazabilidad documental",
    description: "Registros completos para cumplimiento y auditorías.",
  },
];

export const ComplianceQuality = () => {
  return (
    <section className="relative bg-[var(--background-dark)] text-[var(--background)]">
      {/* Main content */}
      <div className="section-viewport flex flex-col justify-center px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-16 lg:grid-cols-2">
            {/* Left content */}
            <div>
              <p className="overline mb-6 text-[var(--accent-teal)]">
                Marco Regulatorio
              </p>
              <h2 className="display-md text-[var(--background)]">
                Operación certificada
                <br />
                <span className="text-[var(--muted-foreground)]">bajo normativa aeronáutica.</span>
              </h2>
              <p className="body-lg mt-8 max-w-lg text-[var(--muted-foreground)]">
                Cada corredor se habilita mediante proceso formal ante ANAC. 
                La categoría MEDEVAC otorga prioridad operativa equivalente 
                a ambulancias aéreas tripuladas.
              </p>

              {/* Status badge */}
              <div className="mt-10 inline-flex items-center gap-3 border border-[var(--accent-teal)] px-5 py-3">
                <div className="h-2 w-2 rounded-full bg-[var(--accent-teal)]" />
                <span className="text-sm font-medium text-[var(--accent-teal)]">
                  Proceso de certificación activo
                </span>
              </div>

              <div className="mt-10">
                <Link
                  href="/seguridad-y-cumplimiento"
                  className="inline-flex items-center gap-2 border-b border-[var(--background)] pb-1 text-sm font-medium text-[var(--background)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
                >
                  Documentación de cumplimiento →
                </Link>
              </div>
            </div>

            {/* Right - Features grid */}
            <div className="grid gap-6 sm:grid-cols-2">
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
    </section>
  );
};
