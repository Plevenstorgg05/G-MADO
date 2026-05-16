"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/sections/CTASection";
import { useLanguage } from "@/lib/language-context";

function AccordionItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06 }}
      className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
        open ? "border-[#FF6500]/30 bg-[#0c0c0c]" : "border-[#1a1a1a] bg-[#0a0a0a] hover:border-[#FF6500]/15"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <span className={`font-medium text-base leading-snug pr-4 ${open ? "text-white" : "text-white/70"}`}>
          {question}
        </span>
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
            open
              ? "bg-[#FF6500] text-black"
              : "bg-[#1a1a1a] text-white/40"
          }`}
        >
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 pb-6">
              <div className="h-px bg-[#1e1e1e] mb-5" />
              <p className="text-white/55 text-sm leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        badge={t.faq.badge}
        title={t.faq.title}
        subtitle={t.faq.subtitle}
      />

      <section className="py-16 bg-[#080808]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-3">
            {t.faq.items.map((item, i) => (
              <AccordionItem key={i} question={item.q} answer={item.a} index={i} />
            ))}
          </div>

          {/* Still have questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-center p-10 bg-[#0a0a0a] border border-[#1a1a1a] rounded-3xl"
          >
            <h3 className="text-xl font-bold text-white mb-2">{t.faq.still_questions}</h3>
            <p className="text-white/40 text-sm mb-6">{t.faq.still_desc}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
              >
                {t.common.contact_us} <ArrowRight size={14} />
              </Link>
              <a
                href="tel:+447486501327"
                className="btn-outline-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm"
              >
                {t.faq.call_directly}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
