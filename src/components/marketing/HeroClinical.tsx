"use client";

import Link from "next/link";

export const HeroClinical = () => {
  return (
    <section id="hero" className="section-viewport relative flex flex-col justify-center overflow-hidden bg-[var(--background)]">
      {/* Watermark headline - massive ghost text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden px-4">
        <h1 className="display-massive text-center text-ghost select-none">
          Logística
          <br />
          Aérea
        </h1>
      </div>

      {/* Main content - centered */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center">
        <div className="animate-fade-in">
          {/* Section label */}
          <p className="overline mb-6 text-[var(--foreground-muted)]">
            Skylabs
          </p>

          {/* Readable headline overlaying the watermark */}
          <h2 className="display-lg text-[var(--foreground)]">
            Conectamos tu red
            <br />
            <span className="text-[var(--accent-teal)]">de salud por aire</span>
          </h2>

          {/* Description */}
          <p className="body-lg mx-auto mt-8 max-w-2xl text-[var(--foreground-secondary)]">
            Transporte aéreo de muestras biológicas, medicamentos de alto costo y 
            material crítico. Trazabilidad completa y cadena de custodia documentada.
          </p>

          {/* CTA */}
          <div className="mt-12">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 border-b-2 border-[var(--foreground)] pb-1 text-base font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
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
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-3">
          <span className="overline text-[var(--foreground-muted)]">Scroll</span>
          <div className="h-12 w-px bg-[var(--border-strong)] animate-pulse" />
        </div>
      </div>
    </section>
  );
};
