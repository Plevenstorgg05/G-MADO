"use client";

import { useMemo, useState, type ElementType } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, PackageCheck, Ruler, Scale, Truck } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

type Preset = {
  label: string;
  weight: number;
  width: number;
  height: number;
  depth: number;
  items: number;
};

type Copy = {
  badge: string;
  title: string;
  description: string;
  actualWeight: string;
  width: string;
  height: string;
  depth: string;
  items: string;
  tariff: string;
  quickFill: string;
  resultTitle: string;
  totalActual: string;
  totalVolume: string;
  volumetricWeight: string;
  chargeableWeight: string;
  guidePrice: string;
  basisWeight: string;
  basisVolume: string;
  formula: string;
  note: string;
  cta: string;
  presets: Preset[];
};

const copy: Record<"en" | "bg", Copy> = {
  en: {
    badge: "Kg + volume",
    title: "Volumetric pricing calculator",
    description:
      "Enter the actual kg and dimensions. We compare real weight with volumetric weight and charge the greater number.",
    actualWeight: "Actual weight / item",
    width: "Width",
    height: "Height",
    depth: "Depth",
    items: "Items",
    tariff: "Per-kg tariff",
    quickFill: "Quick fill",
    resultTitle: "Chargeable result",
    totalActual: "Actual weight",
    totalVolume: "Total volume",
    volumetricWeight: "Volumetric weight",
    chargeableWeight: "Chargeable kg",
    guidePrice: "Guide estimate",
    basisWeight: "Based on actual kg",
    basisVolume: "Based on volume",
    formula: "Formula: width x height x depth in cm, divided by 6000.",
    note: "This is a guide only. Final quotes can change for packing, access, fragile items, or unusually shaped goods.",
    cta: "Send details for a quote",
    presets: [
      { label: "Large parcel", weight: 8, width: 60, height: 45, depth: 45, items: 1 },
      { label: "Fridge/freezer", weight: 55, width: 60, height: 170, depth: 65, items: 1 },
      { label: "Armchair", weight: 28, width: 95, height: 90, depth: 90, items: 1 },
      { label: "Dining chairs", weight: 6, width: 45, height: 95, depth: 50, items: 4 },
    ],
  },
  bg: {
    badge: "Кг + обем",
    title: "Калкулатор за обемно тегло",
    description:
      "Въведете реалните килограми и размерите. Сравняваме реалното тегло с обемното и таксуваме по-голямата стойност.",
    actualWeight: "Реално тегло / артикул",
    width: "Ширина",
    height: "Височина",
    depth: "Дълбочина",
    items: "Брой",
    tariff: "Тарифа на кг",
    quickFill: "Бързо попълване",
    resultTitle: "Таксуемо тегло",
    totalActual: "Реално тегло",
    totalVolume: "Общ обем",
    volumetricWeight: "Обемно тегло",
    chargeableWeight: "Таксуеми кг",
    guidePrice: "Ориентировъчна цена",
    basisWeight: "На база реални кг",
    basisVolume: "На база обем",
    formula: "Формула: ширина x височина x дълбочина в см, делено на 6000.",
    note: "Това е ориентир. Крайната оферта може да се промени според опаковка, достъп, чупливост или нестандартна форма.",
    cta: "Изпратете данни за оферта",
    presets: [
      { label: "Голяма пратка", weight: 8, width: 60, height: 45, depth: 45, items: 1 },
      { label: "Хладилник/фризер", weight: 55, width: 60, height: 170, depth: 65, items: 1 },
      { label: "Кресло", weight: 28, width: 95, height: 90, depth: 90, items: 1 },
      { label: "Трапезни столове", weight: 6, width: 45, height: 95, depth: 50, items: 4 },
    ],
  },
};

const rates = [1.6, 1.9, 2.3];

function NumberField({
  label,
  value,
  suffix,
  min = 0,
  step = 1,
  icon: Icon,
  onChange,
}: {
  label: string;
  value: number;
  suffix: string;
  min?: number;
  step?: number;
  icon: ElementType;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-center gap-1.5 text-white/45 text-xs font-medium mb-2">
        <Icon size={12} className="text-[#FF6500]" />
        {label}
      </span>
      <div className="relative">
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value) || 0)}
          className="input-premium w-full px-4 py-3 pr-12 text-sm"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 text-xs">
          {suffix}
        </span>
      </div>
    </label>
  );
}

function ResultMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
      <p className="text-white/35 text-xs mb-1">{label}</p>
      <p className="text-white font-semibold text-base">{value}</p>
    </div>
  );
}

