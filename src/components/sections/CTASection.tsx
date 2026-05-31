"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function CTASection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-16 sm:py-24 bg-[#060606] overflow-hidden">
      <div className="section-divider" />

      {/* Ambient glows */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.04, 0.07, 0.04] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute left-1/3 top-1/2 -translate-y-1/2 w-80 h-80 bg-[#FF6500] rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.15, 1, 1.15], opacity: [0.02, 0.05, 0.02] }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute right-1/3 top-1/2 -translate-y-1/2 w-60 h-60 bg-[#FF6500] rounded-full blur-[80px] pointer-events-none"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6500]/10 border border-[#FF6500]/20 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF6500] animate-pulse" />
            <span className="text-[#FF6500] text-xs font-medium tracking-wide">{t.cta.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight tracking-tight">
            {t.cta.heading1}
            <br />
            <span className="gradient-gold">{t.cta.heading2}</span>
          </h2>

          <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            {t.cta.desc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+447486501327"
              className="btn-gold inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold w-full sm:w-auto justify-center"
            >
              <Phone size={18} />
              {t.cta.call_us}
            </a>

            <Link
              href="/contact"
              className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base w-full sm:w-auto justify-center"
            >
              {t.nav.contact}
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
