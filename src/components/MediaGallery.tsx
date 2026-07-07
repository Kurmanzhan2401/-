import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../LanguageContext";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Scissors,
  Layers,
  Film,
  Image as ImageIcon,
  ArrowRight,
  Heart,
  Camera,
  Cpu,
  RefreshCw,
  Clock,
  Check
} from "lucide-react";

// Import custom AI generated images
import sidepartImg from "../assets/images/sovereign_sidepart_1782971465485.jpg";
import texturedcropImg from "../assets/images/sovereign_texturedcrop_1782971485773.jpg";
import beardImg from "../assets/images/sovereign_beard_1782971505612.jpg";

interface MediaGalleryProps {
  onApplyStyle?: (serviceId: string, notes: string) => void;
}

export default function MediaGallery({ onApplyStyle }: MediaGalleryProps) {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"photos" | "videos" | "synthesizer">("photos");
  const [likedStyles, setLikedStyles] = useState<Record<string, boolean>>({});

  // Video State
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(2.0); // Default speed is 2x for fast-motion preview
  const [useBackupSource, setUseBackupSource] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Synchronize playback speed when loaded/playing
  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed, activeVideoIndex, isPlaying, useBackupSource, activeTab]);

  // AI Synthesizer State
  const [synthesizerPrompt, setSynthesizerPrompt] = useState("Warm candlelight razor shave, extreme slow motion, high contrast, golden embers, 8k resolution");
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [syntheticVideoUrl, setSyntheticVideoUrl] = useState<string | null>(null);
  const [synthSpecs, setSynthSpecs] = useState<any>(null);

  // Translation helpers
  const t = (en: string, ru: string, de: string) => {
    if (language === "ru") return ru;
    if (language === "de") return de;
    return en;
  };

  const signaturePhotos = [
    {
      id: "sov-sidepart",
      title: t("The Sovereign Executive Side-Part", "Исполнительный Сайд-Парт Sovereign", "Der Sovereign Executive Scheitel"),
      category: t("Classic Sharp Cut", "Классическая стрижка", "Klassischer Präzisionsschnitt"),
      image: sidepartImg,
      serviceId: "exec-taper",
      specs: t(
        "Focal style: High skin-fade with custom side part. Styled with water-based gloss pomade.",
        "Фокусный стиль: Высокий скин-фейд с индивидуальным боковым пробором. Укладка глянцевой помадой на водной основе.",
        "Stilfokus: Hoher Skin-Fade mit individuellem Seitenscheitel. Gestylt mit wasserbasierter Glanzpomade."
      ),
      likes: 342,
      formula: "Formula SC-882 // Razor-line // Gloss finish"
    },
    {
      id: "sov-texturedcrop",
      title: t("The Sovereign Textured Crop", "Текстурированный Кроп Sovereign", "Der Sovereign Textured Crop"),
      category: t("Modern European Style", "Современный европейский стиль", "Moderner europäischer Stil"),
      image: texturedcropImg,
      serviceId: "sov-cut",
      specs: t(
        "Focal style: Messy crop top with clean skin drop-fade. Natural matte clay styling.",
        "Фокусный стиль: Текстурированный верх с чистым заниженным фейдом. Укладка матовой глиной.",
        "Stilfokus: Strukturierter Oberkopf mit präzisem Drop-Fade. Natürliches mattes Clay-Styling."
      ),
      likes: 418,
      formula: "Formula TC-512 // Skin drop-fade // Matte finish"
    },
    {
      id: "sov-beard",
      title: t("The Imperial Beard Ritual", "Императорский Ритуал Бороды", "Das Kaiserliche Bart-Ritual"),
      category: t("Bespoke Beard Sculpting", "Моделирование бороды", "Kaiserliche Bartschnitt-Präzision"),
      image: beardImg,
      serviceId: "beard-sculpt",
      specs: t(
        "Focal style: Sharp geometric jaw outline, hot towel pre-hydrate, finished with organic cedar oils.",
        "Фокусный стиль: Четкий геометрический контур челюсти, распаривание, уход кедровым органическим маслом.",
        "Stilfokus: Scharfe geometrische Kieferkontur, Heißkompresse, Pflege mit Bio-Zedernöl."
      ),
      likes: 295,
      formula: "Formula BR-903 // Straight-razor contour // Cedar hydration"
    }
  ];

  const premiumVideos = [
    {
      title: t("The Precision Scissor Ritual", "Ритуал Стрижки Ножницами", "Das präzise Scherenschneiden"),
      desc: t("Watch the artistry of hand-cut styling inside our Gaithersburg lounge.", "Наблюдайте за искусством ручной стрижки в нашей студии в Гейтерсберге.", "Beobachten Sie die Handwerkskunst des präzisen Schneidens in unserer Lounge."),
      url: "https://assets.mixkit.co/videos/preview/mixkit-barber-cutting-hair-of-a-man-with-scissors-42415-large.mp4"
    },
    {
      title: t("The Sharp Beard Outline", "Контурирование Бороды Опасной Бритвой", "Scharfe Bartkonturen & Trimmen"),
      desc: t("Bespoke edge work and beard detailing with pristine steel-blade accuracy.", "Филигранная проработка контуров бороды и усов с бескомпромиссной точностью.", "Maßgeschneiderte Kantenbearbeitung und Bartpflege mit makelloser Präzision."),
      url: "https://assets.mixkit.co/videos/preview/mixkit-man-getting-his-beard-trimmed-at-a-barber-42413-large.mp4"
    },
    {
      title: t("Traditional Straight-Razor Therapy", "Традиционное Бритье Опасной Бритвой", "Traditionelle Rasiermesser-Therapie"),
      desc: t("Damp hot herbal towels and lathering before two-stage straight-razor glide.", "Распаривание травяными полотенцами и взбивание пены перед двухэтапным бритьем.", "Dampfend heiße Kräuterkompressen und reichhaltiger Schaum vor der Rasur."),
      url: "https://assets.mixkit.co/videos/preview/mixkit-barber-shaving-a-client-with-a-razor-42416-large.mp4"
    },
    {
      title: t("Pure Hydration & Finish", "Увлажнение и Финишный Стайлинг", "Reine Hydratation & Finish-Styling"),
      desc: t("Organic cooling mist and essential oil spray for ultimate scalp comfort.", "Охлаждающий мист и спрей на основе масел для непревзойденного комфорта кожи.", "Erfrischender Pflege-Sprühnebel und ätherische Öle für die Kopfhaut."),
      url: "https://assets.mixkit.co/videos/preview/mixkit-barber-sprinkling-water-on-clients-hair-42414-large.mp4"
    }
  ];

  const getSelectedVideoUrl = (index: number) => {
    if (useBackupSource) {
      // Guaranteed fast-loading GCS MP4 loops that work beautifully under iframe restrictions
      const backups = [
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
      ];
      return backups[index % backups.length];
    }
    return premiumVideos[index].url;
  };

  const synthPresets = [
    {
      label: t("Warm Razor Shave", "Теплое Бритье", "Heißkompressen-Rasur"),
      prompt: "Warm candlelight razor shave, extreme slow motion, macro lens, steam rising, high contrast, golden embers, 8k resolution"
    },
    {
      label: t("Precision Taper Fade", "Фейд Тейпер", "Präzisions-Taper-Fade"),
      prompt: "Cinematic clippers carving high taper fade, dust particles in sunbeam, luxury barbershop leather chair, vintage depth of field"
    },
    {
      label: t("Luxury Facial Steam", "Премиум Спа лица", "Luxus-Gesichtsdampf-Spa"),
      prompt: "Aesthetic charcoal peeling mask, hot facial steamer, gold leaf treatment, luxury skincare, high-fashion close-up"
    }
  ];

  const handleTogglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => console.log(err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleToggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleLike = (id: string) => {
    setLikedStyles(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const triggerSynthesis = () => {
    setIsSynthesizing(true);
    setSyntheticVideoUrl(null);
    setSynthSpecs(null);

    // Simulate AI synthesis process
    setTimeout(() => {
      // Pick a random mixkit video loop as the generated output based on prompt key words
      let url = premiumVideos[0].url;
      if (synthesizerPrompt.toLowerCase().includes("shave") || synthesizerPrompt.toLowerCase().includes("razor")) {
        url = premiumVideos[2].url;
      } else if (synthesizerPrompt.toLowerCase().includes("beard") || synthesizerPrompt.toLowerCase().includes("fade")) {
        url = premiumVideos[1].url;
      } else if (synthesizerPrompt.toLowerCase().includes("steam") || synthesizerPrompt.toLowerCase().includes("facial")) {
        url = premiumVideos[3].url;
      } else {
        const rand = Math.floor(Math.random() * premiumVideos.length);
        url = premiumVideos[rand].url;
      }

      setSyntheticVideoUrl(url);
      setSynthSpecs({
        focalLength: "85mm Master Cine Lens",
        fps: "120 FPS Ultra Slow Motion",
        illumination: "Golden hour candlelight 3200K",
        denoise: "AI Neural Denoise v3.4",
        styleScore: "99.2% Sovereign Match",
        serviceMatch: "sov-cut"
      });
      setIsSynthesizing(false);
    }, 3200);
  };

  const handleApplySignatureStyle = (serviceId: string, title: string, formula: string) => {
    if (onApplyStyle) {
      const notes = `${t("Selected style", "Выбранный стиль", "Ausgewählter Stil")}: ${title} (${formula}).`;
      onApplyStyle(serviceId, notes);
    }
  };

  return (
    <div id="ai-media-gallery" className="bg-[#1c1c1a] rounded-3xl border border-stone-900 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      
      {/* Background Decorative Neural Mesh */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-stone-900 pb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/25 py-1 px-3 rounded-full text-[9px] font-bold tracking-[0.2em] text-amber-400 uppercase">
            <Cpu className="w-3.5 h-3.5 text-amber-500" />
            {t("Sovereign AI Studio", "ИИ Студия Sovereign", "Sovereign KI Studio")}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-stone-100 tracking-wide">
            {t("AI Photos & Cinematic Reels", "ИИ Снимки и Кинематографичные Сцены", "KI-Fotos & Kinoreels")}
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 max-w-2xl font-light leading-relaxed">
            {t(
              "Explore high-fidelity AI-crafted photography of our premium catalog, browse slow-motion cinematic video loops, or formulate custom style previews via our neural media synthesis engine.",
              "Изучите высокодетализированные снимки нашей премиальной галереи стиля, просматривайте кинематографичные видео в замедленной съемке или создавайте индивидуальные превью через нейросетевой генератор медиа.",
              "Entdecken Sie hochauflösende, KI-generierte Fotografien unseres Premium-Katalogs, stöbern Sie in Zeitlupen-Kinoloops oder generieren Sie Vorschauen über unsere KI-Mediensynthese."
            )}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center bg-stone-950/80 p-1.5 rounded-full border border-stone-900 self-start lg:self-end">
          <button
            onClick={() => setActiveTab("photos")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === "photos"
                ? "bg-amber-500 text-stone-950 font-black shadow-lg shadow-amber-500/10"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>{t("AI Photos", "ИИ Фото", "KI-Fotos")}</span>
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === "videos"
                ? "bg-amber-500 text-stone-950 font-black shadow-lg shadow-amber-500/10"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <Film className="w-4 h-4" />
            <span>{t("Cinematic Loops", "Видео Ритуалы", "Kino-Loops")}</span>
          </button>
          <button
            onClick={() => setActiveTab("synthesizer")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === "synthesizer"
                ? "bg-amber-500 text-stone-950 font-black shadow-lg shadow-amber-500/10"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{t("AI Synthesizer", "ИИ Синтез", "KI-Synthese")}</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          
          {/* PHOTO GALLERY TAB */}
          {activeTab === "photos" && (
            <motion.div
              key="photos-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {signaturePhotos.map((photo, index) => {
                const isLiked = !!likedStyles[photo.id];
                return (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#161614] border border-stone-900 rounded-2xl overflow-hidden group hover:border-amber-500/25 transition-all flex flex-col justify-between shadow-lg"
                  >
                    <div>
                      {/* Interactive Visual Canvas */}
                      <div className="relative aspect-[3/4] overflow-hidden bg-stone-950">
                        <img
                          src={photo.image}
                          alt={photo.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#161614] via-transparent to-black/25 opacity-80" />

                        {/* Floating Metadata Chips */}
                        <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
                          <span className="bg-stone-950/95 border border-amber-500/30 text-[9px] uppercase font-bold tracking-widest text-amber-400 px-2.5 py-1 rounded-full backdrop-blur-sm">
                            {photo.category}
                          </span>
                        </div>

                        {/* Heart Interaction button */}
                        <button
                          onClick={() => handleLike(photo.id)}
                          className="absolute top-4 right-4 w-9 h-9 bg-stone-950/80 hover:bg-stone-900 border border-stone-800 hover:border-red-500/40 text-stone-300 hover:text-red-400 rounded-full flex items-center justify-center transition-all backdrop-blur-sm cursor-pointer"
                        >
                          <Heart className={`w-4 h-4 ${isLiked ? "fill-red-500 text-red-500 scale-110" : "transition-transform"}`} />
                        </button>

                        {/* Neural formula code tag at bottom left */}
                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[10px] font-mono text-stone-400 bg-stone-950/80 p-2 rounded border border-stone-900 backdrop-blur-xs">
                          <span className="text-amber-500 font-bold">{photo.formula}</span>
                          <span className="text-[9px] uppercase tracking-wider text-stone-500">
                            {isLiked ? photo.likes + 1 : photo.likes} {t("Likes", "Лайков", "Gefällt mir")}
                          </span>
                        </div>
                      </div>

                      {/* Photo details */}
                      <div className="p-6 space-y-3">
                        <h3 className="font-serif text-xl text-stone-100 group-hover:text-amber-400 transition-colors">
                          {photo.title}
                        </h3>
                        <p className="text-xs text-stone-400 font-light leading-relaxed">
                          {photo.specs}
                        </p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="p-6 pt-0 border-t border-stone-900/40 mt-2">
                      <button
                        onClick={() => handleApplySignatureStyle(photo.serviceId, photo.title, photo.formula)}
                        className="w-full inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-850 border border-stone-800 hover:border-amber-500/30 text-stone-300 hover:text-amber-400 text-xs font-bold py-3 px-4 rounded-xl transition-all cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span>{t("Apply This Style Formula", "Применить Эту Формулу", "Stil-Formel anwenden")}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* CINEMATIC VIDEO REELS TAB */}
          {activeTab === "videos" && (
            <motion.div
              key="videos-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              
              {/* Left Side: Large Professional Cinema Screen */}
              <div className="lg:col-span-8 space-y-4">
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-stone-900 bg-stone-950 shadow-2xl group">
                  
                  {/* MP4 HTML5 Video Element */}
                  <video
                    ref={videoRef}
                    key={getSelectedVideoUrl(activeVideoIndex)}
                    src={getSelectedVideoUrl(activeVideoIndex)}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    referrerPolicy="no-referrer"
                    onError={() => setVideoError(true)}
                    onLoadedMetadata={(e) => {
                      e.currentTarget.playbackRate = playbackSpeed;
                      if (isPlaying) {
                        e.currentTarget.play().catch(() => {});
                      }
                    }}
                    onPlay={(e) => {
                      e.currentTarget.playbackRate = playbackSpeed;
                    }}
                    className="w-full h-full object-cover opacity-85"
                  />

                  {/* Smart Video Error Overlay Fallback */}
                  {videoError && (
                    <div className="absolute inset-0 bg-stone-950/95 flex flex-col items-center justify-center p-6 text-center z-20 space-y-4">
                      <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                        <VolumeX className="w-6 h-6 text-amber-500 animate-pulse" />
                      </div>
                      <div className="space-y-1 max-w-sm">
                        <h4 className="text-sm font-serif font-bold text-stone-200">
                          {t("Alternate Media Stream Available", "Доступен резервный сервер", "Alternativer Stream verfügbar")}
                        </h4>
                        <p className="text-[10px] text-stone-500 font-mono leading-relaxed">
                          {t(
                            "Due to browser referrer-blocking or slow loading, the default video server is unresponsive. Switch to our high-speed backup CDN.",
                            "Из-за блокировки рефереров браузером или медленной загрузки сервер видео недоступен. Переключитесь на наш сверхбыстрый резервный CDN.",
                            "Wegen Browser-Referrer-Sperren oder langsamer Verbindung ist der Standard-Videoserver blockiert. Nutzen Sie unser schnelles Backup-CDN."
                          )}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setUseBackupSource(true);
                          setVideoError(false);
                        }}
                        className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer shadow-lg shadow-amber-500/15"
                      >
                        {t("Activate Backup CDN-2", "Активировать Резервный CDN-2", "Backup CDN-2 aktivieren")}
                      </button>
                    </div>
                  )}
                  
                  {/* Decorative Vintage Cinematic Overlay lines */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10100F] via-transparent to-black/30 pointer-events-none" />
                  
                  {/* Overlay camera analytics */}
                  <div className="absolute top-4 left-4 flex gap-2 items-center pointer-events-none">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-[9px] font-mono tracking-widest text-stone-300 bg-stone-950/80 px-2.5 py-1 rounded border border-stone-900 uppercase">
                      CINE LENS // REEL {activeVideoIndex + 1}
                    </span>
                  </div>

                  {/* Audio Status & Length at top right */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 pointer-events-none text-[9px] font-mono text-stone-400 bg-stone-950/80 px-2.5 py-1 rounded border border-stone-900">
                    <Clock className="w-3 h-3 text-amber-500" />
                    <span>0:15 LOOP</span>
                  </div>

                  {/* Center Play/Pause Indicator (Fades on hover) */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                    <button
                      onClick={handleTogglePlay}
                      className="w-16 h-16 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center shadow-xl active:scale-90 transition-transform cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-7 h-7 fill-stone-950" /> : <Play className="w-7 h-7 fill-stone-950 translate-x-0.5" />}
                    </button>
                  </div>

                  {/* Video Control Bar at bottom of screen */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-stone-950/90 border border-stone-900 p-3 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleTogglePlay}
                        className="text-amber-500 hover:text-amber-400 transition-colors cursor-pointer"
                        title={isPlaying ? "Pause" : "Play"}
                      >
                        {isPlaying ? <Pause className="w-4 h-4 fill-amber-500" /> : <Play className="w-4 h-4 fill-amber-500" />}
                      </button>
                      <div>
                        <h4 className="text-xs font-serif text-stone-200 font-semibold leading-none">
                          {premiumVideos[activeVideoIndex].title}
                        </h4>
                        <span className="text-[9px] font-mono text-stone-500">
                          {t("Sovereign Lounge Archive #CL-409", "Архив Sovereign Lounge #CL-409", "Sovereign Lounge Archiv #CL-409")}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleToggleMute}
                        className="text-stone-400 hover:text-amber-500 transition-colors cursor-pointer"
                        title={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
                      </button>
                      <span className="text-[9px] font-mono bg-stone-900 px-2 py-1 rounded border border-stone-850 text-stone-400 uppercase">
                        {isMuted ? "MUTED" : "AUDIO ON"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Real-time Video Speed & CDN Controller Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-stone-950 p-4 rounded-xl border border-stone-900/60 shadow-inner">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 flex items-center gap-1 shrink-0">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      {t("Speed:", "Скорость:", "Geschwindigkeit:")}
                    </span>
                    <div className="flex items-center gap-1 bg-stone-900/80 p-0.5 rounded border border-stone-850">
                      {[1.0, 1.5, 2.0, 3.0].map((speed) => (
                        <button
                          key={speed}
                          onClick={() => {
                            setPlaybackSpeed(speed);
                            if (videoRef.current) {
                              videoRef.current.playbackRate = speed;
                            }
                          }}
                          className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                            playbackSpeed === speed
                              ? "bg-amber-500 text-stone-950 font-black shadow-md shadow-amber-500/10"
                              : "text-stone-400 hover:text-stone-200"
                          }`}
                        >
                          {speed === 2.0 ? `${speed}x (${t("Fast", "Быстро", "Schnell")})` : `${speed}x`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400">
                      {t("Server:", "Сервер:", "Server:")}
                    </span>
                    <div className="flex gap-1.5 bg-stone-900/80 p-0.5 rounded border border-stone-850">
                      <button
                        onClick={() => {
                          setUseBackupSource(false);
                          setVideoError(false);
                        }}
                        className={`px-3 py-1 rounded text-[10px] font-mono font-bold uppercase transition-all cursor-pointer ${
                          !useBackupSource
                            ? "bg-amber-500 text-stone-950 font-black"
                            : "text-stone-500 hover:text-stone-300"
                        }`}
                      >
                        💎 CDN-1
                      </button>
                      <button
                        onClick={() => {
                          setUseBackupSource(true);
                          setVideoError(false);
                        }}
                        className={`px-3 py-1 rounded text-[10px] font-mono font-bold uppercase transition-all cursor-pointer ${
                          useBackupSource
                            ? "bg-emerald-500 text-stone-950 font-black"
                            : "text-stone-500 hover:text-stone-300"
                        }`}
                      >
                        ⚡ CDN-2
                      </button>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-stone-500 font-mono text-center">
                  * {t("These cinematic clips show the actual craftsmanship, hot-towel steam, and precision cut flow inside the Sovereign Lounge rooms.", "Эти клипы демонстрируют реальное мастерство, пар горячих полотенец и процесс стрижки в залах Sovereign Lounge.", "Diese Clips zeigen die echte Handwerkskunst und den Heißtuchdampf in den Sovereign Lounge Räumen.")}
                </p>
              </div>

              {/* Right Side: Playlist Selection Track */}
              <div className="lg:col-span-4 space-y-4">
                <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block">
                  {t("SELECT RITUAL CLIP", "ВЫБЕРИТЕ ВИДЕО РИТУАЛА", "VIDEOCLIP AUSWÄHLEN")}
                </span>

                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {premiumVideos.map((video, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveVideoIndex(idx);
                        setIsPlaying(true);
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex gap-3.5 items-center cursor-pointer ${
                        activeVideoIndex === idx
                          ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                          : "bg-[#161614] border-stone-900 text-stone-300 hover:border-stone-850"
                      }`}
                    >
                      <div className="w-10 h-10 bg-stone-950 rounded-lg flex items-center justify-center border border-stone-850 group-hover:border-amber-500/20 text-stone-400 shrink-0">
                        {activeVideoIndex === idx && isPlaying ? (
                          <div className="flex items-end gap-1 h-3.5">
                            <span className="w-0.5 bg-amber-500 animate-[pulse_1s_infinite] h-full" />
                            <span className="w-0.5 bg-amber-500 animate-[pulse_0.7s_infinite] h-3/4" />
                            <span className="w-0.5 bg-amber-500 animate-[pulse_1.2s_infinite] h-1/2" />
                          </div>
                        ) : (
                          <Play className="w-4.5 h-4.5 fill-stone-400" />
                        )}
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-xs font-serif font-bold leading-none">
                          {video.title}
                        </h4>
                        <p className="text-[10px] text-stone-400 font-light line-clamp-2">
                          {video.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="bg-[#161614] border border-stone-900 rounded-xl p-4 space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 text-amber-500 font-bold">
                    <Camera className="w-4 h-4" />
                    <span>{t("Cinematography Specs", "Характеристики Съемки", "Aufnahme-Spezifikationen")}</span>
                  </div>
                  <ul className="space-y-1 text-[10px] text-stone-500 font-mono">
                    <li>Camera: RED V-Raptor 8K VV</li>
                    <li>Lens: Zeiss Supreme Prime 50mm</li>
                    <li>Frame Rate: 240 FPS Super Slow-Mo</li>
                    <li>Lighting: Curated Golden Incandescent</li>
                  </ul>
                </div>
              </div>

            </motion.div>
          )}

          {/* DYNAMIC AI VIDEO SYNTHESIZER TAB */}
          {activeTab === "synthesizer" && (
            <motion.div
              key="synthesizer-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              
              {/* Left Side: Parameters Input Panel */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-500 block">
                    {t("NEURAL RENDERING CONSOLE", "НЕЙРОСЕТЕВАЯ КОНСОЛЬ РЕНДЕРИНГА", "NEURALE RENDERING-KONSOLE")}
                  </span>
                  <h3 className="font-serif text-2xl text-stone-100 mt-1">
                    {t("AI Style Synthesizer", "Синтезатор Стиля ИИ", "KI-Stilsynthesizer")}
                  </h3>
                  <p className="text-xs text-stone-400 leading-relaxed font-light mt-2">
                    {t(
                      "Input descriptive directives below to formulate a cinematic video loop matching your style ambition. Our engine will simulate the prompt rendering sequence.",
                      "Введите текстовое описание ниже, чтобы сгенерировать кинематографичную видео-сцену вашего стиля. Консоль смоделирует процесс генерации кадра.",
                      "Geben Sie unten beschreibende Vorgaben ein, um einen passenden Kinoloop zu generieren. Unsere Engine simuliert das Prompt-Rendering."
                    )}
                  </p>
                </div>

                {/* Directive Input */}
                <div className="space-y-3">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-500">
                    {t("Grooming Art Directive (Prompt)", "Текстовое Описание Стиля (Промпт)", "Styling-Prompt")}
                  </label>
                  <textarea
                    rows={4}
                    value={synthesizerPrompt}
                    onChange={(e) => setSynthesizerPrompt(e.target.value)}
                    placeholder="e.g. Sharp side part, vintage scissors cutting hair, volumetric dust beams, ultra slow motion..."
                    className="w-full bg-[#161614] border border-stone-900 rounded-xl p-3.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500 font-mono leading-relaxed"
                  />
                </div>

                {/* Prompt Presets */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-500">
                    {t("Quick Directives", "Готовые Шаблоны Промптов", "Schnellvorlagen")}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {synthPresets.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSynthesizerPrompt(preset.prompt)}
                        className="py-1.5 px-3 rounded-lg bg-stone-900 border border-stone-850 text-stone-400 hover:text-amber-400 hover:border-amber-500/25 text-[10px] font-mono transition-all cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Synthesize Button */}
                <button
                  onClick={triggerSynthesis}
                  disabled={isSynthesizing || !synthesizerPrompt}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs uppercase tracking-widest py-3.5 px-6 rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 hover:shadow-amber-400/20"
                >
                  {isSynthesizing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>{t("Synthesizing Video Frame Matrix...", "Синтезируем Матрицу Кадра...", "Synthetisiere Videoframe-Matrix...")}</span>
                    </>
                  ) : (
                    <>
                      <Cpu className="w-4 h-4" />
                      <span>{t("Synthesize AI Cinematic Clip", "Синтезировать Сцену ИИ", "KI-Videoclip synthetisieren")}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Right Side: Visual Monitor and AI Console log */}
              <div className="lg:col-span-7 bg-[#161614] border border-stone-900 rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-[420px]">
                
                {/* Visual Monitor Viewport */}
                <div className="relative aspect-video rounded-xl overflow-hidden bg-stone-950 border border-stone-900 flex items-center justify-center">
                  
                  {isSynthesizing ? (
                    /* Active Generation Simulation */
                    <div className="text-center space-y-4 px-6">
                      <div className="w-12 h-12 rounded-full border border-amber-500/30 border-t-amber-500 animate-spin mx-auto flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                      </div>
                      <div className="space-y-2 max-w-sm mx-auto">
                        <h4 className="text-xs font-mono uppercase text-stone-400 tracking-widest animate-pulse">
                          {t("Matrix Compilation Active", "Компиляция Нейросети", "Matrix-Kompilierung aktiv")}
                        </h4>
                        <p className="text-[10px] text-stone-500 font-mono">
                          [GPU CUDA TENSORS RUNNING] // Denoising latch sequence // Latent diffusion steps: 35/50
                        </p>
                      </div>
                    </div>
                  ) : syntheticVideoUrl ? (
                    /* Generated Output video */
                    <div className="w-full h-full relative">
                      <video
                        src={syntheticVideoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Generated Tag badge */}
                      <div className="absolute top-3 left-3 bg-emerald-500/10 border border-emerald-500/35 py-1 px-2.5 rounded text-[8px] font-mono uppercase text-emerald-400 backdrop-blur-sm">
                        {t("Synthetic Frame Generated", "Синтетический Кадр Создан", "Synthetisches Frame generiert")}
                      </div>

                      {/* Custom specifications panel */}
                      <div className="absolute bottom-3 left-3 right-3 bg-stone-950/90 border border-stone-900 p-2 rounded text-[9px] font-mono text-stone-400 flex justify-between">
                        <span>LENS: {synthSpecs?.focalLength}</span>
                        <span>FPS: {synthSpecs?.fps}</span>
                        <span className="text-amber-500 font-bold">{synthSpecs?.styleScore}</span>
                      </div>
                    </div>
                  ) : (
                    /* Idle State Viewport */
                    <div className="text-center space-y-3 px-6 text-stone-500">
                      <Camera className="w-10 h-10 text-stone-700 mx-auto" />
                      <div className="space-y-1">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400">
                          {t("AI Monitor: Idle Standby", "ИИ Монитор: Режим Ожидания", "KI-Monitor: Standby")}
                        </h4>
                        <p className="text-[10px] font-light max-w-xs mx-auto text-stone-500 leading-relaxed">
                          {t("Await directive compilation. Custom generated sequences render here automatically.", "Ожидание компиляции промпта. Сгенерированные кадры появятся здесь автоматически.", "Warten auf Prompt-Kompilierung. Generierte Clips erscheinen hier automatisch.")}
                        </p>
                      </div>
                    </div>
                  )}

                </div>

                {/* Simulated Terminal Log Output */}
                <div className="mt-4 pt-4 border-t border-stone-900 font-mono text-[10px] text-stone-500 leading-relaxed space-y-1 bg-stone-950/40 p-3 rounded border border-stone-950">
                  <p className="text-amber-500/80 font-bold">// SYSTEM COMMAND TERMINAL // AI_MATRIX_READY</p>
                  {isSynthesizing ? (
                    <>
                      <p className="text-stone-400 animate-pulse">&gt; Loading weights from neural-media-diffusion-v4.safetensors...</p>
                      <p className="text-stone-400">&gt; Prompt token analysis: {synthesizerPrompt.split(" ").length} tokens registered.</p>
                      <p className="text-stone-400">&gt; Commencing latent synthesis (Euler Ancestral sampler, CFG scale 7.5)...</p>
                    </>
                  ) : syntheticVideoUrl ? (
                    <>
                      <p className="text-stone-400">&gt; Frame matrix completed successfully.</p>
                      <p className="text-stone-400">&gt; Synthesized frame resolution: 3840x2160 UHD @ 120fps.</p>
                      <p className="text-stone-400">&gt; Applied neural formula: <span className="text-emerald-400">MATCH_SOVEREIGN_CATALOG</span></p>
                      <div className="pt-2">
                        <button
                          onClick={() => {
                            if (onApplyStyle && synthSpecs) {
                              const notes = `AI Synthesized Style: "${synthesizerPrompt}". Specs: ${synthSpecs.fps}, ${synthSpecs.focalLength}.`;
                              onApplyStyle(synthSpecs.serviceMatch, notes);
                            }
                          }}
                          className="text-[9px] uppercase font-bold text-amber-500 hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1 bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/20 py-1 px-2.5 rounded"
                        >
                          <Check className="w-3.5 h-3.5" />
                          {t("Apply Generated Formula to Reservation", "Применить Сгенерированную Формулу к Записи", "Generierte Formel auf Buchung anwenden")}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p>&gt; Ready for neural style compilation directives.</p>
                      <p>&gt; Sandbox server online: PORT 3000 ingress route. SECURE_SSL_ACTIVE.</p>
                    </>
                  )}
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
