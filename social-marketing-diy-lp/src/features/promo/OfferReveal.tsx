import { m as motion } from "motion/react";
import { FomoBadge } from "./FomoBadge";
import { ArrowRight, CheckCircle2, Monitor, Cpu, Headphones } from "lucide-react";

export const OfferReveal = ({ onClaim }: { onClaim: () => void; key?: string }) => {
  const stackItems = [
    {
      icon: <Monitor className="w-5 h-5 text-enso-green" />,
      title: "Hardware Apple Dedicat",
      desc: "Sistem optimizat pentru performanță neurală și multitasking fluid."
    },
    {
      icon: <Cpu className="w-5 h-5 text-enso-green" />,
      title: "AI de Marketing Integrat",
      desc: "Asistent pre-antrenat cu fluxuri de lucru și prompturi specifice."
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-enso-green" />,
      title: "Onboarding Customizat",
      desc: "Învățăm sistemul vocea brandului tău și procesele tale interne."
    },
    {
      icon: <Headphones className="w-5 h-5 text-enso-green" />,
      title: "Suport Tehnic Dedicat",
      desc: "Suntem alături de tine pentru orice ajustare sau întrebare."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className="flex flex-col items-center text-center max-w-3xl mx-auto w-full"
    >
      <FomoBadge />
      
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-3 md:mb-4 leading-tight">
        Felicitări! <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-enso-green to-emerald-500">
          Ai deblocat noul tău asistent AI.
        </span>
      </h1>
      
      <p className="text-gray-600 text-sm md:text-base mb-8 md:mb-12 max-w-lg text-balance mx-auto">
        Transformă modul în care lucrezi, cu un asistent digital dedicat. Iată ce include ecosistemul:
      </p>

      {/* The Stack (Glassmorphism Card) */}
      <div className="w-full bg-white/60 backdrop-blur-md border border-white/80 rounded-3xl p-8 md:p-12 mb-10 md:mb-14 shadow-[0_8px_32px_rgba(0,0,0,0.04)] relative overflow-hidden text-left">
        {/* Inner glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-enso-green/20 to-transparent" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {stackItems.map((item, idx) => (
            <div 
              key={idx}
              className="flex gap-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center shrink-0">
                {item.icon}
              </div>
              <div className="pt-0.5">
                <h3 className="text-gray-900 font-medium text-base mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <a 
        href="https://ensostudio.ro/#/social-marketing-diy"
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-500 hover:text-gray-900 text-sm font-medium underline underline-offset-4 transition-colors duration-300"
      >
        Află mai multe despre ecosistem
      </a>

    </motion.div>
  );
};
