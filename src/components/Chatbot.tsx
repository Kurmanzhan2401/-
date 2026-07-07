import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  MapPin,
  Clock,
  Compass,
  Scissors,
  User,
  AlertCircle
} from "lucide-react";
import { useLanguage } from "../LanguageContext";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function Chatbot() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    { text: language === "ru" ? "Где вы находитесь?" : language === "de" ? "Wo befinden Sie sich?" : "Where are you located?", icon: MapPin },
    { text: language === "ru" ? "Каков ваш режим работы?" : language === "de" ? "Wie sind Ihre Öffnungszeiten?" : "What are your operating hours?", icon: Clock },
    { text: language === "ru" ? "Какие услуги вы предлагаете?" : language === "de" ? "Welche Dienstleistungen bieten Sie an?" : "What grooming services do you offer?", icon: Scissors },
    { text: language === "ru" ? "Помогите мне выбрать стиль" : language === "de" ? "Helfen Sie mir, einen Stil auszuwählen" : "Help me select a signature style", icon: Compass },
  ];

  // Initialize and update welcome message based on language
  useEffect(() => {
    const welcome = language === "ru"
      ? "Добро пожаловать в The Sovereign Lounge. Я ваш персональный консьерж. Чем я могу помочь вам с выбором стиля, поиском адреса или бронированием сегодня?"
      : language === "de"
      ? "Willkommen in der Sovereign Lounge. Ich bin Ihr persönlicher Sovereign Concierge. Wie kann ich Ihnen heute bei Ihrer Styling-Anfrage, Wegbeschreibung oder Buchung behilflich sein?"
      : "Welcome to The Sovereign Lounge. I am your personal Sovereign Concierge. How may I assist you with your grooming query, location directions, or booking today?";

    setMessages([
      {
        role: "assistant",
        content: welcome,
        timestamp: new Date(),
      }
    ]);
  }, [language]);

  // Auto-scroll to the latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setErrorMsg(null);
    const userMessage: Message = {
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const historyToSend = [...messages, userMessage].map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historyToSend, language }),
      });

      if (!response.ok) {
        throw new Error(
          language === "ru"
            ? "Консьерж-служба временно занята. Попробуйте еще раз."
            : language === "de"
            ? "Der Premium-Service ist vorübergehend ausgelastet. Bitte versuchen Sie es erneut."
            : "Sovereign service is temporarily busy. Please try again."
        );
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMessage: Message = {
        role: "assistant",
        content: data.reply,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error("Chatbot Error:", err);
      setErrorMsg(err.message || "Failed to reach your concierge.");
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Chat Trigger Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            id="chatbot-trigger-btn"
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-[0_8px_30px_rgb(184,158,107,0.3)] transition-all cursor-pointer border border-amber-400/20 group relative"
          >
            <div className="absolute inset-0 rounded-full border border-amber-500/30 animate-ping opacity-60" style={{ animationDuration: "3s" }} />
            <MessageSquare className="w-6 h-6 transition-transform group-hover:rotate-12" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded Chat Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-dialog-panel"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="w-[360px] sm:w-[400px] h-[580px] bg-[#161614] border border-stone-850 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#10100F] border-b border-stone-900 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-stone-100 font-serif text-sm font-semibold tracking-wide">
                    {language === "ru" ? "Консьерж Sovereign" : language === "de" ? "Sovereign Concierge" : "Sovereign Concierge"}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-stone-400 font-medium font-mono uppercase tracking-wider">
                      {language === "ru" ? "Онлайн-помощник" : language === "de" ? "Online-Assistent" : "Online Assistant"}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-stone-900 rounded-lg text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body & Message History */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#111110] relative animate-fade-in">
              
              {/* Message Streams */}
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 max-w-[85%] ${
                    msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  {/* User/Concierge Avatar */}
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs border ${
                      msg.role === "user"
                        ? "bg-stone-800 border-stone-700 text-stone-300"
                        : "bg-amber-500/10 border-amber-500/20 text-amber-500"
                    }`}
                  >
                    {msg.role === "user" ? <User className="w-4 h-4" /> : <Sparkles className="w-4.5 h-4.5" />}
                  </div>

                  {/* Message Bubble */}
                  <div className="space-y-1">
                    <div
                      className={`rounded-2xl p-3 text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "bg-amber-500 text-stone-950 font-medium rounded-tr-none"
                          : "bg-stone-900 border border-stone-850 text-stone-200 rounded-tl-none"
                      }`}
                    >
                      {msg.content}
                    </div>
                    <span className="text-[9px] text-stone-500 font-mono block px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-3 max-w-[85%] mr-auto">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 text-amber-500">
                    <Sparkles className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-stone-900 border border-stone-850 rounded-2xl rounded-tl-none p-3.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              {/* Error Message banner */}
              {errorMsg && (
                <div className="bg-rose-950/30 border border-rose-500/20 rounded-xl p-3 flex gap-2 items-start text-xs text-rose-300">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      {language === "ru" ? "Связь с Консьержем прервана" : language === "de" ? "Verbindung zum Concierge unterbrochen" : "Concierge Connection Interrupted"}
                    </p>
                    <p className="text-[10px] text-rose-400 mt-0.5">{errorMsg}</p>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions list */}
            {messages.length <= 1 && !isTyping && (
              <div className="px-4 py-2 border-t border-stone-900 bg-[#111110]/50 space-y-1.5">
                <span className="text-[9px] uppercase font-mono tracking-widest text-stone-500 block mb-1">
                  {language === "ru" ? "Быстрые Вопросы" : language === "de" ? "Schnellfragen" : "Quick Inquiries"}
                </span>
                <div className="flex flex-col gap-1.5">
                  {suggestions.map((sug) => (
                    <button
                      key={sug.text}
                      onClick={() => handleSendMessage(sug.text)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-[#161614] hover:bg-stone-900 border border-stone-850 hover:border-amber-500/20 rounded-xl text-[11px] text-stone-300 transition-all text-left cursor-pointer"
                    >
                      <sug.icon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="truncate">{sug.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Form Input */}
            <form
              onSubmit={handleFormSubmit}
              className="p-4 bg-[#10100F] border-t border-stone-900 flex gap-2 items-center"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  language === "ru" 
                    ? "Спросите консьержа Sovereign..." 
                    : language === "de" 
                    ? "Fragen Sie den Sovereign Concierge..." 
                    : "Ask Sovereign Concierge..."
                }
                disabled={isTyping}
                className="flex-1 bg-[#161614] border border-stone-850 rounded-xl px-4 py-2.5 text-xs text-stone-200 focus:outline-none focus:border-amber-500/50 placeholder-stone-500 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="bg-amber-500 hover:bg-amber-400 disabled:bg-stone-800 disabled:text-stone-600 text-stone-950 font-bold p-2.5 rounded-xl transition-all cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Micro branding footer */}
            <div className="bg-[#10100F] py-1.5 border-t border-stone-900 text-center text-[9px] text-stone-500 font-mono uppercase tracking-widest">
              {language === "ru" ? "Защищенная система консьерж-сервиса" : language === "de" ? "Sicheres Premium-Concierge-System" : "Secured luxury concierge system"}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
