import { MapPin, Clock, Battery, Package, Check } from "lucide-react";

const sedes = [
  { name: "Ineco", distance: "0.9 km", time: "~1 min", status: "in-range" },
  { name: "Alto Rosario", distance: "2.2 km", time: "~2.5 min", status: "in-range" },
  { name: "Zona Sur", distance: "5.2 km", time: "~5.8 min", status: "in-range" },
  { name: "Fisherton", distance: "7.9 km", time: "~8.8 min", status: "in-range" },
];

export const POCShowcase = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left - Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Caso de estudio
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Diseño de cobertura real
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Así diseñamos la operación: coordenadas precisas, distancias
              geodésicas, modelo de autonomía y validación de cobertura.
            </p>

            {/* Mission architecture */}
            <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h3 className="font-semibold text-slate-900">
                Arquitectura de misión
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Round-trip: Base central → Sede (vacío) → Base central (con
                muestra)
              </p>

              <div className="mt-4 grid grid-cols-3 gap-4">
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <Package className="mx-auto h-5 w-5 text-slate-500" />
                  <p className="mt-1 text-lg font-bold text-slate-900">4.5 kg</p>
                  <p className="text-xs text-slate-500">Carga operativa</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <Battery className="mx-auto h-5 w-5 text-slate-500" />
                  <p className="mt-1 text-lg font-bold text-slate-900">30%</p>
                  <p className="text-xs text-slate-500">Reserva batería</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <Clock className="mx-auto h-5 w-5 text-slate-500" />
                  <p className="mt-1 text-lg font-bold text-slate-900">15 m/s</p>
                  <p className="text-xs text-slate-500">Crucero</p>
                </div>
              </div>
            </div>

            {/* What we deliver */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <Check className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-slate-700">
                  Mapa de cobertura con sedes operables
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <Check className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-slate-700">
                  Modelo de autonomía con inputs reales
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <Check className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-slate-700">
                  Tiempos estimados por pierna para SLA
                </span>
              </div>
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            {/* Map placeholder */}
            <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6">
                <div className="flex aspect-square flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white/50 p-6 text-center">
                  <MapPin className="mb-3 h-12 w-12 text-blue-500" />
                  <p className="text-sm text-slate-600 max-w-[240px]">
                    IMAGEN: Mapa de Rosario con círculo de cobertura (~14km radio) centrado en Sanatorio Parque, mostrando puntos de las sedes marcadas. Estilo limpio, colores azul/verde.
                  </p>
                </div>
              </div>

              {/* Sedes table */}
              <div className="p-6">
                <h4 className="mb-4 font-semibold text-slate-900">
                  Sedes validadas en modelo
                </h4>
                <div className="space-y-3">
                  {sedes.map((sede) => (
                    <div
                      key={sede.name}
                      className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                          <Check className="h-4 w-4 text-green-600" />
                        </div>
                        <span className="font-medium text-slate-900">
                          {sede.name}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-900">
                          {sede.distance}
                        </p>
                        <p className="text-xs text-slate-500">
                          {sede.time} por pierna
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -right-4 -top-4 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 px-5 py-3 shadow-lg">
              <p className="text-sm font-semibold text-white">~14 km</p>
              <p className="text-xs text-blue-100">Radio seguro</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-12 text-center text-sm text-slate-500">
          Datos de modelado preliminar. Los tiempos y coberturas finales se
          validan en pruebas de campo.
        </p>
      </div>
    </section>
  );
};

