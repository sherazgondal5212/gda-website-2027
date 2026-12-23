import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.gondaldigitalagency.com";

  const routes = [
    "",
    "/about",
    "/services",
    "/industries",
    "/portfolio",
    "/products",
    "/insights",
    "/careers",
    "/contact",
  ];

  const services = [
    "it-consulting-and-technology-architecture",
    "cloud-and-devops-engineering",
    "cybersecurity-and-compliance",
    "network-and-connectivity-engineering",
    "it-infrastructure-and-managed-services",
    "quality-engineering-and-software-testing",
    "data-engineering-and-business-intelligence",
    "ai-automation-and-ai-business-solutions",
    "advanced-ai-research-and-development",
    "software-and-web-development",
    "saas-and-product-engineering",
    "enterprise-platforms-and-systems-integration",
    "robotics-and-intelligent-systems",
    "iot-and-smart-infrastructure",
    "blockchain-and-web3-development",
    "digital-marketing",
    "seo-and-ai-search-optimization",
    "graphic-ui-ux-and-video-design",
    "e-commerce-solutions",
    "business-process-and-digital-transformation",
  ];

  const allRoutes = [
    ...routes,
    ...services.map((slug) => `/services/${slug}`),
  ];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services/") ? 0.7 : 0.8,
  }));
}
