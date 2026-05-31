"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calculator, Check, Package2, Phone } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const highlightPrices = ["£25.00", "£190.00", "£1.50/inch", "£60.00", "£70.00", "Kg / volume"];

export default function PricingPreview() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-24 bg-[#060606] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,_#FF650006_0%,_transparent_60%)]" />
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 sm:mb-14 gap-4 sm:gap-6"
        >
          <div>
            <span className="section-label">{t.pricing.preview_label}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{t.pricing.title}</h2>
            <p className="text-white/60 text-base mt-3 max-w-lg leading-relaxed">{t.pricing.subtitle}</p>
          </div>
          <Link
            href="/pricing"
            className="flex items-center gap-2 text-[#FF6500] text-sm font-medium hover:gap-3 transition-all duration-200 flex-shrink-0"
          >
            {t.pricing.cta}
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* ── Price list ── */}
          <div className="lg:col-span-3 space-y-2">
            {t.pricing_table.highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.07 }}
                className="flex items-center justify-between p-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl hover:border-[#FF650025] hover:bg-[#0d0d0d] transition-all duration-200 group cursor-default"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#FF6500]/8 border border-[#FF6500]/12 flex items-center justify-center flex-shrink-0 group-hover:bg-[#FF6500]/14 group-hover:border-[#FF6500]/20 transition-all duration-200">
                    <Package2 size={14} className="text-[#FF6500] opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-white/70 text-sm group-hover:text-white/90 transition-colors truncate">
                    {item.item}
                  </span>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <p className="text-[#FF6500] font-bold text-base tabular-nums">{highlightPrices[i]}</p>
                  <p className="text-white/30 text-xs">{item.note}</p>
                </div>
              </motion.div>
            ))}

            {/* Calculator note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-4 rounded-2xl border border-[#FF6500]/15 bg-gradient-to-br from-[#FF6500]/6 to-[#FF6500]/2 p-5"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FF6500]/10 border border-[#FF6500]/20 flex items-center justify-center flex-shrink-0">
                  <Calculator size={16} className="text-[#FF6500]" />
                </div>
                <div>
                  <p className="text-white/70 text-sm font-semibold mb-1">Kg / volume calculator</p>
                  <p className="text-white/40 text-xs leading-relaxed">{t.pricing.volumetric_note}</p>
                </div>
              </div>
              <p className="text-white/25 text-xs text-center pt-4 border-t border-white/5 mt-4">
                {t.pricing.preview_custom_note}
              </p>
            </motion.div>
          </div>

          {/* ── Included features card ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="card-premium p-6 sm:p-8 h-full relative overflow-hidden flex flex-col">
              {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#FF6500] opacity-[0.04] blur-[50px] rounded-full pointer-events-none" />

              <div className="relative">
                <p className="text-[#FF6500] text-xs font-semibold tracking-[0.2em] uppercase mb-1.5">
                  {t.pricing.preview_every_booking}
                </p>
                <h3 className="text-white font-bold text-2xl mb-6">{t.pricing.preview_whats_included}</h3>

                <div className="space-y-3.5 mb-8">
                  {t.pricing.preview_included.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.35 + i * 0.07 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#FF6500]/12 border border-[#FF6500]/25 flex items-center justify-center flex-shrink-0">
                        <Check size={10} className="text-[#FF6500]" />
                      </div>
                      <span className="text-white/70 text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 mt-auto">
                <a
                  href="tel:+447486501327"
                  className="btn-gold flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold"
                >
                  <Phone size={14} />
                  {t.common.book_now}
                </a>
                <Link
                  href="/pricing"
                  className="btn-outline-gold block text-center py-3.5 rounded-xl text-sm"
                >
                  {t.pricing.preview_view_full}
                </Link>
                <a
                  href="tel:+447486501327"
                  className="flex items-center justify-center gap-2 py-2 text-white/35 hover:text-[#FF6500] text-xs transition-colors"
                >
                  <Phone size={12} />
                  <span>
                    Call us: <span className="font-semibold">+44 7486 501327</span>
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
