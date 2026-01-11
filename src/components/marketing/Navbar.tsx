"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navSections = [
  { id: "hero", label: "Skylabs" },
  { id: "problema", label: "El Problema" },
  { id: "servicios", label: "Servicios" },
  { id: "proceso", label: "Proceso" },
];

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
      
      // Calculate which section is currently in view
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      // Get all sections with IDs
      const sections = navSections.map(s => {
        const el = document.getElementById(s.id);
        if (el) {
          return { id: s.id, top: el.offsetTop, bottom: el.offsetTop + el.offsetHeight };
        }
        return null;
      }).filter(Boolean);

      // Find current section
      let currentIndex = 0;
      sections.forEach((section, index) => {
        if (section && scrollPosition >= section.top) {
          currentIndex = index;
        }
      });
      
      setActiveIndex(currentIndex);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating pill navigation - realfood.gov style */}
      <header
        className={`fixed top-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ${
          scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="nav-pill flex items-center gap-2 rounded-full px-2 py-2">
          <span className="px-4 py-2 text-sm font-medium text-[var(--background)]">
            {navSections[activeIndex]?.label || "Skylabs"}
          </span>
          
          {/* Section indicators - now progressing */}
          <div className="flex items-center gap-1.5 px-2">
            {navSections.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  index === activeIndex 
                    ? "bg-[var(--background)] scale-110" 
                    : index < activeIndex
                    ? "bg-[var(--accent-teal)]"
                    : "bg-[var(--background)]/30"
                }`}
              />
            ))}
          </div>

          {/* Menu toggle */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--background)]/10 text-[var(--background)] transition-colors hover:bg-[var(--background)]/20"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
          >
            <Menu className="h-4 w-4" />
          </button>
        </nav>
      </header>

      {/* Initial navbar - visible before scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-lg font-semibold text-[var(--foreground)]">
            Skylabs
          </Link>
          
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Full screen menu overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-[var(--background-dark)] transition-all duration-500 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Menu header */}
          <div className="flex items-center justify-between px-6 py-6">
            <Link
              href="/"
              className="text-lg font-semibold text-[var(--background)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Skylabs
            </Link>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--background)]/20 text-[var(--background)] transition-colors hover:bg-[var(--background)]/10"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Cerrar menú"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Menu links */}
          <div className="flex flex-1 flex-col justify-center px-6">
            <nav className="space-y-6">
              <Link
                href="/"
                className="display-md block text-[var(--background)] transition-colors hover:text-[var(--accent-teal)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link
                href="/#servicios"
                className="display-md block text-[var(--background)] transition-colors hover:text-[var(--accent-teal)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Servicios
              </Link>
              <Link
                href="/#proceso"
                className="display-md block text-[var(--background)] transition-colors hover:text-[var(--accent-teal)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Proceso
              </Link>
              <Link
                href="/contacto"
                className="display-md block text-[var(--background)] transition-colors hover:text-[var(--accent-teal)]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contacto
              </Link>
            </nav>
          </div>

          {/* Menu footer */}
          <div className="px-6 py-8 border-t border-[var(--background)]/10">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--background)] underline-offset-4 hover:underline"
              onClick={() => setMobileMenuOpen(false)}
            >
              Solicitar demo →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
