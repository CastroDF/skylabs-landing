import { Metadata } from "next";
import Link from "next/link";
import { Navbar, Footer, FinalCTAClinical } from "@/components/marketing";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import {
  FileCheck,
  ClipboardList,
  AlertCircle,
  Lock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Cumplimiento y Calidad",
  description:
    "Trazabilidad para auditorías y estándares de calidad en logística clínica. Cadena de custodia, procedimientos documentados y gestión de incidentes.",
  openGraph: {
    title: "Cumplimiento y Calidad | Skylabs",
    description:
      "Trazabilidad para auditorías y estándares de calidad en logística clínica.",
  },
};

const pilares = [
  {
    icon: FileCheck,
    title: "Cadena de custodia",
    description:
      "Registro documentado de cada etapa del envío con responsables, timestamps y ubicación.",
    items: [
      "Eventos de retiro, tránsito y entrega",
      "Identificación de responsables en cada punto",
      "Timestamps automáticos e inmutables",
      "Geolocalización de puntos de handoff",
      "Evidencia fotográfica cuando aplica",
    ],
  },
  {
    icon: ClipboardList,
    title: "Procedimientos operativos",
    description:
      "Operación estandarizada con SOPs, checklists y capacitación documentada.",
    items: [
      "SOPs por tipo de envío y ruta",
      "Checklists previos a cada operación",
      "Capacitación registrada del personal",
      "Actualización controlada de procedimientos",
      "Versionado de documentación",
    ],
  },
  {
    icon: AlertCircle,
    title: "Gestión de incidentes",
    description:
      "Registro de incidencias, análisis de causa raíz y acciones correctivas trazables.",
    items: [
      "Clasificación y priorización de incidentes",
      "Análisis de causas documentado",
      "Acciones correctivas con seguimiento",
      "Métricas de resolución",
      "Reportes para mejora continua",
    ],
  },
  {
    icon: Lock,
    title: "Datos y privacidad",
    description:
      "Minimización de datos capturados, accesos controlados y retención definida.",
    items: [
      "Captura mínima necesaria",
      "Acceso basado en roles",
      "Políticas de retención claras",
      "Almacenamiento seguro",
      "Exportación controlada",
    ],
  },
];

const SeguridadCumplimientoPage = () => {
  return (
    <>
      {/* JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: "https://skylabs.com.ar" },
          {
            name: "Cumplimiento y calidad",
            url: "https://skylabs.com.ar/seguridad-y-cumplimiento",
          },
        ]}
      />

      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-background to-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="secondary" className="mb-6">
                Calidad y auditoría
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Trazabilidad para auditorías y estándares de calidad
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Diseñamos operaciones documentadas y evidenciables para facilitar
                auditorías internas, acreditaciones y requisitos de calidad en
                instituciones de salud.
              </p>
            </div>
          </div>
        </section>

        {/* Pilares */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {pilares.map((pilar) => (
                <Card key={pilar.title} className="h-full">
                  <CardHeader>
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <pilar.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{pilar.title}</CardTitle>
                    <CardDescription className="text-base">
                      {pilar.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {pilar.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          <span className="text-sm text-muted-foreground">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Alineación con estándares */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="rounded-2xl border border-border/60 bg-background p-8">
                <h2 className="text-2xl font-bold">
                  Alineación con estándares de calidad
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Diseñamos procesos alineables a estándares utilizados en
                  instituciones acreditadas (por ejemplo, Joint Commission como
                  referencia), según el marco y políticas del cliente.
                </p>
                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">
                      Documentación y trazabilidad para auditoría
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">
                      Procedimientos estandarizados y repetibles
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">
                      Evidencias exportables para revisiones de calidad
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">
                      Gestión de incidentes con acciones correctivas
                    </span>
                  </div>
                </div>
                <p className="mt-6 text-sm text-muted-foreground">
                  No brindamos asesoramiento legal. Trabajamos con tu equipo para
                  adaptar el proceso a políticas internas y requisitos aplicables.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Reportes */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Reportes para auditoría
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Generamos reportes con la información necesaria para revisiones
                internas y externas.
              </p>
            </div>

            <div className="mt-16 grid gap-6 sm:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Por envío</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Trazabilidad completa de cada envío individual: tiempos,
                    eventos, responsables, evidencias.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Por ruta</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Análisis de performance por ruta: cumplimiento de tiempos,
                    incidencias, tendencias.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Por período</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Consolidado mensual o trimestral con KPIs, métricas de calidad
                    y análisis de mejora.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                ¿Necesitás trazabilidad para tus auditorías?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Contactanos y te mostramos cómo podemos ayudarte a documentar y
                evidenciar tu logística clínica.
              </p>
              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link href="/contacto">
                    Hablar con un especialista
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <FinalCTAClinical />
      </main>
      <Footer />
    </>
  );
};

export default SeguridadCumplimientoPage;
