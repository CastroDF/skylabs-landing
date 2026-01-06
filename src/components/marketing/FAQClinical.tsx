"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/faq-data";
import { HelpCircle } from "lucide-react";

export const FAQClinical = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-100/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Left - Header */}
          <div>
            <div className="sticky top-32">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
                <HelpCircle className="h-7 w-7 text-blue-600" />
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                FAQ
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Preguntas frecuentes
              </h2>
              <p className="mt-4 text-slate-600">
                Respuestas a las consultas más comunes sobre logística clínica y
                trazabilidad.
              </p>

              {/* Contact prompt */}
              <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <p className="font-medium text-slate-900">
                  ¿No encontrás tu respuesta?
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Escribinos y te respondemos en menos de 24hs.
                </p>
                <a
                  href="mailto:castrodiegofernando00@gmail.com"
                  className="mt-4 inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  castrodiegofernando00@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Right - Accordion */}
          <div className="lg:col-span-2">
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="rounded-2xl border-none bg-white px-6 shadow-sm ring-1 ring-slate-200 data-[state=open]:ring-blue-200"
                >
                  <AccordionTrigger className="py-6 text-left text-base font-semibold text-slate-900 hover:no-underline [&[data-state=open]]:text-blue-600">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-slate-600">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};
