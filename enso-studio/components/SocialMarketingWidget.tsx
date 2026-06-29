import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Target, Sparkles } from 'lucide-react';

const SocialMarketingWidget: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#fcfcfc] border-t border-b border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="flex-1 space-y-6 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-neutral-200 text-black text-[9px] md:text-[10px] font-black uppercase tracking-widest shadow-sm">
              <Sparkles size={12} className="text-neutral-400" />
              Sistem Educațional
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.05] text-black">
              Social Marketing <br className="hidden lg:block" />
              <span className="text-neutral-400">DIY.</span>
            </h2>
            
            <p className="text-neutral-500 text-base md:text-lg font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Descoperă secretele din spatele campaniilor noastre de succes. Am documentat toată experiența agenției într-un format pas cu pas pentru ca tu să îți poți crește organic afacerea, pe cont propriu.
            </p>

            <ul className="flex flex-row flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 text-[11px] md:text-xs font-black uppercase tracking-widest text-neutral-400 mt-6">
              <li className="flex items-center gap-2"><Target size={14} className="text-black" /> Strategii de Creștere</li>
              <li className="flex items-center gap-2"><BookOpen size={14} className="text-black" /> Framework-uri Validate</li>
            </ul>

            <div className="pt-8 flex justify-center lg:justify-start">
              <Link 
                to="/social-marketing-diy"
                className="group flex items-center justify-center gap-4 px-10 py-5 bg-black text-white rounded-2xl transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98] shadow-xl shadow-black/10 w-full sm:w-auto"
              >
                <span className="text-[10px] uppercase font-black tracking-[0.3em] mt-0.5">Vezi Programa</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 mb-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="flex-1 w-full relative order-1 lg:order-2">
            <div className="aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-neutral-100 relative">
               <img 
                 src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1200" 
                 alt="Social Media Growth"
                 className="w-full h-full object-cover grayscale transition-all duration-700 hover:grayscale-0 hover:scale-105"
               />
               <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2.5rem] md:rounded-[3rem] pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SocialMarketingWidget;
