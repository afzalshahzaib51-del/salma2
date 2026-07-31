import { MetadataRoute } from "next";
import { companyInfo } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: `${companyInfo.url}/sitemap.xml`,
  };
}
