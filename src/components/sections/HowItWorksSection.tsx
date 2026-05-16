"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ClipboardList, PackageCheck, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function HowItWorksSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const steps = [
    {
      number: "01",
      icon: ClipboardList,
      title: t.howItWorks.step1_title,
      desc: t.howItWorks.step1_desc,
    },
    {
      number: "02",
      icon: PackageCheck,
      title: t.howItWorks.step2_title,
      desc: t.howItWorks.step2_desc,
    },
    {
      number: "03",
      icon: MapPin,
      title: t.howItWorks.step3_title,
      desc: t.howItWorks.step3_desc,
    },
  ];

  return (
    <section ref={ref} className="relative py-16 sm:py-24 bg-[#060606] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_#FF650006_0%,_transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#FF6500] text-xs font-semibold tracking-[0.25em] uppercase mb-3">Process</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t.howItWorks.title}</h2>
          <p className="text-white/40 text-base max-w-lg mx-auto leading-relaxed">{t.howItWorks.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-14 left-1/4 right-1/4 h-px">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-[#FF650030] to-transparent" />
            {/* Animated dots on line */}
            <motion.div
              className="absolute top-0 left-0 w-2 h-2 -mt-[3px] rounded-full bg-[#FF6500]"
              animate={{ left: ["0%", "100%", "0%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative text-center group"
            >
              {/* Number */}
              <div className="relative inline-flex mb-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full bg-[#111] border border-[#1e1e1e] group-hover:border-[#FF650030] transition-colors duration-300 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#FF650008_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <step.icon size={32} className="text-[#FF6500] relative z-10" />
                </div>
                <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#FF6500] flex items-center justify-center">
                  <span className="text-black text-[10px] font-bold">{step.number}</span>
                </div>
              </div>

              <h3 className="text-white font-semibold text-xl mb-3">{step.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-3 py-5 px-6 bg-white/[0.03] border border-white/[0.07] rounded-2xl"
        >
          <span className="text-white/40 text-sm">Have questions about your shipment?</span>
          <a
            href="tel:+447486501327"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF6500]/10 border border-[#FF6500]/25 text-[#FF6500] text-sm font-semibold hover:bg-[#FF6500]/20 transition-colors"
          >
            <Phone size={14} />
            +44 7486 501327
          </a>
        </motion.div>
      </div>
    </section>
  );
}