export default function VolumetricCalculator() {
  const { language } = useLanguage();
  const c = copy[language];
  const [weight, setWeight] = useState(20);
  const [width, setWidth] = useState(80);
  const [height, setHeight] = useState(60);
  const [depth, setDepth] = useState(60);
  const [items, setItems] = useState(1);
  const [rate, setRate] = useState(1.9);

  const result = useMemo(() => {
    const safeItems = Math.max(items, 1);
    const actualWeight = Math.max(weight, 0) * safeItems;
    const volumeCubicMeters = (Math.max(width, 0) * Math.max(height, 0) * Math.max(depth, 0) * safeItems) / 1000000;
    const volumetricWeight = (Math.max(width, 0) * Math.max(height, 0) * Math.max(depth, 0) * safeItems) / 6000;
    const chargeableWeight = Math.max(actualWeight, volumetricWeight);
    const guidePrice = chargeableWeight * rate;

    return {
      actualWeight,
      volumeCubicMeters,
      volumetricWeight,
      chargeableWeight,
      guidePrice,
      basis: volumetricWeight > actualWeight ? c.basisVolume : c.basisWeight,
    };
  }, [c.basisVolume, c.basisWeight, depth, height, items, rate, weight, width]);

  const applyPreset = (preset: Preset) => {
    setWeight(preset.weight);
    setWidth(preset.width);
    setHeight(preset.height);
    setDepth(preset.depth);
    setItems(preset.items);
  };

  const currency = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 2,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12 }}
      className="relative overflow-hidden border border-[#FF6500]/20 bg-[#0b0b0b] rounded-2xl mb-8"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6500]/70 to-transparent" />
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <p className="inline-flex items-center gap-2 text-[#FF6500] text-xs font-semibold tracking-[0.18em] uppercase mb-3">
                <Calculator size={13} />
                {c.badge}
              </p>
              <h2 className="text-white text-2xl font-bold mb-2">{c.title}</h2>
              <p className="text-white/50 text-sm leading-relaxed max-w-2xl">{c.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-5">
            <NumberField label={c.actualWeight} value={weight} suffix="kg" step={0.1} icon={Scale} onChange={setWeight} />
            <NumberField label={c.width} value={width} suffix="cm" icon={Ruler} onChange={setWidth} />
            <NumberField label={c.height} value={height} suffix="cm" icon={Ruler} onChange={setHeight} />
            <NumberField label={c.depth} value={depth} suffix="cm" icon={Ruler} onChange={setDepth} />
            <NumberField label={c.items} value={items} suffix="x" min={1} icon={PackageCheck} onChange={(value) => setItems(Math.max(1, Math.round(value)))} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 items-end">
            <div>
              <p className="text-white/35 text-xs mb-2">{c.quickFill}</p>
              <div className="flex flex-wrap gap-2">
                {c.presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className="px-3.5 py-2 rounded-lg border border-white/10 bg-white/[0.03] text-white/55 hover:text-white hover:border-[#FF6500]/40 transition-colors text-xs"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block min-w-44">
              <span className="flex items-center gap-1.5 text-white/45 text-xs font-medium mb-2">
                <Truck size={12} className="text-[#FF6500]" />
                {c.tariff}
              </span>
              <select
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
                className="input-premium w-full px-4 py-3 text-sm appearance-none"
              >
                {rates.map((option) => (
                  <option key={option} value={option}>
                    GBP {option.toFixed(2)} / kg
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="border-t lg:border-t-0 lg:border-l border-white/10 bg-[#060606] p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <p className="text-white/35 text-xs font-medium mb-2">{c.resultTitle}</p>
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <p className="text-[#FF6500] text-4xl font-black leading-none">
                  {result.chargeableWeight.toFixed(1)}
                </p>
                <p className="text-white/35 text-xs mt-1">{c.chargeableWeight}</p>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-[#FF6500]/10 border border-[#FF6500]/20 text-[#FF6500] text-xs font-medium">
                {result.basis}
              </span>
            </div>

            <div className="space-y-3">
              <ResultMetric label={c.totalActual} value={`${result.actualWeight.toFixed(1)} kg`} />
              <ResultMetric label={c.totalVolume} value={`${result.volumeCubicMeters.toFixed(3)} m3`} />
              <ResultMetric label={c.volumetricWeight} value={`${result.volumetricWeight.toFixed(1)} kg`} />
              <ResultMetric label={c.guidePrice} value={currency.format(result.guidePrice)} />
            </div>
          </div>

          <div>
            <p className="text-white/30 text-xs leading-relaxed mb-2">{c.formula}</p>
            <p className="text-white/25 text-[11px] leading-relaxed mb-4">{c.note}</p>
            <Link
              href="/contact"
              className="btn-gold inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
            >
              {c.cta}
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
