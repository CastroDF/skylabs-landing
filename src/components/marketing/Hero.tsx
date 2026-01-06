import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Activity, FileCheck } from "lucide-react";

const credentials = [
  {
    icon: Activity,
    text: "Operación monitoreada en tiempo real",
  },
  {
    icon: FileCheck,
    text: "Procedimientos documentados",
  },
  {
    icon: Shield,
    text: "Trazabilidad de punta a punta",
  },
];

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <Badge variant="secondary" className="mb-6">
            Operaciones con drones en Argentina
          </Badge>

          {/* Headline */}
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Operaciones con drones para logística crítica e inspección, con{" "}
            <span className="text-primary">trazabilidad de punta a punta</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Diseñamos, habilitamos y operamos misiones seguras: planificación,
            gestión de riesgo, monitoreo en tiempo real e integración con tus
            sistemas.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild className="min-w-[180px]">
              <Link href="/contacto?demo=true">Solicitar demo</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="min-w-[180px]">
              <Link href="/contacto">Hablar con un especialista</Link>
            </Button>
          </div>

          {/* Credentials */}
          <div className="mt-16 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
            {credentials.map((credential) => (
              <div
                key={credential.text}
                className="flex items-center gap-3 text-muted-foreground"
              >
                <credential.icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">{credential.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

