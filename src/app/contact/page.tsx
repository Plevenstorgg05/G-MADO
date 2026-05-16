"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Check, AlertCircle, Loader2, Phone, Mail, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";
import { useLanguage } from "@/lib/language-context";

export default function ContactPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error);
      }
      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setServerError(message);
    }
  };

  const contactInfo = [
    { icon: Phone, label: t.contact.phone_title, value: "+44 7486 501327", href: "tel:+447486501327" },
    { icon: Mail, label: t.contact.email_title, value: "info@gmado-transport.com", href: "mailto:info@gmado-transport.com" },
    { icon: MapPin, label: t.contact.address_title, value: t.contact.location, href: null },
    { icon: Clock, label: t.contact.hours_title, value: t.contact.hours_value, href: null },
  ];

  return (
    <>
      <PageHero
        badge={t.contact.badge}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
      />

      <section className="py-16 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <div className="space-y-4 mb-8">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-start gap-4 p-5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl">
                    <div className="w-10 h-10 rounded-xl bg-[#FF6500]/10 border border-[#FF6500]/15 flex items-center justify-center flex-shrink-0">
                      <info.icon size={16} className="text-[#FF6500]" />
                    </div>
                    <div>
                      <p className="text-white/30 text-xs mb-1">{info.label}</p>
                      {info.href ? (
                        <a href={info.href} className="text-white text-sm font-medium hover:text-[#FF6500] transition-colors">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white text-sm font-medium">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="relative h-64 bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#FF650008_0%,_transparent_60%)]" />
                <div className="text-center relative z-10">
                  <MapPin size={32} className="text-[#FF6500] mx-auto mb-3 opacity-50" />
                  <p className="text-white/30 text-sm">{t.contact.location}</p>
                  <p className="text-white/20 text-xs mt-1">{t.contact.map_subtitle}</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center h-full py-16"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#FF6500]/15 border border-[#FF6500]/30 flex items-center justify-center mb-5">
                      <Check size={26} className="text-[#FF6500]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{t.contact.message_sent}</h3>
                    <p className="text-white/50 text-sm max-w-xs">{t.contact.success}</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8 space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-white/50 text-xs font-medium mb-2 block">{t.contact.name}</label>
                        <input {...register("name")} className="input-premium w-full px-4 py-3 text-sm" placeholder={t.contact.placeholder_name} />
                        {errors.name && <p className="mt-1 text-red-400 text-xs flex items-center gap-1"><AlertCircle size={11} />{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="text-white/50 text-xs font-medium mb-2 block">{t.contact.email}</label>
                        <input {...register("email")} type="email" className="input-premium w-full px-4 py-3 text-sm" placeholder={t.contact.placeholder_email} />
                        {errors.email && <p className="mt-1 text-red-400 text-xs flex items-center gap-1"><AlertCircle size={11} />{errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="text-white/50 text-xs font-medium mb-2 block">{t.contact.phone}</label>
                      <input {...register("phone")} type="tel" className="input-premium w-full px-4 py-3 text-sm" placeholder={t.contact.placeholder_phone} />
                    </div>

                    <div>
                      <label className="text-white/50 text-xs font-medium mb-2 block">{t.contact.subject}</label>
                      <input {...register("subject")} className="input-premium w-full px-4 py-3 text-sm" placeholder={t.contact.placeholder_subject} />
                      {errors.subject && <p className="mt-1 text-red-400 text-xs flex items-center gap-1"><AlertCircle size={11} />{errors.subject.message}</p>}
                    </div>

                    <div>
                      <label className="text-white/50 text-xs font-medium mb-2 block">{t.contact.message}</label>
                      <textarea {...register("message")} rows={5} className="input-premium w-full px-4 py-3 text-sm resize-none" placeholder={t.contact.placeholder_message} />
                      {errors.message && <p className="mt-1 text-red-400 text-xs flex items-center gap-1"><AlertCircle size={11} />{errors.message.message}</p>}
                    </div>

                    {serverError && (
                      <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                        <AlertCircle size={14} /> {serverError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-gold w-full py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> {t.contact.submitting}</> : t.contact.submit}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
