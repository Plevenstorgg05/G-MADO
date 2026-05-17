"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Loader2, Check } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

type Status = "idle" | "loading" | "found" | "error";

// Full UK postcode area → city/region fallback (used when API is unavailable)
const AREA_MAP: Record<string, string> = {
  AB: "Aberdeen", AL: "St Albans", B: "Birmingham", BA: "Bath", BB: "Blackburn",
  BD: "Bradford", BH: "Bournemouth", BL: "Bolton", BN: "Brighton", BR: "Bromley",
  BS: "Bristol", BT: "Belfast", CA: "Carlisle", CB: "Cambridge", CF: "Cardiff",
  CH: "Chester", CM: "Chelmsford", CO: "Colchester", CR: "Croydon", CT: "Canterbury",
  CV: "Coventry", CW: "Crewe", DA: "Dartford", DD: "Dundee", DE: "Derby",
  DG: "Dumfries", DH: "Durham", DL: "Darlington", DN: "Doncaster", DT: "Dorchester",
  DY: "Dudley", E: "East London", EC: "Central London", EH: "Edinburgh", EN: "Enfield",
  EX: "Exeter", FK: "Falkirk", FY: "Blackpool", G: "Glasgow", GL: "Gloucester",
  GU: "Guildford", HA: "Harrow", HD: "Huddersfield", HG: "Harrogate", HP: "Hemel Hempstead",
  HR: "Hereford", HS: "Western Isles", HU: "Hull", HX: "Halifax", IG: "Ilford",
  IP: "Ipswich", IV: "Inverness", KA: "Kilmarnock", KT: "Kingston upon Thames",
  KW: "Caithness", KY: "Kirkcaldy", L: "Liverpool", LA: "Lancaster", LD: "Llandrindod Wells",
  LE: "Leicester", LL: "Caernarfon", LN: "Lincoln", LS: "Leeds", LU: "Luton",
  M: "Manchester", ME: "Medway", MK: "Milton Keynes", ML: "Motherwell",
  N: "North London", NE: "Newcastle", NG: "Nottingham", NN: "Northampton",
  NP: "Newport", NR: "Norwich", NW: "North West London", OL: "Oldham", OX: "Oxford",
  PA: "Paisley", PE: "Peterborough", PH: "Perth", PL: "Plymouth", PO: "Portsmouth",
  PR: "Preston", RG: "Reading", RH: "Redhill", RM: "Romford", S: "Sheffield",
  SA: "Swansea", SE: "South East London", SG: "Stevenage", SK: "Stockport",
  SL: "Slough", SM: "Sutton", SN: "Swindon", SO: "Southampton", SP: "Salisbury",
  SR: "Sunderland", SS: "Southend-on-Sea", ST: "Stoke-on-Trent", SW: "South West London",
  SY: "Shrewsbury", TA: "Taunton", TD: "Galashiels", TF: "Telford", TN: "Tonbridge",
  TQ: "Torquay", TR: "Truro", TS: "Teesside", TW: "Twickenham", UB: "Uxbridge",
  W: "West London", WA: "Warrington", WC: "Central London", WD: "Watford",
  WF: "Wakefield", WN: "Wigan", WR: "Worcester", WS: "Walsall", WV: "Wolverhampton",
  YO: "York", ZE: "Shetland",
};

// Extracts the letter-only area code from a postcode (e.g. "SW1A 2AA" → "SW")
function getAreaCity(postcode: string): string {
  const area = postcode.match(/^[A-Z]+/i)?.[0].toUpperCase() ?? "";
  // Try 2-letter first, then 1-letter
  return AREA_MAP[area] ?? AREA_MAP[area[0]] ?? area;
}

// Validates any standard UK postcode format (including GIR 0AA edge case)
const UK_POSTCODE_RE = /^(GIR\s?0AA|[A-Z]{1,2}[0-9][0-9A-Z]?\s?[0-9][A-Z]{2})$/i;

export default function PostcodeChecker() {
  const { t } = useLanguage();
  const [postcode, setPostcode] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [location, setLocation] = useState<{ district: string; region: string } | null>(null);

  const check = async () => {
    const raw = postcode.trim();
    if (!raw) return;

    if (!UK_POSTCODE_RE.test(raw)) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    const cleaned = raw.toUpperCase().replace(/\s+/g, "");

    try {
      const res = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(cleaned)}`);
      const data = await res.json();
      if (data.status === 200 && data.result) {
        const r = data.result;
        setLocation({
          district: r.admin_district || r.parliamentary_constituency || r.admin_county || getAreaCity(raw),
          region: r.region || r.country || "United Kingdom",
        });
        setStatus("found");
        return;
      }
    } catch {
      // API unreachable — fall through to local fallback
    }

    // Fallback: always positive for any valid UK postcode
    setLocation({ district: getAreaCity(raw), region: "United Kingdom" });
    setStatus("found");
  };

  return (
    <div className="w-full">
      <p className="text-white/40 text-xs mb-2 flex items-center gap-1.5">
        <MapPin size={11} className="text-[#FF6500]" />
        {t.pricing.postcode_subtitle}
      </p>

      <div className="flex gap-2">
        <input
          type="text"
          value={postcode}
          onChange={e => { setPostcode(e.target.value.toUpperCase()); setStatus("idle"); }}
          onKeyDown={e => e.key === "Enter" && check()}
          placeholder={t.pricing.postcode_placeholder}
          maxLength={8}
          className="flex-1 min-w-0 bg-black/60 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#FF6500]/50 transition-colors uppercase tracking-widest"
        />
        <button
          onClick={check}
          disabled={status === "loading"}
          className="btn-gold px-5 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 flex-shrink-0 disabled:opacity-60"
        >
          {status === "loading"
            ? <Loader2 size={14} className="animate-spin" />
            : <MapPin size={14} />}
          {status === "loading" ? t.pricing.postcode_checking : t.pricing.postcode_btn}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {status === "found" && location && (
          <motion.div
            key="found"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-start gap-2.5"
          >
            <div className="w-5 h-5 rounded-full bg-[#FF6500]/20 border border-[#FF6500]/40 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check size={10} className="text-[#FF6500]" />
            </div>
            <div>
              <p className="text-white text-sm font-medium">
                {t.pricing.postcode_yes}{" "}
                <span className="text-[#FF6500]">{location.district}</span>
                {location.region && location.region !== location.district && (
                  <span className="text-white/50">, {location.region}</span>
                )}
              </p>
              <p className="text-white/35 text-xs mt-0.5">{t.pricing.postcode_yes_suffix}</p>
            </div>
          </motion.div>
        )}

        {status === "error" && (
          <motion.p
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-red-400/80 text-xs"
          >
            {t.pricing.postcode_error}
          </motion.p>
        )}

        {status === "idle" && (
          <motion.p
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-white/20 text-xs"
          >
            {t.pricing.postcode_anywhere}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
