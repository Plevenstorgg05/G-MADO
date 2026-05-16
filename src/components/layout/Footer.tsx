"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";

const FacebookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
import { useLanguage } from "@/lib/language-context";

export default function Footer() {
  const { t } = useLanguage();

  const services = [
    { label: t.services.luggage.title, href: "/services#luggage" },
    { label: t.services.furniture.title, href: "/services#furniture" },
    { label: t.services.mattresses.title, href: "/services#mattresses" },
    { label: t.services.appliances.title, href: "/services#appliances" },
    { label: t.services.relocation.title, href: "/services#relocation" },
    { label: t.services.family.title, href: "/services#family" },
  ];

  const company = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.routes, href: "/routes" },
    { label: t.nav.pricing, href: "/pricing" },
    { label: t.nav.faq, href: "/faq" },
    { label: t.nav.contact, href: "/contact" },
  ];

  const legal = [
    { label: t.footer.privacy, href: "/privacy" },
    { label: t.footer.terms, href: "/terms" },
  ];

  return (
    <footer className="relative bg-[#060606] border-t border-[#1a1a1a] overflow-hidden">
      {/* Subtle gold gradient top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF650030] to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF6500] opacity-[0.02] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 mb-5 group">
              <div>
                <span className="block text-white font-black text-xl leading-none tracking-wide">
                  G-<span className="text-[#FF6500]">MADO</span>
                </span>
                <span className="block text-white/40 text-[10px] tracking-[0.22em] uppercase leading-none mt-1 font-medium">Transport</span>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              {t.footer.tagline}
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <a href="tel:+447486501327" className="flex items-center gap-2.5 text-white/50 hover:text-[#FF6500] text-sm transition-colors group">
                <Phone size={14} className="text-[#FF6500] flex-shrink-0" />
                <span>+44 7486 501327</span>
              </a>
              <a href="mailto:info@gmado-transport.com" className="flex items-center gap-2.5 text-white/50 hover:text-[#FF6500] text-sm transition-colors">
                <Mail size={14} className="text-[#FF6500] flex-shrink-0" />
                <span>info@gmado-transport.com</span>
              </a>
              <div className="flex items-center gap-2.5 text-white/50 text-sm">
                <MapPin size={14} className="text-[#FF6500] flex-shrink-0" />
                <span>{t.footer.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/50 text-sm">
                <Clock size={14} className="text-[#FF6500] flex-shrink-0" />
                <span>{t.footer.hours}</span>
              </div>
              <a
                href="https://www.facebook.com/share/1EMCZoifF4/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/50 hover:text-[#FF6500] text-sm transition-colors"
              >
                <FacebookIcon />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-white text-xs font-semibold tracking-[0.15em] uppercase mb-5">{t.footer.services}</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-white/40 hover:text-[#FF6500] text-sm transition-colors flex items-center gap-1 group">
                    <span>{s.label}</span>
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-xs font-semibold tracking-[0.15em] uppercase mb-5">{t.footer.company}</h4>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-white/40 hover:text-[#FF6500] text-sm transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + CTA */}
          <div className="lg:col-span-3">
            <h4 className="text-white text-xs font-semibold tracking-[0.15em] uppercase mb-5">{t.footer.legal}</h4>
            <ul className="space-y-2.5 mb-8">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/40 hover:text-[#FF6500] text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA block */}
            <div className="bg-[#111] border border-[#1e1e1e] rounded-2xl p-5">
              <p className="text-white/70 text-xs leading-relaxed mb-4">
                {t.footer.ready_desc}
              </p>
              <a
                href="tel:+447486501327"
                className="btn-gold flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold"
              >
                <Phone size={13} />
                {t.common.book_now}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <div className="flex items-center gap-1">
            <span className="text-white/20 text-xs">UK ⇄ Bulgaria</span>
            <span className="mx-2 text-[#FF6500] text-xs">·</span>
            <span className="text-white/20 text-xs">{t.footer.registered}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
