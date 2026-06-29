import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { CLIENT_DATA } from '../types.ts';

const PortfolioFull: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Fix: Add global mouseup listener to prevent stuck drag state
  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mouseup', handleGlobalMouseUp);
    }
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = window.innerWidth * 0.45;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen pt-28 md:pt-32 bg-white overflow-hidden animate-apple">
      {/* Header Section */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-8 md:mb-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="relative">
            <span className="text-[8px] font-black uppercase tracking-[0.4em] text-neutral-300 mb-2 block">
              Impact Gallery
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.85]">
              Portofoliu <br />
              <span className="text-neutral-300">nostru.</span>
            </h1>
          </div>
          <div className="flex items-center gap-2 pb-2">
            <button 
              onClick={() => scroll('left')}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-neutral-100 flex items-center justify-center hover:bg-neutral-50 transition-all active:scale-90 touch-target"
            >
              <ArrowLeft size={16} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-neutral-100 flex items-center justify-center hover:bg-neutral-50 transition-all active:scale-90 touch-target"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Client Explorer */}
      <div 
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        className={`flex gap-6 overflow-x-auto px-6 md:px-12 pb-10 hide-scrollbar snap-x snap-mandatory ${isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'}`}
      >
        <div className="flex gap-6">
          {CLIENT_DATA.map((client) => (
            <Link 
              key={client.id}
              to={`/portofoliu/${client.id}`}
              draggable={false}
              onClick={(e) => isDragging && e.preventDefault()}
              className="group relative w-[75vw] md:w-[420px] h-[300px] md:h-[500px] flex-shrink-0 snap-center rounded-[2.5rem] overflow-hidden bg-neutral-50 transition-all duration-700 hover:scale-[0.99]"
            >
              <img 
                src={client.img} 
                alt={client.name}
                draggable={false}
                className="w-full h-full object-cover grayscale opacity-80 transition-all duration-1000 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-10">
                <span className="text-[8px] font-black tracking-[0.3em] uppercase text-white/50 mb-1.5">
                  {client.industry}
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tighter mb-4">
                  {client.name}
                </h3>
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20">
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
          <div className="w-1 md:w-6 shrink-0" />
        </div>
      </div>

      {/* Zen Minimalist CTA Widget */}
      <div className="px-6 md:px-12 max-w-5xl mx-auto pb-10">
        <Link 
          to="/campanie"
          className="group relative flex flex-col items-center justify-center py-12 px-8 rounded-[3rem] bg-neutral-50/40 backdrop-blur-sm border border-neutral-100 transition-all duration-700 hover:bg-neutral-50/80"
        >
          {/* Subtle Ambient Zen Circle */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
             <div className="w-48 h-48 bg-neutral-100 rounded-full blur-[80px] animate-pulse" />
          </div>

          <div className="relative z-10 text-center">
            <Sparkles size={16} className="text-neutral-300 mx-auto mb-6" />
            <h2 className="text-xl md:text-3xl font-medium text-neutral-400 tracking-tight leading-tight mb-8">
              Începe următoarea <br />
              <span className="text-black font-black italic">ta campanie.</span>
            </h2>
            
            <div className="inline-flex items-center gap-3 px-8 py-3 bg-black text-white rounded-full transition-all group-hover:shadow-lg group-hover:shadow-black/5 active:scale-95">
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                Lansează Campania
              </span>
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default PortfolioFull;