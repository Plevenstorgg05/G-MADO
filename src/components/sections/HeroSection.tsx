"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Truck, Clock, Star, Phone } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import PostcodeChecker from "@/components/ui/PostcodeChecker";

export default function HeroSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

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
      {/* ── Full G-MADO banner as background ── */}
      <motion.div style={{ y }} className="absolute inset-0 will-change-transform">
        <Image
          src="/gmado-banner.png"
          alt="G-MADO Transport — UK to Bulgaria"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Left — keeps hero text readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060606] via-[#060606]/75 to-transparent" />
        {/* Right — subtle fade */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#060606]/20 via-transparent to-transparent" />
        {/* Bottom — gentle fade */}
        <div className="absolute bottom-0 left-0 right-0 h-[20%] bg-gradient-to-t from-[#060606] to-transparent" />
        {/* Top — gentle fade */}
        <div className="absolute top-0 left-0 right-0 h-[15%] bg-gradient-to-b from-[#060606]/60 to-transparent" />
      </motion.div>

      {/* Subtle orange glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_60%,_#FF650010_0%,_transparent_70%)]" />

      {/* ── Animated particles ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#FF6500]"
            style={{ left: `${10 + i * 14}%`, top: `${25 + i * 8}%` }}
            animate={{ y: [-20, 20, -20], opacity: [0.15, 0.5, 0.15] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </div>

      {/* ── Content ── */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-10 sm:pb-16 w-full"
      >
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6500]/10 border border-[#FF6500]/20 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF6500] animate-pulse" />
            <span className="text-[#FF6500] text-xs font-medium tracking-wide">
              {t.hero.badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-6"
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
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/90 text-base sm:text-lg leading-relaxed mb-10 max-w-xl"
          >
            {t.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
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
            </Link>
          </motion.div>

          {/* Postcode checker */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mb-10 -mt-6 max-w-xl bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-4"
          >
            <PostcodeChecker />
          </motion.div>

          {/* Phone CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.46 }}
            className="flex items-center gap-2 mb-10 -mt-4"
          >
            <Phone size={14} className="text-[#FF6500]" />
            <span className="text-white/80 text-sm">Or call us directly:</span>
            <a href="tel:+447486501327" className="text-[#FF6500] text-sm font-semibold hover:text-[#FF8000] transition-colors">
              +44 7486 501327
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-2 sm:gap-4"
          >
            {trustBadges.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-center gap-2 px-3.5 py-2 bg-black/50 backdrop-blur-sm rounded-xl border border-white/25"
              >
                <badge.icon size={14} className="text-[#FF6500]" />
                <span className="text-white text-xs font-medium">{badge.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* No humans / animals notice */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-5 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-red-600/30 border border-red-400/60 backdrop-blur-sm"
          >
            <span className="text-base leading-none">🚫🧑🐾</span>
            <span className="text-red-100 text-xs font-semibold">{t.hero.no_transport_notice}</span>
          </motion.div>
        </div>

        {/* ── Route card — right side ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2"
        >
          <div className="bg-[#080808]/80 backdrop-blur-xl border border-[#1e1e1e] rounded-3xl p-6 w-56">
            <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mb-5">Route</p>

            {/* UK */}
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-xl bg-[#1a1a2e] border border-[#2a2a4e] flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-[#FF6500]">UK</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg leading-none">🇬🇧</span>
                <p className="text-white text-sm font-semibold leading-none">United Kingdom</p>
              </div>
            </div>

            {/* Animated line */}
            <div className="ml-4 my-2 flex flex-col items-center gap-1">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-0.5 h-2 rounded-full bg-[#FF6500]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </div>

            {/* Transit badge */}
            <div className="mx-auto w-fit px-3 py-1 bg-[#FF6500]/10 border border-[#FF6500]/20 rounded-full mb-2">
              <p className="text-[#FF6500] text-[10px] font-medium text-center">3 days transit</p>
            </div>

            {/* Animated line */}
            <div className="ml-4 my-2 flex flex-col items-center gap-1">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-0.5 h-2 rounded-full bg-[#FF6500]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, delay: 0.8 + i * 0.2, repeat: Infinity }}
                />
              ))}
            </div>

            {/* Bulgaria */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#1a2e1a] border border-[#2a4e2a] flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-[#4ec94e]">BG</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg leading-none">🇧🇬</span>
                <p className="text-white text-sm font-semibold leading-none">Bulgaria</p>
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
        <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-[#FF650050] to-transparent"
        />
      </motion.div>
    </section>
  );
}
