"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Truck, Clock, Star, Phone, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function HeroSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const trustBadges = [
    { icon: Shield, label: t.hero.trust_insured },
    { icon: Truck, label: t.hero.trust_delivery },
    { icon: Clock, label: t.hero.trust_routes },
    { icon: Star, label: t.hero.trust_drivers },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#060606]"
    >
      {/* ── Parallax background ── */}
      <motion.div style={{ y }} className="absolute inset-0 will-change-transform">
        <Image
          src="/gmado-banner.png"
          alt="G-MADO Transport — UK to Bulgaria"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060606] via-[#060606]/80 to-[#060606]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-[#060606]/50" />
      </motion.div>

      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_72%_55%,_#FF650008_0%,_transparent_65%)] pointer-events-none" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#FF6500]/60"
            style={{ left: `${8 + i * 16}%`, top: `${30 + i * 7}%` }}
            animate={{ y: [-16, 16, -16], opacity: [0.1, 0.45, 0.1] }}
            transition={{ duration: 3.5 + i * 0.4, repeat: Infinity, delay: i * 0.35 }}
          />
        ))}
      </div>

      {/* ── Main content ── */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 w-full"
      >
        <div className="max-w-2xl">

          {/* Route badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FF6500]/10 border border-[#FF6500]/20 mb-7"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-sm leading-none">🇬🇧</span>
              <div className="w-4 h-px bg-[#FF6500]/60" />
              <span className="text-[#FF6500] text-xs font-semibold">⇄</span>
              <div className="w-4 h-px bg-[#FF6500]/60" />
              <span className="text-sm leading-none">🇧🇬</span>
            </div>
            <span className="text-[#FF6500] text-xs font-semibold tracking-wide">{t.hero.badge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black leading-[1.03] tracking-tight text-white mb-6"
          >
            {t.hero.headline.split("\n").map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? <span className="gradient-gold">{line}</span> : line}
              </span>
            ))}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="text-white/70 text-base sm:text-lg leading-relaxed mb-10 max-w-lg"
          >
            {t.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="flex flex-col sm:flex-row gap-3 mb-12"
          >
            <a
              href="tel:+447486501327"
              className="btn-gold inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold"
            >
              <Phone size={18} />
              {t.hero.cta_book}
            </a>
            <Link
              href="/contact"
              className="btn-outline-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base"
            >
              {t.hero.cta_quote}
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="flex flex-wrap gap-2"
          >
            {trustBadges.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.07 }}
                className="flex items-center gap-2 px-3.5 py-2.5 bg-black/55 backdrop-blur-md rounded-xl border border-white/10 hover:border-[#FF6500]/35 transition-colors duration-200"
              >
                <badge.icon size={13} className="text-[#FF6500]" />
                <span className="text-white/90 text-xs font-medium">{badge.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Phone + no transport notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-7 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6"
          >
            <a
              href="tel:+447486501327"
              className="flex items-center gap-2 text-[#FF6500] text-sm font-semibold hover:text-[#FF8000] transition-colors"
            >
              <Phone size={14} />
              +44 7486 501327
            </a>
            <span className="hidden sm:block text-white/15 text-sm">|</span>
            <p className="text-white/35 text-xs">{t.hero.no_transport_notice}</p>
          </motion.div>
        </div>

        {/* ── Route card — right ── */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="hidden xl:block absolute right-10 top-1/2 -translate-y-1/2"
        >
          <div className="bg-[#080808]/85 backdrop-blur-2xl border border-[#242424] rounded-3xl p-7 w-60 shadow-2xl">
            <p className="text-white/25 text-[10px] tracking-[0.22em] uppercase mb-6">Active Route</p>

            {/* UK */}
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-[#1a1a2e] border border-[#2a2a4e] flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-black text-[#FF6500]">UK</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm leading-none">United Kingdom</p>
                <p className="text-white/35 text-[11px] mt-0.5">Collection</p>
              </div>
            </div>

            {/* Animated connector */}
            <div className="ml-[18px] my-4 flex flex-col gap-1.5">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-px h-2 rounded-full bg-[#FF6500]"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 1.4, delay: i * 0.18, repeat: Infinity }}
                />
              ))}
            </div>

            {/* Transit badge */}
            <div className="ml-1 mb-4 w-fit px-3.5 py-1.5 bg-[#FF6500]/10 border border-[#FF6500]/20 rounded-full">
              <p className="text-[#FF6500] text-[10px] font-semibold tracking-wide">3 days transit</p>
            </div>

            {/* BG */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#1a2e1a] border border-[#2a4e2a] flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-black text-[#4ec94e]">BG</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm leading-none">Bulgaria</p>
                <p className="text-white/35 text-[11px] mt-0.5">Delivery</p>
              </div>
            </div>

            {/* Bottom line */}
            <div className="mt-6 pt-5 border-t border-[#1e1e1e]">
              <div className="flex justify-between items-center">
                <span className="text-white/30 text-[10px]">Next departure</span>
                <span className="text-[#FF6500] text-[11px] font-semibold">Weekly</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/25 text-[10px] tracking-[0.22em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-px h-9 bg-gradient-to-b from-[#FF650055] to-transparent"
        />
      </motion.div>
    </section>
  );
}
