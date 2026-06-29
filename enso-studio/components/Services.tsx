import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Layers, Camera, Layout, Monitor, Zap } from 'lucide-react';

const SERVICES = [
  {
    icon: <Layers size={24} />,
    title: "Campanii de Digital Marketing",
    label: "Growth Strategy",
    problem: "Când mesajele tale sunt peste tot, e greu să mai vezi profitul.",
    solution: "Punem toate piesele la un loc: de la reclame la email-uri. Construim un motor de vânzări care funcționează singur și transformă fiecare vizitator în client.",
    color: "from-blue-600/20 to-indigo-600/20",
    accent: "bg-blue-600",
    link: "/servicii"
  },
  {
    icon: <Layout size={24} />,
    title: "Platforme Web & Mobile Ultra-Rapide",
    label: "Infrastructure",
    problem: "Un site lent e ca un magazin cu ușa încuiată.",
    solution: "Construim fundația digitală a afacerii tale. Site-uri care se încarcă instant, arată impecabil pe telefon și sunt imposibil de spart. Performanță pură, fără bătăi de cap.",
    color: "from-neutral-800/20 to-neutral-500/20",
    accent: "bg-black",
    link: "/servicii"
  },
  {
    icon: <Camera size={24} />,
    title: "Producție Video & Design Static",
    label: "Creative Engine",
    problem: "Reclamele prea 'perfecte' sunt ignorate instant pe social media.",
    solution: "Dăm viață brandului tău prin video-uri care par postate de un prieten. Oameni reali, povești oneste și o estetică modernă care oprește scroll-ul și vinde.",
    color: "from-orange-600/20 to-red-600/20",
    accent: "bg-orange-600",
    link: "/servicii"
  }
];

const Services: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="services" className="pt-16 md:pt-24 pb-0 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Abstract Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neutral-50 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50/30 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto mb-10 md:mb-16 text-left">
        <div className="max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-[0.95] text-black">
            Design <br />
            <span className="text-neutral-400">pentru impact.</span>
          </h2>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 md:gap-8 overflow-x-auto px-6 md:px-12 -mx-6 md:-mx-12 hide-scrollbar snap-x snap-mandatory pb-12 cursor-grab active:cursor-grabbing"
      >
        {SERVICES.map((service, index) => (
          <div
            key={index}
            className="min-w-[85vw] md:min-w-[400px] snap-center group relative"
          >
            {/* Main Card */}
            <div 
              className="relative bg-white rounded-[32px] p-8 md:p-10 border border-neutral-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-500 group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)] group-hover:-translate-y-2 flex flex-col h-[480px] md:h-[520px] overflow-hidden isolate transform-gpu"
              style={{ 
                WebkitMaskImage: '-webkit-radial-gradient(white, black)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              
              {/* Dynamic Gradient Background Glow */}
              <div className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${service.color} blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10`} />

              {/* Card Header - Optimized Space */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <div className={`w-12 h-12 rounded-xl ${service.accent} text-white flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                      {React.cloneElement(service.icon as React.ReactElement, { size: 20 })}
                    </div>
                    <div className={`absolute -inset-1 rounded-xl ${service.accent} opacity-10 blur-sm group-hover:blur-md transition-all duration-500`} />
                  </div>
                  <span className="text-[10px] font-black tracking-[0.2em] text-neutral-400 uppercase">
                    {service.label}
                  </span>
                </div>
                <span className="text-[9px] font-black tracking-[0.3em] text-neutral-200">
                  0{index + 1} &mdash; 0{SERVICES.length}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-black tracking-tighter text-black mb-6 leading-[1.1] group-hover:text-black transition-colors">
                  {service.title}
                </h3>

                <div className="space-y-6">
                  <div className="relative pl-4 border-l-2 border-neutral-100 group-hover:border-black transition-colors duration-500">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-300 mb-1">Status Actual</p>
                    <p className="text-sm font-bold text-neutral-400 leading-tight italic">{service.problem}</p>
                  </div>
                  <div className="relative pl-4">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-black mb-1">Impact Enso</p>
                    <p className="text-sm md:text-base font-medium text-neutral-600 leading-relaxed">
                      {service.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-auto pt-8">
                <Link
                  to={service.link}
                  className="inline-flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.2em] text-black group/link"
                >
                  <span className="relative">
                    Vezi Detalii
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-black transition-all duration-300 group-hover/link:w-full" />
                  </span>
                  <div className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center transition-all duration-300 group-hover/link:bg-black group-hover/link:text-white group-hover/link:border-black group-hover/link:translate-x-1">
                    <ArrowRight size={14} />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;