import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Zap, TrendingUp, Layers, Video, Globe, BarChart3, Sparkles } from 'lucide-react';

const PACKAGES = [
  {
    id: 'start',
    name: 'Start',
    period: '',
    tagline: 'Validare',
    description: 'Pentru antreprenorii care vor să intre în piață corect, fără să ardă bugetul.',
    theme: 'light',
    features: {
      creative: [
        { text: 'Total 10 Creative / Lună' },
        { text: 'Video UGC Filmat & Generat' },
        { text: 'Creative Statice (Ads)' }
      ],
      web: [
        { text: 'Audit Website (50% OFF)' },
        { text: 'Landing Page (50% OFF)' },
        { text: 'Website Dev (10% OFF)' }
      ],
      marketing: [
        { text: 'Setup Campanii (50% OFF)' },
        { text: 'Consultanță Bi-lunară' }
      ]
    }
  },
  {
    id: 'grow',
    name: 'Grow',
    period: '',
    tagline: 'Scalare',
    description: 'Motorul de creștere pentru brandurile în creștere.',
    theme: 'dark',
    isPopular: true,
    features: {
      creative: [
        { text: '10 Creative', highlight: '+ 5 Extra' },
        { text: 'Video UGC Filmat & Generat' },
        { text: 'Creative Statice (Ads)' }
      ],
      web: [
        { text: 'Audit Website', highlight: '(Inclus)' },
        { text: '1 Landing Page', highlight: '(Inclus)' },
        { text: 'Website Dev (25% OFF)' }
      ],
      marketing: [
        { text: 'Setup Campanii (50% OFF)' },
        { text: 'Consultanță Săptămânală' }
      ]
    }
  },
  {
    id: 'energy',
    name: 'Energy',
    period: '',
    tagline: 'Dominare',
    description: 'Ecosistem complet pentru liderii de piață. Domină fiecare canal disponibil.',
    theme: 'light',
    features: {
      creative: [
        { text: '10 Creative', highlight: '+ 15 Extra' },
        { text: 'Producție Video Premium' },
        { text: 'Creative Statice (Ads)' }
      ],
      web: [
        { text: 'Audit Website', highlight: '(Inclus)' },
        { text: '2 Landing Pages', highlight: '(Inclus)' },
        { text: 'Website Dev (35% OFF)' }
      ],
      marketing: [
        { text: 'Setup Campanii', highlight: '(Inclus)' },
        { text: 'Consultanță Săptămânală' }
      ]
    }
  }
];

