import { Metadata } from "next";
import { Navbar, Footer } from "@/components/marketing";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de Skylabs. Conocé cómo recopilamos, usamos y protegemos tus datos personales.",
  robots: {
    index: true,
    follow: true,
  },
};

const PrivacidadPage = () => {
  return (
    <>
      {/* JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: "https://skylabs.com.ar" },
          { name: "Política de privacidad", url: "https://skylabs.com.ar/privacidad" },
        ]}
      />

      <Navbar />
      <main className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Badge variant="secondary" className="mb-6">
            Legal
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight">
            Política de Privacidad
          </h1>
          <p className="mt-4 text-muted-foreground">
            Última actualización: Enero 2025
          </p>

          <div className="prose prose-neutral mt-12 max-w-none dark:prose-invert">
            <h2>1. Introducción</h2>
            <p>
              En Skylabs nos comprometemos a proteger la privacidad de nuestros
              usuarios y clientes. Esta política describe cómo recopilamos,
              usamos, almacenamos y protegemos la información personal.
            </p>

            <h2>2. Información que recopilamos</h2>
            <p>Podemos recopilar los siguientes tipos de información:</p>
            <ul>
              <li>
                <strong>Información de contacto:</strong> nombre, empresa, email,
                teléfono cuando nos contactás a través del formulario o por otros
                medios.
              </li>
              <li>
                <strong>Información de uso:</strong> datos sobre cómo interactuás
                con nuestro sitio web, incluyendo páginas visitadas y tiempo de
                navegación.
              </li>
              <li>
                <strong>Información técnica:</strong> dirección IP, tipo de
                navegador, dispositivo y sistema operativo.
              </li>
            </ul>

            <h2>3. Cómo usamos la información</h2>
            <p>Utilizamos la información recopilada para:</p>
            <ul>
              <li>Responder a tus consultas y solicitudes</li>
              <li>Proporcionar información sobre nuestros servicios</li>
              <li>Mejorar nuestro sitio web y servicios</li>
              <li>Cumplir con obligaciones legales</li>
              <li>Enviar comunicaciones comerciales (con tu consentimiento)</li>
            </ul>

            <h2>4. Compartir información</h2>
            <p>
              No vendemos ni alquilamos tu información personal. Podemos
              compartirla con:
            </p>
            <ul>
              <li>
                Proveedores de servicios que nos ayudan a operar el sitio web
              </li>
              <li>Autoridades competentes cuando sea requerido por ley</li>
              <li>
                Profesionales (contadores, abogados) para cumplir obligaciones
                legales
              </li>
            </ul>

            <h2>5. Seguridad de los datos</h2>
            <p>
              Implementamos medidas de seguridad técnicas y organizativas para
              proteger tu información contra acceso no autorizado, pérdida o
              alteración. Sin embargo, ningún sistema es completamente seguro.
            </p>

            <h2>6. Retención de datos</h2>
            <p>
              Conservamos tu información personal solo durante el tiempo
              necesario para los fines para los que fue recopilada, o según lo
              requiera la ley aplicable.
            </p>

            <h2>7. Tus derechos</h2>
            <p>Tenés derecho a:</p>
            <ul>
              <li>Acceder a tu información personal</li>
              <li>Solicitar la rectificación de datos inexactos</li>
              <li>Solicitar la eliminación de tus datos</li>
              <li>Oponerte al procesamiento de tus datos</li>
              <li>Retirar tu consentimiento en cualquier momento</li>
            </ul>
            <p>
              Para ejercer estos derechos, contactanos a{" "}
              <a href="mailto:castrodiegofernando00@gmail.com">
                castrodiegofernando00@gmail.com
              </a>
              .
            </p>

            <h2>8. Cookies</h2>
            <p>
              Nuestro sitio web puede utilizar cookies para mejorar la
              experiencia de navegación. Las cookies son pequeños archivos de
              texto que se almacenan en tu dispositivo. Podés configurar tu
              navegador para rechazar cookies, aunque esto puede afectar la
              funcionalidad del sitio.
            </p>

            <h2>9. Datos de operaciones con drones</h2>
            <p>
              En el contexto de nuestros servicios de operaciones con drones,
              podemos capturar imágenes, video y otros datos. Estos datos:
            </p>
            <ul>
              <li>Son propiedad del cliente que contrata el servicio</li>
              <li>Se capturan solo según lo acordado para cada operación</li>
              <li>Se almacenan de forma segura y con acceso controlado</li>
              <li>
                Se eliminan según los plazos acordados o requerimientos legales
              </li>
            </ul>

            <h2>10. Cambios a esta política</h2>
            <p>
              Podemos actualizar esta política periódicamente. Publicaremos los
              cambios en esta página con la fecha de actualización. Te
              recomendamos revisar esta política regularmente.
            </p>

            <h2>11. Contacto</h2>
            <p>
              Si tenés preguntas sobre esta política de privacidad, podés
              contactarnos:
            </p>
            <ul>
              <li>
                Email:{" "}
                <a href="mailto:castrodiegofernando00@gmail.com">
                  castrodiegofernando00@gmail.com
                </a>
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

export default PrivacidadPage;

