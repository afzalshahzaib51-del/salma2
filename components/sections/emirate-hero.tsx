"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Calendar, MapPin } from "lucide-react";
import { companyInfo } from "@/lib/data";

export function EmirateHero({ emirate }: { emirate: { id: string; name: string; nameAr: string } }) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-premium">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.2),transparent_70%)]" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-6"
          >
            <MapPin className="w-4 h-4 text-cyan-400" />
            <span>Serving all areas in {emirate.name}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
          >
            Technical Services in{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              {emirate.name}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto mb-8"
          >
            Professional TV mounting, CCTV, AC repair, electrical, plumbing & handyman services in {emirate.name}. 
            Same-day service, licensed technicians, and upfront pricing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href={`tel:${companyInfo.phone}`} className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-slate-900 font-bold flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> Call Now
            </a>
            <Link href="/booking" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-cyan-600 text-white font-bold flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5" /> Book Online
            </Link>
            <a href={`https://wa.me/${companyInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-green-500 text-white font-bold flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" /> WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
