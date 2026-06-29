import { useState, useEffect, useCallback, useRef, lazy, Suspense, memo } from "react";
import { m as motion, AnimatePresence, LazyMotion, domAnimation } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Target, Zap, PenTool, BarChart3, MapPin, ChevronDown, Plus, Minus, Info } from "lucide-react";
import { NOISE_OVERLAY, DARK_NOISE_OVERLAY, FAQS } from "../services/constantsLanding.ts";

const ApplicationModal = lazy(() => import("../components/ApplicationModal.tsx"));

type Tab = 'sistem' | 'filosofie' | 'oferta';

// --- MEMOIZED COMPONENTS ---

const BrandLogo = memo(({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="50" cy="50" r="14" fill="currentColor" stroke="none" />
    <line x1="52" y1="12" x2="51" y2="40" />
    <line x1="68" y1="18" x2="56" y2="42" />
    <line x1="88" y1="32" x2="60" y2="46" />
    <line x1="92" y1="52" x2="62" y2="50" />
    <line x1="84" y1="72" x2="60" y2="54" />
    <line x1="66" y1="88" x2="55" y2="58" />
    <line x1="48" y1="92" x2="49" y2="60" />
    <line x1="30" y1="84" x2="44" y2="58" />
    <line x1="16" y1="72" x2="40" y2="54" />
    <line x1="12" y1="48" x2="38" y2="50" />
    <line x1="18" y1="28" x2="40" y2="46" />
    <line x1="34" y1="14" x2="45" y2="42" />
  </svg>
));

const HeroSection = memo(({
  showBackground,
  onCtaClick,
  scrollToWidget
}: {
  showBackground: boolean;
  onCtaClick: () => void;
  scrollToWidget: () => void;
}) => {

  return (
    <section className="relative flex flex-col pt-24 pb-8 px-4 md:min-h-[100dvh] lg:pt-32 md:pb-20 md:px-6 overflow-hidden select-none">
    {/* Subtle Background Glow */}
    <div className={`absolute top-[-5%] left-[-10%] w-[80%] h-[40%] md:w-[50%] md:h-[50%] rounded-full bg-emerald-600/15 md:bg-emerald-600/10 blur-[80px] md:blur-[120px] pointer-events-none transition-opacity duration-1000 ${showBackground ? 'opacity-100' : 'opacity-0'}`} />
    <div className={`absolute bottom-[-10%] right-[-10%] w-[70%] h-[40%] md:w-[50%] md:h-[50%] rounded-full bg-blue-500/5 blur-[80px] md:blur-[120px] pointer-events-none transition-opacity duration-1000 ${showBackground ? 'opacity-100' : 'opacity-0'}`} />

    <div className="max-w-4xl mx-auto text-center w-full flex flex-col items-center flex-1 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="flex flex-col items-center w-full"
      >
        <h1 className="text-[2rem] sm:text-[2.75rem] md:text-6xl lg:text-7xl xl:text-[80px] font-serif font-medium leading-[1.08] tracking-tight text-balance mb-4 md:mb-6 mt-6 md:mt-12">
          Tot marketingul tău.<br />
          <span className="text-[#86868b]">Direct din propriul Mac.</span>
        </h1>

        <p className="text-base md:text-lg lg:text-2xl text-[#86868b] max-w-2xl mx-auto mb-6 md:mb-10 font-light text-balance px-4 leading-relaxed">
          Lasă în urmă facturile lunare de la agenții. Ai site-ul tău și afacerea ta — noi îți dăm sistemul gata configurat ca să le crești simplu și eficient.
        </p>

        <div id="hero-main-cta" className="relative inline-flex items-center justify-center p-1.5 md:p-2 bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_24px_rgba(0,0,0,0.06)] md:shadow-[0_16px_40px_rgba(0,0,0,0.08)] rounded-full mb-4">
          <div className="absolute -top-3 -right-2 md:-right-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-600/10 to-emerald-500/5 border border-emerald-600/20 shadow-sm backdrop-blur-sm bg-white/90 z-10">
            <span className="tracking-wider uppercase text-[9px] font-bold text-emerald-600/90">Unic în România</span>
          </div>

          <button
            onClick={onCtaClick}
            className="px-8 py-3.5 md:py-4 bg-[#111111] text-white rounded-full font-medium text-base md:text-lg shadow-sm hover:shadow-xl hover:bg-black active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
          >
            Programează un Demo
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.02] border border-black/[0.03] mb-8 md:mb-12 cursor-default w-fit mx-auto"
        >
          <div className="relative flex h-1.5 w-1.5">
            <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-40"></div>
            <div className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-600/80"></div>
          </div>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#1d1d1f]/40">
            Disponibilitate: <span className="text-[#1d1d1f] tracking-normal ml-0.5">2/5 Locuri</span>
          </p>
        </motion.div>
      </motion.div>

    </div>

    {/* Scroll Indicator */}
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 1 }}
      onClick={scrollToWidget}
      className="relative mt-8 lg:mt-12 mx-auto flex flex-col items-center justify-center text-[#86868b] hover:text-[#1d1d1f] transition-colors z-20 pb-4"
    >
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] mb-2 opacity-70">Explorează</span>
      <ChevronDown className="w-4 h-4 animate-bounce opacity-70" />
    </motion.button>
  </section>
);
});

