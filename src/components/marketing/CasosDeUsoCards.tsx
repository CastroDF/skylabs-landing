import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  Factory,
  HardHat,
  Shield,
  ArrowRight,
} from "lucide-react";

const casos = [
  {
    icon: Stethoscope,
    title: "Salud y laboratorios",
    description:
      "Transporte de muestras biológicas, medicamentos y reactivos con cadena de custodia y tiempos controlados.",
    href: "/casos-de-uso#salud",
  },
  {
    icon: Factory,
    title: "Industria y energía",
    description:
      "Inspección de infraestructura, líneas de transmisión, paneles solares y equipamiento industrial.",
    href: "/casos-de-uso#industria",
  },
  {
    icon: HardHat,
    title: "Infraestructura y obras",
    description:
      "Seguimiento de avance de obra, relevamientos topográficos y modelado 3D de estructuras.",
    href: "/casos-de-uso#infraestructura",
  },
  {
    icon: Shield,
    title: "Sector público y emergencias",
    description:
      "Evaluación situacional, monitoreo de eventos y apoyo en la toma de decisiones operativas.",
    href: "/casos-de-uso#sector-publico",
  },
];

export const CasosDeUsoCards = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Casos de uso
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Aplicamos operaciones con drones en sectores donde la velocidad, la
            trazabilidad y la seguridad son críticas.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {casos.map((caso) => (
            <Card
              key={caso.title}
              className="group relative overflow-hidden transition-all hover:border-primary/50 hover:shadow-md"
            >
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <caso.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{caso.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {caso.description}
                </CardDescription>
                <Link
                  href={caso.href}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  Ver más
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/casos-de-uso">Ver todos los casos de uso</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

