import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://webee-phi.vercel.app";

  const routes = [
    "",
    "/services",
    "/services/wordpress",
    "/services/vibe-coding",
    "/services/custom-development",
    "/showcase",
    "/showcase/demo/restaurant",
    "/showcase/demo/ecommerce",
    "/showcase/demo/real-estate",
    "/showcase/demo/gym-fitness",
    "/showcase/demo/portfolio",
    "/showcase/demo/corporate",
    "/showcase/demo/saas",
    "/showcase/demo/education",
    "/how-we-work",
    "/about",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}