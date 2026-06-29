import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Smartphone, Search, Video, PenTool, Layout, Lock, ArrowRight, Layers, Sparkles, Camera, CheckCircle2, Monitor, Cpu, MessageCircle } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'performance' | 'platforms' | 'diy'>('performance');

  return (
    <div className="min-h-screen pt-28 md:pt-40 pb-16 md:pb-24 bg-white animate-apple">

      {/* Header */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-10 md:mb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-50 border border-neutral-100 text-[9px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-6 md:mb-8">
          Capabilități Studio
        </div>
        <h1 className="text-4xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-6 md:mb-10">
          Ce construim <br />
          <span className="text-neutral-300">pentru tine.</span>
        </h1>
        <p className="max-w-2xl text-base md:text-xl text-neutral-500 font-medium leading-relaxed md:mr-auto">
          De la cod impecabil la campanii care convertesc. Structura noastră este clară: generăm trafic și îl transformăm în venit.
        </p>
      </div>

      {/* Toggle Control */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-10 md:mb-16">
        <div className="bg-neutral-100 p-1.5 rounded-2xl md:rounded-full inline-flex flex-col md:flex-row w-full md:w-auto relative">
          <button
            onClick={() => setActiveTab('performance')}
            className={`px-8 py-3 md:py-3 rounded-xl md:rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 ${activeTab === 'performance'
              ? 'bg-white text-black shadow-lg shadow-black/5'
              : 'text-neutral-400 hover:text-neutral-600'
              }`}
          >
            <Zap size={14} className={activeTab === 'performance' ? 'text-blue-600' : ''} />
            Marketing
          </button>
          <button
            onClick={() => setActiveTab('platforms')}
            className={`px-8 py-3 md:py-3 rounded-xl md:rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 ${activeTab === 'platforms'
              ? 'bg-white text-black shadow-lg shadow-black/5'
              : 'text-neutral-400 hover:text-neutral-600'
              }`}
          >
            <Smartphone size={14} className={activeTab === 'platforms' ? 'text-purple-600' : ''} />
            Platforme Digitale
          </button>
          <button
            onClick={() => setActiveTab('diy')}
            className={`px-8 py-3 md:py-3 rounded-xl md:rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 ${activeTab === 'diy'
              ? 'bg-white text-black shadow-lg shadow-black/5'
              : 'text-neutral-400 hover:text-neutral-600'
              }`}
          >
            <Monitor size={14} className={activeTab === 'diy' ? 'text-emerald-600' : ''} />
            Social Marketing DIY
          </button>
        </div>
      </div>

      {/* Dynamic Content Section */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12 md:mb-20 min-h-[auto] md:min-h-[400px]">
        {activeTab === 'performance' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Mobile Swipe Indicator */}
            <div className="md:hidden flex items-center gap-2 text-neutral-300 animate-pulse mb-6 ml-auto w-fit">
              <span className="text-[8px] font-bold uppercase tracking-widest">Swipe</span>
              <ArrowRight size={10} />
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 md:gap-6 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:overflow-visible pb-10 md:pb-0">

              {/* Card 1: 360 Marketing Campaigns */}
              <div className="min-w-[85vw] md:min-w-0 snap-center bento-card p-6 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-blue-600">
                  <Layers size={22} />
                </div>
                <h3 className="text-lg font-bold mb-3">Campanii Marketing 360°</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Strategii complete care unifică mesajul, canalele media și creația. Construim ecosisteme coerente pe toate platformele pentru a genera impact maxim și creștere sustenabilă.
                </p>
                <ul className="space-y-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Omnichannel Strategy</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Full-Funnel Execution</li>
                </ul>
              </div>

              {/* Card 2: Producție Video */}
              <div className="min-w-[85vw] md:min-w-0 snap-center bento-card p-6 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-orange-600">
                  <Camera size={22} />
                </div>
                <h3 className="text-lg font-bold mb-3">Producție Video</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Conținut video adaptat noilor tendințe de consum vizual. Scenarii bine structurate, mesaje clare și o estetică autentică, concepută pentru a capta atenția și a genera interes real.
                </p>
                <ul className="space-y-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Human-First Content</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Marketing Scripts</li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'platforms' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4 mb-6 md:mb-10">
              <div className="w-12 h-px bg-neutral-200" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">Dezvoltare Web & Mobile</span>
              {/* Mobile Swipe Indicator */}
              <div className="md:hidden ml-auto flex items-center gap-2 text-neutral-300 animate-pulse">
                <span className="text-[8px] font-bold uppercase tracking-widest">Swipe</span>
                <ArrowRight size={10} />
              </div>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 md:gap-6 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:overflow-visible pb-10 md:pb-0">

              {/* Card 1: Website-uri Next-Gen */}
              <div className="min-w-[85vw] md:min-w-0 snap-center bento-card p-6 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-[#D97A5E]">
                  <Layout size={22} />
                </div>
                <h3 className="text-lg font-bold mb-1">Website-uri Premium (Next-Gen)</h3>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#D97A5E] mb-4 block">Pentru Vizibilitate & Conversie</span>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Ideal dacă vrei să fii găsit pe Google și să atragi clienți noi. Construim site-uri de prezentare și magazine online ultra-rapide (sub 2 secunde), cu SEO tehnic impecabil și design fluid creat special pentru a genera vânzări și lead-uri.
                </p>
                <ul className="space-y-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-[#D97A5E]"></span> Optimizat 100% pentru Google SEO</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-[#D97A5E]"></span> Viteza de incarcare sub 2s</li>
                </ul>
              </div>

              {/* Card 2: Aplicații PWA */}
              <div className="min-w-[85vw] md:min-w-0 snap-center bento-card-dark p-6 md:p-10 flex flex-col h-full text-white">
                <div className="mb-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shadow-sm text-emerald-400 border border-white/10">
                  <Smartphone size={22} />
                </div>
                <h3 className="text-lg font-bold mb-1">Aplicații Mobile PWA</h3>
                <span className="text-[9px] font-black uppercase tracking-widest text-emerald-400 mb-4 block">Pentru Retenție & Servicii Client</span>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6 flex-1">
                  Ideal dacă vrei să le oferi clienților o experiență interactivă avansată (portal client, sistem de rezervări, aplicație instalabilă) ce funcționează offline și trimite notificări push, fără costurile uriașe ale unei aplicații pe App Store.
                </p>
                <ul className="space-y-2 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Notificări Push & Mod Offline</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Instalare Directă pe Telefon</li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'diy' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4 mb-6 md:mb-10">
              <div className="w-12 h-px bg-neutral-200" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">Marketing Automatizat · Într-un Mac</span>
              {/* Mobile Swipe Indicator */}
              <div className="md:hidden ml-auto flex items-center gap-2 text-neutral-300 animate-pulse">
                <span className="text-[8px] font-bold uppercase tracking-widest">Swipe</span>
                <ArrowRight size={10} />
              </div>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 md:gap-6 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:overflow-visible pb-10 md:pb-0">

              {/* Card 1: Mac Pre-Configurat */}
              <div className="min-w-[85vw] md:min-w-0 snap-center bento-card p-6 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-emerald-600">
                  <Monitor size={22} />
                </div>
                <h3 className="text-lg font-bold mb-3">Mac Pre-Configurat</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Primești un Mac gata configurat ca o întreagă agenție de marketing. Zero setup, zero bătăi de cap — deschizi și lucrezi din prima secundă.
                </p>
                <ul className="space-y-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Ready-to-Use System</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Paid Ads + Strategie</li>
                </ul>
              </div>

              {/* Card 2: Claude Cowork AI */}
              <div className="min-w-[85vw] md:min-w-0 snap-center bento-card p-6 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-emerald-600">
                  <Cpu size={22} />
                </div>
                <h3 className="text-lg font-bold mb-3">Claude Cowork AI</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Un Director de Marketing AI la dispoziția ta. Prompturi avansate pre-setate pentru strategii, conținut, campanii și analiză — totul automatizat.
                </p>
                <ul className="space-y-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> AI Marketing Director</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Instant Execution</li>
                </ul>
              </div>

              {/* Card 3: Suport & Onboarding */}
              <div className="min-w-[85vw] md:min-w-0 snap-center bento-card p-6 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-emerald-600">
                  <MessageCircle size={22} />
                </div>
                <h3 className="text-lg font-bold mb-3">Training & Suport</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  3 ore de training intensiv și 30 de zile suport tehnic garantat. După cele 30 de zile, ai opțiunea unui abonament lunar de mentenanță.
                </p>
                <ul className="space-y-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 3h Training Intensiv</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 30 Zile Suport + Monthly Opt.</li>
                </ul>
              </div>

            </div>

            {/* Link to dedicated page */}
            <div className="mt-8 text-center">
              <Link
                to="/social-marketing-diy"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-[2rem] text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-emerald-600/20 hover:bg-emerald-500"
              >
                <span>Descoperă Pachetul Complet</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      {activeTab !== 'diy' && (
        <div className="px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-neutral-100">
          <Link
            to="/preturi"
            className="group flex items-center gap-3 px-8 py-4 bg-black text-white rounded-[2rem] active:scale-95 transition-all shadow-xl shadow-black/10 touch-target"
          >
            <span className="text-[10px] font-black uppercase tracking-widest">Vezi Pachetele</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="text-base text-neutral-500 font-medium text-center">Descoperă pachetele și crește-ți business-ul.</p>
        </div>
      )}

    </div>
  );
};

export default ServicesPage;