import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonios = [
  {
    quote:
      "La trazabilidad de cada envío nos simplificó las auditorías internas. Ahora tenemos evidencia documentada de toda la cadena de custodia sin trabajo manual adicional.",
    author: "Responsable de Calidad",
    company: "Red de laboratorios - Buenos Aires",
  },
  {
    quote:
      "Redujimos la variabilidad en los tiempos de traslado entre sedes. Las ventanas horarias son predecibles y podemos planificar mejor el procesamiento de muestras.",
    author: "Director de Operaciones",
    company: "Centro de diagnóstico - Córdoba",
  },
  {
    quote:
      "El monitoreo en tiempo real y las alertas nos permiten anticipar problemas antes de que impacten en la operación. La integración con nuestro sistema fue más simple de lo esperado.",
    author: "Gerente de Logística",
    company: "Laboratorio clínico - Rosario",
  },
];

export const Testimonios = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Instituciones de salud confían en Skylabs para su logística clínica.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonios.map((testimonio, index) => (
            <Card key={index} className="relative">
              <CardContent className="pt-6">
                <Quote className="mb-4 h-8 w-8 text-primary/20" />
                <blockquote className="text-muted-foreground">
                  &ldquo;{testimonio.quote}&rdquo;
                </blockquote>
                <div className="mt-6 border-t border-border pt-4">
                  <div className="font-semibold">{testimonio.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonio.company}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          * Testimonios basados en experiencias reales. Por confidencialidad, no
          publicamos nombres ni datos específicos de clientes.
        </p>
      </div>
    </section>
  );
};
