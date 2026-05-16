"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { MapPin, Clock, ArrowRight, Truck, Calendar } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/sections/CTASection";
import { useLanguage } from "@/lib/language-context";

// ── England ────────────────────────────────────────────────────────────────
const englandCities = [
  { name: "London",           freq: "2× weekly", desc: "Main hub — all London postcodes. Highest frequency departures.", region: "Greater London" },
  { name: "Birmingham",       freq: "Weekly",    desc: "West Midlands coverage — Birmingham, Wolverhampton, Coventry.", region: "West Midlands" },
  { name: "Manchester",       freq: "Weekly",    desc: "Greater Manchester — Salford, Oldham, Stockport and surrounding towns.", region: "North West" },
  { name: "Liverpool",        freq: "Weekly",    desc: "Merseyside coverage — Liverpool, Birkenhead, and nearby areas.", region: "North West" },
  { name: "Leeds",            freq: "Weekly",    desc: "West Yorkshire — Leeds, Bradford, Wakefield collections.", region: "Yorkshire" },
  { name: "Sheffield",        freq: "Weekly",    desc: "South Yorkshire — Sheffield, Rotherham, Barnsley and surroundings.", region: "Yorkshire" },
  { name: "Bristol",          freq: "Weekly",    desc: "South West — Bristol, Bath, Weston-super-Mare coverage.", region: "South West" },
  { name: "Newcastle",        freq: "Weekly",    desc: "North East — Newcastle, Sunderland, Gateshead and Tyne & Wear.", region: "North East" },
  { name: "Nottingham",       freq: "Weekly",    desc: "East Midlands — Nottingham, Derby, and surrounding areas.", region: "East Midlands" },
  { name: "Leicester",        freq: "Weekly",    desc: "East Midlands — Leicester, Loughborough, and Northamptonshire.", region: "East Midlands" },
  { name: "Southampton",      freq: "Weekly",    desc: "South England — Southampton, Portsmouth, and Hampshire coverage.", region: "South England" },
  { name: "Brighton",         freq: "Weekly",    desc: "South East — Brighton, Hove, Worthing, and East Sussex.", region: "South East" },
  { name: "Oxford",           freq: "Weekly",    desc: "Thames Valley — Oxford, Reading, and surrounding counties.", region: "South East" },
  { name: "Cambridge",        freq: "Weekly",    desc: "East England — Cambridge, Ely, and Cambridgeshire region.", region: "East England" },
  { name: "Norwich",          freq: "Weekly",    desc: "East Anglia — Norwich, Ipswich, and Norfolk coverage.", region: "East England" },
  { name: "Plymouth",         freq: "Weekly",    desc: "Devon & Cornwall — Plymouth, Exeter, and South West peninsula.", region: "South West" },
  { name: "Coventry",         freq: "Weekly",    desc: "West Midlands — Coventry, Kenilworth, and Rugby areas.", region: "West Midlands" },
  { name: "Hull",             freq: "Weekly",    desc: "East Yorkshire — Kingston upon Hull and surrounding areas.", region: "Yorkshire" },
  { name: "Stoke-on-Trent",  freq: "Weekly",    desc: "Staffordshire — Stoke, Stafford, and Potteries region.", region: "West Midlands" },
  { name: "Milton Keynes",    freq: "Weekly",    desc: "South East Midlands — Milton Keynes, Luton, and Bedfordshire.", region: "East England" },
  { name: "Derby",            freq: "Weekly",    desc: "East Midlands — Derby, Burton upon Trent, and surrounding areas.", region: "East Midlands" },
  { name: "Wolverhampton",    freq: "Weekly",    desc: "Black Country — Wolverhampton, Walsall, and Dudley coverage.", region: "West Midlands" },
  { name: "Sunderland",       freq: "Weekly",    desc: "North East — Sunderland, Durham, and County Durham region.", region: "North East" },
  { name: "Middlesbrough",    freq: "Weekly",    desc: "Teesside — Middlesbrough, Stockton-on-Tees, and Cleveland.", region: "North East" },
  { name: "Exeter",           freq: "Weekly",    desc: "Devon — Exeter, Torquay, and Devon county coverage.", region: "South West" },
  { name: "Portsmouth",       freq: "Weekly",    desc: "Hampshire — Portsmouth, Fareham, and Isle of Wight area.", region: "South England" },
  { name: "Luton",            freq: "Weekly",    desc: "Bedfordshire — Luton, Dunstable, and surrounding areas.", region: "East England" },
  { name: "Peterborough",     freq: "Weekly",    desc: "East England — Peterborough, Stamford, and Fenland areas.", region: "East England" },
];

