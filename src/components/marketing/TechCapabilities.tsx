import { Cpu, Thermometer, MapPin, Route } from "lucide-react";

const capabilities = [
  {
    icon: Route,
    title: "Radio operativo",
    value: "~14 km",
    description: "Distancia segura ida y vuelta con reserva de batería del 30%",
    detail: "Calculado con modelo de autonomía conservador",
  },
  {
    icon: Cpu,
    title: "Velocidad de crucero",
    value: "54 km/h",
    description: "15 m/s en condiciones normales de vuelo",
    detail: "DJI Matrice 400 series",
  },
  {
    icon: Thermometer,
    title: "Monitoreo térmico",
    value: "Elitech",
    description: "Registro continuo de temperatura durante todo el trayecto",
    detail: "Datalogger certificado en caja aislada",
  },
  {
    icon: MapPin,
    title: "Cobertura validada",
    value: "Modelo propio",
    description: "Distancia geodésica + autonomía + reserva = cobertura real",
    detail: "Coordenadas precisas por sede",
  },
];

export const TechCapabilities = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Capacidades técnicas
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Ingeniería de la solución
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Cada parámetro está calculado con supuestos conservadores. No
            prometemos lo que no podemos medir.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-8 transition-all hover:border-blue-200 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                <cap.icon className="h-7 w-7 text-blue-600" />
              </div>

              <p className="text-3xl font-bold text-slate-900">{cap.value}</p>
              <p className="mt-1 text-lg font-semibold text-slate-700">
                {cap.title}
              </p>
              <p className="mt-2 text-sm text-slate-500">{cap.description}</p>

              {/* Detail tag */}
              <div className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                {cap.detail}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

