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
    {
      icon: Luggage,
      title: t.services.luggage.title,
      desc: t.services.luggage.desc,
      color: "#FF6500",
      bg: "#FF650010",
      border: "#FF650020",
      id: "luggage",
    },
    {
      icon: Sofa,
      title: t.services.furniture.title,
      desc: t.services.furniture.desc,
      color: "#7c9a84",
      bg: "#7c9a8410",
      border: "#7c9a8420",
      id: "furniture",
    },
    {
      icon: Bed,
      title: t.services.mattresses.title,
      desc: t.services.mattresses.desc,
      color: "#84749a",
      bg: "#84749a10",
      border: "#84749a20",
      id: "mattresses",
    },
    {
      icon: Refrigerator,
      title: t.services.appliances.title,
      desc: t.services.appliances.desc,
      color: "#4a8fa8",
      bg: "#4a8fa810",
      border: "#4a8fa820",
      id: "appliances",
    },
    {
      icon: GraduationCap,
      title: t.services.relocation.title,
      desc: t.services.relocation.desc,
      color: "#a87c4a",
      bg: "#a87c4a10",
      border: "#a87c4a20",
      id: "relocation",
    },
    {
      icon: Home,
      title: t.services.family.title,
      desc: t.services.family.desc,
      color: "#8aa84a",
      bg: "#8aa84a10",
      border: "#8aa84a20",
      id: "family",
    },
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
            <p className="text-[#FF6500] text-xs font-semibold tracking-[0.25em] uppercase mb-3">Our Services</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{t.services.title}</h2>
            <p className="text-white/40 text-base mt-3 max-w-lg leading-relaxed">{t.services.subtitle}</p>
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
                className="group block card-premium p-5 sm:p-7 h-full relative overflow-hidden"
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: `radial-gradient(ellipse at top left, ${service.color}08, transparent 60%)` }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-4 sm:mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: service.bg, border: `1px solid ${service.border}` }}
                >
                  <service.icon size={24} style={{ color: service.color }} />
                </div>

                {/* Content */}
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed mb-5">{service.desc}</p>

                {/* Arrow */}
                <div
                  className="flex items-center gap-1.5 text-xs font-medium opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300"
                  style={{ color: service.color }}
                >
                  Learn more <ArrowRight size={12} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
