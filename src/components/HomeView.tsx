import { motion } from "motion/react";
import { 
  Music, 
  Calendar, 
  Users, 
  Clock, 
  BookOpen, 
  Sparkles, 
  MapPin, 
  Mail, 
  CheckCircle2, 
  ShieldCheck,
  ChevronDown
} from "lucide-react";
import heroImg from "../assets/images/vocal_performance_1781297646382.jpg";
import teacherImg from "../assets/images/vocal_teacher_face_1781331028746.jpg";
import { translations } from "../translations";

interface HomeViewProps {
  lang: "en" | "ru" | "he";
  onNavigateToApply: () => void;
}

export default function HomeView({ lang, onNavigateToApply }: HomeViewProps) {
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-cream text-text-body font-sans selection:bg-gold/20 selection:text-charcoal overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-8">
        <img 
          src={heroImg} 
          alt="Classical voice performance on stage" 
          className="absolute inset-0 w-full h-full object-cover object-[center_30%] z-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/45 via-charcoal/70 to-charcoal/95 z-10" />
        
        <div className="relative z-20 text-center text-warm-white max-w-4xl px-4 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gold tracking-[0.3em] text-xs md:text-sm font-semibold uppercase mb-12 md:mb-16 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
            <span dangerouslySetInnerHTML={{ __html: t.heroSubtitle }} />
          </motion.div>
          
          {/* Spacer to open up the background image area (the singer's face) */}
          <div className="h-12 md:h-24 w-full" />
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6 drop-shadow-sm"
          >
            {t.heroTitle1}<br />
            <span className="text-gold">{t.heroTitle2}</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif italic text-lg md:text-2xl text-gold-light max-w-2xl mb-12 font-light"
          >
            {t.heroVibe}
          </motion.p>
          
          {/* Metadata Badges */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl w-full mb-12 border-t border-b border-gold/30 py-6"
          >
            <div className="text-center">
              <div className="font-serif text-2xl md:text-4xl lg:text-5xl font-semibold text-gold leading-none">{t.badgeWeeks}</div>
              <div className="text-[10px] md:text-xs tracking-widest uppercase text-warm-white/70 mt-2">{t.badgeWeeksSub}</div>
            </div>
            <div className="text-center border-l border-r border-gold/20 px-2">
              <div className="font-serif text-2xl md:text-4xl lg:text-5xl font-semibold text-gold leading-none">{t.badgePlaces}</div>
              <div className="text-[10px] md:text-xs tracking-widest uppercase text-warm-white/70 mt-2">{t.badgePlacesSub}</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-2xl md:text-4xl lg:text-5xl font-semibold text-gold leading-none">{t.badgeAge}</div>
              <div className="text-[10px] md:text-xs tracking-widest uppercase text-warm-white/70 mt-2">{t.badgeAgeSub}</div>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-70 animate-bounce">
          <span className="text-[10px] text-warm-white/60 tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 text-gold" />
        </div>
      </section>

      {/* The Session Structure */}
      <section className="py-24 bg-warm-white px-4 md:px-8 border-b border-gold/15">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold block mb-3">{t.currTag}</span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-charcoal mb-4">{t.currTitle}</h2>
            <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
            <p className="text-text-light max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              {t.currSub}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 border-l-4 border-gold shadow-sm transition-all"
            >
              <div className="font-serif text-4xl font-bold text-gold/45 mb-4">{t.currStep1Num}</div>
              <h3 className="font-serif text-xl font-bold text-charcoal mb-3 flex items-center gap-2">
                <Music className="w-5 h-5 text-gold" />
                {t.currStep1Title}
              </h3>
              <p className="text-text-light text-sm leading-relaxed">
                {t.currStep1Desc}
              </p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 border-l-4 border-gold shadow-sm transition-all"
            >
              <div className="font-serif text-4xl font-bold text-gold/45 mb-4">{t.currStep2Num}</div>
              <h3 className="font-serif text-xl font-bold text-charcoal mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-gold" />
                {t.currStep2Title}
              </h3>
              <p className="text-text-light text-sm leading-relaxed">
                {t.currStep2Desc}
              </p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 border-l-4 border-gold shadow-sm transition-all"
            >
              <div className="font-serif text-4xl font-bold text-gold/45 mb-4">{t.currStep3Num}</div>
              <h3 className="font-serif text-xl font-bold text-charcoal mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gold" />
                {t.currStep3Title}
              </h3>
              <p className="text-text-light text-sm leading-relaxed">
                {t.currStep3Desc}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Master Pedagogue */}
      <section className="py-24 bg-charcoal text-warm-white relative overflow-hidden px-4 md:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,169,110,0.06),transparent_60%)] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <div className="lg:col-span-4 relative group mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -inset-2 bg-gradient-to-r from-gold/30 to-burgundy/30 blur-md opacity-30 group-hover:opacity-50 transition duration-500" />
              <img 
                src={teacherImg} 
                alt="Stanislav Davydov operatic bass vocal coach" 
                className="relative border-2 border-gold w-full object-cover aspect-[3/4] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="lg:col-span-8 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold mb-3 block">{t.instTag}</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-warm-white mb-2">{t.instName}</h2>
              <p className="font-serif italic text-lg text-gold mb-6">{t.instTitle}</p>
              
              <div className="space-y-4 text-warm-white/80 text-sm md:text-base leading-relaxed font-light mb-8">
                <p>
                  {t.instBio1}
                </p>
                <p>
                  {t.instBio2}
                </p>
              </div>
              
              <div className="space-y-3 mb-8">
                <span className="text-xs uppercase tracking-wider font-semibold text-gold/80 block">{t.instPerfTitle}</span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: "Israel", url: "https://youtu.be/Dcgic-GHG40" },
                    { name: "Russia", url: "https://youtu.be/eaMTTbvU7IU" },
                    { name: "China", url: "https://youtu.be/uhGUKH4q_QQ" },
                    { name: "Italy", url: "https://youtu.be/GMUcKauqA4M" },
                    { name: "Philippines", url: "https://youtu.be/CsHk6i7VJcQ" }
                  ].map((performance) => (
                    <a 
                      key={performance.name}
                      href={performance.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gold/40 text-gold text-xs font-semibold tracking-wider uppercase bg-gold/5 hover:bg-gold hover:text-charcoal transition-all shadow-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-burgundy animate-pulse" />
                      {performance.name}
                    </a>
                  ))}
                </div>
              </div>
              
              <blockquote className="relative p-6 md:p-8 bg-burgundy/25 border-l-4 border-burgundy text-gold-light italic font-serif text-base md:text-lg leading-relaxed shadow-inner">
                <span className="absolute top-2 left-3 font-serif text-6xl text-burgundy opacity-25 select-none font-bold">“</span>
                {t.instQuote}
              </blockquote>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials (What Singers Say) */}
      <section className="py-24 bg-cream/50 border-b border-gold/15 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold block mb-3">{t.testTag}</span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-charcoal mb-4">{t.testTitle}</h2>
            <div className="w-16 h-[2px] bg-gold mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Review 1 */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-white p-8 md:p-10 border border-gold/20 shadow-sm flex flex-col justify-between relative"
            >
              <div className="absolute top-6 right-8 font-serif text-6xl text-gold/20 select-none font-bold">«</div>
              <div className="space-y-6">
                <p className="font-serif italic text-charcoal text-base md:text-lg leading-relaxed relative z-10">
                  {t.test1Text}
                </p>
                <div className="border-t border-gold/10 pt-4">
                  <div className="font-serif text-base font-bold text-charcoal">{t.test1Author}</div>
                  <div className="text-xs text-gold font-medium mt-0.5">{t.test1Loc}</div>
                  <div className="text-[11px] text-text-light mt-1 font-light">
                    {t.test1Sub}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Review 2 */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-white p-8 md:p-10 border border-gold/20 shadow-sm flex flex-col justify-between relative"
            >
              <div className="absolute top-6 right-8 font-serif text-6xl text-gold/20 select-none font-bold">«</div>
              <div className="space-y-6">
                <p className="font-serif italic text-charcoal text-base md:text-lg leading-relaxed relative z-10">
                  {t.test2Text}
                </p>
                <div className="border-t border-gold/10 pt-4">
                  <div className="font-serif text-base font-bold text-charcoal">{t.test2Author}</div>
                  <div className="text-xs text-gold font-medium mt-0.5">{t.test2Loc}</div>
                  <div className="text-[11px] text-text-light mt-1 font-light">
                    {t.test2Sub}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enrollment & Tuition */}
      <section className="py-24 bg-charcoal text-warm-white px-4 md:px-8 border-b border-gold/15" id="enrollment">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold block mb-3">{t.admTag}</span>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-warm-white mb-4">{t.admTitle}</h2>
            <div className="w-16 h-[2px] bg-gold mx-auto" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center bg-charcoal/40 p-8 md:p-12 border border-gold/30 shadow-xl">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-warm-white">{t.admBoxTitle}</h3>
              <p className="text-sm text-warm-white/70 leading-relaxed font-light">
                {t.admBoxDesc}
              </p>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-warm-white/80">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div><strong>{t.admStartLabel}</strong> {t.admStartValue}</div>
                </li>
                <li className="flex items-start gap-3 text-sm text-warm-white/80">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <strong>{t.admLocLabel}</strong>{" "}
                    <a 
                      href="https://maps.app.goo.gl/NMWsWFQz1cDwq7816" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gold hover:text-gold-light hover:underline transition"
                    >
                      {t.admLocValue}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-charcoal/80 p-8 border border-gold/20 flex flex-col items-center justify-center text-center font-sans">
              <span className="text-[10px] tracking-widest uppercase text-gold/80 mb-2">{t.admTuitionLabel}</span>
              <div className="font-serif text-5xl md:text-6xl font-bold text-warm-white mb-2 flex items-baseline justify-center gap-1">
                <span className="text-lg md:text-xl font-bold text-gold uppercase">{t.admTuitionCurrency}</span>
                {t.admTuitionPrice}
              </div>
              <p className="text-xs text-warm-white/60 max-w-[240px] mb-6 leading-relaxed font-light">
                {t.admTuitionSub}
              </p>

              <div className="border-t border-gold/15 w-full pt-4 mt-2 mb-6 text-center">
                <span className="text-[10px] tracking-widest uppercase text-gold/90 block mb-1.5 font-medium">{t.admPaymentLabel}</span>
                <p className="text-xs text-warm-white/75 leading-relaxed font-light max-w-sm mx-auto">
                  {t.admPaymentValue}
                </p>
              </div>
              
              <button 
                onClick={onNavigateToApply}
                className="w-full py-4 bg-gold text-charcoal font-bold tracking-widest uppercase text-sm border-2 border-gold hover:bg-transparent hover:text-gold transition-all duration-300 cursor-pointer"
              >
                {t.admBtnApply}
              </button>
              
              <a 
                href="mailto:stanidavydov@gmail.com" 
                className="text-xs text-gold hover:text-gold-light mt-4 transition duration-300 underline underline-offset-4"
              >
                stanidavydov@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Venue Partner Outreach */}
      <section className="py-24 bg-warm-white border-t border-b border-gold/15 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-gold block mb-3">{t.venueTag}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-charcoal mb-4">{t.venueTitle}</h2>
            <div className="w-16 h-[2px] bg-gold mx-auto" />
          </div>
          
          <div className="bg-white p-8 md:p-12 border-2 border-dashed border-gold/30 shadow-md max-w-3xl mx-auto text-center space-y-8">
            <div className="w-16 h-16 rounded-full bg-gold/5 border border-gold/35 flex items-center justify-center mx-auto">
              <Music className="w-8 h-8 text-gold" />
            </div>
            
            <div className="space-y-4">
              <p className="font-serif text-lg md:text-xl text-charcoal leading-relaxed max-w-2xl mx-auto font-medium">
                {t.venueScoutTitle}
              </p>
              <p className="text-sm text-text-light leading-relaxed max-w-2xl mx-auto font-light">
                {t.venueScoutText}
              </p>
            </div>
            
            <div className="pt-4 border-t border-gold/15 flex flex-wrap items-center justify-center gap-6 font-sans">
              <a 
                href="mailto:stanidavydov@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-burgundy hover:bg-burgundy/90 text-gold-light text-xs font-semibold tracking-wider uppercase transition-all shadow-sm"
              >
                <Mail className="w-4 h-4" />
                {t.venueMailBtn}
              </a>
              <a 
                href="https://wa.me/972539357316"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-gold/40 text-gold text-xs font-semibold tracking-wider uppercase bg-gold/5 hover:bg-gold hover:text-charcoal transition-all"
              >
                <span>{t.venueWaBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Styled Footnote */}
      <footer className="bg-charcoal py-16 text-center text-warm-white/60 px-4 md:px-8">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
          <div className="font-serif text-2xl text-gold-light italic">Davydov's Vocal Studio</div>
          <p className="text-xs tracking-wider uppercase text-gold/80 mb-2" dangerouslySetInnerHTML={{ __html: t.footerTag }} />
          <p className="text-sm max-w-md text-warm-white/40 leading-relaxed font-light">
            {t.footerDesc}
          </p>
          <div className="w-12 h-[1px] bg-gold/20 my-4" />
          <p className="text-xs flex flex-wrap items-center justify-center gap-y-2 gap-x-4">
            <span>{t.footerEmail} <a href="mailto:stanidavydov@gmail.com" className="text-gold hover:text-gold-light transition">stanidavydov@gmail.com</a></span>
            <span className="text-gold/30">|</span>
            <span>{t.footerCoordinator} <a href="https://wa.me/972539357316" className="text-gold hover:text-gold-light transition" target="_blank" rel="noopener noreferrer">+972 53 935 7316</a></span>
          </p>
          <p className="text-[10px] text-warm-white/20 mt-8">
            &copy; {new Date().getFullYear()} {t.footerCopyright}
          </p>
        </div>
      </footer>

    </div>
  );
}
