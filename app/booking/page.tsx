import type { Metadata } from "next";
import { BookingForm } from "@/components/sections/booking-form";
import { companyInfo, generateBreadcrumbSchema } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book a Service Online",
  description: `Book your technical service online in 60 seconds. Choose your Emirate, area, service type, and preferred time. Same-day availability across Dubai, Abu Dhabi, Sharjah & all Emirates.`,
  alternates: {
    canonical: "/booking",
  },
};

export default function BookingPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Book a Service", url: "/booking" },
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
              Book Your <span className="text-gradient">Service Online</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Fill out the form below and we will confirm your booking within 15 minutes. 
              Same-day service available across all 7 Emirates.
            </p>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