// ── Wales ──────────────────────────────────────────────────────────────────
const walesCities = [
  { name: "Cardiff",       freq: "Weekly", desc: "Welsh capital — all Cardiff postcodes and Vale of Glamorgan.", region: "South Wales" },
  { name: "Swansea",       freq: "Weekly", desc: "West Wales — Swansea, Neath, Port Talbot and surrounding areas.", region: "South Wales" },
  { name: "Newport",       freq: "Weekly", desc: "South East Wales — Newport, Cwmbran, and Monmouthshire.", region: "South East Wales" },
  { name: "Wrexham",       freq: "Weekly", desc: "North Wales — Wrexham, Rhyl, and North Wales coverage.", region: "North Wales" },
  { name: "Bridgend",      freq: "Weekly", desc: "South Wales — Bridgend, Maesteg, and surrounding valleys.", region: "South Wales" },
  { name: "Merthyr Tydfil",freq: "Weekly", desc: "South Wales Valleys — Merthyr, Pontypridd, and Rhondda.", region: "South Wales" },
  { name: "Bangor",        freq: "Weekly", desc: "North West Wales — Bangor, Caernarfon, and Snowdonia area.", region: "North Wales" },
  { name: "Aberystwyth",   freq: "Weekly", desc: "Mid Wales — Aberystwyth, Cardigan, and Ceredigion coast.", region: "Mid Wales" },
  { name: "Llandudno",     freq: "Weekly", desc: "North Wales coast — Llandudno, Colwyn Bay, and Conwy.", region: "North Wales" },
  { name: "Barry",         freq: "Weekly", desc: "Vale of Glamorgan — Barry, Penarth, and surrounding areas.", region: "South Wales" },
];

// ── Scotland ───────────────────────────────────────────────────────────────
const scotlandCities = [
  { name: "Glasgow",      freq: "Weekly", desc: "Scotland's largest city — all Glasgow postcodes and Greater Glasgow.", region: "Central Scotland" },
  { name: "Edinburgh",    freq: "Weekly", desc: "Scottish capital — Edinburgh, Leith, and the Lothians region.", region: "Central Scotland" },
  { name: "Aberdeen",     freq: "Weekly", desc: "North East Scotland — Aberdeen, Stonehaven, and Aberdeenshire.", region: "North East Scotland" },
  { name: "Dundee",       freq: "Weekly", desc: "Tayside — Dundee, Perth, and surrounding Angus region.", region: "East Scotland" },
  { name: "Inverness",    freq: "Weekly", desc: "Highlands — Inverness, Nairn, and the wider Highlands region.", region: "Highlands" },
  { name: "Stirling",     freq: "Weekly", desc: "Central Scotland — Stirling, Falkirk, and Forth Valley area.", region: "Central Scotland" },
  { name: "Perth",        freq: "Weekly", desc: "Perthshire — Perth, Kinross, and surrounding countryside.", region: "East Scotland" },
  { name: "Motherwell",   freq: "Weekly", desc: "North Lanarkshire — Motherwell, Hamilton, and East Kilbride.", region: "Central Scotland" },
  { name: "Paisley",      freq: "Weekly", desc: "Renfrewshire — Paisley, Johnstone, and Renfrewshire coverage.", region: "West Scotland" },
  { name: "Livingston",   freq: "Weekly", desc: "West Lothian — Livingston, Bathgate, and surrounding areas.", region: "Central Scotland" },
  { name: "Kirkcaldy",    freq: "Weekly", desc: "Fife — Kirkcaldy, Dunfermline, and the Kingdom of Fife.", region: "East Scotland" },
  { name: "Ayr",          freq: "Weekly", desc: "South Ayrshire — Ayr, Kilmarnock, and Ayrshire coast.", region: "West Scotland" },
];

