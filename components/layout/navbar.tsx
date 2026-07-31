"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Sun, Moon, MapPin } from "lucide-react";
import { companyInfo, emirates, services } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-lg border-b border-slate-200/50 dark:border-slate-700/30"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-cyan-500/25 transition-shadow">
              A
            </div>
            <div className="hidden sm:block">
              <span className={cn("font-bold text-lg leading-tight", scrolled ? "text-slate-900 dark:text-white" : "text-white")}>
                Al Muheet Al Safi
              </span>
              <span className={cn("block text-xs", scrolled ? "text-slate-500 dark:text-slate-400" : "text-white/80")}>
                Technical Services
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-cyan-600 bg-cyan-50 dark:bg-cyan-950/30"
                    : scrolled
                    ? "text-slate-600 hover:text-cyan-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  scrolled
                    ? "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    : "text-white/90 hover:bg-white/10"
                )}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}
            <a
              href={`tel:${companyInfo.phone}`}
              className={cn(
                "hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                scrolled
                  ? "bg-cyan-600 text-white hover:bg-cyan-700 shadow-lg shadow-cyan-500/20"
                  : "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm"
              )}
            >
              <Phone className="w-4 h-4" />
              {companyInfo.phoneDisplay}
            </a>
            <Link
              href="/booking"
              className={cn(
                "hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                scrolled
                  ? "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                  : "bg-white text-slate-900 hover:bg-slate-50"
              )}
            >
              <MapPin className="w-4 h-4" />
              Book Now
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "lg:hidden p-2 rounded-lg",
                scrolled
                  ? "text-slate-600 hover:bg-slate-100 dark:text-slate-300"
                  : "text-white hover:bg-white/10"
              )}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-cyan-600 bg-cyan-50 dark:bg-cyan-950/30"
                      : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1">
                <p className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Emirates</p>
                {emirates.map((e) => (
                  <Link
                    key={e.id}
                    href={`/${e.id}/`}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {e.name}
                  </Link>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1">
                <p className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Services</p>
                {services.slice(0, 5).map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${s.id}/`}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
              <div className="pt-4 flex gap-2">
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-cyan-600 text-white font-semibold text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <Link
                  href="/booking"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-slate-900 text-white font-semibold text-sm dark:bg-white dark:text-slate-900"
                >
                  Book Online
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
