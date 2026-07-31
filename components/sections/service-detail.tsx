"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Monitor, Satellite, Camera, Home, Zap, Droplets, Wrench, Paintbrush, Wind, Sofa, Check, Calendar } from "lucide-react";
import { services, companyInfo } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Monitor, Satellite, Camera, Home, Zap, Droplets, Wrench, Paintbrush, Wind, Sofa,
};

export function ServiceDetail({ service }: { service: (typeof services)[number] }) {
  const Icon = iconMap[service.icon] || Wrench;

  return (
    <section className="pt-28 pb-16 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400 text-sm font-semibold mb-4">
              <Icon className="w-4 h-4" />
              {service.title}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              {service.title} <span className="text-gradient">UAE</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
              {service.description}
            </p>

            <div className="space-y-3 mb-8">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-50 dark:bg-cyan-950/50 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-cyan-600" />
                  </div>
                  <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-cyan-600 text-white font-bold hover:bg-cyan-700 transition-colors shadow-lg shadow-cyan-500/20"
              >
                <Calendar className="w-5 h-5" />
                Book This Service
              </Link>
              <a
                href={`tel:${companyInfo.phone}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors dark:bg-white dark:text-slate-900"
              >
                Call {companyInfo.phoneDisplay}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 rounded-xl p-4 shadow-xl border border-slate-200 dark:border-slate-800">
              <div className="text-2xl font-bold text-cyan-600">{service.priceRange}</div>
              <div className="text-sm text-slate-500">Starting price</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
