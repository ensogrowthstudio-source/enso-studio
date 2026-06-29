import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Smartphone, Search, Video, PenTool, Layout, Lock, Check } from 'lucide-react';

const ServicesPrices: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'performance' | 'platforms'>('performance');

  return (
    <div className="min-h-screen pt-32 pb-20 bg-white animate-apple">
      
      {/* Header */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-16 md:mb-24 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-50 border border-neutral-100 text-[9px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-8">
          Expertiză & Costuri
        </div>
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 md:mb-10">
          Servicii <br />
          <span className="text-neutral-300">transparente.</span>
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-neutral-500 font-medium leading-relaxed md:mr-auto">
          Nu vindem "ore de lucru", vindem rezultate. Structura noastră de servicii este gândită pentru impact maxim în piața digitală actuală.
        </p>
      </div>

      {/* Toggle Control */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-16 md:mb-20">
        <div className="bg-neutral-100 p-1.5 rounded-2xl md:rounded-full inline-flex flex-col md:flex-row w-full md:w-auto relative">
          <button
            onClick={() => setActiveTab('performance')}
            className={`px-8 py-4 md:py-3 rounded-xl md:rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 ${
              activeTab === 'performance' 
                ? 'bg-white text-black shadow-lg shadow-black/5' 
                : 'text-neutral-400 hover:text-neutral-600'
            }`}
          >
            <Zap size={14} className={activeTab === 'performance' ? 'text-purple-600' : ''} />
            Performance Advertising
          </button>
          <button
            onClick={() => setActiveTab('platforms')}
            className={`px-8 py-4 md:py-3 rounded-xl md:rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 ${
              activeTab === 'platforms' 
                ? 'bg-white text-black shadow-lg shadow-black/5' 
                : 'text-neutral-400 hover:text-neutral-600'
            }`}
          >
            <Smartphone size={14} className={activeTab === 'platforms' ? 'text-blue-600' : ''} />
            Digital Platforms
          </button>
        </div>
      </div>

      {/* Dynamic Content Section */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-20 min-h-[400px]">
        {activeTab === 'performance' ? (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-end gap-4 mb-12">
              <div className="p-3 bg-black rounded-xl text-white">
                <Zap size={24} />
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">Performance Advertising</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bento-card p-8 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-blue-600">
                  <Search size={20} />
                </div>
                <h3 className="text-xl font-bold mb-4">Google Ads & SEM</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Campanii pe Search, Display și YouTube, axate strict pe intenția de cumpărare. Capturăm cererea existentă și o convertim.
                </p>
                <ul className="space-y-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Keyword Sniper</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> YouTube Shorts Ads</li>
                </ul>
              </div>

              <div className="bento-card p-8 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-purple-600">
                  <Video size={20} />
                </div>
                <h3 className="text-xl font-bold mb-4">Social Ads (Meta & TikTok)</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Strategie și implementare de campanii vizuale pe Facebook, Instagram și TikTok. Focus total pe format video și scalare.
                </p>
                <ul className="space-y-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span> Viral Testing</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span> Audience Scaling</li>
                </ul>
              </div>

              <div className="bento-card p-8 md:p-10 flex flex-col h-full bg-neutral-50/50">
                <div className="mb-6 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-orange-600">
                  <PenTool size={20} />
                </div>
                <h3 className="text-xl font-bold mb-4">Managementul Creativelor</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Scripting pentru video-uri de tip "Human-First" și coordonarea materialelor UGC (User Generated Content) pentru Social Proof.
                </p>
                <ul className="space-y-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Direct Response Scripts</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Ad Variations</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-end gap-4 mb-12">
              <div className="p-3 bg-black rounded-xl text-white">
                <Smartphone size={24} />
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">Digital Platforms</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bento-card p-8 md:p-10 flex flex-col h-full border border-neutral-200">
                <div className="mb-6 w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center shadow-sm text-white">
                  <Layout size={20} />
                </div>
                <h3 className="text-xl font-bold mb-4">Websites Next-Gen</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Dezvoltare site-uri web optimizate pentru viteză instantanee (sub 2 secunde) și design modern, Dark Mode Friendly.
                </p>
                <ul className="space-y-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-black"></span> React / Next.js</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-black"></span> SEO Technical</li>
                </ul>
              </div>

              <div className="bento-card p-8 md:p-10 flex flex-col h-full border border-neutral-200">
                <div className="mb-6 w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center shadow-sm text-white">
                  <Smartphone size={20} />
                </div>
                <h3 className="text-xl font-bold mb-4">Aplicații PWA</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Progressive Web Apps: Platforme web cu experiență de aplicație nativă, instalabile pe telefon, ideale pentru retenție.
                </p>
                <ul className="space-y-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-black"></span> App Store Feel</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-black"></span> Offline Mode</li>
                </ul>
              </div>

              <div className="bento-card p-8 md:p-10 flex flex-col h-full border border-neutral-200">
                <div className="mb-6 w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center shadow-sm text-white">
                  <Lock size={20} />
                </div>
                <h3 className="text-xl font-bold mb-4">Mentenanță & Securitate</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 flex-1">
                  Monitorizare constantă 24/7, update-uri tehnice și optimizarea continuă a performanței (Core Web Vitals).
                </p>
                <ul className="space-y-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-black"></span> 99.9% Uptime</li>
                  <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-black"></span> Daily Backups</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pricing Models Section */}
      <div className="bg-neutral-50 py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Modele de Lucru</h2>
            <p className="text-neutral-400">Alege structura care se potrivește stadiului tău de creștere.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Model 1: Start (Project Based) */}
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-neutral-100 flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-4">Start</span>
              <h3 className="text-2xl font-black mb-2">Project Based</h3>
              <p className="text-neutral-500 text-sm mb-8 h-10">Pentru lansarea unei noi platforme sau un audit de performanță specific.</p>
              <div className="text-3xl font-black mb-8">Custom <span className="text-sm font-medium text-neutral-400">/ proiect</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex gap-3 text-sm font-bold text-neutral-700"><Check size={18} className="text-black" /> Website Next-Gen</li>
                <li className="flex gap-3 text-sm font-bold text-neutral-700"><Check size={18} className="text-black" /> Setup Analytics & Ads</li>
                <li className="flex gap-3 text-sm font-bold text-neutral-700"><Check size={18} className="text-black" /> Audit UX & Audit Tehnic</li>
              </ul>
              <Link to="/campanie" className="w-full py-4 rounded-xl border-2 border-neutral-100 text-black font-bold text-center hover:bg-black hover:text-white transition-all text-xs uppercase tracking-widest">
                Contactează-ne
              </Link>
            </div>

            {/* Model 2: Growth (Retainer - Ads Focus) */}
            <div className="bg-black text-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-black/20 flex flex-col relative overflow-hidden transform md:-translate-y-6">
              <div className="absolute top-0 right-0 bg-neutral-800 text-[10px] font-bold px-4 py-2 rounded-bl-xl uppercase tracking-wider">Best Value</div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-4">Growth</span>
              <h3 className="text-2xl font-black mb-2">Retainer Lunar</h3>
              <p className="text-neutral-400 text-sm mb-8 h-10">Scalare continuă prin Performance Advertising și optimizare constantă.</p>
              <div className="text-3xl font-black mb-8">Fix + % <span className="text-sm font-medium text-neutral-400">/ din profit</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex gap-3 text-sm font-bold text-neutral-200"><Check size={18} className="text-white" /> Management Google & Social Ads</li>
                <li className="flex gap-3 text-sm font-bold text-neutral-200"><Check size={18} className="text-white" /> Scripting & UGC Video Strategy</li>
                <li className="flex gap-3 text-sm font-bold text-neutral-200"><Check size={18} className="text-white" /> Raportare ROI & ROAS</li>
                <li className="flex gap-3 text-sm font-bold text-neutral-200"><Check size={18} className="text-white" /> Dedicated Growth Manager</li>
              </ul>
              <Link to="/campanie" className="w-full py-4 rounded-xl bg-white text-black font-bold text-center hover:bg-neutral-200 transition-all text-xs uppercase tracking-widest">
                Contactează-ne
              </Link>
            </div>

            {/* Model 3: Enterprise (Full Ecosystem) */}
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-neutral-100 flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-4">Enterprise</span>
              <h3 className="text-2xl font-black mb-2">Ecosystem</h3>
              <p className="text-neutral-500 text-sm mb-8 h-10">Dezvoltare web complexă (PWA) integrată cu strategii de marketing omni-channel.</p>
              <div className="text-3xl font-black mb-8">Personalizat</div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex gap-3 text-sm font-bold text-neutral-700"><Check size={18} className="text-black" /> Custom PWA / App Development</li>
                <li className="flex gap-3 text-sm font-bold text-neutral-700"><Check size={18} className="text-black" /> Mentenanță & Securitate 24/7</li>
                <li className="flex gap-3 text-sm font-bold text-neutral-700"><Check size={18} className="text-black" /> Strategie Omni-channel Integrată</li>
              </ul>
              <Link to="/campanie" className="w-full py-4 rounded-xl border-2 border-neutral-100 text-black font-bold text-center hover:bg-black hover:text-white transition-all text-xs uppercase tracking-widest">
                Contactează-ne
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ServicesPrices;