"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export const FinalCTAClinical = () => {
  return (
    <section className="section-viewport relative flex items-center bg-[var(--background-warm)]">
      {/* Background text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <span className="display-massive text-ghost select-none">
          Contacto
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-24 text-center">
        <div>
          <p className="overline mb-6 text-[var(--accent-teal)]">Siguiente Paso</p>
          <h2 className="display-md text-[var(--foreground)]">
            Evaluación de viabilidad
          </h2>
          <p className="body-lg mx-auto mt-8 max-w-2xl text-[var(--foreground-secondary)]">
            Analizamos su red de instalaciones, flujos de traslados críticos y 
            requerimientos operativos para determinar la viabilidad técnica 
            y regulatoria de un enlace aéreo dedicado.
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-[var(--foreground)] px-8 py-4 text-base font-medium text-[var(--background)] transition-colors hover:bg-[var(--foreground)]/90"
            >
              Solicitar evaluación
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-8 py-4 text-base font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
            >
              Agendar reunión
            </Link>
          </div>

          {/* Contact info */}
          <div className="mt-16 flex flex-col items-center justify-center gap-8 sm:flex-row">
            <a
              href="mailto:castrodiegofernando00@gmail.com"
              className="flex items-center gap-3 text-sm text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
            >
              <Mail className="h-4 w-4" />
              castrodiegofernando00@gmail.com
            </a>
            <a
              href="https://wa.me/5493415906229"
              className="flex items-center gap-3 text-sm text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
            >
              <Phone className="h-4 w-4" />
              +54 9 341 590-6229
            </a>
          </div>

          {/* Status */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-2 w-2 rounded-full bg-[var(--success)]" />
            <span className="text-sm text-[var(--foreground-muted)]">
              Evaluando proyectos en región Rosario
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
