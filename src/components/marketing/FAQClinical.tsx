"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/faq-data";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export const FAQClinical = () => {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>();
  const [contentRef, contentVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section className="relative bg-[var(--background)] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div
          ref={headerRef}
          className={`mb-16 max-w-3xl scroll-animate ${headerVisible ? "scroll-animate-visible" : ""}`}
        >
          <p className="overline mb-6 text-[var(--accent-teal)]">FAQ</p>
          <h2 className="display-md text-[var(--foreground)]">
            Preguntas
            <br />
            <span className="text-[var(--foreground-muted)]">frecuentes</span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-20">
          {/* Left - Contact prompt */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-32">
              <div className="border border-[var(--border)] p-6">
                <p className="font-medium text-[var(--foreground)]">
                  ¿No encontrás tu respuesta?
                </p>
                <p className="mt-2 text-sm text-[var(--foreground-muted)]">
                  Escribinos y te respondemos en menos de 24 horas hábiles.
                </p>
                <a
                  href="mailto:castrodiegofernando00@gmail.com"
                  className="mt-4 inline-block text-sm font-medium text-[var(--accent-teal)] underline-offset-4 hover:underline"
                >
                  castrodiegofernando00@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Right - Accordion */}
          <div
            ref={contentRef}
            className={`lg:col-span-3 scroll-animate ${contentVisible ? "scroll-animate-visible" : ""}`}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-[var(--border)] px-6 data-[state=open]:border-[var(--accent-teal)]"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-medium text-[var(--foreground)] hover:no-underline [&[data-state=open]]:text-[var(--accent-teal)]">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[var(--foreground-secondary)]">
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
