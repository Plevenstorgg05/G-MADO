"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Truck, Package, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const statDefs = [
  { valueKey: "stats_bookings_value" as const, labelKey: "stats_bookings" as const, icon: Truck },
  { valueKey: "stats_routes_value" as const, labelKey: "stats_routes" as const, icon: Shield },
  { valueKey: "stats_years_value" as const, labelKey: "stats_years" as const, icon: Package },
  { valueKey: "stats_items_value" as const, labelKey: "stats_items" as const, icon: MapPin },
];

function parseStatValue(value: string): { num: number; suffix: string } {
  const clean = value.replace(/,/g, "");
  const match = clean.match(/^(\d+)(.*)/);
  if (!match) return { num: 0, suffix: value };
  return { num: parseInt(match[1], 10), suffix: match[2] };
}

function formatNumber(n: number): string {
  return n >= 1000 ? n.toLocaleString("en-GB") : String(n);
}

function AnimatedStat({
  value,
  label,
  icon: Icon,
  delay,
  active,
}: {
  value: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  delay: number;
  active: boolean;
}) {
  const { num, suffix } = parseStatValue(value);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    const duration = 1400;
    const startTime = Date.now() + delay * 1000;
    let rafId: number;

    const tick = () => {
      const now = Date.now();
      if (now < startTime) { rafId = requestAnimationFrame(tick); return; }
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * num));
      if (progress < 1) rafId = requestAnimationFrame(tick);
      else setCount(num);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, num, delay]);

  return (
    <div className="flex flex-col items-center text-center px-4 py-7 sm:py-8 group hover:bg-[#101010] transition-colors duration-200 relative">
      <div className="w-10 h-10 rounded-2xl bg-[#FF6500]/8 border border-[#FF6500]/12 flex items-center justify-center mb-4 group-hover:bg-[#FF6500]/14 group-hover:border-[#FF6500]/22 transition-all duration-200">
        <Icon size={18} className="text-[#FF6500]" />
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-white mb-1 tabular-nums">
        {formatNumber(count)}{suffix}
      </p>
      <p className="text-white/50 text-xs tracking-wide leading-relaxed">{label}</p>
    </div>
  );
}

export default function TrustSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const trustItems = [
    { icon: Shield, title: t.trust.insured_title, desc: t.trust.insured_desc },
    { icon: Truck, title: t.trust.experienced_title, desc: t.trust.experienced_desc },
    { icon: MapPin, title: t.trust.tracked_title, desc: t.trust.tracked_desc },
    { icon: Package, title: t.trust.care_title, desc: t.trust.care_desc },
  ];

  const statData = statDefs.map((s) => ({
    ...s,
    value: t.about[s.valueKey],
    label: t.about[s.labelKey],
  }));

  return (
    <section ref={ref} className="relative py-24 bg-[#060606] overflow-hidden">
      <div className="section-divider" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#FF650008_0%,_transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t.trust.title}</h2>
          <p className="text-white/60 text-base max-w-xl mx-auto leading-relaxed">{t.trust.subtitle}</p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#1a1a1a] bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl mb-16"
        >
          {/* Subtle top gold line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6500]/30 to-transparent" />
          {statData.map((stat, i) => (
            <AnimatedStat
              key={stat.labelKey}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
              delay={0.1 + i * 0.1}
              active={inView}
            />
          ))}
        </motion.div>

        {/* Trust grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="card-premium p-6 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FF6500]/10 border border-[#FF6500]/15 flex items-center justify-center mb-5 group-hover:bg-[#FF6500]/18 group-hover:border-[#FF6500]/30 transition-all duration-250">
                <item.icon size={20} className="text-[#FF6500]" />
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{item.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
