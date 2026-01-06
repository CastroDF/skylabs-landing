import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Rocket, Users, FlaskConical, ArrowRight, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: Rocket,
    title: "Acceso prioritario",
    description: "Participá en el diseño de la solución adaptada a tu red",
  },
  {
    icon: Users,
    title: "Co-desarrollo",
    description: "Definimos juntos métricas, rutas y procedimientos",
  },
  {
    icon: FlaskConical,
    title: "Piloto sin riesgo",
    description: "Validamos la operación antes de escalar",
  },
];

export const EarlyAdopterCTA = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 py-24">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-300 ring-1 ring-blue-500/30">
            <Sparkles className="h-4 w-4" />
            Programa de early adopters
          </div>
        </div>

        {/* Main content */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Sé pionero en logística clínica aérea en Latinoamérica
          </h2>
          <p className="mt-6 text-xl text-slate-300">
            Estamos buscando laboratorios y redes de salud que quieran
            co-diseñar con nosotros la próxima generación de transporte de
            muestras. No vendemos una solución terminada: construimos juntos.
          </p>
        </div>

        {/* Benefits */}
        <div className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl bg-white/5 p-6 text-center ring-1 ring-white/10"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/20">
                <benefit.icon className="h-7 w-7 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* What we're looking for */}
        <div className="mx-auto mt-16 max-w-2xl rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
          <h3 className="text-center text-lg font-semibold text-white">
            ¿Qué buscamos en un early adopter?
          </h3>
          <ul className="mt-6 space-y-3 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
              Red con múltiples sedes y necesidad de traslados inter-sede
              frecuentes
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
              Apertura para co-diseñar procedimientos y validar la operación
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
              Interés en documentar y medir resultados para escalar
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
              Ubicación en Argentina (idealmente ciudades con casos de uso
              claros)
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Button
            size="lg"
            className="h-14 bg-white px-8 text-base text-slate-900 hover:bg-slate-100"
            asChild
          >
            <Link href="/contacto?early=true">
              Quiero ser early adopter
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-sm text-slate-500">
          No hay compromiso. Conversemos sobre tu operación y veamos si tiene
          sentido avanzar juntos.
        </p>
      </div>
    </section>
  );
};

