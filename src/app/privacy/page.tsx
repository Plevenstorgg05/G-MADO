"use client";

import PageHero from "@/components/ui/PageHero";
import { useLanguage } from "@/lib/language-context";

export default function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        badge={t.privacy.badge}
        title={t.privacy.title}
        subtitle={t.privacy.subtitle}
      />
      <section className="py-16 bg-[#080808]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="mb-8 p-4 bg-[#FF6500]/5 border border-[#FF6500]/15 rounded-xl">
            <p className="text-white/40 text-sm">{t.privacy.last_updated}</p>
          </div>
          <div className="space-y-10">
            {t.privacy.sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-white font-semibold text-xl mb-4">{section.title}</h2>
                <p className="text-white/50 text-sm leading-relaxed">{section.content}</p>
                <div className="h-px bg-[#1a1a1a] mt-8" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
