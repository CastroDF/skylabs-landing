import type { Metadata } from "next";
import { DM_Sans, Bebas_Neue, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// Bold condensed display font for massive headlines - dramatic and impactful
const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

// Clean sans-serif for body text - modern and readable
const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// Mono font for technical elements
const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://skylabs.com.ar"),
  title: {
    default: "Skylabs | Logística Aérea para Salud",
    template: "%s | Skylabs",
  },
  description:
    "Transporte aéreo con drones de muestras biológicas, medicamentos de alto costo y material crítico. Trazabilidad completa y cadena de custodia documentada.",
  keywords: [
    "logística aérea salud",
    "transporte drones",
    "muestras biológicas",
    "medicamentos alto costo",
    "cadena de custodia",
    "trazabilidad",
    "laboratorios",
    "drones médicos",
    "Argentina",
  ],
  authors: [{ name: "Skylabs" }],
  creator: "Skylabs",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://skylabs.com.ar",
    siteName: "Skylabs",
    title: "Skylabs | Logística Aérea para Salud",
    description:
      "Transporte aéreo con drones de muestras biológicas, medicamentos de alto costo y material crítico con trazabilidad completa.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skylabs | Logística Aérea para Salud",
    description:
      "Transporte aéreo con drones de muestras biológicas y medicamentos de alto costo. Trazabilidad completa.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="es-AR">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </head>
      <body
        className={`${bebasNeue.variable} ${dmSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
};

export default RootLayout;
