"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Luggage, Sofa, Bed, Refrigerator, GraduationCap, Home, Bike, Car, Monitor, Layers, Laptop, Gauge, ArrowRight, Check, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/sections/CTASection";
import { useLanguage } from "@/lib/language-context";

const serviceDetails = [
  {
    id: "luggage",
    icon: Luggage,
    image: "https://images.unsplash.com/photo-1573376670774-4427757f7963?w=1200&q=90&auto=format&fit=crop",
    imgPosition: "object-center",
    color: "#FF6500",
    bg: "#FF650008",
    includesKey: "luggage_includes" as const,
  },
  {
    id: "furniture",
    icon: Sofa,
    image: "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?w=1200&q=90&auto=format&fit=crop",
    imgPosition: "object-center",
    color: "#7c9a84",
    bg: "#7c9a8408",
    includesKey: "furniture_includes" as const,
  },
  {
    id: "mattresses",
    icon: Bed,
    image: "https://images.unsplash.com/photo-1741559935512-3b018321e35f?w=1200&q=90&auto=format&fit=crop",
    imgPosition: "object-center",
    color: "#84749a",
    bg: "#84749a08",
    includesKey: "mattresses_includes" as const,
  },
  {
    id: "appliances",
    icon: Refrigerator,
    image: "https://images.unsplash.com/photo-1597418048367-7dd01e4404ee?w=1200&q=90&auto=format&fit=crop",
    imgPosition: "object-center",
    color: "#4a8fa8",
    bg: "#4a8fa808",
    includesKey: "appliances_includes" as const,
  },
  {
    id: "relocation",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1714647211902-bb711d643a17?w=1200&q=90&auto=format&fit=crop",
    imgPosition: "object-center",
    color: "#a87c4a",
    bg: "#a87c4a08",
    includesKey: "relocation_includes" as const,
  },
  {
    id: "family",
    icon: Home,
    image: "https://images.unsplash.com/photo-1758523670960-eb5512da12e8?w=1200&q=90&auto=format&fit=crop",
    imgPosition: "object-[center_40%]",
    color: "#8aa84a",
    bg: "#8aa84a08",
    includesKey: "family_includes" as const,
  },
];

type ServiceId = "luggage" | "furniture" | "mattresses" | "appliances" | "relocation" | "family";

function ServiceCard({ service, index }: { service: typeof serviceDetails[0]; index: number }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const id = service.id as ServiceId;
  const serviceT = t.services[id];
  const title = serviceT.title;
  const desc = serviceT.desc;
  const includes = t.services[service.includesKey] as string[];

  return (
    <motion.div
      ref={ref}
      id={service.id}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-16 border-b border-[#1a1a1a] last:border-0"
    >
      {/* Image - alternates sides */}
      <div className={`relative w-full aspect-[4/3] rounded-3xl overflow-hidden ${index % 2 !== 0 ? "lg:order-2" : ""}`}>
        <Image
          src={service.image}
          alt={title}
          fill
          className={`object-cover ${service.imgPosition}`}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
        <div
          className="absolute bottom-4 left-4 px-4 py-2 rounded-xl flex items-center gap-2"
          style={{ background: `${service.bg}`, border: `1px solid ${service.color}20` }}
        >
          <service.icon size={16} style={{ color: service.color }} />
          <span className="text-white/90 text-sm font-medium">{title}</span>
        </div>
      </div>

      {/* Content */}
      <div className={index % 2 !== 0 ? "lg:order-1" : ""}>
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: service.bg, border: `1px solid ${service.color}20` }}
        >
          <service.icon size={26} style={{ color: service.color }} />
        </div>

        <h2 className="text-3xl font-bold text-white mb-3">{title}</h2>
        <p className="text-white/50 text-base leading-relaxed mb-6">{desc}</p>

        <div className="space-y-2.5 mb-8">
          {includes.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
              >
                <Check size={11} style={{ color: service.color }} />
              </div>
              <span className="text-white/60 text-sm">{item}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <a
            href="tel:+447486501327"
            className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
          >
            <Phone size={14} /> {t.services.book_this}
          </a>
          <Link
            href="/pricing"
            className="btn-outline-gold inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm"
          >
            {t.services.view_pricing}
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        badge={t.services.badge}
        title={t.services.title}
        subtitle={t.services.subtitle}
      />

      <section className="bg-[#080808] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {serviceDetails.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* Other items section */}
      <section className="bg-[#060606] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-2">{t.services.also_title}</h2>
            <p className="text-white/40 text-sm">{t.services.also_subtitle}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {([
              { icon: Bike },
              { icon: Car },
              { icon: Monitor },
              { icon: Layers },
              { icon: Laptop },
              { icon: Gauge },
            ] as { icon: React.ElementType }[]).map((item, i) => {
              const alsoItem = t.services.also_items[i];
              return (
                <div key={i} className="card-premium p-5 text-center">
                  <item.icon size={22} className="text-[#FF6500] mx-auto mb-3" />
                  <p className="text-white text-sm font-medium mb-1">{alsoItem.label}</p>
                  <p className="text-[#FF6500] text-xs">{alsoItem.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
