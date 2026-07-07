import React, { createContext, useContext, useState, ReactNode } from "react";
import { Barber, Service } from "./types";

export type Language = "en" | "ru" | "de";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  translatedBarbers: Barber[];
  translatedServices: Service[];
  translatedFaceShapes: string[];
  translatedHairTextures: string[];
  translatedStylePreferences: string[];
  translatedHairLengths: string[];
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

// Key-value dictionary for UI static text
const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Nav & Header
    "nav.services": "Services",
    "nav.advisor": "AI Advisor",
    "nav.barbers": "Master Barbers",
    "nav.ledger": "Ledger",
    "nav.map": "Map",
    "nav.bookings": "My Bookings",
    "btn.bookNow": "Book Now",
    "status.live": "LIVE",

    // Hero
    "hero.subtitle": "Bespoke Barbering Experience",
    "hero.title": "Where Tradition Meets Master Craftsmanship",
    "hero.desc": "Experience grooming refined for the modern sovereign. From classic cuts to advanced hair styling formulas guided by artificial intelligence.",
    "hero.explore": "Explore Services",
    "hero.consult": "Consult AI Stylist",

    // Services Section
    "services.badge": "Curated Grooming",
    "services.title": "Signature Service Menu",
    "services.desc": "Each session is an uncompromising ritual of precision cutting, premium conditioning, and hot towel relaxation.",
    "services.tabAll": "All Rituals",
    "services.tabHaircuts": "Haircuts",
    "services.tabBeard": "Beard & Shaves",
    "services.tabSpa": "Spa & Grooming",
    "services.mins": "mins",
    "services.reserve": "Reserve Style",

    // AI Style Advisor
    "advisor.badge": "Neural Style Coordinator",
    "advisor.title": "AI Grooming Formula Generator",
    "advisor.desc": "Leverage our advanced stylist model to analyze your face shape, hair texture, and style preferences to generate a tailored luxury grooming blueprint.",
    "advisor.formTitle": "Grooming Parameter Input",
    "advisor.faceShape": "Face Architecture Shape",
    "advisor.hairTexture": "Hair Texture Class",
    "advisor.stylePref": "Primary Style Ambition",
    "advisor.hairLength": "Target Length Standard",
    "advisor.btnActive": "Generating Sovereign Formulation...",
    "advisor.btnGenerate": "Formulate Bespoke Style Recommendation",
    "advisor.recTitle": "Formulated Grooming Blueprint",
    "advisor.recSubtitle": "Tailored Styling Plan",
    "advisor.recommendedCut": "Recommended Cut",
    "advisor.beardRec": "Beard & Facial Styling",
    "advisor.complementary": "Complementary Ritual",
    "advisor.applyBtn": "Apply Blueprint to Booking Form",

    // Barbers Section
    "barbers.badge": "Artisans in Residence",
    "barbers.title": "Sovereign Master Barbers",
    "barbers.desc": "Meet our roster of seasoned visual architects. Every barber brings decades of combined expertise and strict dedication to their craft.",
    "barbers.specialties": "Core Specialties",

    // Ledger / Reviews
    "reviews.badge": "The Guest Ledger",
    "reviews.title": "Words From The Sovereigns",
    "reviews.desc": "Read unfiltered feedback left by the distinguished gentlemen and guests who frequent our Gaithersburg lounge.",
    "reviews.postTitle": "Affix Your Experience to the Ledger",
    "reviews.fullName": "Your Distinguished Name",
    "reviews.fullNamePlaceholder": "e.g., Arthur Pendragon",
    "reviews.serviceReceived": "Select Service Received",
    "reviews.rating": "Your Experience Rating",
    "reviews.comment": "Your Personal Testimonial",
    "reviews.commentPlaceholder": "Describe the craft, attention, and feeling of your lounge experience...",
    "reviews.btnSubmit": "Register in Ledger",
    "reviews.btnSubmitting": "Recording experience...",
    "reviews.latestHeader": "Recently Recorded Testimonials",

    // Booking Form
    "booking.badge": "Secure Roster Slots",
    "booking.title": "Reserve Your Appointment",
    "booking.desc": "Select your service, barber, and preferred time slot. Our team will prepare the styling station specifically for your arrival.",
    "booking.guestInfo": "1. Guest Identification",
    "booking.fullName": "Full Name",
    "booking.email": "Email Address",
    "booking.phone": "Phone Number",
    "booking.appointmentDetails": "2. Appointment Formulation",
    "booking.selectService": "Select Service",
    "booking.selectBarber": "Assign Master Barber",
    "booking.date": "Preferred Date",
    "booking.time": "Reserve Time Slot",
    "booking.customNotes": "Custom Styling Formulations & Notes",
    "booking.notesPlaceholder": "Mention specific styles, current hair issues, or the AI recommendation formula you applied...",
    "booking.btnSubmitting": "Securing Your Slot in Firestore...",
    "booking.btnSubmit": "Confirm Appointment",
    "booking.successTitle": "Appointment Successfully Secured",
    "booking.successSubtitle": "We await your sovereign arrival.",
    "booking.successDesc1": "Your appointment is registered in our database. Present your email upon arrival at our Downtown Gaithersburg lounge.",
    "booking.successDesc2": "A dedicated master barber has reserved your selected time.",
    "booking.buttonNew": "Formulate Another Booking",

    // Map Section
    "map.badge": "Bespoke Location Map",
    "map.title": "Sovereign Lounge Location",
    "map.desc": "Situated in the premium district of Downtown Gaithersburg, Maryland. Switch between light and dark map themes for your travel preference.",
    "map.light": "Light Map",
    "map.dark": "Dark Map",
    "map.venueAddress": "Premium Venue Address",
    "map.salon": "Gaithersburg Salon",
    "map.hours": "Hours",
    "map.hotline": "Hotline",
    "map.conciergeDesk": "Concierge Desk",
    "map.coordinator": "Travel Coordinator",
    "map.estimator": "Sovereign Route Estimator",
    "map.estimatorDesc": "Enter your starting town to estimate driving time and optimal routes.",
    "map.estimateInput": "e.g., Rockville, Bethesda, Germantown...",
    "map.estDistance": "Est. Distance",
    "map.optRoute": "Optimal Route",
    "map.mapping": "Mapping optimal lanes...",
    "map.buttonLaunch": "Launch Navigation in Maps",
    "map.easyParking": "Easy Parking",
    "map.adaAccess": "ADA Access",

    // Chatbot
    "chat.welcome": "Welcome to The Sovereign Lounge. I am your personal Sovereign Concierge. How may I assist you with your grooming query, location directions, or booking today?",
    "chat.online": "Online Assistant",
    "chat.placeholder": "Ask Sovereign Concierge...",
    "chat.header": "Sovereign Concierge",
    "chat.quickInquiries": "Quick Inquiries",
    "chat.locQuery": "Where are you located?",
    "chat.hoursQuery": "What are your operating hours?",
    "chat.servQuery": "What grooming services do you offer?",
    "chat.styleQuery": "Help me select a signature style",

    // Footer
    "footer.rights": "The Sovereign Barber Lounge. All Rights Reserved. Refined Craftsmanship.",
    "footer.hours": "Lounge Schedule",
    "footer.monSat": "Mon - Sat: 9:00 AM - 8:00 PM",
    "footer.sun": "Sunday: Closed / R&R",
    "footer.contact": "Concierge Contact",
    "footer.address": "215 E Montgomery Ave, Gaithersburg, MD 20877"
  },
  ru: {
    // Nav & Header
    "nav.services": "Услуги",
    "nav.advisor": "ИИ Советник",
    "nav.barbers": "Мастера",
    "nav.ledger": "Отзывы",
    "nav.map": "Карта",
    "nav.bookings": "Мои Записи",
    "btn.bookNow": "Записаться",
    "status.live": "LIVE",

    // Hero
    "hero.subtitle": "Эксклюзивный мужской уход",
    "hero.title": "Где традиции встречаются с искусством",
    "hero.desc": "Испытайте безупречный уход, созданный для современных мужчин. От классических стрижек до передовых формул стиля, разработанных при поддержке искусственного интеллекта.",
    "hero.explore": "Выбрать Услуги",
    "hero.consult": "Консультация ИИ",

    // Services Section
    "services.badge": "Искусство ухода",
    "services.title": "Меню Наших Услуг",
    "services.desc": "Каждый визит — это бескомпромиссный ритуал точной стрижки, премиального ухода и расслабления с горячим полотенцем.",
    "services.tabAll": "Все Ритуалы",
    "services.tabHaircuts": "Стрижки",
    "services.tabBeard": "Борода и Бритье",
    "services.tabSpa": "Спа и Уход",
    "services.mins": "мин",
    "services.reserve": "Выбрать этот стиль",

    // AI Style Advisor
    "advisor.badge": "Нейросетевой Стилист",
    "advisor.title": "Генератор Формулы Стиля ИИ",
    "advisor.desc": "Используйте нашу передовую модель искусственного интеллекта для анализа формы вашего лица, текстуры волос и личных предпочтений, чтобы создать персонализированный план стиля.",
    "advisor.formTitle": "Параметры Вашего Облика",
    "advisor.faceShape": "Форма Вашего Лица",
    "advisor.hairTexture": "Текстура Ваших Волос",
    "advisor.stylePref": "Желаемое Направление Стиля",
    "advisor.hairLength": "Длина Волос",
    "advisor.btnActive": "Создаем индивидуальную формулу...",
    "advisor.btnGenerate": "Сгенерировать Формулу Ухода",
    "advisor.recTitle": "Персональная Формула Стиля",
    "advisor.recSubtitle": "Индивидуальные рекомендации",
    "advisor.recommendedCut": "Рекомендуемая Стрижка",
    "advisor.beardRec": "Оформление бороды и усов",
    "advisor.complementary": "Дополнительный ритуал",
    "advisor.applyBtn": "Перенести формулу в бланк записи",

    // Barbers Section
    "barbers.badge": "Наши Мастера",
    "barbers.title": "Творцы Нашего Салона",
    "barbers.desc": "Познакомьтесь с нашей командой опытных барберов. Каждый из них обладает многолетним опытом и предан своему делу.",
    "barbers.specialties": "Основные Направления",

    // Ledger / Reviews
    "reviews.badge": "Книга Отзывов",
    "reviews.title": "Голоса Наших Гостей",
    "reviews.desc": "Прочитайте честные отзывы, оставленные нашими гостями, посетившими наш салон в Гейтерсберге.",
    "reviews.postTitle": "Оставить Отзыв в Книге",
    "reviews.fullName": "Ваше Достопочтенное Имя",
    "reviews.fullNamePlaceholder": "например, Артур Пендрагон",
    "reviews.serviceReceived": "Выберите Полученную Услугу",
    "reviews.rating": "Ваша Оценка Опыта",
    "reviews.comment": "Ваши Личные Впечатления",
    "reviews.commentPlaceholder": "Опишите мастерство, внимание к деталям и общую атмосферу визита...",
    "reviews.btnSubmit": "Оставить Отзыв",
    "reviews.btnSubmitting": "Запись отзыва...",
    "reviews.latestHeader": "Последние Записанные Отзывы",

    // Booking Form
    "booking.badge": "Бронирование Времени",
    "booking.title": "Записаться на Сеанс",
    "booking.desc": "Выберите желаемую услугу, мастера и время. Наша команда заранее подготовит кресло и все необходимое к вашему визиту.",
    "booking.guestInfo": "1. Контактная Информация",
    "booking.fullName": "Имя и Фамилия",
    "booking.email": "Электронная Почта",
    "booking.phone": "Номер Телефона",
    "booking.appointmentDetails": "2. Детали Записи",
    "booking.selectService": "Выберите Услугу",
    "booking.selectBarber": "Выберите Мастера",
    "booking.date": "Желаемая Дата",
    "booking.time": "Выберите Время",
    "booking.customNotes": "Особые Пожелания и Приметы Стиля",
    "booking.notesPlaceholder": "Укажите свои пожелания или скопируйте сюда формулу стиля от ИИ-советника...",
    "booking.btnSubmitting": "Сохраняем бронь в Firestore...",
    "booking.btnSubmit": "Подтвердить Запись",
    "booking.successTitle": "Запись Успешно Подтверждена",
    "booking.successSubtitle": "С нетерпением ждем вашего визита.",
    "booking.successDesc1": "Ваша запись сохранена в базе данных. Пожалуйста, назовите свое имя или покажите почту администратору при входе.",
    "booking.successDesc2": "Выбранный мастер зарезервировал указанное время исключительно под ваш визит.",
    "booking.buttonNew": "Создать Новую Запись",

    // Map Section
    "map.badge": "Интерактивная Карта",
    "map.title": "Где Нас Найти",
    "map.desc": "Мы находимся в престижном районе Даунтаун Гейтерсберг, штат Мэриленд. Вы можете переключать дневную и ночную тему карты.",
    "map.light": "Светлая Карта",
    "map.dark": "Темная Карта",
    "map.venueAddress": "Адрес Салона",
    "map.salon": "Салон в Гейтерсберге",
    "map.hours": "Часы Работы",
    "map.hotline": "Телефон",
    "map.conciergeDesk": "Служба Заботы",
    "map.coordinator": "Маршрутный Координатор",
    "map.estimator": "Калькулятор Маршрута",
    "map.estimatorDesc": "Введите ваш город отправления, чтобы узнать примерное время пути и лучшие дороги.",
    "map.estimateInput": "напр., Rockville, Bethesda, Germantown...",
    "map.estDistance": "Расстояние",
    "map.optRoute": "Рекомендуемый Путь",
    "map.mapping": "Рассчитываем оптимальные полосы...",
    "map.buttonLaunch": "Открыть в Google Навигаторе",
    "map.easyParking": "Удобная Парковка",
    "map.adaAccess": "Доступная Среда",

    // Chatbot
    "chat.welcome": "Приветствуем в The Sovereign Lounge. Я ваш персональный консьерж. Чем я могу помочь вам в вопросах ухода, местоположения или записи сегодня?",
    "chat.online": "Помощник Онлайн",
    "chat.placeholder": "Спросить консьержа...",
    "chat.header": "Консьерж Sovereign",
    "chat.quickInquiries": "Быстрые Вопросы",
    "chat.locQuery": "Где вы находитесь?",
    "chat.hoursQuery": "Как вы работаете?",
    "chat.servQuery": "Какие услуги вы предлагаете?",
    "chat.styleQuery": "Помогите выбрать стиль",

    // Footer
    "footer.rights": "The Sovereign Barber Lounge. Все права защищены. Безупречное мастерство.",
    "footer.hours": "Часы Приема",
    "footer.monSat": "Пн - Сб: 9:00 - 20:00",
    "footer.sun": "Воскресенье: Выходной",
    "footer.contact": "Связаться с Нами",
    "footer.address": "215 E Montgomery Ave, Gaithersburg, MD 20877"
  },
  de: {
    // Nav & Header
    "nav.services": "Dienstleistungen",
    "nav.advisor": "KI-Berater",
    "nav.barbers": "Meisterbarbiere",
    "nav.ledger": "Buch",
    "nav.map": "Karte",
    "nav.bookings": "Meine Buchungen",
    "btn.bookNow": "Jetzt buchen",
    "status.live": "LIVE",

    // Hero
    "hero.subtitle": "Exklusives Barber-Erlebnis",
    "hero.title": "Wo Tradition auf Meisterhandwerk trifft",
    "hero.desc": "Erleben Sie Pflege, die für den modernen Souverän verfeinert wurde. Von klassischen Schnitten bis hin zu fortschrittlichen Haarstyling-Formeln, gesteuert von künstlicher Intelligenz.",
    "hero.explore": "Dienste erkunden",
    "hero.consult": "KI-Stylist fragen",

    // Services Section
    "services.badge": "Kuratierte Pflege",
    "services.title": "Unser Service-Menü",
    "services.desc": "Jede Sitzung ist ein kompromissloses Ritual aus präzisem Haarschnitt, erstklassiger Pflege und Entspannung mit heißen Handtüchern.",
    "services.tabAll": "Alle Rituale",
    "services.tabHaircuts": "Haarschnitte",
    "services.tabBeard": "Bart & Rasuren",
    "services.tabSpa": "Spa & Pflege",
    "services.mins": "Min",
    "services.reserve": "Diesen Stil wählen",

    // AI Style Advisor
    "advisor.badge": "Nutzung der KI-Stilkoordination",
    "advisor.title": "KI-Pflegeformel-Generator",
    "advisor.desc": "Nutzen Sie unser hochentwickeltes Stylisten-Modell, um Ihre Gesichtsform, Haartextur und Stilpräferenzen zu analysieren und ein maßgeschneidertes Pflege-Konzept zu erstellen.",
    "advisor.formTitle": "Pflegeparameter-Eingabe",
    "advisor.faceShape": "Gesichtsarchitektur-Form",
    "advisor.hairTexture": "Haartextur-Klasse",
    "advisor.stylePref": "Hauptstil-Ambition",
    "advisor.hairLength": "Ziel-Haarlänge",
    "advisor.btnActive": "Generiere personalisierte Rezeptur...",
    "advisor.btnGenerate": "Maßgeschneiderte Empfehlung formulieren",
    "advisor.recTitle": "Formulierter Pflege-Bauplan",
    "advisor.recSubtitle": "Maßgeschneiderter Styling-Plan",
    "advisor.recommendedCut": "Empfohlener Schnitt",
    "advisor.beardRec": "Bart- und Gesichtsstyling",
    "advisor.complementary": "Ergänzendes Ritual",
    "advisor.applyBtn": "Bauplan auf Buchungsformular anwenden",

    // Barbers Section
    "barbers.badge": "Künstler vor Ort",
    "barbers.title": "Sovereign Meisterbarbiere",
    "barbers.desc": "Lernen Sie unser Team erfahrener visueller Architekten kennen. Jeder Barbier bringt jahrzehntelange Erfahrung und absolute Hingabe mit.",
    "barbers.specialties": "Spezialgebiete",

    // Ledger / Reviews
    "reviews.badge": "Das Gästebuch",
    "reviews.title": "Stimmen unserer Souveräne",
    "reviews.desc": "Lesen Sie ungefiltertes Feedback von den angesehenen Herren und Gästen, die unsere Lounge in Gaithersburg besuchen.",
    "reviews.postTitle": "Tragen Sie Ihr Erlebnis ins Gästebuch ein",
    "reviews.fullName": "Ihr angesehener Name",
    "reviews.fullNamePlaceholder": "z. B. Arthur Pendragon",
    "reviews.serviceReceived": "Erhaltene Dienstleistung",
    "reviews.rating": "Ihre Bewertung des Erlebnisses",
    "reviews.comment": "Ihr persönliches Zeugnis",
    "reviews.commentPlaceholder": "Beschreiben Sie das Handwerk, die Aufmerksamkeit und die Atmosphäre Ihres Lounge-Besuchs...",
    "reviews.btnSubmit": "Im Gästebuch eintragen",
    "reviews.btnSubmitting": "Erlebnis wird aufgezeichnet...",
    "reviews.latestHeader": "Zuletzt eingetragene Bewertungen",

    // Booking Form
    "booking.badge": "Sichern Sie sich Ihren Termin",
    "booking.title": "Reservieren Sie Ihren Termin",
    "booking.desc": "Wählen Sie Ihren Dienst, Ihren Barbier und Ihr bevorzugtes Zeitfenster. Unser Team bereitet die Styling-Station speziell für Ihre Ankunft vor.",
    "booking.guestInfo": "1. Identifikation des Gastes",
    "booking.fullName": "Vollständiger Name",
    "booking.email": "E-Mail-Adresse",
    "booking.phone": "Telefonnummer",
    "booking.appointmentDetails": "2. Terminformulierung",
    "booking.selectService": "Dienstleistung auswählen",
    "booking.selectBarber": "Meisterbarbier zuweisen",
    "booking.date": "Bevorzugtes Datum",
    "booking.time": "Zeitfenster reservieren",
    "booking.customNotes": "Eigene Styling-Wünsche & Notizen",
    "booking.notesPlaceholder": "Nennen Sie bestimmte Stile, Haarprobleme oder die angewendete KI-Empfehlungsformel...",
    "booking.btnSubmitting": "Termin wird in Firestore gesichert...",
    "booking.btnSubmit": "Termin bestätigen",
    "booking.successTitle": "Termin erfolgreich gesichert",
    "booking.successSubtitle": "Wir erwarten Ihre souveräne Ankunft.",
    "booking.successDesc1": "Ihr Termin ist in unserer Datenbank registriert. Bitte nennen Sie Ihre E-Mail bei der Ankunft in unserer Lounge in Gaithersburg.",
    "booking.successDesc2": "Ein engagierter Meisterbarbier hat die ausgewählte Zeit exklusiv für Sie reserviert.",
    "booking.buttonNew": "Einen weiteren Termin vereinbaren",

    // Map Section
    "map.badge": "Maßgeschneiderter Lageplan",
    "map.title": "Sovereign Lounge Standort",
    "map.desc": "Im exklusiven Viertel der Innenstadt von Gaithersburg, Maryland. Wechseln Sie für Ihre Anreise nach Wunsch zwischen hellen und dunklen Kartenthemen.",
    "map.light": "Helle Karte",
    "map.dark": "Dunkle Karte",
    "map.venueAddress": "Adresse des Veranstaltungsortes",
    "map.salon": "Gaithersburg Salon",
    "map.hours": "Öffnungszeiten",
    "map.hotline": "Hotline",
    "map.conciergeDesk": "Empfang",
    "map.coordinator": "Reisekoordinator",
    "map.estimator": "Sovereign Routenplaner",
    "map.estimatorDesc": "Geben Sie Ihren Startort ein, um Fahrtzeit und optimale Routen zu schätzen.",
    "map.estimateInput": "z. B. Rockville, Bethesda, Germantown...",
    "map.estDistance": "Geschätzte Distanz",
    "map.optRoute": "Optimale Route",
    "map.mapping": "Berechne optimale Spuren...",
    "map.buttonLaunch": "In Google Maps navigieren",
    "map.easyParking": "Einfaches Parken",
    "map.adaAccess": "Barrierefreier Zugang",

    // Chatbot
    "chat.welcome": "Willkommen in der Sovereign Lounge. Ich bin Ihr persönlicher Sovereign Concierge. Wie kann ich Ihnen heute bei Fragen zu Pflege, Anfahrt oder Buchung helfen?",
    "chat.online": "Online-Assistent",
    "chat.placeholder": "Sovereign Concierge fragen...",
    "chat.header": "Sovereign Concierge",
    "chat.quickInquiries": "Schnellanfragen",
    "chat.locQuery": "Wo befinden Sie sich?",
    "chat.hoursQuery": "Wie sind Ihre Öffnungszeiten?",
    "chat.servQuery": "Welche Pflegedienste bieten Sie an?",
    "chat.styleQuery": "Helfen Sie mir, einen passenden Stil zu wählen",

    // Footer
    "footer.rights": "The Sovereign Barber Lounge. Alle Rechte vorbehalten. Raffiniertes Handwerk.",
    "footer.hours": "Öffnungszeiten",
    "footer.monSat": "Mon - Sam: 9:00 - 20:00 Uhr",
    "footer.sun": "Sonntag: Geschlossen",
    "footer.contact": "Empfangskontakt",
    "footer.address": "215 E Montgomery Ave, Gaithersburg, MD 20877"
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("sovereign_lang") as Language;
    return saved === "en" || saved === "ru" || saved === "de" ? saved : "en";
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("sovereign_lang", lang);
  };

  const t = (key: string): string => {
    return TRANSLATIONS[language]?.[key] || TRANSLATIONS["en"]?.[key] || key;
  };

  // Translated dynamic records
  const translatedBarbers: Barber[] = [
    {
      id: "marcus",
      name: "Marcus Thorne",
      role: language === "ru" 
        ? "Шеф-барбер и Основатель" 
        : language === "de" 
        ? "Hauptbarbier & Gründer" 
        : "Master Barber & Founder",
      rating: 4.9,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop",
      bio: language === "ru"
        ? "Более 15 лет виртуозного владения ножницами и преданности классическому стилю. Маркус основал The Sovereign, чтобы вернуть искусство роскошного бритья в Гейтерсберг. Его визитная карточка — филигранная проработка контуров опасной бритвой и индивидуальные фейды."
        : language === "de"
        ? "Mit über 15 Jahren Erfahrung in erstklassiger Scherenarbeit und klassischer Pflege gründete Marcus das Sovereign, um die Kunst des luxuriösen Barbierens nach Gaithersburg zurückzubringen. Sein Markenzeichen sind präzise Nackenrasuren mit dem Rasiermesser und maßgeschneiderte Taper-Profile."
        : "With over 15 years in master scissor work and classic grooming, Marcus founded The Sovereign to restore the art of luxury barbering to Gaithersburg. His signature is precision razor neck clean-ups and custom taper profiles.",
      specialties: language === "ru"
        ? ["Классическая стрижка ножницами", "Фирменный Sovereign Cut", "Окантовка опасной бритвой"]
        : language === "de"
        ? ["Klassische Scherenarbeit", "Sovereign Signature Schnitte", "Messerschnitt-Nackenfinish"]
        : ["Classic Scissor Work", "Sovereign Signature Cuts", "Razor Neck Finishes"]
    },
    {
      id: "sophia",
      name: "Sophia Sterling",
      role: language === "ru" 
        ? "Старший стилист и дизайнер" 
        : language === "de" 
        ? "Senior Stylistin & Designerin" 
        : "Senior Stylist & Designer",
      rating: 4.8,
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop",
      bio: language === "ru"
        ? "София специализируется на ультрасовременных скин-фейдах, текстурированных кропах и трендовом дизайне. Опираясь на лондонскую школу дизайна волос, она создает стрижки, идеально дополняющие архитектуру лица."
        : language === "de"
        ? "Sophia ist spezialisiert auf ultramoderne Skin Fades, strukturierte French Crops und zeitgenössische Stile. Basierend auf ihrer Ausbildung im Haardesign in London entwirft sie Schnitte, die perfekt zur Gesichtsanatomie passen."
        : "Sophia specializes in ultra-modern skin fades, textured French crops, and contemporary styles. Drawing from her hair design training in London, she crafts cuts that complement face architecture perfectly.",
      specialties: language === "ru"
        ? ["Скин фейды", "Текстурированный кроп", "Современный креативный стайлинг"]
        : language === "de"
        ? ["Skin Fades", "Texturierte French Crops", "Modernes Design-Styling"]
        : ["Skin Fades", "Textured Crops", "Modern Design Styling"]
    },
    {
      id: "jordan",
      name: "Jordan Vance",
      role: language === "ru" 
        ? "Мастер бритья и эксперт по бороде" 
        : language === "de" 
        ? "Rasur- & Bart-Spezialist" 
        : "Master Shave & Beard Artisan",
      rating: 4.9,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop",
      bio: language === "ru"
        ? "Повелитель королевского бритья опасной бритвой. Джордан сочетает традиционные турецкие банные традиции с современным контрастным криомассажем лица. Если вам нужен идеальный силуэт бороды, Джордан — ваш архитектор."
        : language === "de"
        ? "Der Meister der klassischen Rasur mit dem Rasiermesser. Jordan verbindet traditionelle türkische Pflegemethoden mit luxuriösen Kaltstein-Therapien. Wenn Sie einen Bart haben, ist Jordan Ihr Architekt."
        : "The sovereign of straight razor shaves. Jordan brings old-school Turkish grooming methods together with luxury cold-stone therapies. If you have a beard, Jordan is your architect.",
      specialties: language === "ru"
        ? ["Королевское бритье с горячим полотенцем", "Скульптурирование бороды", "Спа для кожи головы"]
        : language === "de"
        ? ["Königliche Heißtuchrasur", "Bartschnitt & Konturen", "Kopfhautmassage & Spa"]
        : ["Hot Towel Royal Shaves", "Beard Sculpting", "Scalp Massages & Spa"]
    }
  ];

  const translatedServices: Service[] = [
    {
      id: "sov-cut",
      name: language === "ru" ? "Стрижка Sovereign" : language === "de" ? "Der Sovereign-Schnitt" : "The Sovereign Cut",
      duration: 45,
      price: 55,
      category: "haircuts",
      description: language === "ru"
        ? "Наша фирменная премиальная стрижка. Включает персональную консультацию, расслабляющее двойное мытье с маслом чайного дерева, распаривание шеи горячим полотенцем, укладку феном и нанесение помады элитного класса."
        : language === "de"
        ? "Unser luxuriöser Signature-Haarschnitt. Inklusive Beratung, doppelter entspannender Teebaum-Haarwäsche, warmem Nackenkompressen-Finish, Föhnen und Premium-Pomaden-Styling."
        : "Our signature luxury haircut. Includes client consultation, double relaxing tea tree shampoo wash, hot towel neck clean, blow-dry finish, and premium pomade style."
    },
    {
      id: "exec-taper",
      name: language === "ru" ? "Исполнительный тейпер" : language === "de" ? "Der Executive-Taper" : "The Executive Taper",
      duration: 35,
      price: 45,
      category: "haircuts",
      description: language === "ru"
        ? "Абсолютно четкие контуры, деликатное мытье головы и проработка переходов. Идеально для поддержания безупречного делового вида."
        : language === "de"
        ? "Präzise Nacken- und Seitenrasur, Haarkonturen und Haarwäsche. Perfekt abgestimmt auf professionelle, scharfe Optik."
        : "Precise taper, razor line-up, and hair washing. Tailored for sharp professional upkeep."
    },
    {
      id: "classic-trim",
      name: language === "ru" ? "Классическая стрижка и мытье" : language === "de" ? "Klassischer Schnitt & Wäsche" : "Classic Trim & Wash",
      duration: 30,
      price: 40,
      category: "haircuts",
      description: language === "ru"
        ? "Классическая мужская стрижка с мытьем головы шампунем премиум-класса и укладкой матовым воском или глиной."
        : language === "de"
        ? "Standard-Haarschnitt mit nährender Haarwäsche, gestylt mit hochwertigen, matten Stylingprodukten."
        : "Standard clean haircut with shampoo wash, styled with quality matte styling products."
    },
    {
      id: "royal-shave",
      name: language === "ru" ? "Королевское бритье" : language === "de" ? "Die Königliche Rasur" : "The Royal Hot Towel Shave",
      duration: 50,
      price: 60,
      category: "beard",
      description: language === "ru"
        ? "Высший пилотаж ухода за лицом. Распаривание двумя влажными травяными полотенцами, пре-шейв масло, взбивание пены барсучьим помазком, безупречное бритье опасной бритвой в два этапа, завершающееся ледяным массажем лица и восстанавливающим бальзамом."
        : language === "de"
        ? "Die ultimative Hautpflege. Zwei Runden dampfend heiße Kräuterhandtücher, feuchtigkeitsspendendes Pre-Shave-Öl, reichhaltiger Rasierschaum mit Dachshaarpinsel, sanfte Rasur in zwei Durchgängen mit dem Rasiermesser, gefolgt von einer Kaltstein-Gesichtsbehandlung und pflegendem After-Shave-Balsam."
        : "The ultimate skin treat. Two rounds of hot steaming herbal towels, pre-shave hydration oil, smooth shaving cream with a badger-hair brush, double straight-razor shave, finished with cold-stone facial cooling and post-shave balm."
    },
    {
      id: "beard-sculpt",
      name: language === "ru" ? "Моделирование бороды" : language === "de" ? "Bartschnitt & Messerkonturen" : "Beard Sculpting & Razor Outline",
      duration: 30,
      price: 35,
      category: "beard",
      description: language === "ru"
        ? "Подбор формы и длины триммером, проработка контура бороды и усов, деликатная окантовка бритвой по горячему компрессу с умягчающим премиальным маслом."
        : language === "de"
        ? "Detailliertes Trimmen der Länge, Formen der Konturen mit Haarschneidern, gefolgt von Nacken- und Wangenrasur mit dem Rasiermesser, abgerundet mit hochwertigem Bartöl."
        : "Detailed length trimming, outline shaping with clippers, followed by hot towel straight razor cheek and neck clean-up with premium conditioning beard oil."
    },
    {
      id: "charcoal-facial",
      name: language === "ru" ? "Очищающий угольный спа-уход" : language === "de" ? "Reinigende Aktivkohle-Gesichtsmaske" : "The Purifying Charcoal Facial",
      duration: 25,
      price: 30,
      category: "spa",
      description: language === "ru"
        ? "Распаривание пор лица, нанесение черной очищающей маски с бамбуковым углем для детокса кожи, завершающийся легким тонизирующим массажем с органической вулканической сывороткой."
        : language === "de"
        ? "Bedampfung des Gesichts, gefolgt von einer reinigenden Aktivkohle-Tonmaske zur Entfernung von Hautunreinheiten, abgeschlossen mit feuchtigkeitsspendender Pflege aus Vulkangestein-Extrakten und Massage."
        : "Facial cleansing steam treatment, black charcoal clay mud peel to extract impurities, finished with organic volcanic skin hydration and massage."
    },
    {
      id: "scalp-therapy",
      name: language === "ru" ? "Терапия кожи головы Sovereign" : language === "de" ? "Sovereign Kopfhaut-Therapie" : "Sovereign Scalp Therapy",
      duration: 20,
      price: 25,
      category: "spa",
      description: language === "ru"
        ? "Интенсивный массаж кожи головы с ментолом и чайным деревом, укутывание горячим полотенцем для стимуляции роста волос, обработка фолликулов массажной щеткой и кондиционирующий питательный ополоск."
        : language === "de"
        ? "Belebende Teebaum-Kopfhautmassage, heiße Handtuchkompresse, Follikelaktivierung mit spezieller Kopfhautbürste und anschließende Premium-Conditioner-Spülung."
        : "Invigorating tea tree scalp massage, steam towel wrapping, hair follicle activation session with scalp brush, and premium conditioning rinse."
    }
  ];

  const translatedFaceShapes = language === "ru"
    ? ["Круглое", "Овальное", "Квадратное", "Сердцевидное", "Четкое / Алмазное"]
    : language === "de"
    ? ["Rund", "Oval", "Eckig", "Herzförmig", "Markant / Diamant"]
    : ["Round", "Oval", "Square", "Heart", "Chiseled/Diamond"];

  const translatedHairTextures = language === "ru"
    ? ["Прямые", "Волнистые", "Кудрявые", "Очень кудрявые / Жесткие"]
    : language === "de"
    ? ["Glatt", "Wellig", "Lockig", "Sehr lockig / Kraus"]
    : ["Straight", "Wavy", "Curly", "Coily/Kinky"];

  const translatedStylePreferences = language === "ru"
    ? [
        "Классический деловой (костюмный, элегантный)",
        "Современный дерзкий (скин-фейд, кроп)",
        "Простой в уходе (спортивный, бокс)",
        "Креативный и творческий (удлиненный, текстурный)"
      ]
    : language === "de"
    ? [
        "Klassisch Business (Executive, elegant)",
        "Modern & Auffällig (Skin Fade, strukturiert)",
        "Pflegeleicht (Klassischer Kurzhaarschnitt, unkompliziert)",
        "Kreativ & Markant (Texturiert, Fransen, länger/fließend)"
      ]
    : [
        "Classic Professional (Executive, Suited)",
        "Modern Sharp (Skin Fade, High Taper, Edgy)",
        "Low-Maintenance (Casual, Buzz, Clean-cut)",
        "Bold & Artistic (Textured, Fringe, Long/Flowing)"
      ];

  const translatedHairLengths = language === "ru"
    ? ["Ультракороткие / Ежик", "Средняя длина", "Длинные волосы"]
    : language === "de"
    ? ["Sehr kurz / Buzzcut", "Mittellang", "Langes Haar"]
    : ["Short/Buzz", "Medium Length", "Long Hair"];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        t,
        translatedBarbers,
        translatedServices,
        translatedFaceShapes,
        translatedHairTextures,
        translatedStylePreferences,
        translatedHairLengths,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
