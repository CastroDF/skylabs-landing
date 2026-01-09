"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const HeroClinical = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50 lg:min-h-[90vh]">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-cyan-200/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-24 pb-6 sm:px-6 sm:pt-28 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="flex flex-col gap-6 lg:grid lg:min-h-[75vh] lg:grid-cols-2 lg:items-center lg:gap-8">
          {/* Left Content */}
          <div className="relative z-10 max-w-xl">
            {/* Badge */}
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 sm:mb-6 sm:px-4 sm:py-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white sm:h-5 sm:w-5 sm:text-xs">
                +
              </span>
              <span className="text-xs font-medium text-blue-700 sm:text-sm">
                Logística clínica aérea
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-6xl">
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
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:mt-6 sm:text-lg">
              Diseñamos operaciones de transporte aéreo de muestras biológicas,
              medicamentos de alto costo y material crítico con trazabilidad
              completa, monitoreo de temperatura y cadena de custodia documentada.
            </p>

            {/* CTAs */}
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
              <Button size="lg" className="h-11 px-5 text-sm sm:h-14 sm:px-8 sm:text-base" asChild>
                <Link href="/contacto">
                  Solicitar demo
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 border-slate-300 bg-white/50 px-5 text-sm backdrop-blur-sm sm:h-14 sm:px-8 sm:text-base"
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
              {/* Blue accent behind - ONLY visible on sm and up */}
              <div className="absolute -right-4 -top-4 hidden h-[350px] w-[280px] rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 sm:block md:-right-6 md:-top-6 md:h-[450px] md:w-[340px] md:rounded-3xl lg:h-[550px] lg:w-96" />

              {/* Image container */}
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-xl sm:rounded-3xl sm:shadow-2xl">
                <div className="relative aspect-square w-[280px] sm:aspect-auto sm:h-[330px] sm:w-[260px] md:h-[430px] md:w-[320px] lg:h-[530px] lg:w-[380px]">
                  <Image
                    src="/images/hero-drone.png"
                    alt="Dron de transporte médico Skylabs"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 640px) 280px, (max-width: 768px) 260px, (max-width: 1024px) 320px, 380px"
                  />
                </div>
              </div>

              {/* Text on blue card - hidden on mobile */}
              <div className="absolute -right-2 top-4 z-0 hidden p-4 sm:block md:p-6">
                <p className="text-lg font-bold text-white lg:text-2xl">
                  Logística aérea
                </p>
                <p className="text-lg font-bold text-white lg:text-2xl">
                  para salud
                </p>
                <p className="mt-1 text-sm text-blue-100 lg:text-base">Trazabilidad completa</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
