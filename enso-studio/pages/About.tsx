import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {

  return (
    <div className="min-h-screen bg-white animate-apple overflow-x-hidden selection:bg-black selection:text-white pb-12 md:pb-24">
      
      {/* SECTION 1: HERO & QUOTE */}
      <div className="flex flex-col items-center justify-center px-6 md:px-12 pt-28 md:pt-40 pb-12 md:pb-20 relative">
        <div className="max-w-6xl mx-auto text-center z-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-400 mb-6 md:mb-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
            Filozofia Enso Studio
          </p>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif text-neutral-400 leading-[1.1] tracking-tight mb-8 md:mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            "Simplitatea este <br />
            cea mai scurtă cale <br />
            <span className="text-black font-black italic block mt-2 transform scale-105 origin-center">către conversie."</span>
          </h1>
          
          <div className="flex flex-col items-center gap-2 animate-in fade-in duration-1000 delay-300 opacity-0 fill-mode-forwards">
             <span className="text-xs font-black uppercase tracking-widest text-black">Eduard B.</span>
             <span className="text-[10px] font-medium text-neutral-400 uppercase tracking-wider">Founding Partner</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: THE SHORT STORY */}
      <div className="max-w-3xl mx-auto px-6 md:px-12 pb-12 md:pb-20 text-center md:text-left">
        <p className="text-lg md:text-2xl font-medium leading-relaxed text-neutral-800">
          Într-un mediu digital dominat de zgomot, Enso Studio alege simplitatea și naturalețea. Aici, designul nu este doar estetic; este un instrument de eliminare a haosului, lăsând business-ul să respire și să crească natural.
        </p>
      </div>

      {/* SECTION 3: THE NEW PILLARS */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-12 md:py-20">
        <div className="mb-8 md:mb-16">
           <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black pl-1">Standardul Nostru</span>
           <div className="h-px w-full bg-neutral-100 mt-4" />
        </div>

        <div className="flex flex-col gap-8 md:gap-16">
          
          {/* Pillar 1 */}
          <div className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
            <div className="md:col-span-4">
               <span className="text-5xl md:text-7xl font-black text-neutral-300 group-hover:text-black transition-colors duration-700">01.</span>
            </div>
            <div className="md:col-span-8 pt-2 md:pt-4">
              <h3 className="text-2xl md:text-4xl font-bold tracking-tighter mb-3 md:mb-5">Claritate Radicală.</h3>
              <p className="text-base md:text-lg text-neutral-500 leading-relaxed max-w-xl">
                Dacă un copil de 5 ani nu înțelege ce vinzi în 3 secunde, ai pierdut clientul. Eliminăm jargonul. Eliminăm butoanele inutile. Păstrăm doar esența care vinde.
              </p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
            <div className="md:col-span-4">
               <span className="text-5xl md:text-7xl font-black text-neutral-300 group-hover:text-black transition-colors duration-700">02.</span>
            </div>
            <div className="md:col-span-8 pt-2 md:pt-4">
              <h3 className="text-2xl md:text-4xl font-bold tracking-tighter mb-3 md:mb-5">Estetică Funcțională.</h3>
              <p className="text-base md:text-lg text-neutral-500 leading-relaxed max-w-xl">
                Frumosul nu este un moft, este o funcție. Oamenii cumpără cu ochii. Construim interfețe care inspiră încredere instantanee, împrumutând principii din arhitectură, nu din șabloane web.
              </p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
             <div className="md:col-span-4">
               <span className="text-5xl md:text-7xl font-black text-neutral-300 group-hover:text-black transition-colors duration-700">03.</span>
            </div>
            <div className="md:col-span-8 pt-2 md:pt-4">
              <h3 className="text-2xl md:text-4xl font-bold tracking-tighter mb-3 md:mb-5">Invizibilitate Tehnică.</h3>
              <p className="text-base md:text-lg text-neutral-500 leading-relaxed max-w-xl">
                Cea mai bună tehnologie este cea pe care nu o simți. Site-urile noastre se încarcă instant. Automatizările merg în fundal. Clientul vede doar rezultatul, niciodată efortul mașinăriei.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default About;