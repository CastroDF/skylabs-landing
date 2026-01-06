interface OrganizationJsonLdProps {
  url?: string;
}

export const OrganizationJsonLd = ({
  url = "https://skylabs.com.ar",
}: OrganizationJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Skylabs",
    url: url,
    logo: `${url}/logo.png`,
    description:
      "Logística clínica para transporte de material biológico, muestras y reactivos. Cadena de custodia, trazabilidad de punta a punta y registros auditables.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rosario, Santa Fe",
      addressCountry: "AR",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+54-9-341-590-6229",
      contactType: "sales",
      availableLanguage: "Spanish",
      email: "castrodiegofernando00@gmail.com",
    },
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

interface WebSiteJsonLdProps {
  url?: string;
}

export const WebSiteJsonLd = ({
  url = "https://skylabs.com.ar",
}: WebSiteJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Skylabs",
    url: url,
    description:
      "Logística clínica para transporte de material biológico, muestras y reactivos.",
    publisher: {
      "@type": "Organization",
      name: "Skylabs",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQPageJsonLdProps {
  faqs: FAQItem[];
}

export const FAQPageJsonLd = ({ faqs }: FAQPageJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

interface ServiceJsonLdProps {
  name: string;
  description: string;
  url?: string;
}

export const ServiceJsonLd = ({
  name,
  description,
  url = "https://skylabs.com.ar",
}: ServiceJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: name,
    description: description,
    provider: {
      "@type": "Organization",
      name: "Skylabs",
      url: url,
    },
    areaServed: {
      "@type": "Country",
      name: "Argentina",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbJsonLdProps {
  items: BreadcrumbItem[];
}

export const BreadcrumbJsonLd = ({ items }: BreadcrumbJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};
