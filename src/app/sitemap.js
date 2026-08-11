const baseUrl = "https://inter-linktech.com";

export default function sitemap() {
  const currentDate = new Date();

  return [
    // ==========================================
    // HOME
    // ==========================================
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1,
    },

    // ==========================================
    // COMPANY
    // ==========================================
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${baseUrl}/portfolio`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },

    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },

    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // ==========================================
    // SERVICES HUB
    // ==========================================
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },

    // ==========================================
    // AI AUTOMATION
    // ==========================================
    {
      url: `${baseUrl}/services/ai-automation`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // API DEVELOPMENT
    // ==========================================
    {
      url: `${baseUrl}/services/api-development`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // CLOUD SOLUTIONS
    // ==========================================
    {
      url: `${baseUrl}/services/cloud-solutions`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // CYBER SECURITY
    // ==========================================
    {
      url: `${baseUrl}/services/cyber-security`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // DIGITAL MARKETING
    // ==========================================
    {
      url: `${baseUrl}/services/digital-marketing`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // E-COMMERCE
    // ==========================================
    {
      url: `${baseUrl}/services/ecommerce`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // GRAPHICS DESIGN
    // ==========================================
    {
      url: `${baseUrl}/services/graphics-design`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    // ==========================================
    // IT CONSULTING
    // ==========================================
    {
      url: `${baseUrl}/services/it-consulting`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // MANAGEMENT SYSTEMS
    // ==========================================
    {
      url: `${baseUrl}/services/management-systems`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // MOBILE APP DEVELOPMENT
    // ==========================================
    {
      url: `${baseUrl}/services/mobile-app-development`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // SEO
    // ==========================================
    {
      url: `${baseUrl}/services/seo`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    // ==========================================
    // SOFTWARE DEVELOPMENT
    // ==========================================
    {
      url: `${baseUrl}/services/software-development`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },

    // ==========================================
    // UI / UX DESIGN
    // ==========================================
    {
      url: `${baseUrl}/services/ui-ux-design`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    // ==========================================
    // WEBSITE DESIGN
    // ==========================================
    {
      url: `${baseUrl}/services/website-design`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
  ];
}

