"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Globe } from "lucide-react";

const FacebookIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/pricing", label: t.nav.pricing },
    { href: "/routes", label: t.nav.routes },
    { href: "/about", label: t.nav.about },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-400",
          scrolled
            ? "glass border-b border-white/[0.06] py-3 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group flex items-center gap-2.5">
            <div className="flex flex-col leading-none">
              <span className="text-white font-black text-[15px] tracking-wide leading-none">
                G-<span className="text-[#FF6500]">MADO</span>
              </span>
              <span className="text-white/40 text-[9px] tracking-[0.22em] uppercase font-medium mt-1">Transport</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 rounded-lg",
                  pathname === link.href
                    ? "text-[#FF6500]"
                    : "text-white/75 hover:text-white"
                )}
              >
                {pathname === link.href && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-white/5"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language switcher */}
            <button
              onClick={() => setLanguage(language === "en" ? "bg" : "en")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-[#FF6500]/40 transition-all duration-200 text-white/65 hover:text-[#FF6500] text-xs font-medium cursor-pointer"
            >
              <Globe size={13} />
              <span>{language === "en" ? "BG" : "EN"}</span>
            </button>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1EMCZoifF4/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1877F2]/15 border border-[#1877F2]/40 text-[#1877F2] hover:bg-[#1877F2]/25 hover:border-[#1877F2]/70 transition-all duration-200 text-xs font-semibold"
              aria-label="Facebook"
            >
              <FacebookIcon size={16} />
              <span>Facebook</span>
            </a>

            {/* Phone */}
            <a
              href="tel:+447486501327"
              className="flex items-center gap-1.5 text-[#FF6500] text-xs font-medium hover:text-[#FF8000] transition-colors"
            >
              <Phone size={13} />
              <span>+44 7486 501327</span>
            </a>

            {/* Call CTA */}
            <a
              href="tel:+447486501327"
              className="btn-gold px-5 py-2.5 rounded-xl text-[13px] font-semibold inline-flex items-center gap-1.5"
            >
              <Phone size={13} />
              {t.nav.booking}
            </a>
          </div>

          {/* Mobile: lang + menu */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setLanguage(language === "en" ? "bg" : "en")}
              className="p-2 rounded-lg text-white/50 hover:text-[#FF6500] transition-colors"
            >
              <Globe size={16} />
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg text-white/70 hover:text-white transition-colors"
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 glass flex flex-col pt-20 pb-8 px-6"
          >
            <div className="flex-1 flex flex-col gap-1 mt-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block px-4 py-4 text-lg font-medium border-b border-white/5 transition-colors",
                      pathname === link.href ? "text-[#FF6500]" : "text-white/80 hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3 mt-6">
              <a
                href="tel:+447486501327"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl border border-[#FF6500]/30 text-[#FF6500] font-medium"
              >
                <Phone size={16} />
                +44 7486 501327
              </a>
              <a
                href="https://www.facebook.com/share/1EMCZoifF4/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#1877F2]/15 border border-[#1877F2]/50 text-[#1877F2] font-semibold hover:bg-[#1877F2]/25 transition-colors"
              >
                <FacebookIcon size={20} />
                Facebook
              </a>
              <a
                href="tel:+447486501327"
                className="btn-gold flex items-center justify-center gap-2 py-4 rounded-xl text-base font-semibold"
              >
                <Phone size={16} />
                {t.nav.booking}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
