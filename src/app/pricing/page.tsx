"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Box, ArrowRight, Info, Check, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/sections/CTASection";
import PostcodeChecker from "@/components/ui/PostcodeChecker";
import VolumetricCalculator from "@/components/ui/VolumetricCalculator";
import { useLanguage } from "@/lib/language-context";

const pricingMeta: { category: string; price: string; icon?: React.ElementType }[] = [
  // parcels (3)
  { category: "parcels", price: "£25.00" },
  { category: "parcels", price: "£1.60–£2.30/kg" },
  { category: "parcels", price: "Kg / volume" },
  // mattresses (4)
  { category: "mattresses", price: "£80.00" },
  { category: "mattresses", price: "£120.00" },
  { category: "mattresses", price: "£190.00" },
  { category: "mattresses", price: "£1.60–£2.30/kg" },
  // appliances (9)
  { category: "appliances", price: "Kg / volume" },
  { category: "appliances", price: "£1.60–£2.30/kg" },
  { category: "appliances", price: "£1.60–£2.30/kg" },
  { category: "appliances", price: "£1.60–£2.30/kg" },
  { category: "appliances", price: "£1.60–£2.30/kg" },
  { category: "appliances", price: "£1.50/inch" },
  { category: "appliances", price: "£1.60–£2.30/kg" },
  { category: "appliances", price: "£1.60–£2.30/kg" },
  { category: "appliances", price: "£1.60–£2.30/kg" },
  // furniture (5)
  { category: "furniture", price: "Kg / volume" },
  { category: "furniture", price: "Kg / volume" },
  { category: "furniture", price: "Kg / volume" },
  { category: "furniture", price: "Kg / volume" },
  { category: "furniture", price: "£1.60–£2.30/kg" },
  // car_parts (6)
  { category: "car_parts", price: "£70.00" },
  { category: "car_parts", price: "£100.00" },
  { category: "car_parts", price: "£80.00" },
  { category: "car_parts", price: "£110.00" },
  { category: "car_parts", price: "£1.60–£2.30/kg" },
  { category: "car_parts", price: "£1.60–£2.30/kg" },
  // bikes (5)
  { category: "bikes", price: "£60.00" },
  { category: "bikes", price: "£40.00" },
  { category: "bikes", price: "£30.00" },
  { category: "bikes", price: "Custom Quote" },
  { category: "bikes", price: "Custom Quote" },
];

const categoryIcons: Record<string, React.ElementType> = {
  appliances: Box,
  furniture: Box,
  mattresses: Box,
  other: Box,
};

function PricingRow({ item, note, price, category, iconOverride, delay }: { item: string; note: string; price: string; category: string; iconOverride?: React.ElementType; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const Icon = iconOverride ?? categoryIcons[category] ?? Box;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -10 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay }}
      className="flex items-center justify-between py-4 px-5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl hover:border-[#FF650020] hover:bg-[#0c0c0c] transition-all duration-200 group"
    >
      <div className="flex items-center gap-3">
        <Icon size={15} className="text-[#FF6500] opacity-60 flex-shrink-0 group-hover:opacity-100 transition-opacity" />
        <span className="text-white/70 text-sm group-hover:text-white transition-colors">{item}</span>
      </div>
      <div className="text-right flex-shrink-0 ml-4">
        <p className="text-[#FF6500] font-bold text-base">{price}</p>
        <p className="text-white/25 text-[11px]">{note}</p>
      </div>
    </motion.div>
  );
}

