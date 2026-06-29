import { m as motion } from "motion/react";
import { Gift } from "lucide-react";

export const GiftBox = ({ onOpen }: { onOpen: () => void; key?: string }) => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center cursor-pointer group w-full max-w-2xl mx-auto text-center"
      onClick={onOpen}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Contextual Teaser Text */}
      <div className="mb-12 md:mb-16 space-y-6 md:space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-black/5 border border-black/10 text-xs md:text-sm font-medium text-gray-700 backdrop-blur-md"
        >
          <span>Ofertă Exclusivă Enso Studio</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-gray-900 leading-tight text-balance px-4"
        >
          Asistentul tău de marketing AI. <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-enso-green to-emerald-500">
            Pre-instalat pe un Mac.
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-base md:text-lg text-gray-600 max-w-lg mx-auto text-balance px-4"
        >
          Un sistem complet, gata să fie partenerul tău în marketing.
        </motion.p>
      </div>

      {/* The Gift Box */}
      <motion.div
        animate={{
          rotate: [0, -3, 3, -3, 3, 0],
          y: [0, -8, 0],
          scale: [1, 1.02, 1]
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
          repeatDelay: 0.5
        }}
        className="relative mt-6 md:mt-10"
      >
        {/* Premium Glow effects - Optimized & Hardware Accelerated */}
        <div 
          className="absolute inset-[-20%] rounded-[100%] transition-opacity duration-700 pointer-events-none opacity-50 group-hover:opacity-80" 
          style={{ background: 'radial-gradient(closest-side, rgba(16, 155, 103, 0.15) 0%, transparent 100%)' }}
        />
        
        {/* Box Container */}
        <div className="relative bg-white border border-gray-200 p-8 md:p-10 rounded-3xl md:rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.05)] group-hover:border-enso-green/30 group-hover:shadow-[0_20px_50px_rgba(5,150,105,0.1)] transition-all duration-500 transform group-hover:-translate-y-2 will-change-transform">
          <Gift className="w-16 h-16 md:w-20 md:h-20 text-enso-green" strokeWidth={1.5} />
          
          {/* Floating particles inside box area */}
          <div className="absolute top-4 right-4 w-2 h-2 bg-enso-green/40 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
          <div className="absolute bottom-6 left-6 w-1.5 h-1.5 bg-enso-green/60 rounded-full animate-ping" style={{ animationDuration: '2s', animationDelay: '1s' }} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-16 md:mt-20 flex flex-col items-center gap-3"
      >
        <p className="text-sm font-semibold tracking-[0.2em] uppercase text-gray-400 group-hover:text-enso-green transition-colors duration-300">
          Apasă pentru a debloca
        </p>
        <div className="w-px h-12 bg-gradient-to-b from-black/20 to-transparent" />
      </motion.div>
    </motion.div>
  );
};
