"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  servicios: [
    { href: "/#servicios", label: "Transporte de muestras" },
    { href: "/#servicios", label: "Reactivos e insumos" },
    { href: "/#servicios", label: "Rutas programadas" },
  ],
  empresa: [
    { href: "/#proceso", label: "Proceso" },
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
    <footer className="relative border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-lg font-semibold text-[var(--foreground)]">
              Skylabs
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[var(--foreground-muted)]">
              Logística clínica aérea con trazabilidad de punta a punta. 
              Transporte de muestras biológicas con drones.
            </p>

            {/* Contact info */}
            <div className="mt-6 space-y-3">
              <a
                href="mailto:castrodiegofernando00@gmail.com"
                className="flex items-center gap-2 text-sm text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
              >
                <Mail className="h-4 w-4" />
                <span className="break-all">castrodiegofernando00@gmail.com</span>
              </a>
              <a
                href="https://wa.me/5493415906229"
                className="flex items-center gap-2 text-sm text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
              >
                <Phone className="h-4 w-4" />
                +54 9 341 590-6229
              </a>
              <div className="flex items-center gap-2 text-sm text-[var(--foreground-muted)]">
                <MapPin className="h-4 w-4" />
                Rosario, Argentina
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-8 lg:col-span-3">
            <div>
              <h3 className="overline text-[var(--foreground)]">Servicios</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.servicios.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="overline text-[var(--foreground)]">Empresa</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.empresa.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="overline text-[var(--foreground)]">Legal</h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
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
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row">
          <p className="text-sm text-[var(--foreground-muted)]">
            © {new Date().getFullYear()} Skylabs. Todos los derechos reservados.
          </p>
          <p className="text-sm text-[var(--foreground-muted)]">
            Hecho en Rosario, Argentina
          </p>
        </div>
      </div>
    </footer>
  );
};
