import { Badge } from "@/components/ui/badge";
import {
  Stethoscope,
  FlaskConical,
  Factory,
  Zap,
  Building2,
} from "lucide-react";

const sectores = [
  { icon: Stethoscope, label: "Salud" },
  { icon: FlaskConical, label: "Laboratorios" },
  { icon: Factory, label: "Industria" },
  { icon: Zap, label: "Energía" },
  { icon: Building2, label: "Sector público" },
];

export const SectoresChips = () => {
  return (
    <section className="border-y border-border/40 bg-muted/20 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
          Trabajamos con organizaciones de diversos sectores
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {sectores.map((sector) => (
            <Badge
              key={sector.label}
              variant="outline"
              className="flex items-center gap-2 px-4 py-2 text-sm"
            >
              <sector.icon className="h-4 w-4" />
              {sector.label}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
};

