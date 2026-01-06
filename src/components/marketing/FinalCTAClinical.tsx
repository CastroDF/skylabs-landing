import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail } from "lucide-react";

export const FinalCTAClinical = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-700 py-24">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              ¿Querés saber más sobre la solución?
            </h2>
            <p className="mt-4 text-xl text-blue-100">
              Si tenés una red de laboratorios o clínicas y te interesa explorar
              esta tecnología, hablemos. Sin compromiso, sin venta agresiva.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                size="lg"
                className="h-14 bg-white px-8 text-base text-blue-700 hover:bg-blue-50"
                asChild
              >
                <Link href="/contacto">
                  Solicitar demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 border-white/30 bg-white/10 px-8 text-base text-white backdrop-blur-sm hover:bg-white/20"
                asChild
              >
                <Link href="/contacto">Hablar con un especialista</Link>
              </Button>
            </div>
          </div>

          {/* Right - Contact options */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Email card */}
            <a
              href="mailto:castrodiegofernando00@gmail.com"
              className="group rounded-2xl bg-white/10 p-6 backdrop-blur-sm ring-1 ring-white/20 transition-all hover:bg-white/20"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <p className="mt-4 font-semibold text-white">Email</p>
              <p className="mt-1 text-sm text-blue-100 break-all">
                castrodiegofernando00@gmail.com
              </p>
            </a>

            {/* Phone card */}
            <a
              href="https://wa.me/5493415906229"
              className="group rounded-2xl bg-white/10 p-6 backdrop-blur-sm ring-1 ring-white/20 transition-all hover:bg-white/20"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <p className="mt-4 font-semibold text-white">WhatsApp</p>
              <p className="mt-1 text-sm text-blue-100">+54 9 341 590-6229</p>
            </a>

            {/* Status card spanning 2 cols */}
            <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 sm:col-span-2">
              <div className="flex items-center gap-3">
                <span className="flex h-3 w-3 rounded-full bg-green-400" />
                <span className="font-medium text-white">
                  Disponibles para consultas
                </span>
              </div>
              <p className="mt-2 text-sm text-blue-200">
                Trabajamos con laboratorios y redes de salud en Argentina.
                Respondemos en menos de 24 horas hábiles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
