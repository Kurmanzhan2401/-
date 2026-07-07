import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MapPin,
  Compass,
  Phone,
  Clock,
  ExternalLink,
  Layers,
  Car,
  Copy,
  Check,
  Navigation,
  Sparkles
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

interface RouteEstimate {
  town: string;
  distance: string;
  duration: string;
  route: string;
}

const POPULAR_ROUTES: RouteEstimate[] = [
  { town: "Rockville, MD", distance: "6.2 miles", duration: "12 mins", route: "I-270 N or MD-355 N" },
  { town: "Germantown, MD", distance: "7.8 miles", duration: "14 mins", route: "I-270 S" },
  { town: "Bethesda, MD", distance: "15.4 miles", duration: "22 mins", route: "I-270 N" },
  { town: "Frederick, MD", distance: "24.1 miles", duration: "28 mins", route: "I-270 S" },
];

export default function MapSection() {
  const { language } = useLanguage();
  const [mapTheme, setMapTheme] = useState<"light" | "dark">("light");
  const [copied, setCopied] = useState(false);
  const [startingLocation, setStartingLocation] = useState("");
  const [calculatedRoute, setCalculatedRoute] = useState<RouteEstimate | null>(null);
  const [isEstimating, setIsEstimating] = useState(false);

  const address = "215 E Montgomery Ave, Gaithersburg, MD 20877";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEstimateRoute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startingLocation.trim()) return;

    setIsEstimating(true);
    setTimeout(() => {
      // Find matches or generate custom estimate
      const query = startingLocation.toLowerCase();
      let match = POPULAR_ROUTES.find((r) => query.includes(r.town.split(",")[0].toLowerCase()));

      if (!match) {
        // Generate pseudo-realistic estimate
        const distanceVal = (Math.random() * 15 + 3).toFixed(1);
        const durationVal = Math.round(Number(distanceVal) * 1.8 + 4);
        match = {
          town: startingLocation,
          distance: `${distanceVal} miles`,
          duration: `${durationVal} mins`,
          route: "MD-355 / Local Boulevards"
        };
      }

      setCalculatedRoute(match);
      setIsEstimating(false);
    }, 800);
  };

  return (
    <section className="py-24 px-4 bg-[#10100F] border-t border-stone-900" id="location-map">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-900 pb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-500">
                {language === "ru" ? "Индивидуальная карта локации" : language === "de" ? "Maßgeschneiderter Lageplan" : "Bespoke Location Map"}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-100 mt-2 tracking-tight">
              {language === "ru" ? "Адрес Sovereign Lounge" : language === "de" ? "Standort der Sovereign Lounge" : "Sovereign Lounge Location"}
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 mt-2 max-w-xl">
              {language === "ru" 
                ? "Расположен в премиальном районе в центре Гейтерсберга, Мэриленд. Переключайте светлую и темную темы карты для вашего удобства." 
                : language === "de"
                ? "Das Hotel liegt im Premium-Viertel der Innenstadt von Gaithersburg, Maryland. Wechseln Sie für Ihre Reisepräferenz zwischen hellen und dunklen Kartendesigns."
                : "Situated in the premium district of Downtown Gaithersburg, Maryland. Switch between light and dark map themes for your travel preference."}
            </p>
          </div>

          {/* Theme Toggler Buttons */}
          <div className="flex items-center gap-1 bg-[#161614] border border-stone-850 p-1 rounded-xl shrink-0">
            <button
              onClick={() => setMapTheme("light")}
              className={`px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                mapTheme === "light"
                  ? "bg-amber-500 text-stone-950 shadow-md"
                  : "text-stone-400 hover:text-stone-200"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              {language === "ru" ? "Светлая карта" : language === "de" ? "Helle Karte" : "Light Map"}
            </button>
            <button
              onClick={() => setMapTheme("dark")}
              className={`px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                mapTheme === "dark"
                  ? "bg-amber-500 text-stone-950 shadow-md"
                  : "text-stone-400 hover:text-stone-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {language === "ru" ? "Темная карта" : language === "de" ? "Dunkle Karte" : "Dark Map"}
            </button>
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Coordinates & Information (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-[#161614] border border-stone-900 rounded-3xl p-6 sm:p-8">
            
            <div className="space-y-6">
              {/* Address detail */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500">
                  {language === "ru" ? "Адрес премиум-салона" : language === "de" ? "Premium-Salonadresse" : "Premium Venue Address"}
                </span>
                <div className="flex items-start justify-between gap-3 bg-[#10100F] border border-stone-900 rounded-2xl p-4">
                  <div className="flex gap-3">
                    <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-stone-100 font-serif text-base font-semibold leading-snug">
                        {language === "ru" ? "Салон в Гейтерсберге" : language === "de" ? "Gaithersburg-Salon" : "Gaithersburg Salon"}
                      </p>
                      <p className="text-xs text-stone-400 mt-1 leading-relaxed">{address}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyAddress}
                    className="p-2 bg-[#161614] border border-stone-850 hover:border-amber-500/40 rounded-xl text-stone-400 hover:text-amber-400 transition-colors cursor-pointer shrink-0"
                    title="Copy Address"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Operating Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#10100F] border border-stone-900 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-[10px] uppercase font-bold tracking-widest">
                      {language === "ru" ? "Часы" : language === "de" ? "Öffnungszeiten" : "Hours"}
                    </span>
                  </div>
                  <p className="text-xs text-stone-200 font-medium font-mono">
                    {language === "ru" ? "Пн - Сб" : language === "de" ? "Mo - Sa" : "Mon - Sat"}
                  </p>
                  <p className="text-[11px] text-stone-400">9:00 AM - 8:00 PM</p>
                </div>

                <div className="bg-[#10100F] border border-stone-900 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-amber-500">
                    <Phone className="w-4 h-4" />
                    <span className="text-[10px] uppercase font-bold tracking-widest">
                      {language === "ru" ? "Линия" : language === "de" ? "Hotline" : "Hotline"}
                    </span>
                  </div>
                  <p className="text-xs text-stone-200 font-medium font-mono">(301) 555-0199</p>
                  <p className="text-[11px] text-stone-400">
                    {language === "ru" ? "Служба консьержей" : language === "de" ? "Concierge-Service" : "Concierge Desk"}
                  </p>
                </div>
              </div>

              {/* Route Estimator */}
              <div className="bg-[#10100F] border border-stone-900 rounded-2xl p-4 sm:p-5 space-y-4">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-amber-500">
                    {language === "ru" ? "Координатор поездки" : language === "de" ? "Reisekoordinator" : "Travel Coordinator"}
                  </span>
                  <h4 className="text-sm font-serif text-stone-200 mt-0.5">
                    {language === "ru" ? "Расчет времени Sovereign" : language === "de" ? "Sovereign Routenplaner" : "Sovereign Route Estimator"}
                  </h4>
                  <p className="text-[11px] text-stone-400 leading-relaxed">
                    {language === "ru" 
                      ? "Введите ваш город отправления, чтобы рассчитать время поездки и оптимальный маршрут." 
                      : language === "de"
                      ? "Geben Sie Ihren Startort ein, um die Fahrzeit und die optimale Route zu schätzen."
                      : "Enter your starting town to estimate driving time and optimal routes."}
                  </p>
                </div>

                <form onSubmit={handleEstimateRoute} className="flex gap-2">
                  <input
                    type="text"
                    value={startingLocation}
                    onChange={(e) => setStartingLocation(e.target.value)}
                    placeholder={
                      language === "ru" 
                        ? "например, Роквилл, Бетесда, Германтаун..." 
                        : language === "de"
                        ? "z. B. Rockville, Bethesda, Germantown..."
                        : "e.g., Rockville, Bethesda, Germantown..."
                    }
                    className="flex-1 bg-[#161614] border border-stone-850 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500/50"
                  />
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {language === "ru" ? "Поехали" : language === "de" ? "Los" : "Go"}
                  </button>
                </form>

                <AnimatePresence mode="wait">
                  {isEstimating ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-center py-2 text-[11px] text-stone-500 gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-500" />
                      <span>
                        {language === "ru" ? "Расчет оптимального пути..." : language === "de" ? "Berechne optimale Route..." : "Mapping optimal lanes..."}
                      </span>
                    </motion.div>
                  ) : calculatedRoute ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-[#161614] border border-amber-500/10 rounded-xl p-3 space-y-2 text-xs"
                    >
                      <div className="flex justify-between items-center border-b border-stone-900 pb-2">
                        <span className="font-semibold text-stone-300">{calculatedRoute.town}</span>
                        <span className="text-amber-400 font-mono font-bold">{calculatedRoute.duration}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-400">
                        <div>
                          <p className="text-[10px] text-stone-500 uppercase font-bold">
                            {language === "ru" ? "Примерное расстояние" : language === "de" ? "Geschätzte Distanz" : "Est. Distance"}
                          </p>
                          <p className="font-mono text-stone-300 mt-0.5">{calculatedRoute.distance}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-stone-500 uppercase font-bold">
                            {language === "ru" ? "Оптимальный путь" : language === "de" ? "Optimale Route" : "Optimal Route"}
                          </p>
                          <p className="font-mono text-stone-300 mt-0.5">{calculatedRoute.route}</p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="pt-1 flex flex-wrap gap-2">
                      {POPULAR_ROUTES.map((route) => (
                        <button
                          key={route.town}
                          type="button"
                          onClick={() => {
                            setStartingLocation(route.town);
                            setCalculatedRoute(route);
                          }}
                          className="bg-[#161614] hover:bg-[#201e1a] border border-stone-850 hover:border-amber-500/25 px-2.5 py-1 rounded-lg text-[10px] text-stone-400 transition-all cursor-pointer"
                        >
                          + {route.town.split(",")[0]}
                        </button>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Call to action */}
            <div className="pt-4 border-t border-stone-900">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="w-full bg-[#10100F] hover:bg-[#1c1a16] border border-amber-500/30 hover:border-amber-500 text-amber-400 hover:text-amber-300 font-bold py-3.5 px-6 rounded-2xl text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-amber-500 animate-pulse" />
                {language === "ru" ? "Запустить навигатор на картах" : language === "de" ? "Navigation in Maps starten" : "Launch Navigation in Maps"}
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>

          </div>

          {/* Right Column: Dynamic Interactive Map Container (7 cols) */}
          <div className="lg:col-span-7 relative bg-[#161614] border border-stone-900 rounded-3xl overflow-hidden min-h-[380px] lg:min-h-full flex flex-col">
            
            {/* The Stylized Map Iframe Wrapper */}
            <div className="relative flex-1 w-full h-full min-h-[300px]">
              
              {/* Google Maps embed code center in Gaithersburg, MD */}
              <iframe
                title="Sovereign Barber Lounge Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3091.9701467571343!2d-77.19318852345091!3d39.141258871659775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7d2db8dfec76f%3A0xc3952dc7c22f038f!2s215%20E%20Montgomery%20Ave%2C%20Gaithersburg%2C%20MD%2020877!5e0!3m2!1sen!2sus!4v1719850000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  // Dynamic filter support Light vs Dark map experience!
                  filter:
                    mapTheme === "light"
                      ? "grayscale(1) contrast(1.15) brightness(1.05) sepia(0.18) hue-rotate(15deg)"
                      : "invert(0.9) hue-rotate(185deg) contrast(1.2) brightness(0.85) saturate(0.85)",
                  transition: "filter 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full"
              />

              {/* Styled Golden Marker / Location HUD overlay */}
              <div className="absolute top-4 left-4 z-10 glass-panel border border-amber-500/30 p-4 rounded-2xl max-w-xs space-y-2 shadow-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[9px] uppercase tracking-widest font-bold text-amber-400 font-mono">
                    {language === "ru" ? "Действующий салон" : language === "de" ? "Live-Standort" : "Live Station"}
                  </span>
                </div>
                <h5 className="text-xs font-serif text-stone-100 font-bold">The Sovereign Lounge</h5>
                <p className="text-[10px] text-stone-400 leading-normal">
                  215 E Montgomery Ave, Gaithersburg, MD
                </p>
                <div className="flex gap-2 pt-1">
                  <span className="bg-amber-950/40 text-amber-400 border border-amber-500/20 text-[8px] uppercase px-2 py-0.5 rounded font-bold">
                    {language === "ru" ? "Удобная парковка" : language === "de" ? "Gute Parkmöglichkeiten" : "Easy Parking"}
                  </span>
                  <span className="bg-amber-950/40 text-amber-400 border border-amber-500/20 text-[8px] uppercase px-2 py-0.5 rounded font-bold">
                    {language === "ru" ? "Доступ для маломобильных групп" : language === "de" ? "Barrierefreier Zugang" : "ADA Access"}
                  </span>
                </div>
              </div>

              {/* Aesthetic compass card at bottom right */}
              <div className="absolute bottom-4 right-4 z-10 hidden sm:flex items-center gap-2 bg-[#10100F]/90 backdrop-blur border border-stone-850 py-1.5 px-3 rounded-full text-[10px] text-stone-400 font-mono shadow-md">
                <Compass className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: "12s" }} />
                <span>39.1413° N, 77.1910° W</span>
              </div>
            </div>

            {/* Footer label inside Map Box */}
            <div className="bg-[#10100F] border-t border-stone-900 py-3 px-4 flex items-center justify-between text-[10px] text-stone-500 font-mono">
              <span>TILE LAYER: GOOGLE MAPS STERILE</span>
              <span>THEME: {mapTheme.toUpperCase()}</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
