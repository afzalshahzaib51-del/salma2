import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Reviews } from "@/components/sections/reviews";
import { FAQ } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact-section";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { EmiratesCoverage } from "@/components/sections/emirates-coverage";
import { generateFAQSchema, generateBreadcrumbSchema, companyInfo } from "@/lib/data";
import { faqs } from "@/lib/data";

export default function HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
  ]);
  const faqSchema = generateFAQSchema(faqs.filter((f) => f.category === "general"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <ServicesGrid />
      <WhyChooseUs />
      <GalleryPreview />
      <Reviews />
      <EmiratesCoverage />
      <FAQ />
      <ContactSection />
    </>
  );
}
