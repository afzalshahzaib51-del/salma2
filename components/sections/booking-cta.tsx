"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";

export function BookingCTA({ service }: { service: string }) {
  return (
    <section className="py-16 bg-cyan-600">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
        >
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Ready to book {service}?
            </h3>
            <p className="text-cyan-100">
              Get same-day service across the UAE. No hidden fees, no surprises.
            </p>
          </div>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-cyan-600 font-bold hover:bg-slate-100 transition-colors shadow-lg"
          >
            <Calendar className="w-5 h-5" />
            Book Now <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
