import { MetadataRoute } from "next";
import { emirates, services, companyInfo } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = companyInfo.url;

  const routes = [
    "",
    "/booking",
    "/contact",
    "/gallery",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const emirateRoutes = emirates.map((e) => ({
    url: `${baseUrl}/${e.id}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/services/${s.id}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...routes, ...emirateRoutes, ...serviceRoutes];
}
