import { Metadata } from "next";
import { Navbar, Footer, ContactForm } from "@/components/marketing";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Mail, Phone, MessageCircle, MapPin, Clock, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactá a Skylabs para explorar el programa de early adopters en logística clínica con drones. Transporte de muestras con trazabilidad.",
  openGraph: {
    title: "Contacto | Skylabs",
    description:
      "Contactá a Skylabs para explorar el programa de early adopters.",
  },
};

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    description: "Respondemos en menos de 24 horas",
    value: "castrodiegofernando00@gmail.com",
    href: "mailto:castrodiegofernando00@gmail.com",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Chat directo",
    value: "+54 9 341 590-6229",
    href: "https://wa.me/5493415906229",
  },
];

interface ContactoPageProps {
  searchParams: Promise<{ demo?: string; early?: string }>;
}

const ContactoPage = async ({ searchParams }: ContactoPageProps) => {
  const params = await searchParams;
  const isEarlyAdopter = params.early === "true";
  const isDemo = params.demo === "true";

  const getContent = () => {
    if (isEarlyAdopter) {
      return {
        badge: "Programa early adopters",
        title: "Querés ser early adopter",
        subtitle:
          "Contanos sobre tu red de laboratorios o clínicas. Evaluamos si tiene sentido técnico y coordinamos una llamada para conversar.",
        defaultMessage:
          "Hola, me interesa explorar el programa de early adopters. Tenemos una red de [COMPLETAR: cantidad de sedes] en [COMPLETAR: ciudad/región]. Actualmente movemos [COMPLETAR: tipo de muestras/insumos] entre sedes. Me gustaría conversar sobre...",
      };
    }
    if (isDemo) {
      return {
        badge: "Demo",
        title: "Solicitá una demo",
        subtitle:
          "Agendamos una llamada para mostrarte el modelo de operación, cómo calculamos cobertura y qué podemos hacer juntos.",
        defaultMessage:
          "Hola, me gustaría ver una demo de la solución. Tenemos una red de [COMPLETAR: tipo de institución] y me interesa entender mejor cómo funciona el servicio.",
      };
    }
    return {
      badge: "Contacto",
      title: "Conversemos",
      subtitle:
        "¿Tenés consultas o querés conocer más sobre la solución? Escribinos y te respondemos a la brevedad.",
      defaultMessage: "",
    };
  };

  const content = getContent();

  return (
    <>
      {/* JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: "https://skylabs.com.ar" },
          { name: "Contacto", url: "https://skylabs.com.ar/contacto" },
        ]}
      />

      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50 py-20 sm:py-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
                {isEarlyAdopter && <Sparkles className="h-4 w-4" />}
                {content.badge}
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                {content.title}
              </h1>
              <p className="mt-6 text-lg text-slate-600">{content.subtitle}</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
              {/* Contact Methods */}
              <div className="lg:col-span-1">
                <h2 className="text-2xl font-bold text-slate-900">
                  Contacto directo
                </h2>
                <p className="mt-2 text-slate-600">
                  Escribime por cualquier canal.
                </p>

                <div className="mt-8 space-y-4">
                  {contactMethods.map((method) => (
                    <a
                      key={method.title}
                      href={method.href}
                      className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-200 hover:shadow-md"
                    >
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50">
                        <method.icon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
                          {method.title}
                        </h3>
                        <p className="text-sm text-slate-500">
                          {method.description}
                        </p>
                        <p className="mt-1 text-sm font-medium text-slate-700 break-all">
                          {method.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Location */}
                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white">
                      <MapPin className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">Ubicación</h3>
                      <p className="text-sm text-slate-600">Rosario, Argentina</p>
                      <p className="mt-1 text-sm text-slate-500">
                        Priorizando ciudades con casos de uso claros.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Response time */}
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white">
                      <Clock className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Respuesta rápida
                      </h3>
                      <p className="text-sm text-slate-600">
                        Respondo en menos de 24 hs
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="border-slate-200 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-slate-900">
                      Enviá tu consulta
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ContactForm defaultMessage={content.defaultMessage} />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ContactoPage;
