import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";
import { companyInfo, generateBreadcrumbSchema } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${companyInfo.shortName}. Call ${companyInfo.phoneDisplay}, WhatsApp us, or fill out the contact form. 24/7 support across all UAE Emirates.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Have a question or need emergency service? Reach out to us anytime — 
              we are available 24/7 across all Emirates.
            </p>
          </div>
        </div>
      </section>
      <ContactSection fullPage />
    </>
  );
}
