"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Shield, Heart, Star, Zap, Users, Target } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/sections/CTASection";
import { useLanguage } from "@/lib/language-context";

const valueIcons = [Shield, Star, Heart, Zap, Users, Target];

export default function AboutPage() {
  const { t } = useLanguage();
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const inView1 = useInView(ref1, { once: true, margin: "-60px" });
  const inView2 = useInView(ref2, { once: true, margin: "-60px" });

  const stats = [
    { value: "5,000+", label: t.about.stats_bookings },
    { value: "10+", label: t.about.stats_routes },
    { value: "8", label: t.about.stats_years },
    { value: "50,000+", label: t.about.stats_items },
  ];

  return (
    <>
      <PageHero
        badge={t.about.badge}
        title={t.about.title}
        subtitle={t.about.subtitle}
      />

      {/* Story section */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              ref={ref1}
              initial={{ opacity: 0, x: -30 }}
              animate={inView1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="relative h-[480px] rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80&auto=format&fit=crop"
                  alt="Our team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent" />
                {/* Stats overlay */}
                <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-3">
                  {stats.slice(0, 2).map((s) => (
                    <div key={s.label} className="glass rounded-2xl p-4 text-center">
                      <p className="text-[#FF6500] font-bold text-2xl">{s.value}</p>
                      <p className="text-white/60 text-xs mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView1 ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="text-[#FF6500] text-xs font-semibold tracking-[0.25em] uppercase mb-4">{t.about.about_us_label}</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
                {t.about.story_heading1}<br />
                <span className="gradient-gold">{t.about.story_heading2}</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed mb-6">{t.about.story}</p>
              <p className="text-white/40 text-base leading-relaxed mb-8">
                {t.about.story2}
              </p>

              {/* Values pills */}
              <div className="flex flex-wrap gap-2">
                {t.about.values.map((v: string) => (
                  <span
                    key={v}
                    className="px-4 py-2 rounded-full bg-[#FF6500]/10 border border-[#FF6500]/20 text-[#FF6500] text-sm font-medium"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-[#060606]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden bg-[#0a0a0a] border border-[#1a1a1a] p-12 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#FF650008_0%,_transparent_60%)]" />
            <div className="relative z-10">
              <p className="text-[#FF6500] text-xs font-semibold tracking-[0.25em] uppercase mb-4">{t.about.mission_title}</p>
              <p className="text-white text-2xl sm:text-3xl font-bold max-w-3xl mx-auto leading-relaxed">
                &ldquo;{t.about.mission}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values grid */}
      <section ref={ref2} className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-14"
          >
            <p className="text-[#FF6500] text-xs font-semibold tracking-[0.25em] uppercase mb-3">{t.about.values_label}</p>
            <h2 className="text-3xl font-bold text-white">{t.about.values_title}</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.about.values_extended.map((v, i) => {
              const Icon = valueIcons[i] ?? Shield;
              return (
                <motion.div
                  key={v.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView2 ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.07 }}
                  className="card-premium p-7 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FF6500]/10 border border-[#FF6500]/15 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={22} className="text-[#FF6500]" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{v.label}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats full row */}
      <section className="py-16 bg-[#060606]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#1a1a1a] rounded-2xl overflow-hidden">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#0a0a0a] px-8 py-10 text-center hover:bg-[#0f0f0f] transition-colors">
                <p className="text-4xl font-bold text-white mb-2">{s.value}</p>
                <p className="text-[#FF6500] text-xs font-medium tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
