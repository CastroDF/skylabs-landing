"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const FinalCTAClinical = () => {
  const [contentRef, contentVisible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="section-viewport relative flex items-center bg-[var(--background-warm)]">
      {/* Background text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <span className="display-massive text-ghost select-none">
          Hablemos
        </span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-24 text-center">
        <div
          ref={contentRef}
          className={`scroll-animate ${contentVisible ? "scroll-animate-visible" : ""}`}
        >
          <p className="overline mb-6 text-[var(--accent-teal)]">Contacto</p>
          <h2 className="display-md text-[var(--foreground)]">
            ¿Querés saber más
            <br />
            <span className="text-[var(--foreground-muted)]">sobre la solución?</span>
          </h2>
          <p className="body-lg mx-auto mt-8 max-w-2xl text-[var(--foreground-secondary)]">
            Si tenés una red de laboratorios o clínicas y te interesa explorar 
            esta tecnología, hablemos. Sin compromiso, sin venta agresiva.
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-[var(--foreground)] px-8 py-4 text-base font-medium text-[var(--background)] transition-colors hover:bg-[var(--foreground)]/90"
            >
              Solicitar demo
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
              Hablar con un especialista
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
              Disponibles para consultas
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
