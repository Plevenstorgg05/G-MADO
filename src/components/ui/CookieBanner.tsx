"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const consent = localStorage.getItem("gmado-cookie-consent");
      if (!consent) setVisible(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const accept = () => {
    localStorage.setItem("gmado-cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("gmado-cookie-consent", "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
          className="fixed bottom-20 left-0 right-0 z-50 px-4 pb-2 lg:bottom-6 lg:left-auto lg:right-6 lg:max-w-sm lg:px-0 lg:pb-0"
        >
          <div className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-2xl p-5 shadow-2xl shadow-black/60">
            {/* Close */}
            <button
              onClick={decline}
              className="absolute top-3 right-3 p-1 text-white/30 hover:text-white/70 transition-colors"
              aria-label="Close"
            >
              <X size={14} />
            </button>

            <div className="flex items-start gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#FF6500]/10 border border-[#FF6500]/20 flex items-center justify-center flex-shrink-0">
                <Cookie size={16} className="text-[#FF6500]" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold mb-1">We use cookies</p>
                <p className="text-white/50 text-xs leading-relaxed">
                  We use cookies to improve your browsing experience. By continuing you agree to our{" "}
                  <Link href="/privacy" className="text-[#FF6500] hover:underline" onClick={accept}>
                    Privacy Policy
                  </Link>.
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={accept}
                className="flex-1 py-2.5 rounded-xl bg-[#FF6500] text-black text-xs font-bold hover:bg-[#FF8000] transition-colors active:scale-95"
              >
                Accept
              </button>
              <button
                onClick={decline}
                className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/60 text-xs font-medium hover:text-white hover:border-white/20 transition-colors active:scale-95"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