// ── Bulgaria ───────────────────────────────────────────────────────────────
const bgCities = [
  { name: "София (Sofia)",           desc: "Capital city — main delivery hub. All districts and suburbs." },
  { name: "Пловдив (Plovdiv)",        desc: "Bulgaria's second city. Full Plovdiv region coverage." },
  { name: "Варна (Varna)",            desc: "Black Sea coast — Varna, Golden Sands, Albena, Byala." },
  { name: "Бургас (Burgas)",          desc: "South coast — Burgas, Sunny Beach, Sozopol, Nesebar." },
  { name: "Русе (Ruse)",              desc: "North Bulgaria — Ruse, Svishtov, and the Danube region." },
  { name: "Стара Загора (Stara Zagora)", desc: "Central Bulgaria — Stara Zagora and surrounding municipalities." },
  { name: "Плевен (Pleven)",          desc: "North Central — Pleven, Lovech, and Danube plain coverage." },
  { name: "Велико Търново (Veliko Tarnovo)", desc: "Historic capital — Veliko Tarnovo, Gorna Oryahovitsa." },
  { name: "Сливен (Sliven)",          desc: "East Balkans — Sliven, Kotel, and surrounding area." },
  { name: "Добрич (Dobrich)",         desc: "North East — Dobrich, Balchik, and Dobrudzha region." },
  { name: "Шумен (Shumen)",           desc: "North East Bulgaria — Shumen, Kaspichan, and surroundings." },
  { name: "Хасково (Haskovo)",        desc: "South Bulgaria — Haskovo, Harmanli, and Thrace region." },
  { name: "Ямбол (Yambol)",           desc: "South East Bulgaria — Yambol, Elhovo, and surrounding areas." },
  { name: "Перник (Pernik)",          desc: "West Bulgaria — Pernik, Radomir, close to Sofia." },
  { name: "Благоевград (Blagoevgrad)", desc: "South West — Blagoevgrad, Sandanski, Petrich, and Pirin region." },
  { name: "Пазарджик (Pazardzhik)",   desc: "Thrace region — Pazardzhik, Velingrad, and surrounding towns." },
  { name: "Видин (Vidin)",            desc: "North West Bulgaria — Vidin, Belogradchik, and Danube border." },
  { name: "Монтана (Montana)",        desc: "North West — Montana, Vratsa, and the Balkan foothills." },
  { name: "Ловеч (Lovech)",           desc: "Central North — Lovech, Troyan, and Oreshak area." },
  { name: "Габрово (Gabrovo)",        desc: "Central Bulgaria — Gabrovo, Dryanovo, and Balkan range towns." },
  { name: "Търговище (Targovishte)",  desc: "North East Bulgaria — Targovishte, Omurtag, and surroundings." },
  { name: "Разград (Razgrad)",        desc: "North East — Razgrad, Isperih, and surrounding municipalities." },
  { name: "Силистра (Silistra)",      desc: "North East corner — Silistra, Dulovo, and Danube delta region." },
  { name: "Кърджали (Kardzhali)",     desc: "South — Kardzhali, Momchilgrad, and Rhodope mountain region." },
  { name: "Кюстендил (Kyustendil)",   desc: "South West — Kyustendil, Dupnitsa, and Rila foothills." },
  { name: "Враца (Vratsa)",           desc: "North West — Vratsa, Mezdra, and Balkan foothills region." },
  { name: "Казанлък (Kazanlak)",      desc: "Valley of Roses — Kazanlak, Shipka, and Stara Zagora region." },
  { name: "Сандански (Sandanski)",    desc: "South West corner — Sandanski, Melnik, near Greek border." },
  { name: "Петрич (Petrich)",         desc: "South West — Petrich, Kulata, near Greek and Macedonian borders." },
  { name: "Дупница (Dupnitsa)",       desc: "South West — Dupnitsa, Samokov, and Rila mountain area." },
  { name: "Самоков (Samokov)",        desc: "Rila region — Samokov, Borovets ski resort, and surroundings." },
  { name: "Троян (Troyan)",           desc: "Central Balkans — Troyan, Apriltsi, and Balkan mountain towns." },
  { name: "Нова Загора (Nova Zagora)", desc: "Thrace — Nova Zagora, Radnevo, and agricultural Thrace plain." },
];

