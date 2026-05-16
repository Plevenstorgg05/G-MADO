"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Truck, Package, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const statDefs = [
  { valueKey: "stats_bookings_value" as const, labelKey: "stats_bookings" as const, icon: Truck },
  { valueKey: "stats_routes_value" as const, labelKey: "stats_routes" as const, icon: Shield },
  { valueKey: "stats_years_value" as const, labelKey: "stats_years" as const, icon: Package },
  { valueKey: "stats_items_value" as const, labelKey: "stats_items" as const, icon: MapPin },
];

export default function TrustSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const trustItems = [
    {
      icon: Shield,
      title: t.trust.insured_title,
      desc: t.trust.insured_desc,
    },
    {
      icon: Truck,
      title: t.trust.experienced_title,
      desc: t.trust.experienced_desc,
    },
    {
      icon: MapPin,
      title: t.trust.tracked_title,
      desc: t.trust.tracked_desc,
    },
    {
      icon: Package,
      title: t.trust.care_title,
      desc: t.trust.care_desc,
    },
  ];

  const statData = statDefs.map((s) => ({
    ...s,
    value: t.about[s.valueKey],
    label: t.about[s.labelKey],
  }));

  return (
    <section ref={ref} className="relative py-24 bg-[#060606] overflow-hidden">
      {/* Top border */}
      <div className="section-divider" />

      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#FF650008_0%,_transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#FF6500] text-xs font-semibold tracking-[0.25em] uppercase mb-3">Why Choose Us</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t.trust.title}</h2>
          <p className="text-white/40 text-base max-w-xl mx-auto leading-relaxed">{t.trust.subtitle}</p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#1a1a1a] rounded-2xl overflow-hidden mb-16"
        >
          {statData.map((stat, i) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="bg-[#0a0a0a] px-4 py-6 sm:px-8 sm:py-8 flex flex-col items-center text-center group hover:bg-[#0f0f0f] transition-colors"
            >
              <stat.icon size={20} className="text-[#FF6500] mb-3 opacity-70 group-hover:opacity-100 transition-opacity" />
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-white/35 text-xs tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="card-premium p-6 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FF6500]/10 border border-[#FF6500]/15 flex items-center justify-center mb-5 group-hover:bg-[#FF6500]/15 group-hover:border-[#FF6500]/30 transition-all duration-300">
                <item.icon size={20} className="text-[#FF6500]" />
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{item.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
