"use client";

import Link from "next/link";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { companyInfo } from "@/lib/data";

export function StickyCTA() {
  return (
    <>
      {/* Desktop: WhatsApp + Book Now */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col gap-3">
        <a
          href={`https://wa.me/${companyInfo.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 transition-transform"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <Link
          href="/booking"
          className="w-14 h-14 rounded-full bg-cyan-600 text-white flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:scale-110 transition-transform"
          aria-label="Book Now"
        >
          <Calendar className="w-6 h-6" />
        </Link>
      </div>

      {/* Mobile: Call + WhatsApp + Book */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 shadow-2xl">
        <div className="flex items-center">
          <a
            href={`tel:${companyInfo.phone}`}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-cyan-600 text-white font-semibold text-sm"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <a
            href={`https://wa.me/${companyInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-500 text-white font-semibold text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <Link
            href="/booking"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-900 text-white font-semibold text-sm dark:bg-white dark:text-slate-900"
          >
            <Calendar className="w-4 h-4" />
            Book
          </Link>
        </div>
      </div>
    </>
  );
}