// ── Sample routes (key combinations) ──────────────────────────────────────
const routes = [
  // London routes
  { from: "London",        to: "София",     transit: "3–4 дни", freq: "2× weekly" },
  { from: "London",        to: "Пловдив",   transit: "3–4 дни", freq: "2× weekly" },
  { from: "London",        to: "Варна",     transit: "3 дни", freq: "Weekly" },
  { from: "London",        to: "Бургас",    transit: "3 дни", freq: "Weekly" },
  { from: "London",        to: "Велико Търново", transit: "3 дни", freq: "Weekly" },
  { from: "London",        to: "Русе",      transit: "3–4 дни", freq: "Weekly" },
  // Birmingham
  { from: "Birmingham",    to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Birmingham",    to: "Пловдив",   transit: "3 дни", freq: "Weekly" },
  { from: "Birmingham",    to: "Варна",     transit: "3 дни", freq: "Weekly" },
  // Manchester & Liverpool
  { from: "Manchester",    to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Manchester",    to: "Варна",     transit: "3 дни", freq: "Weekly" },
  { from: "Liverpool",     to: "София",     transit: "3 дни", freq: "Weekly" },
  // Yorkshire
  { from: "Leeds",         to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Sheffield",     to: "София",     transit: "3 дни", freq: "Weekly" },
  // Scotland
  { from: "Glasgow",       to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Glasgow",       to: "Пловдив",   transit: "3 дни", freq: "Weekly" },
  { from: "Edinburgh",     to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Edinburgh",     to: "Варна",     transit: "5–6 дни", freq: "Weekly" },
  { from: "Aberdeen",      to: "София",     transit: "5–6 дни", freq: "Weekly" },
  { from: "Dundee",        to: "София",     transit: "5–6 дни", freq: "Weekly" },
  // South England
  { from: "Bristol",       to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Bristol",       to: "Пловдив",   transit: "3 дни", freq: "Weekly" },
  { from: "Southampton",   to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Brighton",      to: "София",     transit: "3 дни", freq: "Weekly" },
  // North East
  { from: "Newcastle",     to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Sunderland",    to: "София",     transit: "3 дни", freq: "Weekly" },
  // Midlands / East
  { from: "Nottingham",    to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Leicester",     to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Cambridge",     to: "София",     transit: "3 дни", freq: "Weekly" },
  { from: "Oxford",        to: "София",     transit: "3 дни", freq: "Weekly" },
];

export default function RoutesPage() {
  const { t } = useLanguage();
  const [ukTab, setUkTab] = useState<"england" | "wales" | "scotland">("england");

  const refStats  = useRef<HTMLDivElement>(null);
  const refUK     = useRef<HTMLDivElement>(null);
  const refRoutes = useRef<HTMLDivElement>(null);
  const refBG     = useRef<HTMLDivElement>(null);

  const inViewStats  = useInView(refStats,  { once: true, margin: "-60px" });
  const inViewUK     = useInView(refUK,     { once: true, margin: "-60px" });
  const inViewRoutes = useInView(refRoutes, { once: true, margin: "-60px" });
  const inViewBG     = useInView(refBG,     { once: true, margin: "-60px" });

  const displayCities = ukTab === "england" ? englandCities : ukTab === "wales" ? walesCities : scotlandCities;

  return (
    <>
      <PageHero
        badge={t.routes.badge}
        title={t.routes.title}
        subtitle={t.routes.page_subtitle}
      />

      {/* Stats */}
      <section ref={refStats} className="py-12 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Truck,    value: "2×",   label: t.routes.stat_departures },
              { icon: MapPin,   value: "40+",  label: t.routes.stat_cities },
              { icon: Clock,    value: "3",    label: t.routes.stat_transit },
              { icon: Calendar, value: "52",   label: t.routes.stat_weeks },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inViewStats ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07 }}
                className="card-premium p-6 text-center"
              >
                <stat.icon size={20} className="text-[#FF6500] mx-auto mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-white/40 text-xs leading-tight">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* UK Cities — England / Scotland tabs */}
      <section ref={refUK} className="py-16 bg-[#060606]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inViewUK ? { opacity: 1, y: 0 } : {}}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              {/* Union Jack simplified */}
              <div className="w-8 h-5 rounded-sm overflow-hidden flex-shrink-0 border border-white/10 bg-[#012169] relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-[2px] bg-white" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[2px] h-full bg-white" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-[2px] bg-[#C8102E]" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white">{t.routes.uk_cities}</h2>
            </div>
            <p className="text-white/40 text-sm ml-11 mb-6">{t.routes.collect_from_door}</p>

            {/* Tab switcher */}
            <div className="flex flex-wrap gap-2 ml-0">
              {([
                { key: "england", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", label: t.routes.england_tab, count: englandCities.length },
                { key: "wales",   flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", label: "Wales",              count: walesCities.length },
                { key: "scotland",flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", label: t.routes.scotland_tab, count: scotlandCities.length },
              ] as const).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setUkTab(tab.key)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    ukTab === tab.key
                      ? "bg-[#FF6500] text-black"
                      : "bg-[#111] border border-[#1e1e1e] text-white/50 hover:text-white hover:border-[#FF650030]"
                  }`}
                >
                  {tab.flag} {tab.label}
                  <span className="ml-2 text-xs opacity-60">{tab.count} {t.routes.cities_suffix}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={ukTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
            >
              {displayCities.map((city, i) => (
                <motion.div
                  key={city.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inViewUK ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: Math.min(i * 0.03, 0.5) }}
                  className="card-premium p-5 group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin size={13} className="text-[#FF6500] flex-shrink-0 mt-0.5" />
                      <h3 className="text-white font-semibold text-sm">{city.name}</h3>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#FF6500]/10 border border-[#FF6500]/20 text-[#FF6500] text-[9px] font-medium flex-shrink-0 ml-1">
                      {city.freq === "2× weekly" ? t.routes.freq_2x : t.routes.freq_weekly}
                    </span>
                  </div>
                  <p className="text-white/35 text-xs leading-relaxed">{city.desc}</p>
                  {city.region && (
                    <p className="text-white/20 text-[10px] mt-2 font-medium">{city.region}</p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Route pairs grid */}
      <section ref={refRoutes} className="py-16 bg-[#080808] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inViewRoutes ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-12"
          >
            <p className="text-[#FF6500] text-xs font-semibold tracking-[0.25em] uppercase mb-3">{t.routes.routes_label}</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{t.routes.popular_routes}</h2>
            <p className="text-white/40 text-sm mt-2">{t.routes.popular_routes_subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {routes.map((route, i) => (
              <motion.div
                key={`${route.from}-${route.to}`}
                initial={{ opacity: 0, y: 14 }}
                animate={inViewRoutes ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: Math.min(i * 0.025, 0.6) }}
                className="flex items-center justify-between p-3.5 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl hover:border-[#FF6500]/20 hover:bg-[#0c0c0c] transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="text-center min-w-[72px]">
                    <p className="text-white text-sm font-semibold leading-none">{route.from}</p>
                    <p className="text-white/25 text-[9px] mt-0.5 uppercase tracking-wide">UK</p>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#FF6500]">
                    <div className="w-4 h-px bg-[#FF6500]/50" />
                    <ArrowRight size={9} />
                  </div>
                  <div className="text-center min-w-[80px]">
                    <p className="text-white text-sm font-semibold leading-none">{route.to}</p>
                    <p className="text-white/25 text-[9px] mt-0.5 uppercase tracking-wide">BG</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <p className="text-[#FF6500] text-[11px] font-medium">{route.transit}</p>
                  <p className="text-white/25 text-[9px]">{route.freq === "2× weekly" ? t.routes.freq_2x : t.routes.freq_weekly}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bulgaria cities */}
      <section ref={refBG} className="py-16 bg-[#060606]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inViewBG ? { opacity: 1, y: 0 } : {}}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-5 rounded-sm overflow-hidden flex-shrink-0 border border-white/10">
                <div className="h-1/3 bg-white" />
                <div className="h-1/3 bg-[#00966E]" />
                <div className="h-1/3 bg-[#D01E2A]" />
              </div>
              <h2 className="text-2xl font-bold text-white">{t.routes.bg_cities}</h2>
            </div>
            <p className="text-white/40 text-sm ml-11">
              {t.routes.deliver_to_bg}{" "}
              <span className="text-[#FF6500]">{bgCities.length} {t.routes.cities_covered}</span>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {bgCities.map((city, i) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, y: 16 }}
                animate={inViewBG ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: Math.min(i * 0.025, 0.6) }}
                className="card-premium p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={13} className="text-[#FF6500] flex-shrink-0" />
                  <h3 className="text-white font-semibold text-sm">{city.name}</h3>
                </div>
                <p className="text-white/35 text-xs leading-relaxed">{city.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inViewBG ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="mt-8 p-5 bg-[#FF6500]/5 border border-[#FF6500]/15 rounded-2xl text-center"
          >
            <p className="text-white/50 text-sm">
              {t.routes.dont_see_town}{" "}
              <a href="/contact" className="text-[#FF6500] underline underline-offset-2 hover:text-[#FF8000] transition-colors">
                {t.routes.contact_us_msg}
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
