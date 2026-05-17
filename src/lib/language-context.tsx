"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import en from "../../messages/en.json";
import bg from "../../messages/bg.json";

type Language = "en" | "bg";
type Translations = typeof en;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const translations = { en, bg } as const;

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = localStorage.getItem("gmado-lang") as Language | null;
      if (saved && (saved === "en" || saved === "bg")) {
        setLanguageState(saved);
        document.documentElement.lang = saved;
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("gmado-lang", lang);
    document.documentElement.lang = lang;
  }, []);

  const t = translations[language] as Translations;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
