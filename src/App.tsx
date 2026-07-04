import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import HomeView from "./components/HomeView";
import ApplyView from "./components/ApplyView";

export default function App() {
  const [page, setPage] = useState<"home" | "apply">("home");
  const [lang, setLang] = useState<"en" | "ru" | "he">("en");

  // Keep scroll position reset on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div className="bg-cream min-h-screen relative" dir={lang === "he" ? "rtl" : "ltr"}>
      {/* Floating Language Switcher */}
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50 flex items-center gap-2 bg-charcoal/90 sm:px-4 sm:py-2.5 px-3 py-2 border border-gold/40 shadow-xl backdrop-blur-sm select-none">
        <button
          onClick={() => setLang("en")}
          className={`text-[10px] md:text-xs uppercase tracking-wider font-semibold cursor-pointer transition-all ${
            lang === "en" ? "text-gold font-bold scale-105" : "text-warm-white/50 hover:text-warm-white"
          }`}
        >
          EN
        </button>
        <span className="text-gold/20 text-xs select-none">|</span>
        <button
          onClick={() => setLang("he")}
          className={`text-[10px] md:text-xs uppercase tracking-wider font-semibold cursor-pointer transition-all ${
            lang === "he" ? "text-gold font-bold scale-105" : "text-warm-white/50 hover:text-warm-white"
          }`}
        >
          HE
        </button>
        <span className="text-gold/20 text-xs select-none">|</span>
        <button
          onClick={() => setLang("ru")}
          className={`text-[10px] md:text-xs uppercase tracking-wider font-semibold cursor-pointer transition-all ${
            lang === "ru" ? "text-gold font-bold scale-105" : "text-warm-white/50 hover:text-warm-white"
          }`}
        >
          RU
        </button>
      </div>

      <AnimatePresence mode="wait">
        {page === "home" ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <HomeView lang={lang} onNavigateToApply={() => setPage("apply")} />
          </motion.div>
        ) : (
          <motion.div
            key="apply"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <ApplyView lang={lang} onBackToHome={() => setPage("home")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
