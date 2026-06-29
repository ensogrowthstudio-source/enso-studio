import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current && window.innerWidth > 768) {
        const scrollY = window.scrollY;
        bgRef.current.style.transform = `translate(-50%, ${scrollY * 0.1}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const TitleContent = () => (
    <h1 className="flex flex-col items-center tracking-tighter select-none w-full">
      <span className="clamp-text-hero font-black uppercase text-black leading-[0.8] text-center">
        GROWTH
      </span>
      <span className="clamp-text-subhero font-light italic font-serif text-black leading-[0.85] mt-2 text-center">
        by design.
      </span>
    </h1>
  );

  return (
    <section 
      className="relative min-h-[65svh] md:min-h-[85vh] w-full flex flex-col items-center justify-center pt-28 pb-12 px-6 md:px-12 overflow-hidden safe-top"
    >
      <div 
        ref={bgRef}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] md:w-[600px] h-[280px] md:h-[600px] bg-neutral-50 rounded-full blur-[60px] md:blur-[120px] opacity-70 -z-10" 
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-7xl w-full animate-apple">


        <div className="relative mb-6 md:mb-10 w-full">
          <TitleContent />
        </div>
        
        <p className="max-w-md md:max-w-xl text-base md:text-xl text-neutral-400 font-medium leading-relaxed mb-8 md:mb-10 px-4">
          Performanță digitală prin design. Construim ecosisteme care transformă atenția în profit.
        </p>

        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-16 w-full md:w-auto px-4">
          <div className="flex flex-col items-center gap-4 w-full md:w-auto">
            <Link 
              id="hero-main-cta"
              to="/campanie"
              className="w-full md:px-14 py-4 md:py-5 bg-black text-white rounded-2xl font-bold text-sm transition-all duration-300 shadow-xl shadow-black/10 active:scale-[0.97] touch-target flex items-center justify-center"
            >
              Lansează o campanie
            </Link>
          </div>

          <Link to="/portofoliu" className="group flex flex-col items-center gap-3 transition-all py-2">
            <div className="flex flex-col items-center">
              <span className="text-sm font-bold text-black group-active:text-neutral-500 transition-colors">Vezi studii de caz</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;