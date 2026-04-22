import { SITE_URL, LAWYER } from "./constants";

export interface FAQ {
  question: string;
  answer: string;
}

export function legalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `${LAWYER.name} — Abogado Accidentes de Tránsito`,
    description:
      "Especialista en reclamos de indemnización por accidentes de tránsito contra aseguradoras en Córdoba, Argentina.",
    url: SITE_URL,
    telephone: LAWYER.phone,
    email: LAWYER.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Córdoba",
      addressRegion: "Córdoba",
      addressCountry: "AR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -31.4135,
      longitude: -64.1811,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "Honorarios sobre resultado",
    areaServed: {
      "@type": "State",
      name: "Córdoba",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios legales",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Reclamo a aseguradora por accidente de tránsito",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Demanda civil por daños y perjuicios",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Asesoramiento en siniestros viales",
          },
        },
      ],
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${LAWYER.name} — Abogado`,
    url: SITE_URL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: LAWYER.phone,
      availableLanguage: "Spanish",
    },
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: LAWYER.name,
    jobTitle: "Abogado especialista en accidentes de tránsito",
    worksFor: {
      "@type": "LegalService",
      name: `${LAWYER.name} — Abogado`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Córdoba",
      addressCountry: "AR",
    },
    telephone: LAWYER.phone,
    email: LAWYER.email,
    url: SITE_URL,
  };
}

export function faqSchema(faqs: FAQ[]) {
  return {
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
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
