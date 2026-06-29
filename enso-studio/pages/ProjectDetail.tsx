import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, TrendingUp, Target, Layers, Globe, Zap, Smartphone, ArrowRight, ExternalLink } from 'lucide-react';
import { CLIENT_DATA } from '../types.ts';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = CLIENT_DATA.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen pt-40 text-center animate-apple">
        <h2 className="text-2xl font-bold mb-4">Project not found</h2>
        <Link to="/portofoliu" className="text-neutral-400 hover:text-black">Return to Portfolio</Link>
      </div>
    );
  }

  // Fallbacks for projects with less data to ensure UI stability
  const displayTitle = project.title || project.name;
  const displayAchievement = project.achievement || 'Brand Growth';
  const displayResult = project.result || 'Confidential';
  const displayDeliverables = project.deliverables || 'Integrated Digital Strategy & Execution';
  const displayDetails = project.details || `Strategie personalizată pentru ${project.name} focusată pe rezultate tangibile.`;

  // Fix: split name logic for single-word names
  const nameParts = project.name.split(' ');
  const firstName = nameParts[0];
  const restName = nameParts.slice(1).join(' ');

  return (
    <div className="min-h-screen bg-white animate-apple overflow-x-hidden pb-12 md:pb-24">
      
      {/* 1. HERO HEADER */}
      <header className="relative h-[60vh] md:h-[85vh] w-full overflow-hidden">
        <img 
          src={project.img} 
          className="w-full h-full object-cover grayscale brightness-[0.4]"
          alt={project.name}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
        
        <div className="absolute top-0 left-0 right-0 h-full px-6 md:px-12 flex flex-col justify-center max-w-7xl mx-auto pt-16">
          
          {/* Navigation */}
          <Link to="/portofoliu" className="absolute top-24 md:top-32 flex items-center gap-3 text-white/60 hover:text-white transition-all group z-10">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:-translate-x-1 transition-transform">
              <ArrowLeft size={16} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">Înapoi la arhivă</span>
          </Link>
          
          {/* Dynamic Title */}
          <div className="mt-4 md:mt-0">
            <h1 className="text-[12vw] md:text-[140px] font-black text-white tracking-tighter leading-[0.8] mb-6 md:mb-10 break-words max-w-5xl">
              {firstName}<br />
              {restName && <span className="text-white/60">{restName}</span>}
            </h1>
            <p className="text-lg md:text-3xl font-medium text-white/80 leading-tight italic font-serif max-w-xl mb-8">
              "{displayAchievement} redefined through digital performance."
            </p>

            {(project.website || project.isWip) && (
              <a 
                href={project.website || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white text-black text-xs font-black uppercase tracking-widest transition-all ${
                  project.website 
                    ? 'hover:bg-neutral-200' 
                    : 'opacity-70 cursor-default'
                }`}
                onClick={(e) => {
                  if (!project.website) {
                    e.preventDefault();
                  }
                }}
              >
                {project.isWip && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm text-[8px] font-bold uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 text-amber-600">
                    WIP
                  </span>
                )}
                <span>{project.website ? 'Visit Website' : 'Website în Producție'}</span>
                {project.website && <ExternalLink size={14} />}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* 2. CONTENT SECTION */}
      <section className="pt-12 md:pt-24 px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* A. Problem vs Solution Text (Widget Removed) */}
        <div className="mb-12 md:mb-20 max-w-4xl">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black mb-4 md:mb-6 block">Problemă vs Soluție</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] mb-8 md:mb-10">
              Context & <br /><span className="text-neutral-300">Strategie.</span>
            </h2>
            
            <div className="space-y-6 md:space-y-10">
              <div className="flex gap-4 md:gap-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-neutral-50 flex items-center justify-center shrink-0 mt-1">
                  <Target size={18} className="text-neutral-400" />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-black tracking-widest mb-1.5 uppercase text-neutral-800">Provocarea</h4>
                  <p className="text-neutral-500 font-medium leading-relaxed text-sm md:text-base">
                    {displayDetails}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4 md:gap-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-black flex items-center justify-center shrink-0 mt-1">
                  <TrendingUp size={18} className="text-white" />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-black tracking-widest mb-1.5 uppercase text-neutral-800">Main Deliverables</h4>
                  <p className="text-neutral-600 font-medium leading-relaxed italic text-sm md:text-base border-l-2 border-neutral-100 pl-4">
                    {displayDeliverables}
                  </p>
                </div>
              </div>
            </div>
        </div>

        {/* C. Pilonii Strategici */}
        <div className="mb-0">
          <div className="flex items-center justify-between mb-6 md:mb-8 px-2">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black block">
              Pilonii Strategici
            </span>
            <div className="md:hidden flex items-center gap-2 text-neutral-300 animate-pulse">
               <span className="text-[8px] font-bold uppercase tracking-widest">Swipe</span>
               <ArrowRight size={10} />
            </div>
          </div>
          
          <div className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 md:overflow-visible pb-8 hide-scrollbar cursor-grab active:cursor-grabbing">
            <div className="min-w-[85vw] md:min-w-[360px] max-w-[420px] snap-center rounded-[2rem] p-6 md:p-8 bg-[#F5F5F7] flex gap-5 items-start transition-transform active:scale-[0.98]">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                <Globe className="text-black" size={18} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-black tracking-tight mb-2">Omnichannel</h3>
                <p className="text-neutral-500 text-xs font-medium leading-relaxed">
                  Prezență sincronizată pe toate canalele digitale. Clientul vede brandul, îl caută și convertește.
                </p>
              </div>
            </div>

            <div className="min-w-[85vw] md:min-w-[360px] max-w-[420px] snap-center rounded-[2rem] p-6 md:p-8 bg-[#F5F5F7] flex gap-5 items-start transition-transform active:scale-[0.98]">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                <Layers className="text-black" size={18} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-black tracking-tight mb-2">Design & UX</h3>
                <p className="text-neutral-500 text-xs font-medium leading-relaxed">
                  O interfață care reflectă calitatea business-ului. Zero fricțiune între dorință și achiziție.
                </p>
              </div>
            </div>

            <div className="min-w-[85vw] md:min-w-[360px] max-w-[420px] snap-center rounded-[2rem] p-6 md:p-8 bg-[#F5F5F7] flex gap-5 items-start transition-transform active:scale-[0.98]">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm mt-1">
                <Zap className="text-black" size={18} />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-black tracking-tight mb-2">Conversion Tech</h3>
                <p className="text-neutral-500 text-xs font-medium leading-relaxed">
                  Infrastructură tehnică ce nu pierde niciun lead. Viteză, tracking și optimizare continuă.
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default ProjectDetail;