import { Metadata } from "next";
import { Navbar, Footer } from "@/components/marketing";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de uso del sitio web de Skylabs y de nuestros servicios de operaciones con drones.",
  robots: {
    index: true,
    follow: true,
  },
};

const TerminosPage = () => {
  return (
    <>
      {/* JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: "https://skylabs.com.ar" },
          {
            name: "Términos y condiciones",
            url: "https://skylabs.com.ar/terminos",
          },
        ]}
      />

      <Navbar />
      <main className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Badge variant="secondary" className="mb-6">
            Legal
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight">
            Términos y Condiciones
          </h1>
          <p className="mt-4 text-muted-foreground">
            Última actualización: Enero 2025
          </p>

          <div className="prose prose-neutral mt-12 max-w-none dark:prose-invert">
            <h2>1. Aceptación de los términos</h2>
            <p>
              Al acceder y utilizar el sitio web de Skylabs (skylabs.com.ar),
              aceptás estos términos y condiciones en su totalidad. Si no estás
              de acuerdo con alguna parte de estos términos, te pedimos que no
              utilices nuestro sitio web.
            </p>

            <h2>2. Descripción del servicio</h2>
            <p>
              Skylabs ofrece servicios de operaciones con drones para logística
              crítica, inspección industrial y aplicaciones relacionadas. Los
              servicios específicos se acuerdan mediante contratos individuales
              con cada cliente.
            </p>

            <h2>3. Uso del sitio web</h2>
            <p>Te comprometés a:</p>
            <ul>
              <li>Usar el sitio web de manera legal y ética</li>
              <li>No intentar acceder a áreas restringidas del sitio</li>
              <li>No realizar acciones que puedan dañar o sobrecargar el sitio</li>
              <li>Proporcionar información veraz en los formularios de contacto</li>
            </ul>

            <h2>4. Propiedad intelectual</h2>
            <p>
              Todo el contenido del sitio web, incluyendo textos, gráficos,
              logos, imágenes y software, es propiedad de Skylabs o de sus
              licenciantes y está protegido por las leyes de propiedad
              intelectual aplicables.
            </p>
            <p>
              No está permitido copiar, modificar, distribuir o usar el contenido
              sin autorización previa por escrito.
            </p>

            <h2>5. Información proporcionada</h2>
            <p>
              La información en este sitio web tiene carácter informativo y
              puede estar sujeta a cambios sin previo aviso. Skylabs no garantiza
              que la información sea completa, precisa o actualizada en todo
              momento.
            </p>
            <p>
              Los valores, métricas y resultados mencionados son estimaciones
              basadas en operaciones típicas y pueden variar según las
              condiciones específicas de cada proyecto.
            </p>

            <h2>6. Limitación de responsabilidad</h2>
            <p>
              En la máxima medida permitida por la ley aplicable, Skylabs no
              será responsable por daños directos, indirectos, incidentales,
              especiales o consecuentes que resulten del uso o la imposibilidad
              de uso del sitio web.
            </p>

            <h2>7. Servicios de terceros</h2>
            <p>
              El sitio web puede contener enlaces a sitios de terceros. Skylabs
              no es responsable del contenido, políticas de privacidad o
              prácticas de estos sitios externos.
            </p>

            <h2>8. Cumplimiento normativo</h2>
            <p>
              Las operaciones con drones están sujetas a regulaciones específicas
              de la autoridad aeronáutica y otras entidades competentes. Skylabs
              se compromete a diseñar operaciones conforme a los requisitos
              aplicables, pero:
            </p>
            <ul>
              <li>
                No garantiza la aprobación de operaciones por parte de las
                autoridades
              </li>
              <li>No brinda asesoramiento legal</li>
              <li>
                La habilitación final depende de las autoridades competentes
              </li>
            </ul>

            <h2>9. Contratación de servicios</h2>
            <p>
              La contratación de servicios de Skylabs se formaliza mediante
              acuerdos específicos que detallan alcance, precios, plazos y
              condiciones particulares. Estos términos generales no constituyen
              una oferta de servicios.
            </p>

            <h2>10. Confidencialidad</h2>
            <p>
              La información compartida a través del formulario de contacto se
              tratará de manera confidencial y se utilizará únicamente para
              responder a tu consulta y evaluar posibles servicios.
            </p>

            <h2>11. Modificaciones</h2>
            <p>
              Skylabs se reserva el derecho de modificar estos términos y
              condiciones en cualquier momento. Los cambios entrarán en vigencia
              desde su publicación en el sitio web.
            </p>

            <h2>12. Ley aplicable y jurisdicción</h2>
            <p>
              Estos términos se rigen por las leyes de la República Argentina.
              Cualquier disputa se someterá a los tribunales competentes de la
              Rosario, Provincia de Santa Fe.
            </p>

            <h2>13. Contacto</h2>
            <p>
              Para consultas sobre estos términos y condiciones, podés
              contactarnos:
            </p>
            <ul>
              <li>
                Email:{" "}
                <a href="mailto:castrodiegofernando00@gmail.com">castrodiegofernando00@gmail.com</a>
              </li>
              <li>
                Dirección: Rosario, Santa Fe, Argentina
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TerminosPage;

