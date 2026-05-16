"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const ukCities = [
  { en: "London",       bg: "Лондон" },
  { en: "Birmingham",   bg: "Бирмингам" },
  { en: "Manchester",   bg: "Манчестър" },
  { en: "Glasgow",      bg: "Глазгоу" },
  { en: "Edinburgh",    bg: "Единбург" },
  { en: "Leeds",        bg: "Лийдс" },
  { en: "Liverpool",    bg: "Ливърпул" },
  { en: "Bristol",      bg: "Бристол" },
  { en: "Sheffield",    bg: "Шефилд" },
  { en: "Newcastle",    bg: "Нюкасъл" },
  { en: "Aberdeen",     bg: "Абърдийн" },
  { en: "Cardiff",      bg: "Кардиф" },
  { en: "Swansea",      bg: "Суонзи" },
  { en: "Newport",      bg: "Нюпорт" },
  { en: "Wrexham",      bg: "Рексъм" },
];

const bgCities = [
  { en: "Sofia",         bg: "София" },
  { en: "Plovdiv",       bg: "Пловдив" },
  { en: "Varna",         bg: "Варна" },
  { en: "Burgas",        bg: "Бургас" },
  { en: "Ruse",          bg: "Русе" },
  { en: "Stara Zagora",  bg: "Стара Загора" },
  { en: "Pleven",        bg: "Плевен" },
  { en: "Veliko Tarnovo",bg: "Велико Търново" },
  { en: "Blagoevgrad",   bg: "Благоевград" },
  { en: "Dobrich",       bg: "Добрич" },
];

export default function RoutesPreview() {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-16 sm:py-24 bg-[#080808] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,_#1a1a3e20_0%,_transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 sm:mb-14 gap-4 sm:gap-6"
        >
          <div>
            <p className="text-[#FF6500] text-xs font-semibold tracking-[0.25em] uppercase mb-3">{t.routes.badge}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{t.routes.title}</h2>
            <p className="text-white/40 text-base mt-3 max-w-lg leading-relaxed">{t.routes.subtitle}</p>
          </div>
          <Link
            href="/routes"
            className="flex items-center gap-2 text-[#FF6500] text-sm font-medium hover:gap-3 transition-all duration-200 flex-shrink-0"
          >
            {t.common.learn_more}
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
          {/* UK column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-4 sm:p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-5 rounded-sm bg-gradient-to-b from-[#012169] via-[#ffffff] via-[#C8102E] to-[#012169] flex-shrink-0 overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[6px] font-bold text-white drop-shadow">UK</span>
                </div>
              </div>
              <p className="text-white text-sm font-semibold">{t.routes.uk_cities}</p>
            </div>
            <div className="space-y-2">
              {ukCities.map((city, i) => (
                <motion.div
                  key={city.en}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#111] border border-[#1a1a1a] hover:border-[#FF650020] transition-colors group"
                >
                  <MapPin size={13} className="text-[#FF6500] flex-shrink-0" />
                  <span className="text-white/70 text-sm group-hover:text-white transition-colors">
                    {language === "bg" ? city.bg : city.en}
                  </span>
                </motion.div>
              ))}
            </div>
            {/* Anywhere note */}
            <div className="mt-3 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FF6500]/10 border border-[#FF6500]/25">
              <MapPin size={12} className="text-[#FF6500] flex-shrink-0" />
              <span className="text-[#FF6500] text-xs font-medium">{t.routes.uk_anywhere_note}</span>
            </div>
          </motion.div>

          {/* Center — animated route visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 flex flex-col items-center py-4 sm:py-6 lg:py-0"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-[#FF6500]"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-4 h-px bg-[#FF6500]"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ delay: i * 0.15, duration: 1.2, repeat: Infinity }}
                  />
                ))}
                <ArrowRight size={14} className="text-[#FF6500]" />
                <ArrowRight size={14} className="text-[#FF6500] -ml-2 opacity-50" />
              </div>

              <div className="px-4 py-2.5 rounded-2xl bg-[#FF6500]/10 border border-[#FF6500]/20 text-center">
                <p className="text-[#FF6500] text-xs font-semibold">{t.routes.transit}</p>
                <p className="text-white font-bold text-lg">{t.routes.transit_days}</p>
              </div>

              <div className="flex items-center gap-2">
                <ArrowRight size={14} className="text-[#FF6500] rotate-180 opacity-50" />
                <ArrowRight size={14} className="text-[#FF6500] rotate-180 -ml-2" />
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-4 h-px bg-[#FF6500]"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ delay: 0.6 + i * 0.15, duration: 1.2, repeat: Infinity }}
                  />
                ))}
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-[#FF6500]"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bulgaria column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-4 sm:p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-5 rounded-sm flex-shrink-0 overflow-hidden">
                <div className="w-full h-1/3 bg-white" />
                <div className="w-full h-1/3 bg-[#00966E]" />
                <div className="w-full h-1/3 bg-[#D01E2A]" />
              </div>
              <p className="text-white text-sm font-semibold">{t.routes.bg_cities}</p>
            </div>
            <div className="space-y-2">
              {bgCities.map((city, i) => (
                <motion.div
                  key={city.en}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#111] border border-[#1a1a1a] hover:border-[#FF650020] transition-colors group"
                >
                  <MapPin size={13} className="text-[#FF6500] flex-shrink-0" />
                  <span className="text-white/70 text-sm group-hover:text-white transition-colors">
                    {language === "bg" ? city.bg : city.en}
                  </span>
                </motion.div>
              ))}
            </div>
            {/* Anywhere note */}
            <div className="mt-3 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FF6500]/10 border border-[#FF6500]/25">
              <MapPin size={12} className="text-[#FF6500] flex-shrink-0" />
              <span className="text-[#FF6500] text-xs font-medium">{t.routes.bg_anywhere_note}</span>
            </div>
          </motion.div>
        </div>

        {/* Contact strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 py-5 px-6 bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl"
        >
          <p className="text-white/40 text-sm text-center sm:text-left">
            {t.routes.dont_see_town} {t.routes.contact_us_msg}
          </p>
          <a
            href="tel:+447486501327"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF6500]/10 border border-[#FF6500]/25 text-[#FF6500] text-sm font-semibold hover:bg-[#FF6500]/20 transition-colors flex-shrink-0"
          >
            <Phone size={14} />
            +44 7486 501327
          </a>
        </motion.div>
      </div>
    </section>
  );
}