export default function PricingPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const categories = [
    { id: "all", label: t.pricing.all },
    { id: "parcels", label: t.pricing.parcels },
    { id: "mattresses", label: t.pricing.mattresses },
    { id: "appliances", label: t.pricing.appliances },
    { id: "furniture", label: t.pricing.furniture },
    { id: "car_parts", label: t.pricing.car_parts },
    { id: "bikes", label: t.pricing.bikes },
  ];

  const allItems = pricingMeta.map((meta, i) => ({
    ...meta,
    item: t.pricing_table.items[i].item,
    note: t.pricing_table.items[i].note,
  }));

  const filtered = activeFilter === "all"
    ? allItems
    : allItems.filter((p) => p.category === activeFilter);

  return (
    <>
      <PageHero
        badge={t.pricing.badge}
        title={t.pricing.title}
        subtitle={t.pricing.subtitle}
      />

      <section className="py-16 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Notice bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 p-4 bg-[#FF6500]/5 border border-[#FF6500]/15 rounded-2xl mb-10"
          >
            <Info size={16} className="text-[#FF6500] flex-shrink-0 mt-0.5" />
            <p className="text-white/60 text-sm leading-relaxed">
              {t.pricing.notice}{" "}
              <Link href="/contact" className="text-[#FF6500] underline underline-offset-2">
                {t.pricing.notice_link}
              </Link>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="p-5 bg-gradient-to-br from-[#FF650008] to-[#FF650003] border border-[#FF6500]/20 rounded-2xl mb-6"
          >
            <p className="text-[#FF6500] text-xs font-semibold tracking-[0.15em] uppercase mb-3">{t.pricing.postcode_title}</p>
            <PostcodeChecker />
          </motion.div>

          <VolumetricCalculator />

          {/* Volumetric formula note */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex items-start gap-3 p-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl mb-6"
          >
            <Info size={16} className="text-white/30 flex-shrink-0 mt-0.5" />
            <p className="text-white/40 text-sm leading-relaxed">
              {t.pricing.volumetric_note}
            </p>
          </motion.div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeFilter === cat.id
                    ? "bg-[#FF6500] text-black"
                    : "bg-[#111] border border-[#1e1e1e] text-white/50 hover:text-white hover:border-[#FF650020]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Price list */}
            <div className="lg:col-span-2">
              <div className="space-y-2">
                {filtered.map((item, i) => (
                  <PricingRow key={`${item.category}-${item.item}`} item={item.item} note={item.note} price={item.price} category={item.category} iconOverride={item.icon} delay={i * 0.03} />
                ))}
              </div>

              {/* Custom quote note */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-6 p-5 bg-[#0a0a0a] border border-dashed border-[#FF6500]/20 rounded-2xl text-center"
              >
                <p className="text-white/50 text-sm mb-3">
                  {t.pricing.custom_note}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[#FF6500] text-sm font-medium hover:gap-3 transition-all duration-200"
                >
                  {t.pricing.custom_cta} <ArrowRight size={14} />
                </Link>
              </motion.div>
            </div>

            {/* Sidebar — included & CTA */}
            <div ref={ref} className="space-y-6">
              {/* What's included */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="card-premium p-7"
              >
                <p className="text-[#FF6500] text-xs font-semibold tracking-[0.2em] uppercase mb-2">{t.pricing.every_booking}</p>
                <h3 className="text-white font-bold text-xl mb-5">{t.pricing.always_included}</h3>
                <div className="space-y-3.5">
                  {t.pricing.included.map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-[#FF6500]/15 border border-[#FF6500]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={9} className="text-[#FF6500]" />
                      </div>
                      <span className="text-white/55 text-xs leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Booking CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-gradient-to-br from-[#FF650010] to-[#FF650005] border border-[#FF6500]/20 rounded-2xl p-7"
              >
                <h3 className="text-white font-bold text-xl mb-3">{t.pricing.ready_to_book}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  {t.pricing.ready_desc}
                </p>
                <a
                  href="tel:+447486501327"
                  className="btn-gold flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold mb-3"
                >
                  <Phone size={14} />
                  {t.common.book_now}
                </a>
                <Link
                  href="/contact"
                  className="btn-outline-gold block text-center py-3.5 rounded-xl text-sm"
                >
                  {t.pricing.ask_question}
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
