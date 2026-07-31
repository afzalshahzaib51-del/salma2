"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export function AreasCovered({ emirate, areas }: { emirate: { name: string }; areas: string[] }) {
  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Areas We Cover in {emirate.name}
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Select your area when booking for faster service allocation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 justify-center"
        >
          {areas.filter(a => a !== "Other (Please Specify)").map((area, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300"
            >
              <MapPin className="w-3 h-3 text-cyan-500" />
              {area}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
