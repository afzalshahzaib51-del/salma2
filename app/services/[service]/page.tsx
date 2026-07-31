import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services, emirates, companyInfo, generateBreadcrumbSchema, generateServiceSchema, generateFAQSchema } from "@/lib/data";
import { ServiceDetail } from "@/components/sections/service-detail";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Reviews } from "@/components/sections/reviews";
import { FAQ } from "@/components/sections/faq";
import { ContactSection } from "@/components/sections/contact-section";
import { BookingCTA } from "@/components/sections/booking-cta";

export async function generateStaticParams() {
  return services.map((s) => ({ service: s.id }));
}

export async function generateMetadata({ params }: { params: { service: string } }): Promise<Metadata> {
  const service = services.find((s) => s.id === params.service);
  if (!service) return {};

  const title = `${service.title} UAE | Professional ${service.title}`;
  const description = `${service.shortDescription} Available across Dubai, Abu Dhabi, Sharjah & all Emirates. Same-day service, licensed technicians, upfront pricing. Book online or call ${companyInfo.phoneDisplay}.`;

  return {
    title,
    description,
    keywords: [
      ...service.keywords,
      `${service.title} Dubai`,
      `${service.title} Abu Dhabi`,
      `${service.title} Sharjah`,
      `${service.title} UAE`,
    ],
    openGraph: {
      title: `${title} | ${companyInfo.shortName}`,
      description,
      url: `${companyInfo.url}/services/${service.id}/`,
    },
    alternates: {
      canonical: `/services/${service.id}/`,
    },
  };
}

export default function ServicePage({ params }: { params: { service: string } }) {
  const service = services.find((s) => s.id === params.service);
  if (!service) return notFound();

  const serviceFaqs = [
    {
      question: `How much does ${service.title.toLowerCase()} cost in the UAE?`,
      answer: `${service.title} in the UAE typically costs ${service.priceRange}. Prices may vary based on job complexity, location, and materials required. We provide free, no-obligation quotes before starting any work.`,
      category: service.id,
    },
    {
      question: `Which Emirates do you cover for ${service.title.toLowerCase()}?`,
      answer: `We provide ${service.title.toLowerCase()} across all 7 Emirates: ${emirates.map((e) => e.name).join(", ")}. Our localized teams ensure fast response times in every Emirate.`,
      category: service.id,
    },
    {
      question: `How long does ${service.title.toLowerCase()} take?`,
      answer: `Typically, ${service.title.toLowerCase()} takes ${service.duration}. However, complex jobs or larger properties may require additional time. We always provide a time estimate before starting.`,
      category: service.id,
    },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/#services" },
    { name: service.title, url: `/services/${service.id}/` },
  ]);

  const serviceSchema = generateServiceSchema(service);
  const faqSchema = generateFAQSchema(serviceFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ServiceDetail service={service} />
      <BookingCTA service={service.title} />
      <WhyChooseUs />
      <Reviews />
      <FAQ faqs={serviceFaqs} title={`${service.title} — FAQs`} />
      <ContactSection />
    </>
  );
}
