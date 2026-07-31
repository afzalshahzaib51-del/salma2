import type { Metadata } from "next";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { companyInfo, generateBreadcrumbSchema } from "@/lib/data";

export const metadata: Metadata = {
  title: "Project Gallery",
  description: `View our portfolio of completed technical service projects across the UAE. TV mounting, CCTV installations, AC services, painting, and more.`,
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Gallery", url: "/gallery" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Our <span className="text-gradient">Project Gallery</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Browse through our portfolio of professional installations and repairs 
              completed across all 7 Emirates.
            </p>
          </div>
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
