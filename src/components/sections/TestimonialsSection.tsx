"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  const testimonials = t.testimonials.items;

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section ref={ref} className="relative py-16 sm:py-24 bg-[#080808] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#FF650005_0%,_transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-label">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t.testimonials.title}</h2>
          <p className="text-white/60 text-base max-w-lg mx-auto">{t.testimonials.subtitle}</p>
        </motion.div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto mb-8"
        >
          <div className="relative bg-[#0a0a0a] border border-[#1e1e1e] rounded-3xl p-7 sm:p-10 overflow-hidden">
            {/* Decorative glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-[#FF6500] opacity-[0.025] blur-[80px] rounded-full pointer-events-none" />
            {/* Top accent */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6500]/25 to-transparent" />

            {/* Quote mark */}
            <div className="w-12 h-12 rounded-2xl bg-[#FF6500]/8 border border-[#FF6500]/15 flex items-center justify-center mb-7">
              <Quote size={20} className="text-[#FF6500]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(testimonials[active].rating)].map((_, i) => (
                    <Star key={i} size={15} className="fill-[#FF6500] text-[#FF6500]" />
                  ))}
                </div>

                <p className="text-white/85 text-lg sm:text-xl leading-relaxed font-light italic mb-8">
                  &ldquo;{testimonials[active].text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FF6500] to-[#CC4E00] flex items-center justify-center flex-shrink-0">
                    <span className="text-black font-bold text-sm">
                      {testimonials[active].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-base">{testimonials[active].name}</p>
                    <p className="text-[#FF6500] text-xs font-medium">{testimonials[active].location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-xl bg-[#0f0f0f] border border-[#1e1e1e] hover:border-[#FF650030] flex items-center justify-center text-white/55 hover:text-[#FF6500] transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  className="transition-all duration-300 cursor-pointer"
                >
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === active ? "w-6 bg-[#FF6500]" : "w-1.5 bg-[#2e2e2e]"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-xl bg-[#0f0f0f] border border-[#1e1e1e] hover:border-[#FF650030] flex items-center justify-center text-white/55 hover:text-[#FF6500] transition-all duration-200 cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Mini cards row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
          {testimonials.slice(0, 3).map((item, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.08 }}
              className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                active === i
                  ? "bg-[#FF6500]/6 border-[#FF6500]/30"
                  : "bg-[#0a0a0a] border-[#1a1a1a] hover:border-[#FF6500]/20 hover:bg-[#0d0d0d]"
              }`}
            >
              <div className="flex gap-0.5 mb-2">
                {[...Array(item.rating)].map((_, j) => (
                  <Star key={j} size={10} className="fill-[#FF6500] text-[#FF6500]" />
                ))}
              </div>
              <p className="text-white/60 text-xs leading-relaxed line-clamp-2 mb-2">
                &ldquo;{item.text}&rdquo;
              </p>
              <p className="text-[#FF6500] text-xs font-medium">{item.name}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
