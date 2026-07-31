"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, ArrowUp } from "lucide-react";
import { companyInfo, emirates, services } from "@/lib/data";

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <div>
                <span className="font-bold text-white text-lg">Al Muheet Al Safi</span>
                <span className="block text-xs text-slate-400">Technical Services</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              UAE's leading technical services company. Professional TV mounting, CCTV, AC, electrical, 
              plumbing, and handyman services across all 7 Emirates since 2014.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://facebook.com/almuheetalsafi" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/almuheetalsafi" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com/company/almuheetalsafi" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services/${s.id}/`} className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emirates */}
          <div>
            <h3 className="text-white font-semibold mb-4">Service Areas</h3>
            <ul className="space-y-2">
              {emirates.map((e) => (
                <li key={e.id}>
                  <Link href={`/${e.id}/`} className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
                    {e.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-cyan-500 mt-0.5" />
                <a href={`tel:${companyInfo.phone}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                  {companyInfo.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-cyan-500 mt-0.5" />
                <a href={`mailto:${companyInfo.email}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyan-500 mt-0.5" />
                <span className="text-sm text-slate-400">{companyInfo.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-cyan-500 mt-0.5" />
                <span className="text-sm text-slate-400">24/7 Emergency Service</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms-conditions" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Terms & Conditions</Link>
            <Link href="/sitemap.xml" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">Sitemap</Link>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-cyan-600 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
