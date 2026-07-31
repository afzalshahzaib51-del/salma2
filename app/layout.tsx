import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { StickyCTA } from "@/components/sections/sticky-cta";
import { companyInfo } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(companyInfo.url),
  title: {
    default: `${companyInfo.shortName} | #1 Technical Services Company in UAE`,
    template: `%s | ${companyInfo.shortName} UAE`,
  },
  description: "Premium technical services across all 7 Emirates. TV mounting, satellite, CCTV, AC, electrical, plumbing, handyman & more. Same-day service, licensed technicians.",
  keywords: ["technical services UAE", "TV mounting Dubai", "home maintenance Abu Dhabi", "CCTV installation Sharjah", "AC repair UAE", "electrician Dubai", "plumber Abu Dhabi", "handyman UAE"],
  authors: [{ name: companyInfo.shortName }],
  creator: companyInfo.shortName,
  publisher: companyInfo.shortName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: companyInfo.url,
    siteName: `${companyInfo.shortName} Technical Services`,
    title: `${companyInfo.shortName} | #1 Technical Services in UAE`,
    description: "Professional technical services across Dubai, Abu Dhabi, Sharjah & all Emirates. Same-day service guaranteed.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${companyInfo.shortName} Technical Services UAE`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyInfo.shortName} | Technical Services UAE`,
    description: "Premium technical services across all 7 Emirates. Book now for same-day service.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <StickyCTA />
        </ThemeProvider>
      </body>
    </html>
  );
}