const PricesPage: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleInitialScroll = () => {
      if (window.innerWidth < 768 && scrollContainerRef.current) {
        const growCard = document.getElementById('pkg-grow');
        if (growCard) {
          const container = scrollContainerRef.current;
          // Calculate center position
          const scrollPos = growCard.offsetLeft - (container.clientWidth / 2) + (growCard.clientWidth / 2);
          container.scrollTo({ left: scrollPos, behavior: 'smooth' });
        }
      }
    };

    // Small delay to ensure layout is calculated
    const timer = setTimeout(handleInitialScroll, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-28 md:pt-40 pb-20 px-6 md:px-12 animate-apple">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-16 md:mb-24 text-center relative">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-black mb-8 leading-[0.9]">
          Alege-ți <br/>
          <span className="text-neutral-300">viteza.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-neutral-500 font-medium leading-relaxed">
          Nu vindem "ore de muncă". Vindem un ecosistem de creștere.
          <br className="hidden md:block" />
          Claritate totală, execuție rapidă și rezultate măsurabile.
        </p>

        {/* Mobile Swipe Indicator */}
        <div className="md:hidden flex items-center justify-center gap-2 text-neutral-400 animate-pulse mt-8">
          <ArrowRight size={14} className="rotate-180" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Glisează pentru pachete</span>
          <ArrowRight size={14} />
        </div>
      </div>

      {/* Packages Grid */}
      <div 
        ref={scrollContainerRef}
        className="max-w-[1400px] mx-auto flex overflow-x-auto snap-x snap-mandatory gap-6 px-6 pt-8 pb-12 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pt-0 md:pb-0 hide-scrollbar -mx-6 md:mx-0"
      >
        {PACKAGES.map((pkg) => {
          const isDark = pkg.theme === 'dark';
          
          return (
            <div 
              key={pkg.id}
              id={`pkg-${pkg.id}`}
              className={`
                min-w-[85vw] md:min-w-0 snap-center relative rounded-[2.5rem] p-8 md:p-10 flex flex-col h-full transition-all duration-500 group hover:-translate-y-2
                ${isDark 
                  ? 'bg-[#050505] text-white shadow-2xl shadow-black/30 ring-1 ring-white/10' 
                  : 'bg-[#F5F5F7] text-black hover:bg-[#EBEBF0]'}
              `}
            >
              {/* Popular Badge */}
              {pkg.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-blue-600/30 whitespace-nowrap z-10">
                  Cei mai mulți aleg
                </div>
              )}

              {/* Header Section */}
              <div className="mb-10 border-b border-current border-opacity-10 pb-8">
                <div className="flex justify-between items-start mb-6">
                  <div className={`px-4 py-1.5 rounded-full border ${isDark ? 'border-white/20 bg-white/5' : 'border-black/10 bg-white'}`}>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">
                      {pkg.tagline}
                    </span>
                  </div>
                  {pkg.id === 'start' && <Zap size={20} className="text-neutral-400" />}
                  {pkg.id === 'grow' && <TrendingUp size={20} className="text-blue-500" />}
                  {pkg.id === 'energy' && <Layers size={20} className="text-orange-500" />}
                </div>

                <h2 className="text-5xl font-black tracking-tighter mb-4">{pkg.name}</h2>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={`text-sm font-medium ${isDark ? 'text-neutral-500' : 'text-neutral-400'}`}>
                    {pkg.period}
                  </span>
                </div>

                <p className={`text-sm font-medium leading-relaxed mb-4 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  {pkg.description}
                </p>
              </div>

              {/* Features Sections */}
              <div className="flex-1 space-y-8">
                
                {/* 1. Creative Studio (Highlighted) */}
                <div>
                  <div className="flex items-center gap-2 mb-4 text-blue-500">
                    <Video size={14} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Creative Studio</span>
                  </div>
                  <ul className="space-y-3">
                    {pkg.features.creative.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={14} className={`mt-0.5 ${isDark ? 'text-white' : 'text-black'}`} strokeWidth={3} />
                        <span className={`text-sm font-bold ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
                          {item.text} {item.highlight && <span className="text-emerald-500">{item.highlight}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. Web & Infrastructure */}
                <div>
                   <div className="flex items-center gap-2 mb-4 text-orange-500">
                    <Globe size={14} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Web & Audit</span>
                  </div>
                  <ul className="space-y-3">
                    {pkg.features.web.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={14} className={`mt-0.5 ${isDark ? 'text-neutral-600' : 'text-neutral-400'}`} strokeWidth={3} />
                        <span className={`text-sm font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                          {item.text} {item.highlight && <span className="text-emerald-500">{item.highlight}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Marketing Engine */}
                <div>
                   <div className="flex items-center gap-2 mb-4 text-purple-500">
                    <BarChart3 size={14} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Growth Engine</span>
                  </div>
                  <ul className="space-y-3">
                    {pkg.features.marketing.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={14} className={`mt-0.5 ${isDark ? 'text-neutral-600' : 'text-neutral-400'}`} strokeWidth={3} />
                        <span className={`text-sm font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                          {item.text} {item.highlight && <span className="text-emerald-500">{item.highlight}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* CTA Button */}
              <div className="mt-12 pt-8 border-t border-current border-opacity-10">
                <Link 
                  to="/campanie"
                  className={`
                    w-full py-5 rounded-2xl flex items-center justify-center gap-3 text-xs font-black uppercase tracking-[0.25em] transition-all duration-300 active:scale-[0.98]
                    ${isDark 
                      ? 'bg-white text-black hover:bg-neutral-200' 
                      : 'bg-black text-white hover:bg-neutral-800 shadow-xl shadow-black/10'}
                  `}
                >
                  {pkg.id === 'energy' ? 'Discută Proiectul' : `Alege ${pkg.name}`}
                  <ArrowRight size={16} />
                </Link>
              </div>

            </div>
          );
        })}
      </div>

      {/* Trust Indicator */}
      <div className="mt-20 text-center">
        <p className="text-neutral-400 text-sm font-medium">
          Prețurile nu includ bugetul de media (Ads Spend). <br className="md:hidden"/> Acesta se plătește direct către platforme.
        </p>
      </div>

    </div>
  );
};

export default PricesPage;