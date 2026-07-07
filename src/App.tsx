import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Clock,
  MapPin,
  Phone,
  Calendar,
  ChevronRight,
  Star,
  User,
  CheckCircle2,
  Sparkles,
  Scissors,
  ShieldCheck,
  AlertCircle,
  Trash2,
  CalendarDays,
  Coins,
  Bookmark,
  Share2,
  Instagram,
  Facebook
} from "lucide-react";
import { TIME_SLOTS } from "./data";
import { useLanguage } from "./LanguageContext";
import { Booking, Service, Barber } from "./types";
import { saveBooking, fetchMyBookings } from "./dbService";
import StyleAdvisor from "./components/StyleAdvisor";
import MediaGallery from "./components/MediaGallery";
import ReviewsSection from "./components/ReviewsSection";
import MapSection from "./components/MapSection";
import Chatbot from "./components/Chatbot";

// Import generated images
import heroImg from "./assets/images/barber_hero_1782969422061.jpg";
import advisorImg from "./assets/images/advisor_graphic_1782969438019.jpg";

export default function App() {
  const { language, setLanguage, t, translatedBarbers: BARBERS, translatedServices: SERVICES } = useLanguage();

  // Navigation active tab
  const [activeTab, setActiveTab] = useState("all");

  // Booking system state
  const [bookingList, setBookingList] = useState<Booking[]>([]);
  const [myBookingIds, setMyBookingIds] = useState<string[]>([]);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingsFetching, setBookingsFetching] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [latestBookingRef, setLatestBookingRef] = useState<string | null>(null);

  // Form Draft State
  const [selectedService, setSelectedService] = useState<string>("sov-cut");
  const [selectedBarber, setSelectedBarber] = useState<string>("marcus");
  const [bookingDate, setBookingDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });
  const [bookingTime, setBookingTime] = useState<string>(TIME_SLOTS[1]); // 10:00 AM
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [customNotes, setCustomNotes] = useState("");
  const [notification, setNotification] = useState<string | null>(null);

  // References for smooth scrolling
  const bookingFormRef = useRef<HTMLDivElement>(null);

  // Load existing bookings from LocalStorage + Firestore
  useEffect(() => {
    const stored = localStorage.getItem("sovereign_bookings");
    if (stored) {
      try {
        const ids = JSON.parse(stored);
        if (Array.isArray(ids)) {
          setMyBookingIds(ids);
          loadBookingsFromDb(ids);
        }
      } catch (err) {
        console.error("Error reading stored booking IDs:", err);
      }
    }
  }, []);

  const loadBookingsFromDb = async (ids: string[]) => {
    setBookingsFetching(true);
    const bookings = await fetchMyBookings(ids);
    setBookingList(bookings);
    setBookingsFetching(false);
  };

  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // When clicking "Add to Appointment" in services or applying AI recommendation
  const handleSelectService = (serviceId: string, notes: string = "") => {
    setSelectedService(serviceId);
    if (notes) {
      setCustomNotes(notes);
    }
    showToast(`Selected "${SERVICES.find(s => s.id === serviceId)?.name}" in booking form!`);
    
    // Smooth scroll to booking
    bookingFormRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleApplyAIStyle = (serviceId: string, notes: string) => {
    setSelectedService(serviceId);
    setCustomNotes(notes);
    showToast("AI Master Barber style and formula applied to your booking form!");
    bookingFormRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Submit Booking
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !clientPhone) return;

    setBookingLoading(true);
    const service = SERVICES.find(s => s.id === selectedService)!;
    const barber = BARBERS.find(b => b.id === selectedBarber)!;

    const bookingPayload: Booking = {
      clientName,
      clientEmail,
      clientPhone,
      barberId: barber.id,
      barberName: barber.name,
      serviceId: service.id,
      serviceName: service.name,
      price: service.price,
      date: bookingDate,
      time: bookingTime,
      notes: customNotes,
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };

    try {
      const docId = await saveBooking(bookingPayload);
      const updatedIds = [...myBookingIds, docId];
      setMyBookingIds(updatedIds);
      localStorage.setItem("sovereign_bookings", JSON.stringify(updatedIds));

      setLatestBookingRef(docId);
      setBookingSuccess(true);
      await loadBookingsFromDb(updatedIds);

      // Clear input fields (keep contact details for next time ease)
      setCustomNotes("");
      
      showToast("Appointment successfully booked in Firestore!");
    } catch (err) {
      console.error(err);
      showToast("Booking failed. Please check connection and try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleClearSuccess = () => {
    setBookingSuccess(false);
    setLatestBookingRef(null);
  };

  const handleCancelBooking = (id?: string) => {
    if (!id) return;
    // For demo purposes, we remove from local tracker list and localstorage.
    const updatedIds = myBookingIds.filter(bookingId => bookingId !== id);
    setMyBookingIds(updatedIds);
    localStorage.setItem("sovereign_bookings", JSON.stringify(updatedIds));
    setBookingList(prev => prev.filter(b => b.id !== id));
    const cancelMsg = language === "ru"
      ? "Запись удалена из вашего журнала."
      : language === "de"
      ? "Termin wurde aus Ihrem Buchungsjournal entfernt."
      : "Appointment removed from your booking journal.";
    showToast(cancelMsg);
  };

  const filteredServices = activeTab === "all" 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeTab);

  return (
    <div className="min-h-screen bg-[#161614] text-stone-300 font-sans antialiased selection:bg-amber-500/20 selection:text-amber-100">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#2A2824] border border-amber-500/30 text-amber-300 py-3 px-6 rounded-full shadow-2xl flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Navigation */}
      <header className="sticky top-0 z-40 bg-[#161614]/95 backdrop-blur-md border-b border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-amber-500/10 border border-amber-500/35 rounded-lg flex items-center justify-center text-amber-400">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-lg tracking-widest uppercase font-bold text-stone-100">The Sovereign</span>
              <span className="block text-[8px] uppercase tracking-[0.3em] text-amber-500 font-bold">Barber Lounge</span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-stone-400">
            <a href="#services" className="hover:text-amber-500 transition-colors">{t("nav.services")}</a>
            <a href="#ai-style-advisor" className="hover:text-amber-500 transition-colors flex items-center gap-1.5">
              <span>{t("nav.advisor")}</span>
              <span className="bg-amber-500/10 border border-amber-500/20 text-[9px] text-amber-400 px-1.5 py-0.5 rounded-full scale-90">{t("status.live")}</span>
            </a>
            <a href="#ai-media-gallery" className="hover:text-amber-500 transition-colors">
              {language === "ru" ? "Галерея ИИ" : language === "de" ? "KI-Galerie" : "AI Gallery"}
            </a>
            <a href="#barbers" className="hover:text-amber-500 transition-colors">{t("nav.barbers")}</a>
            <a href="#client-reviews" className="hover:text-amber-500 transition-colors">{t("nav.ledger")}</a>
            <a href="#location-map" className="hover:text-amber-500 transition-colors">{t("nav.map")}</a>
            {bookingList.length > 0 && (
              <a href="#my-journal" className="hover:text-amber-500 transition-colors text-amber-400 font-bold">{t("nav.bookings")} ({bookingList.length})</a>
            )}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Elegant Language Selection Bar */}
            <div className="flex items-center bg-stone-900/80 border border-stone-850 p-1 rounded-full text-[10px] font-bold tracking-wider">
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                  language === "en" ? "bg-amber-500 text-stone-950 font-bold" : "text-stone-400 hover:text-stone-200"
                }`}
                title="English"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("ru")}
                className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                  language === "ru" ? "bg-amber-500 text-stone-950 font-bold" : "text-stone-400 hover:text-stone-200"
                }`}
                title="Русский"
              >
                RU
              </button>
              <button
                onClick={() => setLanguage("de")}
                className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                  language === "de" ? "bg-amber-500 text-stone-950 font-bold" : "text-stone-400 hover:text-stone-200"
                }`}
                title="Deutsch"
              >
                DE
              </button>
            </div>

            <button
              onClick={() => bookingFormRef.current?.scrollIntoView({ behavior: "smooth" })}
              className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs tracking-wider uppercase py-2.5 px-5 sm:px-6 rounded-full shadow-lg shadow-amber-500/5 hover:shadow-amber-400/15 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              {t("btn.bookNow")}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center py-20 px-4 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Sovereign Barbershop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161614] via-[#161614]/85 to-[#161614]/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 bg-stone-900/80 border border-amber-500/25 py-1.5 px-4 rounded-full text-[10px] font-bold tracking-[0.2em] text-amber-400 uppercase">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              {t("map.salon")} - Gaithersburg, MD
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-stone-100 tracking-tight leading-tight">
              {language === "ru" ? (
                <>Где Традиции Встречаются с <br /><span className="text-amber-500">Мастерством Разума</span></>
              ) : language === "de" ? (
                <>Wo Tradition auf <br /><span className="text-amber-500">Meisterhandwerk trifft</span></>
              ) : (
                <>Where Traditional Craft <br /><span className="text-amber-500">Meets Modern Intellect</span></>
              )}
            </h1>

            <p className="text-stone-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed font-light">
              {t("hero.desc")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => bookingFormRef.current?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-8 rounded-full shadow-lg shadow-amber-500/10 hover:shadow-amber-400/20 active:scale-97 transition-all cursor-pointer text-xs uppercase tracking-widest"
            >
              {t("booking.title")}
            </button>
            <a
              href="#ai-style-advisor"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-stone-800 hover:border-amber-500/30 bg-stone-900/60 hover:bg-stone-900 text-stone-300 py-3.5 px-8 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-200"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              {t("nav.advisor")}
            </a>
          </motion.div>
        </div>

        {/* Vintage-style separator */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#161614] to-transparent pointer-events-none" />
      </section>

      {/* Trust & Location Banner */}
      <section className="bg-[#1c1c1a] border-y border-stone-900 py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-stone-850">
          
          <div className="flex flex-col md:flex-row items-center gap-4 px-4 py-4 md:py-0">
            <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center text-amber-400 shrink-0 border border-stone-800">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-300">{t("map.venueAddress")}</h4>
              <p className="text-xs text-stone-500 mt-1">{t("footer.address")}</p>
              <span className="text-[10px] text-amber-500/70 font-medium">Downtown Gaithersburg</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 px-8 py-4 md:py-0">
            <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center text-amber-400 shrink-0 border border-stone-800">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-300">{t("footer.hours")}</h4>
              <p className="text-xs text-stone-500 mt-1">{t("footer.monSat")}</p>
              <p className="text-xs text-stone-500">{t("footer.sun")}</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 px-8 py-4 md:py-0">
            <div className="w-12 h-12 rounded-full bg-stone-900 flex items-center justify-center text-amber-400 shrink-0 border border-stone-800">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-300">{t("map.hotline")}</h4>
              <p className="text-xs text-stone-500 mt-1">Phone: (301) 555-0199</p>
              <p className="text-[10px] text-amber-500/70 font-medium">{t("map.conciergeDesk")}</p>
            </div>
          </div>

        </div>
      </section>

      {/* Services Menu Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto space-y-12" id="services">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-500">{t("services.badge")}</span>
          <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 tracking-wide">{t("services.title")}</h2>
          <p className="text-sm text-stone-400 max-w-md mx-auto">
            {t("services.desc")}
          </p>

          {/* Service Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {[
              { id: "all", label: t("services.tabAll") },
              { id: "haircuts", label: t("services.tabHaircuts") },
              { id: "beard", label: t("services.tabBeard") },
              { id: "spa", label: t("services.tabSpa") }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-4 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-amber-500/10 border border-amber-500/40 text-amber-400"
                    : "border border-stone-900 text-stone-400 hover:border-stone-850"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/35 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-500/80 tracking-widest">
                      {service.category === "haircuts" ? t("services.tabHaircuts") : service.category === "beard" ? t("services.tabBeard") : t("services.tabSpa")}
                    </span>
                    <h3 className="font-serif text-xl text-stone-100 mt-0.5 group-hover:text-amber-400 transition-colors">{service.name}</h3>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-xl text-stone-100 font-medium">${service.price}</span>
                    <span className="block text-[10px] text-stone-500 font-mono">{service.duration} {t("services.mins")}</span>
                  </div>
                </div>
                <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-stone-900/60 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-stone-500 text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{language === "ru" ? "Включает горячее полотенце" : language === "de" ? "Inklusive heißem Handtuch" : "Includes hot-towel & finish"}</span>
                </div>
                <button
                  onClick={() => handleSelectService(service.id)}
                  className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-stone-850 border border-stone-800 hover:border-amber-500/35 text-stone-300 hover:text-amber-400 text-xs font-semibold py-2 px-4 rounded-full transition-all cursor-pointer"
                >
                  {t("services.reserve")}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Style Advisor Module */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <StyleAdvisor onApplyRecommendation={handleApplyAIStyle} />
      </section>

      {/* AI Photos & Cinematic Reels Showroom */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <MediaGallery onApplyStyle={handleApplyAIStyle} />
      </section>

      {/* Barbers Section */}
      <section className="py-24 px-4 bg-[#10100F]/40 border-y border-stone-900" id="barbers">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-500">{t("barbers.badge")}</span>
            <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 tracking-wide">{t("barbers.title")}</h2>
            <p className="text-sm text-stone-400 max-w-md mx-auto">
              {t("barbers.desc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BARBERS.map((barber) => (
              <div
                key={barber.id}
                className="bg-[#1c1c1a] border border-stone-900 rounded-2xl overflow-hidden hover:border-amber-500/25 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Photo Headshot with custom tint */}
                  <div className="h-64 overflow-hidden relative group">
                    <img
                      src={barber.avatar}
                      alt={barber.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1a] to-transparent opacity-60" />
                    
                    {/* Floating average rating */}
                    <div className="absolute top-4 right-4 bg-[#1c1c1a]/90 border border-amber-500/20 py-1 px-2.5 rounded-full flex items-center gap-1.5 text-xs">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="font-semibold text-stone-200">{barber.rating}</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-serif text-xl text-stone-100">{barber.name}</h3>
                      <span className="text-xs text-amber-500 font-medium font-mono">{barber.role}</span>
                    </div>

                    <p className="text-stone-400 text-xs leading-relaxed font-light">
                      {barber.bio}
                    </p>

                    <div className="space-y-1.5">
                      <h5 className="text-[10px] uppercase tracking-wider font-semibold text-stone-500">{t("barbers.specialties")}</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {barber.specialties.map((spec) => (
                          <span key={spec} className="text-[9px] bg-stone-900 text-stone-400 border border-stone-850 px-2 py-1 rounded">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-stone-900/60">
                  <button
                    onClick={() => {
                      setSelectedBarber(barber.id);
                      const msg = language === "ru" 
                        ? `Выбран мастер "${barber.name}" для вашей сессии!`
                        : language === "de"
                        ? `Master "${barber.name}" wurde für Ihre Sitzung ausgewählt!`
                        : `Selected "${barber.name}" for your session!`;
                      showToast(msg);
                      bookingFormRef.current?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full bg-stone-900 hover:bg-stone-850 text-stone-300 hover:text-amber-400 border border-stone-850 hover:border-amber-500/30 text-xs font-semibold py-2.5 rounded-full transition-all cursor-pointer text-center block"
                  >
                    {language === "ru" ? `Выбрать ${barber.name.split(" ")[0]}` : language === "de" ? `Wählen Sie ${barber.name.split(" ")[0]}` : `Select ${barber.name.split(" ")[0]}`}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Persistent Online Booking System (Firestore Enabled) */}
      <section className="py-24 px-4 max-w-7xl mx-auto" ref={bookingFormRef}>
        <div className="bg-[#1c1c1a] rounded-3xl border border-amber-500/10 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          {bookingSuccess ? (
            <div className="max-w-md mx-auto text-center py-12 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-3xl text-stone-100">{t("booking.successTitle")}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {t("booking.successSubtitle")} {t("booking.successDesc1")}
                </p>
              </div>

              <div className="bg-[#161614] p-5 rounded-2xl border border-stone-900 space-y-3.5 text-left text-xs">
                <div className="flex items-center justify-between border-b border-stone-900 pb-2">
                  <span className="text-stone-500 uppercase tracking-wider font-semibold">{language === "ru" ? "Реестр Записей" : language === "de" ? "Registrierungsbuch" : "Lounge Registry"}</span>
                  <span className="font-mono text-amber-500">#{latestBookingRef?.substring(0, 8)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-400">{language === "ru" ? "Мастер" : language === "de" ? "Barbier" : "Barber"}:</span>
                  <span className="font-semibold text-stone-200">{BARBERS.find(b => b.id === selectedBarber)?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-400">{language === "ru" ? "Процедура" : language === "de" ? "Behandlung" : "Treatment"}:</span>
                  <span className="font-semibold text-stone-200">{SERVICES.find(s => s.id === selectedService)?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-400">{language === "ru" ? "Стоимость" : language === "de" ? "Preis" : "Price"}:</span>
                  <span className="font-serif font-bold text-amber-500">${SERVICES.find(s => s.id === selectedService)?.price}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-stone-900">
                  <span className="text-stone-400 flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5 text-amber-500" /> {language === "ru" ? "Дата и Время" : language === "de" ? "Datum & Zeit" : "Date & Time"}:</span>
                  <span className="font-semibold text-amber-400">{bookingDate} @ {bookingTime}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleClearSuccess}
                  className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-2.5 px-8 rounded-full text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer"
                >
                  {t("booking.buttonNew")}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Form Intro and dynamic summary */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-500">{t("booking.badge")}</span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-stone-100 mt-1">{t("booking.title")}</h3>
                  <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed font-light">
                    {t("booking.desc")}
                  </p>
                </div>

                {/* Interactive pricing breakdown summary */}
                <div className="bg-[#161614] border border-stone-900 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2 text-stone-300">
                    <Coins className="w-4.5 h-4.5 text-amber-500" />
                    <span className="font-serif text-sm">{language === "ru" ? "Детали Визита" : language === "de" ? "Zusammenfassung" : "Grooming Summary"}</span>
                  </div>

                  <div className="space-y-2.5 text-xs text-stone-400">
                    <div className="flex justify-between">
                      <span>{language === "ru" ? "Услуга" : language === "de" ? "Dienstleistung" : "Service"}:</span>
                      <span className="text-stone-200 font-medium">{SERVICES.find(s => s.id === selectedService)?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{language === "ru" ? "Мастер" : language === "de" ? "Barbier" : "Artisan"}:</span>
                      <span className="text-stone-200 font-medium">{BARBERS.find(b => b.id === selectedBarber)?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{language === "ru" ? "Длительность" : language === "de" ? "Dauer" : "Duration"}:</span>
                      <span className="text-stone-300 font-mono">{SERVICES.find(s => s.id === selectedService)?.duration} {t("services.mins")}</span>
                    </div>
                  </div>

                  <div className="border-t border-stone-900 pt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-stone-400">{language === "ru" ? "Итого к оплате" : language === "de" ? "Gesamtpreis" : "Total Investment"}:</span>
                    <span className="font-serif text-xl font-bold text-amber-500">${SERVICES.find(s => s.id === selectedService)?.price}</span>
                  </div>
                </div>

                <div className="text-[11px] text-stone-500 space-y-1 bg-[#10100F] p-4 rounded-xl border border-stone-900">
                  <p className="font-semibold text-stone-400">{language === "ru" ? "Правила отмены:" : language === "de" ? "Stornierungsbedingungen:" : "Cancellation Policy:"}</p>
                  <p>{language === "ru" ? "В соответствии со стандартами обслуживания премиум-класса, мы просим сообщать об отмене или изменении времени визита минимум за 12 часов." : language === "de" ? "Im Einklang mit unserem Premium-Service bitten wir um eine Stornierung oder Verschiebung mindestens 12 Stunden vor dem Termin." : "In accordance with our premium services standard, we kindly request 12 hours notice of reservation rescheduling or cancellation."}</p>
                </div>
              </div>

              {/* Form Input fields */}
              <form onSubmit={handleBookingSubmit} className="lg:col-span-7 space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Select Service */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">{t("booking.selectService")}</label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition-all cursor-pointer"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} - ${s.price} ({s.duration}m)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Select Barber */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">{t("booking.selectBarber")}</label>
                    <select
                      value={selectedBarber}
                      onChange={(e) => setSelectedBarber(e.target.value)}
                      className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition-all cursor-pointer"
                    >
                      {BARBERS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} - {b.role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Select Date */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">{t("booking.date")}</label>
                    <input
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>

                  {/* Select Time Slot */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">{t("booking.time")}</label>
                    <select
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition-all cursor-pointer"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="space-y-4 pt-2 border-t border-stone-900">
                  <h4 className="text-xs uppercase tracking-[0.15em] font-semibold text-amber-500">{t("booking.guestInfo")}</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-stone-500 text-[10px] uppercase font-bold mb-1.5">{t("booking.fullName")}</label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Sterling Cooper"
                        className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-500 text-[10px] uppercase font-bold mb-1.5">{t("booking.email")}</label>
                      <input
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="cooper@domain.com"
                        className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-500 text-[10px] uppercase font-bold mb-1.5">{t("booking.phone")}</label>
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="(301) 555-0100"
                        className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Notes & Special instructions */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-stone-400 mb-2">{t("booking.customNotes")}</label>
                  <textarea
                    rows={3}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder={t("booking.notesPlaceholder")}
                    className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition-all"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3.5 px-8 rounded-xl text-xs tracking-wider uppercase shadow-lg shadow-amber-500/10 hover:shadow-amber-400/20 active:scale-99 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {bookingLoading ? (
                      <span>{t("booking.btnSubmitting")}</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4 text-stone-950" />
                        {t("booking.btnSubmit")}
                      </>
                    )}
                  </button>
                </div>

              </form>

            </div>
          )}

        </div>
      </section>

      {/* Booking Journal (Persistent Appointments retrieved dynamically from Firestore) */}
      {bookingList.length > 0 && (
        <section className="py-12 px-4 max-w-7xl mx-auto" id="my-journal">
          <div className="bg-[#10100F] border border-stone-900 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-500">
                {language === "ru" ? "Ваш Журнал Записей" : language === "de" ? "Ihr Buchungsjournal" : "Your Booking Journal"}
              </span>
              <h3 className="font-serif text-2xl text-stone-100 mt-1">
                {language === "ru" ? "Предстоящие Записи" : language === "de" ? "Anstehende Reservierungen" : "Upcoming Reservations"}
              </h3>
              <p className="text-xs text-stone-400">
                {language === "ru" ? "Записи загружены в реальном времени из нашей базы данных" : language === "de" ? "Aus unserer Datenbank live geladene Buchungsdatensätze" : "Dynamic ledger records loaded from our database"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bookingList.map((book) => (
                <div
                  key={book.id}
                  className="bg-[#1c1c1a] border border-stone-900 rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-serif text-stone-100 font-semibold">{book.serviceName}</h4>
                        <p className="text-xs text-stone-500">{language === "ru" ? "Мастер" : language === "de" ? "Barbier" : "Artisan"}: {book.barberName}</p>
                      </div>
                      <span className="bg-amber-950/40 text-amber-400 border border-amber-500/20 text-[9px] uppercase px-2 py-0.5 rounded-full font-bold">
                        {book.status === "confirmed" ? (language === "ru" ? "подтвержден" : language === "de" ? "bestätigt" : "confirmed") : book.status}
                      </span>
                    </div>

                    <div className="bg-[#161614] p-3 rounded-lg flex items-center justify-between text-xs border border-stone-900">
                      <div className="flex items-center gap-1.5 text-stone-300">
                        <Calendar className="w-4 h-4 text-amber-500" />
                        <span>{book.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-stone-300">
                        <Clock className="w-4 h-4 text-amber-500" />
                        <span>{book.time}</span>
                      </div>
                    </div>

                    {book.notes && (
                      <p className="text-[11px] text-stone-500 italic bg-[#10100F] p-2.5 rounded border border-stone-900 leading-relaxed">
                        {language === "ru" ? "Заметка:" : language === "de" ? "Notiz:" : "Note:"} {book.notes}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-stone-900 flex items-center justify-between">
                    <span className="text-[10px] text-stone-500 font-mono">ID: {book.id?.substring(0, 8)}</span>
                    <button
                      onClick={() => handleCancelBooking(book.id)}
                      className="text-stone-500 hover:text-red-400 transition-colors text-[10px] uppercase font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {language === "ru" ? "Удалить запись" : language === "de" ? "Aus dem Journal entfernen" : "Remove from Ledger"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews Ledger (Firestore Enabled) */}
      <section className="py-24 px-4 bg-[#161614] border-t border-stone-900">
        <div className="max-w-7xl mx-auto">
          <ReviewsSection />
        </div>
      </section>

      {/* Bespoke Interactive Map Section */}
      <MapSection />

      {/* Contact & Map Footer */}
      <footer className="bg-[#10100F] border-t border-stone-950 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-center justify-center text-amber-400">
                <Scissors className="w-4.5 h-4.5" />
              </div>
              <span className="font-serif text-lg tracking-widest uppercase font-bold text-stone-100">The Sovereign</span>
            </div>
            
            <p className="text-stone-500 text-xs leading-relaxed max-w-sm">
              {language === "ru" ? (
                "Sovereign Barber Lounge — это премиум-студия мужского стиля, посвященная роскошному уходу, классическим ритуалам бритья опасной бритвой и современным концепциям моделирования волос в Гейтерсберге, Мэриленд."
              ) : language === "de" ? (
                "Sovereign Barber Lounge ist ein erstklassiges, maßgeschneidertes Studio, das sich der luxuriösen Herrenpflege, traditionellen Rasuren und fortschrittlichen Styling-Konzepten in Gaithersburg, Maryland, widmet."
              ) : (
                "Sovereign Barber Lounge is a premium bespoke studio dedicated to luxury male grooming, traditional straight-razor therapies, and advanced styling concepts in Gaithersburg, Maryland."
              )}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 bg-stone-900 rounded-full flex items-center justify-center text-stone-400 hover:text-amber-400 transition-colors border border-stone-850">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-stone-900 rounded-full flex items-center justify-center text-stone-400 hover:text-amber-400 transition-colors border border-stone-850">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-amber-500">
              {language === "ru" ? "Адрес в Центре" : language === "de" ? "Innenstadt-Standort" : "Downtown Location"}
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                <span>215 E Montgomery Ave, Gaithersburg, MD 20877</span>
              </li>
              <li>Phone: (301) 555-0199</li>
              <li>Email: concierge@sovereignlounge.com</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold text-amber-500">
              {language === "ru" ? "Юридическая информация" : language === "de" ? "Rechtliches & Service" : "Legal & Concierge"}
            </h4>
            <ul className="space-y-2 text-xs text-stone-500">
              <li><a href="#" className="hover:text-amber-500 transition-colors">{language === "ru" ? "Политика конфиденциальности" : language === "de" ? "Datenschutz" : "Privacy Charter"}</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">{language === "ru" ? "Правила обслуживания" : language === "de" ? "AGB" : "Terms of Grooming"}</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">{language === "ru" ? "Вакансии" : language === "de" ? "Karriere" : "Career Inquiries"}</a></li>
              <li className="pt-2 text-[10px] text-stone-600">
                {language === "ru" ? "© 2026 Sovereign Lounge. Все права защищены." : language === "de" ? "© 2026 Sovereign Lounge. Alle Rechte vorbehalten." : "© 2026 Sovereign Lounge. All rights reserved."}
              </li>
            </ul>
          </div>

        </div>
      </footer>

      {/* Floating Chatbot Assistant */}
      <Chatbot />

    </div>
  );
}