const WidgetHub = memo(({ activeTab, setActiveTab, setCardsContainerRef, activeCard, onCtaClick }: {
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
  setCardsContainerRef: (n: HTMLDivElement | null) => void;
  activeCard: number;
  onCtaClick: () => void;
}) => (
  <section id="widget-hub" className="flex flex-col bg-[#f5f5f7] relative shrink-0 pt-16 pb-12 lg:min-h-[100dvh] lg:pt-24 md:pb-16 z-10 px-4 md:px-6 font-sans">
    <div className="max-w-5xl mx-auto w-full flex flex-col h-full">
      <div className="relative flex justify-center gap-3 sm:gap-6 md:gap-16 mb-10 md:mb-16 max-w-2xl mx-auto w-full z-20">
        <div className="absolute bottom-0 left-4 right-4 md:left-0 md:right-0 h-[1px] bg-black/[0.06]" />
        {[
          { id: 'sistem', label: 'Sistem', num: '01' },
          { id: 'filosofie', label: 'Filosofie', num: '02' },
          { id: 'oferta', label: 'Pachet', num: '03' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={`group relative flex items-center gap-2 md:gap-3 pb-4 px-2 md:px-4 active:scale-[0.98] transition-all duration-300 ${activeTab === tab.id ? 'text-[#1d1d1f]' : 'text-[#86868b] hover:text-[#1d1d1f]'}`}
          >
            <span className={`font-mono text-[10px] md:text-xs font-semibold tracking-widest transition-colors ${activeTab === tab.id ? 'text-emerald-600' : 'text-black/20 group-hover:text-black/40'}`}>
              {tab.num}
            </span>
            <span className="text-xs md:text-sm font-bold tracking-[0.15em] uppercase">
              {tab.label}
            </span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1d1d1f] z-10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <div className="absolute inset-0 bg-[#1d1d1f] blur-[2px] opacity-30" />
              </motion.div>
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 relative w-full flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {activeTab === 'sistem' && (
            <motion.div
              key="sistem"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="w-full"
            >
              <div className="text-center mb-10 px-4">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-medium mb-2 md:mb-3">Simplu și la obiect.</h2>
                <p className="text-[#86868b] text-sm md:text-base lg:text-lg max-w-xl mx-auto">
                  Ai un singur business, o singură direcție. Noi ți-am pregătit uneltele de care ai nevoie ca să ajungi ușor la clienți.
                </p>
              </div>
              <div
                id="cards-container"
                ref={setCardsContainerRef}
                className="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory gap-4 pb-8 -mx-4 px-4 scroll-pl-4"
              >
                {[
                  { icon: Target, title: "Strategie & Mesaj", desc: "Setezi rapid vocea afacerii tale. AI-ul scrie texte fix pe profilul tău, fără să sune „robotic”.", color: "text-[#1d1d1f]" },
                  { icon: PenTool, title: "Conținut Livrat", desc: "Postări, imagini și scripturi video gata de publicat. Nu mai pierzi ore blocat în fața laptopului.", color: "text-emerald-600" },
                  { icon: Zap, title: "Paid Ads Integrat", desc: "Campanii pe Google, Facebook și Instagram, optimizate automat. Atragi clienți pe site simplu, eficient și rentabil.", color: "text-blue-500" },
                  { icon: BarChart3, title: "Fidelizare", desc: "E-mailuri trimise automat. Vezi instant cum convertești clienții și câți bani generezi.", color: "text-purple-500" },
                ].map((feature, idx) => (
                  <div
                    key={idx}
                    data-index={idx}
                    className="min-w-[85vw] sm:min-w-[320px] snap-center bento-card p-6 lg:p-10 flex flex-col justify-between h-[220px] lg:h-[300px] relative overflow-hidden group shadow-sm bg-white rounded-[1.5rem] lg:rounded-[2rem] border border-black/5"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-black/[0.01] transition-opacity duration-500 ${activeCard === idx ? 'opacity-100' : 'opacity-0'}`} />
                    <div className="relative z-10">
                      <div className={`w-11 h-11 md:w-14 md:h-14 bg-white rounded-[1rem] md:rounded-[1.25rem] flex items-center justify-center shadow-sm border border-black/[0.05] mb-4 md:mb-6 transition-transform duration-500 ${activeCard === idx ? 'scale-110' : ''}`}>
                        <feature.icon className={`w-5 h-5 md:w-7 md:h-7 ${feature.color}`} strokeWidth={1.5} />
                      </div>
                      <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-3 tracking-tight">{feature.title}</h3>
                      <p className="text-[#86868b] text-sm md:text-base leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'filosofie' && (
            <motion.div
              key="filosofie"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="w-full max-w-2xl mx-auto text-center px-4"
            >
              <h2 className="text-2xl md:text-3xl lg:text-5xl font-serif font-medium mb-4 md:mb-6 leading-tight select-none">
                Fără ședințe inutile.<br />
                <span className="italic text-[#86868b]">Doar execuție zen.</span>
              </h2>
              <div className="space-y-4 text-left">
                {[
                  { step: "1", title: "Activezi Mac-ul", desc: "Hardware Apple de top, configurat și gata de atac din prima secundă." },
                  { step: "2", title: "Setezi Direcția", desc: "Colaborezi cu Claude Cowork ca și cu propriul tău Director de Marketing." },
                  { step: "3", title: "Scalarea Devine Zen", desc: "Campanii, strategii și vizualuri premium livrate instantaneu." }
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white p-4 md:p-6 rounded-[1.25rem] md:rounded-[24px] flex items-center gap-4 shadow-sm border border-black/[0.03]"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-full bg-emerald-600/10 flex items-center justify-center border border-emerald-600/20">
                      <span className="text-emerald-600 font-bold text-base md:text-lg">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-base md:text-lg text-[#1d1d1f] mb-0.5 md:mb-1 tracking-tight">{item.title}</h4>
                      <p className="text-[#86868b] text-xs md:text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'oferta' && (
            <motion.div
              key="oferta"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="w-full max-w-3xl mx-auto"
            >
              <div className="bg-[#111111] text-white rounded-[1.5rem] md:rounded-[2rem] lg:rounded-[2.5rem] p-6 md:p-8 lg:p-14 relative overflow-hidden shadow-2xl border border-white/10">
                <div className="absolute inset-0 opacity-[0.1] mix-blend-overlay pointer-events-none" style={{ backgroundImage: DARK_NOISE_OVERLAY }}></div>
                <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] bg-emerald-600 rounded-full mix-blend-screen filter blur-[120px] opacity-10 pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs text-white/80 uppercase tracking-widest font-bold mb-6">Totul într-un singur loc</div>
                  <h2 className="text-2xl md:text-3xl lg:text-5xl font-serif font-medium mb-3 md:mb-4 tracking-tight">Propria ta agenție</h2>
                  <p className="text-white/50 text-sm md:text-base font-medium mb-6 md:mb-10 max-w-md">O plată. Control total. Pui punct abonamentelor lunare și ești stăpân pe cifre.</p>
                  <div className="grid md:grid-cols-2 gap-x-6 md:gap-x-8 gap-y-3 md:gap-y-4 mb-8 md:mb-12">
                    <ul className="space-y-4">
                      {['Primești un Mac pre-configurat, gata de treabă de cum îl aprinzi', 'Abonament 1 an Claude AI Max (versiunea de top), setat pe afacerea ta', 'Analiza publicului tău și strategii clare', 'Template-uri pre-setate pentru postări'].map((it, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm md:text-base text-white/80">
                          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" /> {it}
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-4">
                      {['Structuri de Reclame care aduc rezultate', 'Sesiune de Kick-off pentru a seta sistemul', 'Suport tehnic asigurat gratuit în primele 30 de zile'].map((it, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm md:text-base text-white/80">
                          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" /> {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-[10px] md:text-xs text-white/30 mb-6 md:mb-8">După cele 30 de zile, poți opta pentru un abonament lunar modic de consultanță marketing și suport pe dispozitiv.</p>
                  <button
                    onClick={onCtaClick}
                    className="w-full px-8 py-3.5 md:py-4 bg-white/10 text-white border border-white/20 rounded-full font-medium text-base md:text-lg hover:bg-white/20 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Solicită oferta personalizată <ArrowRight size={20} />
                  </button>
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <div className="relative flex h-1 w-1">
                      <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-40"></div>
                      <div className="relative inline-flex rounded-full h-1 w-1 bg-emerald-600/60"></div>
                    </div>
                    <p className="text-[9px] text-white/30 font-bold uppercase tracking-[0.2em]">
                      Status Iunie: <span className="text-white/60 tracking-normal ml-1">2/5 Locuri Disponibile</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  </section>
));

const FAQSection = memo(({ openFaq, setOpenFaq }: { openFaq: number | null, setOpenFaq: (i: number | null) => void }) => (
  <section className="py-14 md:py-20 lg:py-24 bg-[#ffffff] relative z-10 border-t border-black/[0.05] px-4 md:px-6 font-sans">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10 md:mb-16">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-medium mb-3 md:mb-4">Întrebări Frecvente</h2>
        <p className="text-[#86868b] text-sm md:text-base lg:text-lg">Tot ce trebuie să știi înainte de a face pasul.</p>
      </div>
      <div className="space-y-3 md:space-y-4">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-black/[0.05] overflow-hidden">
            <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full px-4 py-4 md:px-6 md:py-5 flex items-center justify-between text-left focus:outline-none active:scale-[0.99] transition-transform">
              <span className="font-semibold text-[#1d1d1f] pr-6 md:pr-8 text-sm md:text-base">{faq.q}</span>
              {openFaq === idx ? <Minus size={20} className="text-emerald-600" /> : <Plus size={20} className="text-[#86868b]" />}
            </button>
            <AnimatePresence>
              {openFaq === idx && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                  <div className="px-4 pb-4 md:px-6 md:pb-5 text-[#86868b] text-xs md:text-sm leading-relaxed border-t border-black/[0.05] pt-3 md:pt-4">{faq.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  </section>
));

const PagePreFooterCTA = memo(({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="bg-[#111111] text-white relative z-20 overflow-hidden font-sans pb-16">
    <div className="absolute inset-0 opacity-[0.1] mix-blend-overlay pointer-events-none" style={{ backgroundImage: DARK_NOISE_OVERLAY }} />

    <div className="max-w-5xl mx-auto relative z-10 pt-14 md:pt-20 lg:pt-24 px-4 md:px-6 mb-12 md:mb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10 bg-white/5 border border-white/10 p-5 md:p-8 lg:p-12 rounded-[1.5rem] md:rounded-[2rem] backdrop-blur-sm">
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-medium mb-3 md:mb-4 tracking-tight">Gata să preiei controlul?</h2>
          <p className="text-white/60 text-sm md:text-base lg:text-lg max-w-md">Nu lăsa marketing-ul la voia întâmplării. Obține sistemul complet.</p>
        </div>
        <button
          onClick={onCtaClick}
          className="w-full md:w-auto px-8 py-3.5 md:py-4 bg-white text-[#1d1d1f] rounded-full font-medium text-base md:text-lg shadow-sm hover:shadow-xl hover:bg-gray-50 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
        >
          Solicită un Demo <ArrowRight size={20} />
        </button>
      </div>
    </div>
  </section>
));



// --- MAIN PAGE COMPONENT ---

export default function SocialMarketingDIY() {
  const [activeTab, setActiveTab] = useState<Tab>('sistem');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeCard, setActiveCard] = useState(0);
  const [showBackground, setShowBackground] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    const timer = setTimeout(() => setShowBackground(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true);
    window.addEventListener('open-diy-modal', handleOpenModal);
    return () => window.removeEventListener('open-diy-modal', handleOpenModal);
  }, []);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const setCardsContainerRef = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) observerRef.current.disconnect();
    if (node) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            if (!isNaN(index)) setActiveCard(index);
          }
        });
      }, { root: node, threshold: 0.6 });
      const cards = node.querySelectorAll('.bento-card');
      cards.forEach((card) => observer.observe(card));
      observerRef.current = observer;
    }
  }, []);



  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isModalOpen]);

  const scrollToWidget = useCallback(() => {
    document.getElementById('widget-hub')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <LazyMotion features={domAnimation}>


      <div className="bg-[#ffffff] text-[#1d1d1f] selection:bg-emerald-600 selection:text-white pb-10">
        <div className="fixed inset-0 opacity-[0.015] pointer-events-none z-50 mix-blend-multiply" style={{ backgroundImage: NOISE_OVERLAY }} />

        <main>
          <HeroSection
            showBackground={showBackground}
            onCtaClick={() => setIsModalOpen(true)}
            scrollToWidget={scrollToWidget}
          />

          <WidgetHub
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            setCardsContainerRef={setCardsContainerRef}
            activeCard={activeCard}
            onCtaClick={() => setIsModalOpen(true)}
          />

          <FAQSection openFaq={openFaq} setOpenFaq={setOpenFaq} />
        </main>

        <PagePreFooterCTA onCtaClick={() => setIsModalOpen(true)} />



        <AnimatePresence>
          {isModalOpen && (
            <Suspense fallback={null}>
              <ApplicationModal onClose={() => setIsModalOpen(false)} />
            </Suspense>
          )}
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}
