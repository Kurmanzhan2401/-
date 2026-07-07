import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MessageSquarePlus, PenTool, Check, Loader2 } from "lucide-react";
import { Review } from "../types";
import { fetchReviews, saveReview } from "../dbService";
import { SERVICES } from "../data";
import { useLanguage } from "../LanguageContext";

export default function ReviewsSection() {
  const { language } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);

  // form state
  const [clientName, setClientName] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [service, setService] = useState(SERVICES[0].name);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    setLoading(true);
    const fetched = await fetchReviews();
    setReviews(fetched);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !text) return;

    setSubmitting(true);
    try {
      const newReview: Review = {
        clientName,
        rating,
        text,
        service,
        date: new Date().toISOString().split("T")[0],
        createdAt: new Date().toISOString(),
      };

      await saveReview(newReview);
      
      // Update local state instantly
      setReviews((prev) => [newReview, ...prev]);
      
      // Reset form
      setClientName("");
      setRating(5);
      setText("");
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setShowForm(false);
      }, 3000);
    } catch (err) {
      console.error("Failed to post review:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8" id="client-reviews">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-500">
            {language === "ru" ? "Реестр Превосходства" : language === "de" ? "Das Buch der Exzellenz" : "The Ledger of Excellence"}
          </span>
          <h3 className="font-serif text-3xl text-stone-100 mt-1 tracking-wide">
            {language === "ru" ? "Отзывы Клиентов" : language === "de" ? "Kundenbewertungen" : "Client Testimonials"}
          </h3>
          <p className="text-sm text-stone-400 mt-1">
            {language === "ru" ? "Реальный опыт наших гостей из Гейтерсберга, Мэриленд" : language === "de" ? "Echte Gästeerfahrungen aus Gaithersburg, MD" : "Real guest experiences from Downtown Gaithersburg, MD"}
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 border border-amber-500/30 hover:border-amber-500 bg-amber-500/5 hover:bg-amber-500/10 text-amber-400 py-2.5 px-5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer"
        >
          <MessageSquarePlus className="w-4 h-4" />
          {showForm 
            ? (language === "ru" ? "Закрыть Панель" : language === "de" ? "Schließen" : "Close Review Panel") 
            : (language === "ru" ? "Поделиться Опытом" : language === "de" ? "Erfahrung teilen" : "Share Your Experience")
          }
        </button>
      </div>

      {/* Review Form Drawer */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-[#1c1c1a] border border-amber-500/15 rounded-2xl p-6 shadow-lg relative"
          >
            {success ? (
              <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl text-stone-100">
                  {language === "ru" ? "Отзыв Опубликован!" : language === "de" ? "Bewertung veröffentlicht!" : "Review Published!"}
                </h4>
                <p className="text-sm text-stone-400 max-w-md">
                  {language === "ru" 
                    ? "Спасибо за теплые слова. Ваш отзыв навсегда занесен в Реестр Суверена." 
                    : language === "de"
                    ? "Vielen Dank für Ihre freundlichen Worte. Ihr Beitrag ist im Buch des Souveräns verewigt."
                    : "Thank you for your warm words. Your contribution is etched into the Ledger of The Sovereign."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-2 text-amber-400 mb-2">
                  <PenTool className="w-4 h-4" />
                  <span className="font-serif text-lg">
                    {language === "ru" ? "Оставьте Свой Суверенный Отзыв" : language === "de" ? "Hinterlassen Sie Ihren Stempel" : "Leave Your Sovereign Stamp"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-1.5">
                      {language === "ru" ? "Ваше Имя" : language === "de" ? "Ihr Name" : "Your Name"}
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Richard G."
                      className="w-full bg-[#161614] border border-stone-900 rounded-lg p-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-1.5">
                      {language === "ru" ? "Полученная Услуга" : language === "de" ? "Dienstleistung" : "Service Received"}
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-[#161614] border border-stone-900 rounded-lg p-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500 transition-all cursor-pointer"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">
                      {language === "ru" ? "Оценка" : language === "de" ? "Bewertung" : "Rating"}
                    </label>
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="text-stone-500 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= rating ? "text-amber-400 fill-amber-400" : "text-stone-600"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-1.5">
                    {language === "ru" ? "Ваши Впечатления" : language === "de" ? "Ihre Erfahrung" : "Your Experience"}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={language === "ru" ? "Опишите свои впечатления здесь..." : language === "de" ? "Schreiben Sie hier Ihre ehrliche Bewertung..." : "Write your candid review here..."}
                    className="w-full bg-[#161614] border border-stone-900 rounded-lg p-2.5 text-sm text-stone-200 focus:outline-none focus:border-amber-500 transition-all"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-2.5 px-6 rounded-full text-xs tracking-wider uppercase transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        {language === "ru" ? "Публикация..." : language === "de" ? "Wird gespeichert..." : "Etching..."}
                      </>
                    ) : (
                      language === "ru" ? "Опубликовать Отзыв" : language === "de" ? "Bewertung veröffentlichen" : "Publish Review"
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reviews Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 space-y-2">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
          <span className="text-xs text-stone-400">
            {language === "ru" ? "Загрузка записей реестра..." : language === "de" ? "Lade Bucheinträge..." : "Retrieving ledger entries..."}
          </span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#1c1c1a] border border-stone-900 rounded-xl p-5 hover:border-amber-500/25 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-stone-300 font-serif font-medium text-sm">{rev.clientName}</span>
                  <span className="text-[10px] text-stone-500">{rev.date}</span>
                </div>

                <div className="flex items-center gap-0.5 text-amber-400/90 mb-3.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating ? "fill-amber-400 text-amber-400" : "text-stone-800"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-stone-400 text-xs leading-relaxed mb-4 font-light italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="border-t border-stone-900/60 pt-3 flex items-center gap-1.5 mt-auto">
                <span className="text-[9px] uppercase tracking-wider text-stone-500 font-semibold">
                  {language === "ru" ? "Услуга:" : language === "de" ? "Dienstleistung:" : "Service:"}
                </span>
                <span className="text-[10px] text-amber-500/80 font-medium truncate">{rev.service}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
