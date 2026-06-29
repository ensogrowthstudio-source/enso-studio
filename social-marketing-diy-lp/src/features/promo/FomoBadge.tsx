import { m as motion } from "motion/react";

export const FomoBadge = () => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 backdrop-blur-md mb-6 relative overflow-hidden shadow-sm"
  >
    {/* Subtle top highlight for glass effect */}
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
    
    <p className="text-[11px] sm:text-xs font-medium tracking-wide">
      <span className="text-gray-900">5 dispozitive / lună</span>
    </p>
  </motion.div>
);
