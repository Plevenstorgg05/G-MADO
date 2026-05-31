"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Luggage, Sofa, Bed, Refrigerator, GraduationCap, Home, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function ServicesSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const services = [
    { icon: Luggage, title: t.services.luggage.title, desc: t.services.luggage.desc, id: "luggage", num: "01" },
    { icon: Sofa, title: t.services.furniture.title, desc: t.services.furniture.desc, id: "furniture", num: "02" },
    { icon: Bed, title: t.services.mattresses.title, desc: t.services.mattresses.desc, id: "mattresses", num: "03" },
    { icon: Refrigerator, title: t.services.appliances.title, desc: t.services.appliances.desc, id: "appliances", num: "04" },
    { icon: GraduationCap, title: t.services.relocation.title, desc: t.services.relocation.desc, id: "relocation", num: "05" },
    { icon: Home, title: t.services.family.title, desc: t.services.family.desc, id: "family", num: "06" },
  ];

  return (
    <section ref={ref} className="relative py-16 sm:py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 sm:mb-14 gap-4 sm:gap-6"
        >
          <div>
            <span className="section-label">Our Services</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{t.services.title}</h2>
            <p className="text-white/60 text-base mt-3 max-w-lg leading-relaxed">{t.services.subtitle}</p>
          </div>
          <Link
            href="/services"
            className="flex items-center gap-2 text-[#FF6500] text-sm font-medium hover:gap-3 transition-all duration-200 flex-shrink-0"
          >
            {t.common.learn_more}
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <Link
                href={`/services#${service.id}`}
                className="group block card-premium p-6 sm:p-7 h-full relative overflow-hidden cursor-pointer"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl bg-[radial-gradient(ellipse_at_top_left,_#FF650010,_transparent_60%)]" />

                {/* Top row: icon + faint number */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF6500]/10 border border-[#FF6500]/15 flex items-center justify-center group-hover:bg-[#FF6500]/18 group-hover:border-[#FF6500]/30 transition-all duration-300">
                    <service.icon size={22} className="text-[#FF6500]" />
                  </div>
                  <span className="text-white/[0.07] text-4xl font-bold leading-none select-none group-hover:text-[#FF6500]/18 transition-colors duration-300">
                    {service.num}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-white font-semibold text-lg mb-2">{service.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed mb-5">{service.desc}</p>

                {/* Arrow — visible on hover */}
                <div className="flex items-center gap-1.5 text-[#FF6500] text-xs font-medium opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200">
                  {t.common.learn_more} <ArrowRight size={12} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
