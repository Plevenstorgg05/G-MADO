"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  badge?: string;
  title: string;
  titleGold?: string;
  subtitle?: string;
  className?: string;
}

export default function PageHero({ badge, title, titleGold, subtitle, className }: PageHeroProps) {
  return (
    <section className={cn("relative pt-36 pb-16 bg-[#060606] overflow-hidden", className)}>
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_#FF650008_0%,_transparent_60%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF650020] to-transparent" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(#FF6500 1px, transparent 1px), linear-gradient(to right, #FF6500 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {badge && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6500]/10 border border-[#FF6500]/20 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF6500]" />
              <span className="text-[#FF6500] text-xs font-medium tracking-wide">{badge}</span>
            </div>
          )}

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-5">
            {title}
            {titleGold && (
              <>
                {" "}
                <span className="gradient-gold">{titleGold}</span>
              </>
            )}
          </h1>

          {subtitle && (
            <p className="text-white/50 text-lg leading-relaxed max-w-xl">{subtitle}</p>
          )}
        </motion.div>
      </div>

      <div className="section-divider mt-16" />
    </section>
  );
}
