import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Shield,
  FileText,
  Users,
  Lock,
  ArrowRight,
} from "lucide-react";

const pilares = [
  {
    icon: FileText,
    title: "Diseño de operación",
    description:
      "Análisis de riesgo, procedimientos operativos, definición de roles y plan de contingencia adaptados a cada misión.",
  },
  {
    icon: Shield,
    title: "Ejecución segura",
    description:
      "Checklists prevuelo, mantenimiento programado, monitoreo en tiempo real y registro de eventos.",
  },
  {
    icon: Lock,
    title: "Privacidad y datos",
    description:
      "Minimización de datos capturados, políticas de retención y controles de acceso según mejores prácticas.",
  },
  {
    icon: Users,
    title: "Coordinación",
    description:
      "Cuando aplica, interacción con autoridades aeronáuticas y publicación de información correspondiente.",
  },
];

export const SeguridadCumplimiento = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Seguridad operacional y cumplimiento normativo
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              La seguridad es el eje de todo lo que hacemos. Diseñamos cada
              operación considerando los requisitos aplicables y las mejores
              prácticas de la industria.
            </p>

            <div className="mt-8 space-y-6">
              {pilares.map((pilar) => (
                <div key={pilar.title} className="flex gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <pilar.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{pilar.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {pilar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button asChild>
                <Link href="/seguridad-y-cumplimiento">
                  Conocer más sobre seguridad
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Visual / Info Box */}
          <div className="flex items-center">
            <div className="rounded-2xl border border-border/60 bg-muted/30 p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Nota importante</h3>
              <p className="mt-4 text-muted-foreground">
                Skylabs no brinda asesoramiento legal. Trabajamos junto al
                cliente y, cuando corresponde, con profesionales habilitados para
                cumplir los requisitos aplicables a cada operación.
              </p>
              <p className="mt-4 text-muted-foreground">
                El diseño de cada operación se realiza según la categoría
                operativa aplicable, considerando las normativas vigentes y las
                características específicas del entorno.
              </p>
              <p className="mt-4 text-sm text-muted-foreground/80">
                Nos comprometemos a diseñar operaciones seguras y a gestionar la
                documentación necesaria, pero la habilitación final depende de
                las autoridades competentes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

