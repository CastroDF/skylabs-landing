import {
  Code,
  Bell,
  FileSpreadsheet,
  Search,
  Download,
  Webhook,
} from "lucide-react";

const integraciones = [
  {
    icon: Code,
    title: "API REST",
    description:
      "Integrá datos de envíos directamente con tu LIS, HIS o ERP mediante nuestra API documentada.",
  },
  {
    icon: Bell,
    title: "Alertas en tiempo real",
    description:
      "Notificaciones automáticas por email o webhook ante eventos críticos, demoras o incidencias.",
  },
  {
    icon: FileSpreadsheet,
    title: "Reportes automatizados",
    description:
      "Generación automática de reportes por envío, ruta o período con trazabilidad completa.",
  },
  {
    icon: Search,
    title: "Auditoría y compliance",
    description:
      "Logs inmutables y acceso controlado para facilitar auditorías internas y externas.",
  },
  {
    icon: Download,
    title: "Exportación CSV/PDF",
    description:
      "Descargá datos históricos y evidencias en formatos estándar para tu análisis.",
  },
  {
    icon: Webhook,
    title: "Webhooks personalizados",
    description:
      "Configurá eventos que disparen acciones en tus sistemas de manera automática.",
  },
];

export const Integraciones = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Integraciones y plataforma
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Nuestra plataforma se conecta con tus sistemas existentes. Datos de
            envíos disponibles en tiempo real para tu LIS, HIS o ERP.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {integraciones.map((integracion) => (
            <div
              key={integracion.title}
              className="rounded-xl border border-border/60 bg-muted/20 p-6 transition-all hover:border-primary/30 hover:bg-muted/40"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <integracion.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold">{integracion.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {integracion.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
