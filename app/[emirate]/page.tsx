import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { emirates, services, emirateAreas, companyInfo, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/data";
import { EmirateHero } from "@/components/sections/emirate-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Reviews } from "@/components/sections/reviews";
import { FAQ } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact-section";
import { AreasCovered } from "@/components/sections/areas-covered";

export async function generateStaticParams() {
  return emirates.map((e) => ({ emirate: e.id }));
}

export async function generateMetadata({ params }: { params: { emirate: string } }): Promise<Metadata> {
  const emirate = emirates.find((e) => e.id === params.emirate);
  if (!emirate) return {};

  const title = `Technical Services in ${emirate.name} | Same-Day Service`;
  const description = `Professional TV mounting, CCTV, AC repair, electrical, plumbing & handyman services in ${emirate.name}. Licensed technicians, upfront pricing, 30-day warranty. Book now!`;

  return {
    title,
    description,
    keywords: [
      `technical services ${emirate.name}`,
      `TV mounting ${emirate.name}`,
      `electrician ${emirate.name}`,
      `plumber ${emirate.name}`,
      `AC repair ${emirate.name}`,
      `handyman ${emirate.name}`,
      `CCTV installation ${emirate.name}`,
    ],
    openGraph: {
      title: `${title} | ${companyInfo.shortName}`,
      description,
      url: `${companyInfo.url}/${emirate.id}/`,
    },
    alternates: {
      canonical: `/${emirate.id}/`,
    },
  };
}

export default function EmiratePage({ params }: { params: { emirate: string } }) {
  const emirate = emirates.find((e) => e.id === params.emirate);
  if (!emirate) return notFound();

  const areas = emirateAreas[emirate.id] || [];
  const emirateFaqs = [
    {
      question: `Do you offer same-day service in ${emirate.name}?`,
      answer: `Yes, we provide same-day technical services in ${emirate.name} for bookings made before 2 PM. Our local team ensures fast response times across all major areas and communities.`,
      category: "general",
    },
    {
      question: `Which areas in ${emirate.name} do you cover?`,
      answer: `We cover all major areas in ${emirate.name} including ${areas.slice(0, 8).join(", ")}, and more. If your area is not listed, please contact us — we likely still serve your location.`,
      category: "general",
    },
    {
      question: `How much does TV wall mount installation cost in ${emirate.name}?`,
      answer: `TV wall mount installation in ${emirate.name} starts from AED 149. Prices vary based on TV size, wall type, and bracket choice. We provide free upfront quotes before starting any work.`,
      category: "general",
    },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: emirate.name, url: `/${emirate.id}/` },
  ]);

  const faqSchema = generateFAQSchema(emirateFaqs);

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
      <EmirateHero emirate={emirate} />
      <ServicesGrid emirate={emirate.name} />
      <AreasCovered emirate={emirate} areas={areas} />
      <WhyChooseUs />
      <Reviews />
      <FAQ faqs={emirateFaqs} title={`Frequently Asked Questions — ${emirate.name}`} />
      <ContactSection />
    </>
  );
}
