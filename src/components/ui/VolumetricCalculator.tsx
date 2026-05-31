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
    formula: "Formula: width × height × depth in cm ÷ 6000.",
    note: "Guide only. Final quotes may vary for packing, access, fragile items, or unusually shaped goods.",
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
    formula: "Формула: ширина × височина × дълбочина в см ÷ 6000.",
    note: "Само ориентир. Крайната оферта може да се промени за опаковка, достъп, чупливост или нестандартна форма.",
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
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 text-xs pointer-events-none select-none">
          {suffix}
        </span>
      </div>
    </label>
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
    const volumeCubicMeters =
      (Math.max(width, 0) * Math.max(height, 0) * Math.max(depth, 0) * safeItems) / 1_000_000;
    const volumetricWeight =
      (Math.max(width, 0) * Math.max(height, 0) * Math.max(depth, 0) * safeItems) / 6000;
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
      className="max-w-5xl mx-auto mb-8"
    >
      <div className="relative overflow-hidden border border-[#FF6500]/20 bg-[#0b0b0b] rounded-3xl">
        {/* Top gold accent line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6500]/70 to-transparent" />

        {/* ── Form section ── */}
        <div className="p-6 sm:p-8">
          {/* Header + quick fill */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-8">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-[#FF6500] text-xs font-semibold tracking-[0.18em] uppercase mb-3">
                <Calculator size={13} />
                {c.badge}
              </p>
              <h2 className="text-white text-2xl sm:text-3xl font-bold mb-2">{c.title}</h2>
              <p className="text-white/50 text-sm leading-relaxed max-w-md">{c.description}</p>
            </div>

            {/* Quick fill presets */}
            <div className="flex-shrink-0">
              <p className="text-white/35 text-xs font-medium mb-2.5">{c.quickFill}</p>
              <div className="grid grid-cols-2 gap-2 sm:w-52">
                {c.presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className="px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-white/55 hover:text-white hover:border-[#FF6500]/40 hover:bg-[#FF6500]/5 transition-all duration-200 text-xs font-medium text-left cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Input grid — 2 rows of 3 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <NumberField
              label={c.actualWeight}
              value={weight}
              suffix="kg"
              step={0.1}
              icon={Scale}
              onChange={setWeight}
            />
            <NumberField label={c.width} value={width} suffix="cm" icon={Ruler} onChange={setWidth} />
            <NumberField label={c.height} value={height} suffix="cm" icon={Ruler} onChange={setHeight} />
            <NumberField label={c.depth} value={depth} suffix="cm" icon={Ruler} onChange={setDepth} />
            <NumberField
              label={c.items}
              value={items}
              suffix="×"
              min={1}
              icon={PackageCheck}
              onChange={(v) => setItems(Math.max(1, Math.round(v)))}
            />

            {/* Tariff select */}
            <label className="block">
              <span className="flex items-center gap-1.5 text-white/45 text-xs font-medium mb-2">
                <Truck size={12} className="text-[#FF6500]" />
                {c.tariff}
              </span>
              <select
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="input-premium w-full px-4 py-3 text-sm appearance-none cursor-pointer"
              >
                {rates.map((r) => (
                  <option key={r} value={r}>
                    GBP {r.toFixed(2)} / kg
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Section divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        {/* ── Results section ── */}
        <div className="p-6 sm:p-8 bg-[#060606]">
          <p className="text-white/30 text-[10px] font-semibold tracking-[0.22em] uppercase mb-5">
            {c.resultTitle}
          </p>

          {/* 4 metric cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
            <div className="bg-[#0e0e0e] border border-[#1c1c1c] rounded-2xl p-4 text-center">
              <p className="text-white/35 text-[11px] mb-2.5">{c.totalActual}</p>
              <p className="text-white font-bold text-xl tabular-nums leading-none">
                {result.actualWeight.toFixed(1)}
              </p>
              <p className="text-white/25 text-xs mt-1.5">kg</p>
            </div>

            <div className="bg-[#0e0e0e] border border-[#1c1c1c] rounded-2xl p-4 text-center">
              <p className="text-white/35 text-[11px] mb-2.5">{c.totalVolume}</p>
              <p className="text-white font-bold text-xl tabular-nums leading-none">
                {result.volumeCubicMeters.toFixed(3)}
              </p>
              <p className="text-white/25 text-xs mt-1.5">m³</p>
            </div>

            <div className="bg-[#0e0e0e] border border-[#1c1c1c] rounded-2xl p-4 text-center">
              <p className="text-white/35 text-[11px] mb-2.5">{c.volumetricWeight}</p>
              <p className="text-white font-bold text-xl tabular-nums leading-none">
                {result.volumetricWeight.toFixed(1)}
              </p>
              <p className="text-white/25 text-xs mt-1.5">kg</p>
            </div>

            {/* Chargeable — gold highlight */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#FF6500]/12 to-[#FF6500]/5 border border-[#FF6500]/30 rounded-2xl p-4 text-center">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6500]/50 to-transparent" />
              <p className="text-[#FF6500]/60 text-[11px] mb-2.5">{c.chargeableWeight}</p>
              <p className="text-[#FF6500] font-black text-2xl tabular-nums leading-none">
                {result.chargeableWeight.toFixed(1)}
              </p>
              <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-[#FF6500]/10 border border-[#FF6500]/20 text-[#FF6500] text-[10px] font-medium">
                {result.basis}
              </span>
            </div>
          </div>

          {/* Guide price + formula + CTA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5">
            <div>
              <p className="text-white/35 text-xs mb-1.5">{c.guidePrice}</p>
              <p className="text-white text-3xl font-bold tabular-nums">
                {currency.format(result.guidePrice)}
              </p>
              <p className="text-white/20 text-xs mt-1">{c.formula}</p>
              <p className="text-white/18 text-xs mt-2 max-w-sm leading-relaxed">{c.note}</p>
            </div>
            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold flex-shrink-0"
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
