import { useState } from "react";
import { m as motion, AnimatePresence } from "motion/react";
import { GiftBox } from "./GiftBox";
import { OfferReveal } from "./OfferReveal";
import { NOISE_OVERLAY } from "../../constants";
import ApplicationModal from "../../components/ApplicationModal";

export const PromoLayout = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative min-h-[100dvh] w-full bg-white text-gray-900 overflow-y-auto overflow-x-hidden flex flex-col selection:bg-enso-green selection:text-white">
      {/* Premium Background Effects - Dynamic based on state */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-50 via-white to-white" />
        
        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)`,
            backgroundSize: '4rem 4rem'
          }}
        />

        {/* Lightweight Hardware-Accelerated Gradient instead of expensive heavy JS blurs */}
        <div 
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out will-change-opacity ${isOpened ? 'opacity-100' : 'opacity-30'}`}
          style={{
            background: 'radial-gradient(circle at 0% 0%, rgba(16, 155, 103, 0.05) 0%, transparent 60%), radial-gradient(circle at 100% 100%, rgba(16, 185, 129, 0.03) 0%, transparent 60%)'
          }}
        />

        {/* Noise Overlay - Optimized */}
        <div 
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{ backgroundImage: NOISE_OVERLAY }}
        />
      </div>

      {/* Header / Logo */}
      <header className="relative z-10 w-full p-4 md:p-6 flex justify-center md:justify-start max-w-7xl mx-auto">
        <a href="https://ensostudio.ro/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
          <svg width="120" height="28" viewBox="0 0 180 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-[140px] md:h-[32px]">
            <rect x="0" y="0" width="40" height="40" rx="14" fill="#109B67" />
            <circle cx="20" cy="20" r="6.5" stroke="white" strokeWidth="3.5" fill="none" />
            <text x="52" y="28" fontFamily="Inter, system-ui, sans-serif" fontSize="22" fontWeight="800" fill="#111827" letterSpacing="-0.04em">Enso Studio.</text>
          </svg>
        </a>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 md:p-6 w-full max-w-7xl mx-auto min-h-[calc(100dvh-80px)] pb-32 md:pb-40">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <GiftBox key="giftbox" onOpen={() => setIsOpened(true)} />
          ) : (
            <OfferReveal key="reveal" onClaim={() => setIsModalOpen(true)} />
          )}
        </AnimatePresence>
      </main>

      {/* Sticky CTA Button */}
      <AnimatePresence>
        {isOpened && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.6, type: "spring", bounce: 0.3 }}
            className="fixed bottom-6 md:bottom-10 left-0 w-full z-50 px-4 pointer-events-none flex justify-center"
          >
            <motion.div 
              className="pointer-events-auto relative group"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <button
                onClick={() => setIsModalOpen(true)}
                className="relative flex items-center justify-center px-8 md:px-12 py-4 md:py-4.5 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] transition-all duration-500 overflow-hidden shadow-[0_12px_48px_rgba(0,0,0,0.4)] group"
              >
                {/* Background Fill Layer */}
                <div className="absolute inset-0 bg-black group-hover:bg-enso-green transition-colors duration-700 ease-in-out" />
                
                {/* Subtle Glass Overlay */}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Optimized Aura Glow */}
                <div 
                  className="absolute inset-0 rounded-full p-[2px] opacity-80 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden"
                  style={{ WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }}
                >
                  <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0%,transparent_70%,#F59E0B_90%,#FFD700_100%)] will-change-transform" />
                </div>
                
                {/* Static Glow for depth without extra GPU cost */}
                <div className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.2)] group-hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] transition-shadow duration-500" />
                
                <span className="relative z-10 text-white drop-shadow-sm">Programează Demo Gratuit</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <ApplicationModal onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};
