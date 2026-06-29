import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Star, ArrowRight } from 'lucide-react';

const OneStopShopWidget: React.FC = () => {
  return (
    <section className="py-12 md:py-24 bg-neutral-900 text-white relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 bg-white/5 border border-white/10 rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-16 backdrop-blur-md">
          
          <div className="flex-1 space-y-4 md:space-y-6 text-center lg:text-left">

            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.1]">
              Site la cheie. <br className="hidden md:block" />
              <span className="text-neutral-400">One-Stop Shop.</span>
            </h2>
            
            <p className="text-neutral-300 text-sm md:text-xl font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Depășim stadiul de simplu template. Îți oferim un ecosistem digital superior, validat pe piață și construit strategic pentru rezultate de business. Integrăm amprenta ta și lansăm online imediat.
            </p>

            <ul className="flex flex-row flex-wrap justify-center lg:justify-start gap-x-4 gap-y-2 text-[11px] md:text-sm font-bold text-neutral-400 mt-2 md:mt-6">
              <li className="flex items-center gap-1.5"><Star size={14} className="text-emerald-400" /> Optimizat pentru Conversie</li>
              <li className="flex items-center gap-1.5"><Star size={14} className="text-emerald-400" /> Setup Ultra Rapid</li>
              <li className="flex items-center gap-1.5"><Star size={14} className="text-emerald-400" /> Identitate Custom</li>
            </ul>
          </div>
          
          <div className="flex-shrink-0 w-full lg:w-auto mt-6 lg:mt-0">
            <Link 
              to="/site-uri-gata-facute"
              className="group flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-white text-black rounded-2xl transition-all duration-300 hover:bg-neutral-200 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.15)] w-full sm:w-auto"
            >
              <span className="text-[11px] md:text-sm font-black uppercase tracking-widest leading-none mt-0.5">Alege Acum</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 mb-0.5 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OneStopShopWidget;
