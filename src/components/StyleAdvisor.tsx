import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Scissors, Info, ArrowRight, Loader2, Check } from "lucide-react";
import { FACE_SHAPES, HAIR_TEXTURES, STYLE_PREFERENCES, HAIR_LENGTHS, SERVICES } from "../data";
import { AIRecommendation } from "../types";
import { useLanguage } from "../LanguageContext";

interface StyleAdvisorProps {
  onApplyRecommendation: (serviceId: string, customNotes: string) => void;
}

export default function StyleAdvisor({ onApplyRecommendation }: StyleAdvisorProps) {
  const { language } = useLanguage();

  // form state
  const [faceShape, setFaceShape] = useState(FACE_SHAPES[1]); // default Oval
  const [stylePreference, setStylePreference] = useState(STYLE_PREFERENCES[0]);
  const [hairLength, setHairLength] = useState(HAIR_LENGTHS[1]);
  const [hairTexture, setHairTexture] = useState(HAIR_TEXTURES[0]);
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [applied, setApplied] = useState(false);

  const translateShape = (shape: string) => {
    if (language === "ru") {
      switch(shape.toLowerCase()) {
        case "oval": return "Овал";
        case "square": return "Квадрат";
        case "round": return "Круг";
        case "heart": return "Сердце";
        case "diamond": return "Ромб";
      }
    } else if (language === "de") {
      switch(shape.toLowerCase()) {
        case "oval": return "Oval";
        case "square": return "Eckig";
        case "round": return "Rund";
        case "heart": return "Herzform";
        case "diamond": return "Diamant";
      }
    }
    return shape;
  };

  const translatePref = (pref: string) => {
    if (language === "ru") {
      switch(pref.toLowerCase()) {
        case "classic & timeless": return "Классика и традиции";
        case "modern & edgy": return "Современный и дерзкий";
        case "low maintenance": return "Простой уход";
        case "bold & artistic": return "Смелый и артистичный";
      }
    } else if (language === "de") {
      switch(pref.toLowerCase()) {
        case "classic & timeless": return "Klassisch & Zeitlos";
        case "modern & edgy": return "Modern & Gewagt";
        case "low maintenance": return "Pflegeleicht";
        case "bold & artistic": return "Mutig & Künstlerisch";
      }
    }
    return pref;
  };

  const translateLength = (len: string) => {
    if (language === "ru") {
      switch(len.toLowerCase()) {
        case "shaved": return "Сбрито";
        case "short": return "Короткие";
        case "medium": return "Средние";
        case "long": return "Длинные";
      }
    } else if (language === "de") {
      switch(len.toLowerCase()) {
        case "shaved": return "Glattrasiert";
        case "short": return "Kurz";
        case "medium": return "Mittel";
        case "long": return "Lang";
      }
    }
    return len;
  };

  const translateTexture = (tex: string) => {
    if (language === "ru") {
      switch(tex.toLowerCase()) {
        case "straight": return "Прямые";
        case "wavy": return "Волнистые";
        case "curly": return "Кудрявые";
        case "coily / textured": return "Жесткие / Текстурированные";
      }
    } else if (language === "de") {
      switch(tex.toLowerCase()) {
        case "straight": return "Glatt";
        case "wavy": return "Wellig";
        case "curly": return "Lockig";
        case "coily / textured": return "Kraus / Strukturiert";
      }
    }
    return tex;
  };

  const handleConsult = async () => {
    setLoading(true);
    setError(null);
    setRecommendation(null);
    setApplied(false);

    try {
      const response = await fetch("/api/style-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ faceShape, stylePreference, hairLength, hairTexture, language }),
      });

      if (!response.ok) {
        throw new Error(
          language === "ru" 
            ? "Не удалось связаться с ИИ-консультантом. Попробуйте еще раз." 
            : language === "de"
            ? "Verbindung zum KI-Berater fehlgeschlagen. Bitte versuchen Sie es erneut."
            : "Failed to consult our master advisor. Try again."
        );
      }

      const data = await response.json();
      setRecommendation(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!recommendation) return;
    
    // Find matching service from the recommendation's complementaryService,
    // or default to our signature Sovereign Cut if not found
    let matchedServiceId = "sov-cut"; // The Sovereign Cut
    const textToMatch = (recommendation.recommendedCut + " " + recommendation.complementaryService).toLowerCase();
    
    for (const service of SERVICES) {
      if (textToMatch.includes(service.name.toLowerCase()) || service.name.toLowerCase().includes(recommendation.recommendedCut.toLowerCase())) {
        matchedServiceId = service.id;
        break;
      }
    }

    const customNotes = language === "ru"
      ? `Рекомендация ИИ: стиль "${recommendation.recommendedCut}" для формы лица "${translateShape(faceShape)}" и предпочтений "${translatePref(stylePreference)}". Дополнительно: ${recommendation.complementaryService}.`
      : language === "de"
      ? `KI-Empfehlung: Stil "${recommendation.recommendedCut}" für Gesichtsform "${translateShape(faceShape)}" und Vorliebe "${translatePref(stylePreference)}". Empfohlenes Extra: ${recommendation.complementaryService}.`
      : `AI recommended style: "${recommendation.recommendedCut}" tailored to face shape: ${faceShape} and preference: ${stylePreference}. Recommended complimentary treatment: ${recommendation.complementaryService}.`;
      
    onApplyRecommendation(matchedServiceId, customNotes);
    setApplied(true);
  };

  return (
    <div className="bg-[#1c1c1a] rounded-2xl border border-amber-500/10 p-6 md:p-8 shadow-xl relative overflow-hidden" id="ai-style-advisor">
      {/* Background radial gradient */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-amber-500/10 p-3 rounded-lg border border-amber-500/20 text-amber-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-2xl text-stone-100 tracking-wide">
              {language === "ru" ? "ИИ-консультант по стилю Sovereign" : language === "de" ? "Souveräner KI-Stylingberater" : "Sovereign AI Grooming Consultant"}
            </h3>
            <p className="text-sm text-stone-400">
              {language === "ru" 
                ? "Получите персональный профиль укладки, созданный на основе геометрии лица и опыта мастеров" 
                : language === "de"
                ? "Erhalten Sie ein Experten-Stylingprofil, kuratiert von Meisterbarbieren und Gesichtshautgeometrie"
                : "Receive an expert styling profile curated by master barbers and facial geometry science"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Face Shape Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest text-amber-500 mb-3">
              {language === "ru" ? "Форма Вашего Лица" : language === "de" ? "Ihre Gesichtsform" : "Your Face Shape"}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {FACE_SHAPES.map((shape) => (
                <button
                  key={shape}
                  onClick={() => setFaceShape(shape)}
                  className={`py-2 px-3 text-xs rounded border transition-all text-center cursor-pointer ${
                    faceShape === shape
                      ? "bg-amber-500/10 border-amber-500 text-amber-400 font-medium"
                      : "bg-[#161614] border-stone-900 text-stone-400 hover:border-stone-700 hover:text-stone-200"
                  }`}
                >
                  {translateShape(shape)}
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-start gap-2 text-stone-500 text-[11px] leading-relaxed">
              <Info className="w-3.5 h-3.5 text-amber-500/40 shrink-0 mt-0.5" />
              <span>
                {language === "ru"
                  ? "Овальная форма подходит большинству стрижек. Угловатые формы смягчаются текстурой. Круглые отлично смотрятся с объемом."
                  : language === "de"
                  ? "Oval passt zu den meisten Frisuren. Die eckige Quadratform profitiert von weichen Kanten. Runde Formen passen zu strukturierten Pompadours."
                  : "Oval matches most hairstyles. Angular square shape benefits from soft edges. Round shapes suit textured pomps."}
              </span>
            </div>
          </div>

          {/* Style Preference */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-amber-500 mb-2.5">
                {language === "ru" ? "Предпочтение Стиля" : language === "de" ? "Stilpräferenz" : "Style Preference"}
              </label>
              <select
                value={stylePreference}
                onChange={(e) => setStylePreference(e.target.value)}
                className="w-full bg-[#161614] border border-stone-900 rounded py-2.5 px-3.5 text-sm text-stone-300 focus:outline-none focus:border-amber-500 transition-all cursor-pointer"
              >
                {STYLE_PREFERENCES.map((pref) => (
                  <option key={pref} value={pref}>
                    {translatePref(pref)}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-amber-500 mb-1.5">
                  {language === "ru" ? "Текущая Длина" : language === "de" ? "Aktuelle Länge" : "Current Length"}
                </label>
                <select
                  value={hairLength}
                  onChange={(e) => setHairLength(e.target.value)}
                  className="w-full bg-[#161614] border border-stone-900 rounded py-2 px-3 text-xs text-stone-300 focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  {HAIR_LENGTHS.map((len) => (
                    <option key={len} value={len}>
                      {translateLength(len)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-amber-500 mb-1.5">
                  {language === "ru" ? "Текстура Волос" : language === "de" ? "Haarstruktur" : "Hair Texture"}
                </label>
                <select
                  value={hairTexture}
                  onChange={(e) => setHairTexture(e.target.value)}
                  className="w-full bg-[#161614] border border-stone-900 rounded py-2 px-3 text-xs text-stone-300 focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  {HAIR_TEXTURES.map((text) => (
                    <option key={text} value={text}>
                      {translateTexture(text)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={handleConsult}
            disabled={loading}
            className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-stone-950 font-bold py-3.5 px-10 rounded-full shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 active:scale-97 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {language === "ru" ? "Консультация с ИИ..." : language === "de" ? "KI-Berater wird konsultiert..." : "Consulting Master AI..."}
              </>
            ) : (
              <>
                <Scissors className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300 text-stone-950" />
                {language === "ru" ? "Проанализировать и Создать Стиль" : language === "de" ? "Meinen Stil analysieren" : "Analyze & Design My Style"}
              </>
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-5 p-3.5 bg-red-950/30 border border-red-500/20 text-red-400 text-xs rounded-xl text-center">
            {error}
          </div>
        )}

        {/* Output */}
        <AnimatePresence>
          {recommendation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-8 border-t border-amber-500/15 pt-8 overflow-hidden"
            >
              <div className="bg-[#161614] border border-amber-500/15 rounded-xl p-6 relative">
                {/* Decorative crest badge */}
                <div className="absolute -top-3.5 -right-1.5 w-10 h-10 bg-stone-900 border border-amber-500/25 rounded-full flex items-center justify-center text-amber-400 shadow-lg">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                </div>

                <div className="mb-4 text-center">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-amber-500/80">
                    {language === "ru" ? "Индивидуальная стратегия стрижки" : language === "de" ? "Maßgeschneiderte Haarschnitt-Strategie" : "Tailored Haircut Strategy"}
                  </span>
                  <h4 className="font-serif text-2xl text-stone-100 mt-1">{recommendation.recommendedCut}</h4>
                </div>

                <p className="text-stone-300 text-sm text-center leading-relaxed mb-6 max-w-2xl mx-auto italic font-light">
                  "{recommendation.cutDescription}"
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-[#10100F]/60 p-4.5 rounded-xl border border-stone-900">
                  <div>
                    <h5 className="text-[11px] font-bold uppercase tracking-widest text-amber-500 mb-1.5">
                      {language === "ru" ? "Архитектура бороды и контуров" : language === "de" ? "Bart- & Konturenarchitektur" : "Beard & Edge Architecture"}
                    </h5>
                    <p className="text-stone-300 text-xs leading-relaxed">{recommendation.beardRecommendation}</p>
                  </div>

                  <div>
                    <h5 className="text-[11px] font-bold uppercase tracking-widest text-amber-500 mb-1.5">
                      {language === "ru" ? "Рекомендуемая процедура" : language === "de" ? "Empfohlene Ergänzung" : "Suggested Complement"}
                    </h5>
                    <p className="text-stone-300 text-xs font-semibold flex items-center gap-2 mt-0.5">
                      <span className="inline-block w-2 h-2 rounded-full bg-amber-500" />
                      {recommendation.complementaryService}
                    </p>
                  </div>
                </div>

                {recommendation.stylingTips && recommendation.stylingTips.length > 0 && (
                  <div className="mt-6">
                    <h5 className="text-[11px] font-bold uppercase tracking-widest text-amber-500/80 mb-3 text-center">
                      {language === "ru" ? "Советы по укладке и уходу" : language === "de" ? "Styling- und Pflegetipps vom Meister" : "Master Styling & Maintenance Tips"}
                    </h5>
                    <div className="space-y-2 max-w-lg mx-auto">
                      {recommendation.stylingTips.map((tip, idx) => (
                        <div key={idx} className="flex items-start gap-3 bg-[#10100F]/40 p-3 rounded-lg border border-stone-900">
                          <span className="text-amber-500 font-serif font-bold text-sm shrink-0">{idx + 1}.</span>
                          <span className="text-stone-300 text-xs leading-relaxed">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-col items-center gap-3.5 border-t border-stone-850 pt-6">
                  <button
                    onClick={handleApply}
                    className={`inline-flex items-center gap-2.5 font-bold py-3 px-8 rounded-full transition-all duration-200 text-xs tracking-wider uppercase cursor-pointer ${
                      applied
                        ? "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30"
                        : "bg-amber-500 text-stone-950 hover:bg-amber-400 shadow-md shadow-amber-500/5 hover:shadow-amber-400/10"
                    }`}
                  >
                    {applied ? (
                      <>
                        <Check className="w-4 h-4" />
                        {language === "ru" ? "Выбрано и внесено в форму!" : language === "de" ? "Ausgewählt & im Buchungsformular eingetragen!" : "Selected & pre-filled in Booking Form!"}
                      </>
                    ) : (
                      <>
                        {language === "ru" ? "Применить к форме бронирования" : language === "de" ? "Auf Buchungsformular anwenden" : "Apply To My Booking Form"}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-stone-500">
                    {language === "ru"
                      ? "Применение этого варианта выберет подходящую услугу и добавит рекомендации в ваши примечания."
                      : language === "de"
                      ? "Das Anwenden wählt die am besten passende Dienstleistung und trägt Tipps in Ihre Notizen ein."
                      : "Applying will select the best-matching service slot and pre-populate your notes for our barbers."}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
