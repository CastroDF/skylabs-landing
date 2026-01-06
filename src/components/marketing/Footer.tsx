import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  servicios: [
    { href: "/#caso-de-uso", label: "Transporte de muestras" },
    { href: "/#caso-de-uso", label: "Reactivos e insumos" },
    { href: "/#caso-de-uso", label: "Rutas programadas" },
  ],
  empresa: [
    { href: "/seguridad-y-cumplimiento", label: "Cumplimiento" },
    { href: "/contacto", label: "Contacto" },
  ],
  legal: [
    { href: "/privacidad", label: "Privacidad" },
    { href: "/terminos", label: "Términos" },
  ],
};

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-slate-900">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo-icon.png"
                alt="Skylabs"
                width={44}
                height={44}
                className="h-11 w-11"
              />
              <span className="text-2xl font-bold tracking-tight text-white">
                Skylabs
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-400">
              Logística clínica aérea con trazabilidad de punta a punta.
              Transporte de muestras biológicas con drones.
            </p>

            {/* Contact info */}
            <div className="mt-6 space-y-3">
              <a
                href="mailto:castrodiegofernando00@gmail.com"
                className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" />
                castrodiegofernando00@gmail.com
              </a>
              <a
                href="https://wa.me/5493415906229"
                className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4" />
                +54 9 341 590-6229
              </a>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="h-4 w-4" />
                Rosario, Argentina
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-8 lg:col-span-3">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Servicios
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.servicios.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Empresa
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.empresa.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Legal
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Skylabs. Todos los derechos reservados.
          </p>
          <p className="text-sm text-slate-500">Hecho en Rosario, Argentina</p>
        </div>
      </div>
    </footer>
  );
};
