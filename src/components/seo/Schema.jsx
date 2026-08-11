export default function Schema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",

    "@id": "https://inter-linktech.com/#organization",

    name: "Inter-Link Tech",

    url: "https://inter-linktech.com",

    logo: {
      "@type": "ImageObject",
      url: "https://inter-linktech.com/icon.png",
    },

    description:
      "Inter-Link Tech is a technology company in Uganda specializing in website design, software development, AI engineering, ERP systems, cybersecurity, mobile applications, SEO, graphic design and IT solutions.",

    foundingLocation: {
      "@type": "Place",
      name: "Kampala, Uganda",
    },

    areaServed: [
      {
        "@type": "Country",
        name: "Uganda",
      },
      {
        "@type": "Place",
        name: "East Africa",
      },
    ],

    sameAs: [
      "https://www.linkedin.com/company/inter-linktech/",
      "https://facebook.com/inter-linktech/",
      "https://www.instagram.com/inter_linktech/",
      "https://x.com/inter_linktech/",
    ],

    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+256-200-910373",
      contactType: "customer service",
      areaServed: "UG",
      availableLanguage: ["English"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",

    "@id": "https://inter-linktech.com/#website",

    url: "https://inter-linktech.com",

    name: "Inter-Link Tech",

    alternateName: "Inter-Link Tech Uganda",

    publisher: {
      "@id": "https://inter-linktech.com/#organization",
    },

    inLanguage: "en-UG",
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",

    "@id": "https://inter-linktech.com/#business",

    name: "Inter-Link Tech",

    url: "https://inter-linktech.com",

    image: "https://inter-linktech.com/images/og-image.jpg",

    logo: "https://inter-linktech.com/icon.png",

    description:
      "Professional technology and IT services company in Kampala, Uganda providing website design, software development, AI engineering, ERP systems, cybersecurity, SEO, mobile applications, graphic design and digital solutions.",

    telephone: "+256-200-910373",

    priceRange: "$$",

    address: {
      "@type": "PostalAddress",
      streetAddress: "Fair House (Onsitu Building), Nasser Road",
      addressLocality: "Kampala",
      addressCountry: "UG",
    },

    areaServed: [
      {
        "@type": "City",
        name: "Kampala",
      },
      {
        "@type": "Country",
        name: "Uganda",
      },
      {
        "@type": "Place",
        name: "East Africa",
      },
    ],

    serviceType: [
      "Website Design",
      "Website Development",
      "Software Development",
      "AI Engineering",
      "AI Automation",
      "Cybersecurity",
      "ERP Systems",
      "Mobile App Development",
      "Search Engine Optimization",
      "Graphic Design",
      "IT Services",
      "Digital Transformation",
    ],

    sameAs: [
      "https://www.linkedin.com/company/inter-linktech/",
      "https://facebook.com/inter-linktech/",
      "https://www.instagram.com/inter_linktech/",
      "https://x.com/inter_linktech/",
    ],
  };

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",

    name: "Inter-Link Tech Services",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Website Design & Development",
        url: "https://inter-linktech.com/services/website-design",
      },

      {
        "@type": "ListItem",
        position: 2,
        name: "Custom Software Development",
        url: "https://inter-linktech.com/services/software-development",
      },

      {
        "@type": "ListItem",
        position: 3,
        name: "AI Engineering & Automation",
        url: "https://inter-linktech.com/services/ai-engineering",
      },

      {
        "@type": "ListItem",
        position: 4,
        name: "Cybersecurity",
        url: "https://inter-linktech.com/services/cyber-security",
      },

      {
        "@type": "ListItem",
        position: 5,
        name: "ERP Systems",
        url: "https://inter-linktech.com/services/erp-systems",
      },

      {
        "@type": "ListItem",
        position: 6,
        name: "Mobile App Development",
        url: "https://inter-linktech.com/services/mobile-app-development",
      },

      {
        "@type": "ListItem",
        position: 7,
        name: "SEO Services",
        url: "https://inter-linktech.com/services/seo",
      },

      {
        "@type": "ListItem",
        position: 8,
        name: "Graphic Design",
        url: "https://inter-linktech.com/services/graphic-design",
      },

      {
        "@type": "ListItem",
        position: 9,
        name: "IT Services",
        url: "https://inter-linktech.com/services/it-services",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema),
        }}
      />
    </>
  );
}