import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag, ExternalLink } from 'lucide-react';
import { CLIENT_DATA } from '../types.ts';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeProject = CLIENT_DATA[activeIdx];

  // Drag State for Swipe Logic (Touch + Mouse)
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const [dragCurrentX, setDragCurrentX] = useState<number | null>(null);

  // Robust scrolling logic for the selection bar
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const activeButton = container.children[activeIdx] as HTMLElement;
      if (activeButton) {
        const targetScroll = activeButton.offsetLeft - (container.clientWidth / 2) + (activeButton.clientWidth / 2);
        container.scrollTo({ left: targetScroll, behavior: 'smooth' });
      }
    }
  }, [activeIdx]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (activeIdx < CLIENT_DATA.length - 1) setActiveIdx(prev => prev + 1);
      } else if (e.key === 'ArrowLeft') {
        if (activeIdx > 0) setActiveIdx(prev => prev - 1);
      }
    };
    
    // Only add listener if the component is mounted (visible)
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIdx]);

  // Unified Drag Logic
  const handleDragStart = (clientX: number) => {
    setDragStartX(clientX);
    setDragCurrentX(clientX);
  };

  const handleDragMove = (clientX: number) => {
    if (dragStartX !== null) {
      setDragCurrentX(clientX);
    }
  };

  const handleDragEnd = () => {
    if (dragStartX !== null && dragCurrentX !== null) {
      const distance = dragStartX - dragCurrentX;
      const minSwipeDistance = 50;
      const isLeftSwipe = distance > minSwipeDistance;
      const isRightSwipe = distance < -minSwipeDistance;

      if (isLeftSwipe && activeIdx < CLIENT_DATA.length - 1) {
        setActiveIdx(prev => prev + 1);
      }
      if (isRightSwipe && activeIdx > 0) {
        setActiveIdx(prev => prev - 1);
      }
    }
    // Reset drag state
    setDragStartX(null);
    setDragCurrentX(null);
  };

  // Touch Handlers
  const onTouchStart = (e: React.TouchEvent) => handleDragStart(e.targetTouches[0].clientX);
  const onTouchMove = (e: React.TouchEvent) => handleDragMove(e.targetTouches[0].clientX);
  const onTouchEnd = () => handleDragEnd();

  // Mouse Handlers
  const onMouseDown = (e: React.MouseEvent) => {
    // e.preventDefault(); // Optional: prevent text selection if needed, but select-none css handles it
    handleDragStart(e.clientX);
  };
  const onMouseMove = (e: React.MouseEvent) => handleDragMove(e.clientX);
  const onMouseUp = () => handleDragEnd();
  const onMouseLeave = () => {
    if (dragStartX !== null) {
      handleDragEnd();
    }
  };

  // Ensure exactly 2 tags for display
  const displayTags = activeProject.tags ? activeProject.tags.slice(0, 2) : ['Strategy', 'Creative'];

  return (
    <section id="work" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="mb-10 md:mb-16 text-left">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-[0.95] text-black">
            Portofoliu <br />
            <span className="text-neutral-400">nostru.</span>
          </h2>
        </div>

        {/* Selection Bar - Optimized for horizontal swipe */}
        <div className="relative mb-8 md:mb-16 border-b border-neutral-100 -mx-6 px-6 md:mx-0 md:px-0">
          <div 
            ref={scrollContainerRef}
            className="flex flex-row flex-nowrap overflow-x-auto hide-scrollbar gap-8 md:gap-12 pb-4 select-none touch-pan-x snap-x"
            style={{ 
              msOverflowStyle: 'none', 
              scrollbarWidth: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {CLIENT_DATA.map((client, idx) => (
              <button
                key={client.id}
                onClick={() => setActiveIdx(idx)}
                className={`flex-shrink-0 whitespace-nowrap snap-center text-[11px] md:text-xs font-black uppercase tracking-[0.3em] transition-all duration-500 relative py-4 touch-target ${
                  activeIdx === idx 
                  ? 'text-black opacity-100' 
                  : 'text-neutral-300 opacity-100 md:hover:text-neutral-500'
                }`}
              >
                {client.name}
                {activeIdx === idx && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-black transition-all duration-500" />
                )}
              </button>
            ))}
            <div className="flex-shrink-0 w-24 h-1" />
          </div>
        </div>

        {/* PROJECT DISPLAY */}
        <div className="max-w-5xl mx-auto min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeProject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex flex-col touch-pan-y select-none cursor-grab active:cursor-grabbing"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              onMouseLeave={onMouseLeave}
            >
              
              {/* Image Restored */}
              <div className="w-full aspect-video md:aspect-[2/1] mb-6 md:mb-10 rounded-[2.5rem] md:rounded-3xl overflow-hidden shadow-2xl shadow-black/5 relative transition-transform duration-500">
                 <img 
                   src={activeProject.img} 
                   alt={activeProject.name}
                   className="w-full h-full object-cover"
                   draggable={false}
                 />
                 <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2.5rem] md:rounded-3xl pointer-events-none" />
              </div>

              {/* Content Section: Refined for mobile readability */}
              <div className="bg-[#f2f2f7] p-8 md:p-12 rounded-[2.5rem] md:rounded-3xl flex flex-col md:flex-row md:items-start justify-between gap-8 md:gap-16 pointer-events-auto shadow-sm">
                <div className="flex-1 space-y-5 md:space-y-6">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-2 block">
                      {activeProject.industry || "Creative Partner"}
                    </span>
                    <h3 className="text-3xl md:text-5xl font-black tracking-tighter leading-[0.95] text-[#1d1d1f]">
                      {activeProject.name}
                    </h3>
                  </div>
                  
                  <p className="text-neutral-600 text-sm md:text-xl font-medium leading-relaxed max-w-2xl select-none">
                    {activeProject.details || "Repozitionare de piață pentru un lider tradițional. Am infuzat brandul cu o estetică modernă."}
                  </p>

                  {/* Tags Section */}
                  <div className="flex flex-row flex-wrap gap-2 pt-1">
                    {displayTags.map((tag) => (
                      <div 
                        key={tag} 
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-100 text-[9px] font-black uppercase tracking-[0.15em] text-neutral-500 shadow-sm rounded-full"
                      >
                        <Tag size={10} className="opacity-30" />
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="shrink-0 w-full md:w-auto md:pt-6 flex flex-col gap-3">
                  <Link 
                    to={`/portofoliu/${activeProject.id}`}
                    className="group flex items-center justify-center gap-4 px-8 py-4 bg-black text-white transition-all duration-300 hover:bg-neutral-800 active:scale-[0.98] shadow-xl shadow-black/10 rounded-2xl w-full md:min-w-[280px] touch-target"
                    onMouseDown={(e) => e.stopPropagation()} // Prevent drag on button
                  >
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                      Explorează Campania
                    </span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>

                  {(activeProject.website || activeProject.isWip) && (
                    <a 
                      href={activeProject.website || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-center gap-4 px-8 py-3 bg-white border border-neutral-200 text-black transition-all duration-300 rounded-2xl w-full md:min-w-[280px] touch-target ${
                        activeProject.website 
                          ? 'hover:bg-neutral-50 active:scale-[0.98]' 
                          : 'opacity-70 cursor-default'
                      }`}
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        if (!activeProject.website) {
                          e.preventDefault();
                        }
                      }}
                    >
                      {activeProject.isWip && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm text-[8px] font-bold uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 text-amber-600">
                          WIP
                        </span>
                      )}
                      <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                        {activeProject.website ? 'Visit Website' : 'Website în producție'}
                      </span>
                      {activeProject.website && <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform" />}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;