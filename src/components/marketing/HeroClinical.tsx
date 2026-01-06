"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const HeroClinical = () => {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-cyan-200/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid min-h-[75vh] items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left Content */}
          <div className="relative z-10 max-w-xl">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                +
              </span>
              <span className="text-sm font-medium text-blue-700">
                Logística clínica aérea
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Logística aérea{" "}
              <span className="relative inline-block">
                para salud
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  height="8"
                  viewBox="0 0 200 8"
                  fill="none"
                >
                  <path
                    d="M1 5.5C47.6667 2.16667 141.4 -2.1 199 5.5"
                    stroke="#3b82f6"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Diseñamos operaciones de transporte aéreo de muestras biológicas,
              medicamentos de alto costo y material crítico con trazabilidad
              completa, monitoreo de temperatura y cadena de custodia documentada.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button size="lg" className="h-14 px-8 text-base" asChild>
                <Link href="/contacto">
                  Solicitar demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 border-slate-300 bg-white/50 px-8 text-base backdrop-blur-sm"
                asChild
              >
                <Link href="/contacto">Conversemos</Link>
              </Button>
            </div>

          </div>

          {/* Right - Image Composition */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Main Image Card */}
            <div className="relative">
              {/* Blue accent behind */}
              <div className="absolute -right-6 -top-6 h-[500px] w-80 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-400 lg:h-[550px] lg:w-96" />

              {/* Image container */}
              <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl">
                <div className="relative h-[480px] w-72 sm:h-[520px] sm:w-80 lg:h-[580px] lg:w-[420px]">
                  <Image
                    src="/images/hero-drone.png"
                    alt="Dron de transporte médico Skylabs"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 320px, (max-width: 1024px) 360px, 420px"
                  />
                </div>
              </div>

              {/* Text on blue card */}
              <div className="absolute -right-2 top-4 z-0 p-6">
                <p className="text-xl font-bold text-white sm:text-2xl">
                  Logística aérea
                </p>
                <p className="text-xl font-bold text-white sm:text-2xl">
                  para salud
                </p>
                <p className="mt-1 text-blue-100">Trazabilidad completa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
