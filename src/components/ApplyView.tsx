import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  HelpCircle, 
  Send, 
  Music, 
  Bookmark, 
  ChevronRight,
  Info
} from "lucide-react";
import { translations } from "../translations";

interface ApplyViewProps {
  lang: "en" | "ru" | "he";
  onBackToHome: () => void;
}

export default function ApplyView({ lang, onBackToHome }: ApplyViewProps) {
  const t = translations[lang];

  // WhatsApp Number to use
  const whatsappNumber = "972539357316";

  // Form states
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [track, setTrack] = useState(""); // "group" or "individual"
  const [backupDays, setBackupDays] = useState<string[]>([]);
  const [availability, setAvailability] = useState("");
  const [experience, setExperience] = useState("");
  const [notation, setNotation] = useState("");
  const [voiceType, setVoiceType] = useState("");
  const [goals, setGoals] = useState("");
  const [recordingConfirm, setRecordingConfirm] = useState(false);
  const [termsConfirm, setTermsConfirm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Backup days options (keys)
  const dayKeys = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sundays only"
  ];

  const getDayTranslation = (dayKey: string) => {
    switch (dayKey) {
      case "Monday": return t.dayMonday;
      case "Tuesday": return t.dayTuesday;
      case "Wednesday": return t.dayWednesday;
      case "Thursday": return t.dayThursday;
      case "Friday": return t.dayFriday;
      case "Saturday": return t.daySaturday;
      case "Sundays only": return t.daySundayOnly;
      default: return dayKey;
    }
  };

  const handleBackupDayToggle = (day: string) => {
    if (backupDays.includes(day)) {
      setBackupDays(backupDays.filter(d => d !== day));
    } else {
      setBackupDays([...backupDays, day]);
    }
  };

  // Generate WhatsApp message text
  const getWhatsappText = () => {
    const name = fullName.trim() || "[your name]";
    if (lang === "he") {
      return `שלום, כאן ${name}. הנה הקלטת הקול שלי עבור הגשת מועמדות לסטודיו לזמרה של דוידוב (סולם קולי + 30 שניות א-קפלה).`;
    }
    return lang === "ru" 
      ? `Здравствуйте, это ${name}. Вот моя аудиозапись для поступления в вокальную студию Давыдова (гамма + 30 сек a cappella).`
      : `Hi, this is ${name}. Here is my voice recording for the Davydov's Vocal Studio application (scale + 30 sec a cappella).`;
  };

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(getWhatsappText())}`;

  // Handle Form Submit (Mailto compiler)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedTrackLabel = track === "group" 
      ? (lang === "he" ? "כיתת אמן קבוצתית (יום רביעי)" : lang === "ru" ? "Групповой мастер-класс (Среда)" : "Group Masterclass (Wednesday)")
      : (lang === "he" ? "שיעורים פרטניים (45 דקות)" : lang === "ru" ? "Индивидуальные занятия (45 минут)" : "Individual Lessons (45 min)");

    const backupDaysText = track === "group" 
      ? (backupDays.map(getDayTranslation).join(", ") || "—") 
      : (lang === "he" ? "לא רלוונטי (נבחר מסלול אישי)" : lang === "ru" ? "Не применимо (Выбраны индивид. занятия)" : "N/A (Individual Track Chosen)");

    const availabilityText = track === "individual" 
      ? availability 
      : (lang === "he" ? "לא רלוונטי (נבחר מסלול קבוצתי)" : lang === "ru" ? "Не применимо (Выбраны групповые занятия)" : "N/A (Group Track Chosen)");

    const lines = [
      lang === "he" ? `בקשה חדשה — סטודיו לזמרה של דוידוב` : lang === "ru" ? `Новая заявка — Вокальная студия Давыдова` : `New application — Davydov's Vocal Studio`,
      `-----------------------------------------`,
      `${lang === "he" ? "שם" : lang === "ru" ? "Имя" : "Name"}: ${fullName}`,
      `${lang === "he" ? "גיל" : lang === "ru" ? "Возраст" : "Age"}: ${age}`,
      `${lang === "he" ? "אימייל" : lang === "ru" ? "Электронная почта" : "Email"}: ${email}`,
      `${lang === "he" ? "וואטסאפ" : lang === "ru" ? "WhatsApp" : "WhatsApp"}: ${whatsapp}`,
      ``,
      `${lang === "he" ? "תוכנית" : lang === "ru" ? "Программа" : "Track"}: ${selectedTrackLabel}`,
    ];

    if (track === "group") {
      lines.push(`${lang === "he" ? "ימים חלופיים אם הקבוצה מלאה" : lang === "ru" ? "Запасные дни (если группа полна)" : "Backup days if group is full"}: ${backupDaysText}`);
    } else {
      lines.push(`${lang === "he" ? "זמינות שבועית" : lang === "ru" ? "Свободное время" : "Availability"}: ${availabilityText}`);
    }

    lines.push(
      ``,
      `${lang === "he" ? "רקע קולי" : lang === "ru" ? "Вокальный опыт" : "Vocal experience"}: ${experience}`,
      `${lang === "he" ? "קריאת תווים" : lang === "ru" ? "Знание нот" : "Reads notation"}: ${notation}`,
      `${lang === "he" ? "סוג קול" : lang === "ru" ? "Тип голоса" : "Voice type"}: ${voiceType || (lang === "he" ? "לא צוין" : lang === "ru" ? "Не указан / определить на месте" : "Not specified / prefer to be assessed")}`,
      ``,
      `${lang === "he" ? "מטרות" : lang === "ru" ? "Цели" : "Goals"}:`,
      `${goals}`,
      ``,
      `[Confirmations]`,
      `- Vocal recording will follow via WhatsApp: Yes`,
      `- Must confirm placement within 48 hours: Yes`,
      ``,
      `(Voice recording follow-up via WhatsApp text to: +972 53 935 7316)`
    );

    const subject = `Application — ${fullName}`;
    const body = lines.join("\n");

    // Open email link
    window.location.href = `mailto:stanidavydov@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-cream text-text-body font-sans selection:bg-gold/20 selection:text-charcoal px-4 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        
        {/* Navigation back */}
        <button 
          onClick={onBackToHome}
          className="group inline-flex items-center gap-2 text-xs md:text-sm text-text-light hover:text-gold mb-12 uppercase tracking-wider font-semibold cursor-pointer transition"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition" />
          <span>{t.backToStudio}</span>
        </button>

        {/* Header Block */}
        <header className="text-center pb-12 border-b border-gold/25 mb-12">
          <div className="text-gold tracking-[0.3em] text-xs font-semibold uppercase mb-3">
            Davydov's Vocal Studio &bull; {t.admTitle}
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-charcoal mb-4">
            {t.formTitle}
          </h1>
          <p className="text-sm md:text-base text-text-light max-w-xl mx-auto leading-relaxed">
            {t.formSub}
          </p>
        </header>

        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 md:p-12 border-2 border-gold text-center space-y-6"
          >
            <div className="w-16 h-16 bg-gold/10 border border-gold rounded-full flex items-center justify-center mx-auto text-gold text-2xl font-serif">
              ✓
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-charcoal">{t.formSubmittedTitle}</h2>
            <p className="text-sm text-text-light max-w-md mx-auto leading-relaxed">
              {t.formSubmittedDesc}
            </p>
            <p className="text-xs text-burgundy bg-burgundy/5 p-4 border border-burgundy/10 rounded max-w-sm mx-auto">
              {t.formSubmittedNotice}
            </p>
            
            <div className="pt-6 border-t border-gold/15 space-y-4">
              <p className="text-xs text-text-body font-semibold uppercase tracking-wider">
                {t.formNextStep}
              </p>
              <a 
                href={whatsappLink}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-charcoal text-gold font-bold tracking-wider text-xs uppercase hover:bg-gold hover:text-charcoal transition"
              >
                {t.formSendWaDemo}
              </a>
              <p className="text-[10px] text-text-light max-w-[280px] mx-auto leading-relaxed">
                {t.formWaNotice}
              </p>
            </div>
            
            <div className="pt-4 animate-pulse">
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-xs text-text-light hover:text-gold transition underline underline-offset-4 cursor-pointer"
              >
                {t.formGoBackEdit}
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* STEP 1: Personal details */}
            <section className="space-y-6">
              <div className="flex gap-4 items-center">
                <span className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs font-bold font-serif border border-gold/30 select-none">{t.formSec1Num}</span>
                <div>
                  <span className="text-[10px] uppercase font-semibold tracking-widest text-gold block">{t.formSec1Tag}</span>
                  <h2 className="font-serif text-xl font-bold text-charcoal">{t.formSec1Title}</h2>
                </div>
              </div>
              
              <div className="bg-white p-6 md:p-8 border border-gold/20 space-y-6 shadow-sm">
                <p className="text-xs text-text-light">{t.formSec1Sub}</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="fullName">
                      {t.formLabelName} <span className="text-burgundy">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/65 pointer-events-none" />
                      <input 
                        type="text" 
                        id="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required 
                        placeholder={lang === "ru" ? "например: Кира Савельева" : "e.g., Jane Doe"} 
                        className="w-full pl-12 pr-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="age">
                      {t.formLabelAge} <span className="text-burgundy">*</span>
                    </label>
                    <input 
                      type="number" 
                      id="age"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      required 
                      min="14" 
                      max="99" 
                      placeholder="e.g., 23" 
                      className="w-full px-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="email">
                      {t.formLabelEmail} <span className="text-burgundy">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/65 pointer-events-none" />
                      <input 
                        type="email" 
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required 
                        placeholder="you@domain.com" 
                        className="w-full pl-12 pr-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="whatsapp">
                      {t.formLabelPhone} <span className="text-burgundy">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/65 pointer-events-none" />
                      <input 
                        type="tel" 
                        id="whatsapp"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        required 
                        placeholder="e.g., +972 5X XXX XXXX" 
                        className="w-full pl-12 pr-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* STEP 2: Choose Your Track */}
            <section className="space-y-6">
              <div className="flex gap-4 items-center">
                <span className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs font-bold font-serif border border-gold/30 select-none">{t.formSec2Num}</span>
                <div>
                  <span className="text-[10px] uppercase font-semibold tracking-widest text-gold block">{t.formSec2Tag}</span>
                  <h2 className="font-serif text-xl font-bold text-charcoal">{t.formSec2Title}</h2>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Option 1: Group Masterclass */}
                  <div 
                    onClick={() => setTrack("group")}
                    className={`p-6 border cursor-pointer transition bg-white relative flex flex-col justify-between ${
                      track === "group" 
                        ? "border-gold bg-gold/5 ring-1 ring-gold shadow-md" 
                        : "border-gold/20 hover:border-gold/50"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-lg font-bold text-charcoal">{t.formTrackGroupTitle}</h3>
                        <input 
                          type="radio" 
                          name="track" 
                          checked={track === "group"} 
                          onChange={() => setTrack("group")} 
                          className="accent-gold w-4 h-4 cursor-pointer mt-1" 
                        />
                      </div>
                      <p className="text-xs text-text-light leading-relaxed" dangerouslySetInnerHTML={{ __html: t.formTrackGroupDesc }} />
                    </div>
                  </div>

                  {/* Option 2: Individual coaching */}
                  <div 
                    onClick={() => setTrack("individual")}
                    className={`p-6 border cursor-pointer transition bg-white relative flex flex-col justify-between ${
                      track === "individual" 
                        ? "border-gold bg-gold/5 ring-1 ring-gold shadow-md" 
                        : "border-gold/20 hover:border-gold/50"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-lg font-bold text-charcoal">{t.formTrackIndivTitle}</h3>
                        <input 
                          type="radio" 
                          name="track" 
                          checked={track === "individual"} 
                          onChange={() => setTrack("individual")} 
                          className="accent-gold w-4 h-4 cursor-pointer mt-1" 
                        />
                      </div>
                      <p className="text-xs text-text-light leading-relaxed">
                        {t.formTrackIndivDesc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Conditional details panels */}
                <AnimatePresence mode="wait">
                  {track === "group" && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-white p-6 border-l-4 border-gold shadow-sm overflow-hidden space-y-4"
                    >
                      <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block">
                        {t.formGroupBackupLabel}
                      </label>
                      <p className="text-xs text-text-light leading-relaxed mb-2">
                        {t.formGroupBackupDesc}
                      </p>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                        {dayKeys.map((day) => {
                          const isChecked = backupDays.includes(day);
                          return (
                            <div 
                              key={day}
                              onClick={() => handleBackupDayToggle(day)}
                              className={`px-3 py-2 border text-xs text-center cursor-pointer select-none transition ${
                                isChecked 
                                  ? "bg-gold/10 border-gold text-charcoal font-semibold" 
                                  : "border-gold/15 text-text-light bg-warm-white hover:border-gold/40"
                              }`}
                            >
                              {getDayTranslation(day)}
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {track === "individual" && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-white p-6 border-l-4 border-gold shadow-sm overflow-hidden space-y-3"
                    >
                      <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="availability">
                        {t.formIndivAvailLabel} <span className="text-burgundy">*</span>
                      </label>
                      <textarea 
                        id="availability"
                        required
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                        placeholder={t.formIndivAvailPlaceholder} 
                        rows={3}
                        className="w-full px-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            {/* STEP 3: Musical background */}
            <section className="space-y-6">
              <div className="flex gap-4 items-center">
                <span className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs font-bold font-serif border border-gold/30 select-none">{t.formSec3Num}</span>
                <div>
                  <span className="text-[10px] uppercase font-semibold tracking-widest text-gold block">{t.formSec3Tag}</span>
                  <h2 className="font-serif text-xl font-bold text-charcoal">{t.formSec3Title}</h2>
                </div>
              </div>
              
              <div className="bg-white p-6 md:p-8 border border-gold/20 space-y-6 shadow-sm">
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="experience">
                      {t.formLabelExp} <span className="text-burgundy">*</span>
                    </label>
                    <select 
                      id="experience"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none cursor-pointer"
                    >
                      <option value="" disabled>{t.formLabelExpPlaceholder}</option>
                      <option value="None — complete beginner">{t.formExpNone}</option>
                      <option value="Self-taught">{t.formExpSelf}</option>
                      <option value="Choir experience">{t.formExpChoir}</option>
                      <option value="Private lessons">{t.formExpPrivate}</option>
                      <option value="Conservatory / formal degree">{t.formExpCons}</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="notation">
                      {t.formLabelNotation} <span className="text-burgundy">*</span>
                    </label>
                    <select 
                      id="notation"
                      value={notation}
                      onChange={(e) => setNotation(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none cursor-pointer"
                    >
                      <option value="" disabled>{t.formLabelNotationPlaceholder}</option>
                      <option value="Yes">{t.formNotationYes}</option>
                      <option value="A little">{t.formNotationLittle}</option>
                      <option value="No">{t.formNotationNo}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="voiceType">
                    {t.formLabelVoiceType}
                  </label>
                  <select 
                    id="voiceType"
                    value={voiceType}
                    onChange={(e) => setVoiceType(e.target.value)}
                    className="w-full px-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none cursor-pointer"
                  >
                    <option value="">{t.formVoiceAssess}</option>
                    <option value="Soprano">{lang === "ru" ? "Сопрано" : "Soprano"}</option>
                    <option value="Mezzo-soprano">{lang === "ru" ? "Меццо-сопрано" : "Mezzo-soprano"}</option>
                    <option value="Alto / Contralto">{lang === "ru" ? "Альто / Контральто" : "Alto / Contralto"}</option>
                    <option value="Tenor">{lang === "ru" ? "Тенор" : "Tenor"}</option>
                    <option value="Baritone">{lang === "ru" ? "Баритон" : "Baritone"}</option>
                    <option value="Bass">{lang === "ru" ? "Бас" : "Bass"}</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-charcoal block" htmlFor="goals">
                    {t.formLabelGoals} <span className="text-burgundy">*</span>
                  </label>
                  <textarea 
                    id="goals"
                    required
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder={t.formGoalsPlaceholder} 
                    rows={4}
                    className="w-full px-4 py-3 bg-warm-white border border-gold/35 focus:border-gold focus:ring-2 focus:ring-gold/15 outline-none text-sm transition-all rounded-none"
                  />
                </div>
              </div>
            </section>

            {/* STEP 4: Send the recording */}
            <section className="space-y-6">
              <div className="flex gap-4 items-center">
                <span className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs font-bold font-serif border border-gold/30 select-none">{t.formSec4Num}</span>
                <div>
                  <span className="text-[10px] uppercase font-semibold tracking-widest text-gold block">{t.formSec4Tag}</span>
                  <h2 className="font-serif text-xl font-bold text-charcoal">{t.formSec4Title}</h2>
                </div>
              </div>
              
              <div className="bg-white p-6 md:p-8 border border-gold/25 shadow-md border-l-4 border-l-gold space-y-6">
                <p className="text-xs text-text-light leading-relaxed">
                  {t.formAuditionDesc}
                </p>
                
                <ol className="list-decimal pl-5 space-y-3 text-xs text-text-body">
                  <li>{t.formAuditionStep1}</li>
                  <li>{t.formAuditionStep2}</li>
                  <li>{t.formAuditionStep3}</li>
                  <li>{t.formAuditionStep4}</li>
                </ol>

                <div className="pt-4 border-t border-gold/10 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <div className="text-center sm:text-left space-y-1 font-sans">
                    <p className="text-[10px] uppercase text-text-light">{t.formWaDispatchLabel}</p>
                    <p className="text-sm font-bold text-charcoal flex items-center gap-1.5">
                      <span>{t.formWaRecipient}</span> 
                      <span className="text-gold tracking-wider select-all">+972 53 935 7316</span>
                    </p>
                  </div>
                  
                  <a 
                    href={whatsappLink}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3.5 bg-gold hover:bg-gold-light text-charcoal text-center text-xs font-bold uppercase tracking-wider shadow-sm transition"
                  >
                    {t.formWaBtnSend}
                  </a>
                </div>
              </div>
            </section>

            {/* SECTION 5: Accept terms */}
            <section className="space-y-6">
              <div className="flex gap-4 items-center">
                <span className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs font-bold font-serif border border-gold/30 select-none">{t.formSec5Num}</span>
                <div>
                  <span className="text-[10px] uppercase font-semibold tracking-widest text-gold block">{t.formSec5Tag}</span>
                  <h2 className="font-serif text-xl font-bold text-charcoal">{t.formSec5Title}</h2>
                </div>
              </div>
              
              <div className="space-y-4">
                <label className="flex items-start gap-3 text-xs text-text-body cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={recordingConfirm}
                    onChange={(e) => setRecordingConfirm(e.target.checked)}
                    required 
                    className="accent-gold w-4 h-4 mt-0.5" 
                  />
                  <span>{t.formConfirmRecording} <span className="text-burgundy">*</span></span>
                </label>

                <label className="flex items-start gap-3 text-xs text-text-body cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={termsConfirm}
                    onChange={(e) => setTermsConfirm(e.target.checked)}
                    required 
                    className="accent-gold w-4 h-4 mt-0.5" 
                  />
                  <span>{t.formConfirmRoster} <span className="text-burgundy">*</span></span>
                </label>

                <div className="italic text-center py-6 border-t border-b border-gold/25 text-charcoal font-serif text-lg text-gold/80 block select-none">
                  {t.formQuote}
                </div>
              </div>
            </section>

            {/* Submit Block */}
            <div className="text-center pt-6 space-y-4">
              <button 
                type="submit" 
                disabled={!track}
                className="px-10 py-5 bg-charcoal text-gold font-bold tracking-widest uppercase text-sm border-2 border-charcoal hover:bg-transparent hover:text-charcoal transition duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {t.formBtnSubmit}
              </button>
              <p className="text-xs text-text-light max-w-sm mx-auto leading-relaxed">
                {t.formSubmitNotice}
              </p>
            </div>

          </form>
        )}
        
        {/* Under-footer info */}
        <div className="text-center pt-16 border-t border-gold/15 mt-16 text-xs text-text-light font-sans">
          <p>© {new Date().getFullYear()} Davydov's Vocal Studio. Tel Aviv, Israel.</p>
        </div>

      </div>
    </div>
  );
}
