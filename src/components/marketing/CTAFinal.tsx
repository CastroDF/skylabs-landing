import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTAFinal = () => {
  return (
    <section className="bg-primary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            ¿Listo para optimizar tus operaciones?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Contactanos para evaluar cómo podemos ayudarte. Sin compromiso,
            analizamos tu caso y te presentamos las opciones disponibles.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="min-w-[180px]"
            >
              <Link href="/contacto?demo=true">
                Solicitar demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="min-w-[180px] border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/contacto">Hablar con un especialista</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

