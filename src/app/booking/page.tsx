"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, AlertCircle, Loader2, Calendar, Package, MapPin, User, Mail, Phone, FileText, Ruler } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { bookingSchema, type BookingFormData } from "@/lib/validations/booking";
import { useLanguage } from "@/lib/language-context";

function FormField({
  label,
  error,
  icon: Icon,
  children,
}: {
  label: string;
  error?: string;
  icon?: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-white/60 text-xs font-medium mb-2">
        {Icon && <Icon size={12} className="text-[#FF6500]" />}
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-red-400 text-xs">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );
}

export default function BookingPage() {
  const { t, language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const [bookingRef, setBookingRef] = useState("");
  const dimensionTip = language === "bg"
    ? "За мебели, уреди и големи пратки добавете размери в описанието: ширина x височина x дълбочина в см. Така смятаме кг + обем по-точно."
    : "For furniture, appliances, and large parcels, add dimensions in the description: width x height x depth in cm. That lets us calculate kg + volume more accurately.";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { numberOfItems: 1 },
  });

  const onSubmit = async (data: BookingFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setBookingRef(json.booking?.id?.slice(-8).toUpperCase() || "PENDING");
      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setServerError(message);
    }
  };

  const categories = [
    { value: "LUGGAGE", label: t.booking.categories.LUGGAGE },
    { value: "FURNITURE", label: t.booking.categories.FURNITURE },
    { value: "MATTRESS", label: t.booking.categories.MATTRESS },
    { value: "APPLIANCE", label: t.booking.categories.APPLIANCE },
    { value: "PARCEL", label: t.booking.categories.PARCEL },
    { value: "BICYCLE", label: t.booking.categories.BICYCLE },
    { value: "CAR_PARTS", label: t.booking.categories.CAR_PARTS },
    { value: "OTHER", label: t.booking.categories.OTHER },
  ];

  return (
    <>
      <PageHero
        badge={t.booking.badge}
        title={t.booking.title}
        subtitle={t.booking.subtitle}
      />

      <section className="py-16 bg-[#080808]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 rounded-full bg-[#FF6500]/15 border border-[#FF6500]/30 flex items-center justify-center mx-auto mb-6">
                  <Check size={32} className="text-[#FF6500]" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">{t.booking.success_title}</h2>
                <p className="text-white/50 text-base max-w-md mx-auto mb-4">{t.booking.success_desc}</p>
                {bookingRef && (
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF6500]/10 border border-[#FF6500]/20 rounded-xl mb-8">
                    <span className="text-white/50 text-sm">{t.booking.reference}</span>
                    <span className="text-[#FF6500] font-bold tracking-wide">#{bookingRef}</span>
                  </div>
                )}
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline-gold px-6 py-3 rounded-xl text-sm"
                  >
                    {t.booking.new_booking}
                  </button>
                  <Link href="/" className="btn-gold px-6 py-3 rounded-xl text-sm font-semibold">
                    {t.booking.back_home}
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Personal info */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-7">
                  <h3 className="text-white font-semibold text-base mb-5 flex items-center gap-2">
                    <User size={16} className="text-[#FF6500]" />
                    {t.booking.your_details}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField label={t.booking.fullName} error={errors.fullName?.message} icon={User}>
                      <input
                        {...register("fullName")}
                        className="input-premium w-full px-4 py-3 text-sm"
                        placeholder={t.booking.fullName}
                      />
                    </FormField>

                    <FormField label={t.booking.phone} error={errors.phone?.message} icon={Phone}>
                      <input
                        {...register("phone")}
                        type="tel"
                        className="input-premium w-full px-4 py-3 text-sm"
                        placeholder="+44 7486 501327"
                      />
                    </FormField>

                    <div className="sm:col-span-2">
                      <FormField label={t.booking.email} error={errors.email?.message} icon={Mail}>
                        <input
                          {...register("email")}
                          type="email"
                          className="input-premium w-full px-4 py-3 text-sm"
                          placeholder="john@example.com"
                        />
                      </FormField>
                    </div>
                  </div>
                </div>

                {/* Addresses */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-7">
                  <h3 className="text-white font-semibold text-base mb-5 flex items-center gap-2">
                    <MapPin size={16} className="text-[#FF6500]" />
                    {t.booking.collection_delivery}
                  </h3>
                  <div className="grid grid-cols-1 gap-5">
                    <FormField label={t.booking.pickupAddress} error={errors.pickupAddress?.message} icon={MapPin}>
                      <input
                        {...register("pickupAddress")}
                        className="input-premium w-full px-4 py-3 text-sm"
                        placeholder="123 High Street, London, SW1A 1AA"
                      />
                    </FormField>
                    <FormField label={t.booking.destinationAddress} error={errors.destinationAddress?.message} icon={MapPin}>
                      <input
                        {...register("destinationAddress")}
                        className="input-premium w-full px-4 py-3 text-sm"
                        placeholder="ул. Витоша 1, София 1000"
                      />
                    </FormField>
                  </div>
                </div>

                {/* Items */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-7">
                  <h3 className="text-white font-semibold text-base mb-5 flex items-center gap-2">
                    <Package size={16} className="text-[#FF6500]" />
                    {t.booking.item_details}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField label={t.booking.itemCategory} error={errors.itemCategory?.message}>
                      <select
                        {...register("itemCategory")}
                        className="input-premium w-full px-4 py-3 text-sm appearance-none"
                      >
                        <option value="" disabled>{t.booking.select_category}</option>
                        {categories.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </FormField>

                    <FormField label={t.booking.numberOfItems} error={errors.numberOfItems?.message}>
                      <input
                        {...register("numberOfItems", { valueAsNumber: true })}
                        type="number"
                        min={1}
                        className="input-premium w-full px-4 py-3 text-sm"
                      />
                    </FormField>

                    <div className="sm:col-span-2">
                      <FormField label={t.booking.itemDescription} error={errors.itemDescription?.message} icon={FileText}>
                        <textarea
                          {...register("itemDescription")}
                          rows={3}
                          className="input-premium w-full px-4 py-3 text-sm resize-none"
                          placeholder={t.booking.itemDescription}
                        />
                      </FormField>
                    </div>

                    <div className="sm:col-span-2 flex items-start gap-3 rounded-xl border border-[#FF6500]/15 bg-[#FF6500]/5 px-4 py-3">
                      <Ruler size={15} className="text-[#FF6500] mt-0.5 flex-shrink-0" />
                      <p className="text-white/45 text-xs leading-relaxed">{dimensionTip}</p>
                    </div>

                    <FormField label={`${t.booking.weight} (${t.booking.optional})`} error={errors.weight?.message}>
                      <input
                        {...register("weight", { valueAsNumber: true })}
                        type="number"
                        step="0.1"
                        className="input-premium w-full px-4 py-3 text-sm"
                        placeholder="kg"
                      />
                    </FormField>

                    <FormField label={t.booking.preferredDate} error={errors.preferredDate?.message} icon={Calendar}>
                      <input
                        {...register("preferredDate")}
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        className="input-premium w-full px-4 py-3 text-sm"
                      />
                    </FormField>

                    <div className="sm:col-span-2">
                      <FormField label={`${t.booking.additionalNotes} (${t.booking.optional})`} error={errors.additionalNotes?.message} icon={FileText}>
                        <textarea
                          {...register("additionalNotes")}
                          rows={3}
                          className="input-premium w-full px-4 py-3 text-sm resize-none"
                          placeholder={t.booking.additionalNotes}
                        />
                      </FormField>
                    </div>
                  </div>
                </div>

                {/* Server error */}
                {serverError && (
                  <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                    <AlertCircle size={16} />
                    {serverError}
                  </div>
                )}

                {/* Submit */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <p className="text-white/30 text-xs max-w-xs">
                    {t.booking.legal}
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-gold inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        {t.booking.submitting}
                      </>
                    ) : (
                      t.booking.submit
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
