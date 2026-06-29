import React, { useState } from 'react';
import { X, Sparkles, Send, BarChart } from 'lucide-react';
import { generateCreativeManifesto } from '../services/gemini.ts';

interface StudioAIProps {
  isOpen: boolean;
  onClose: () => void;
}

const StudioAI: React.FC<StudioAIProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [manifesto, setManifesto] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleManifest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    const result = await generateCreativeManifesto(`Ajută-mă să planific o campanie de marketing digital pentru: ${prompt}. Oferă-mi o strategie scurtă, un public țintă și un mesaj central de impact.`);
    setManifesto(result || null);
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-neutral-900/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full md:max-w-lg bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 safe-top safe-bottom">
        <div className="p-6 md:p-8 border-b border-neutral-100 flex justify-between items-center bg-white/90 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-black text-white rounded-2xl flex items-center justify-center shadow-lg">
              <BarChart size={20} className="md:size-24" />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-bold tracking-tight">Campaign Planner</h2>
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-neutral-400 font-bold">Intelligence by Enso</p>
            </div>
          </div>
          <button onClick={onClose} className="text-neutral-400 p-3 bg-neutral-50 rounded-full active:scale-90 transition-transform touch-target flex items-center justify-center">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 hide-scrollbar">
          {!manifesto && !isLoading ? (
            <div className="space-y-12 py-4">
              <h3 className="text-4xl md:text-5xl font-black tracking-tighter leading-[0.95]">
                Ce vrei să <br /> <span className="text-neutral-200">creștem astăzi?</span>
              </h3>
              <p className="text-neutral-500 font-medium text-lg leading-relaxed max-w-xs">
                Descrie-ne viziunea ta, iar AI-ul va genera o schiță strategică instant.
              </p>
              
              <div className="grid grid-cols-1 gap-3">
                {["Lansarea unui magazin de Shopify", "Scalarea unui brand de fashion", "Lead Gen pentru servicii B2B"].map((item) => (
                  <button 
                    key={item}
                    onClick={() => setPrompt(item)}
                    className="text-left p-6 rounded-[2rem] bg-neutral-50 border border-neutral-100 text-sm font-bold text-neutral-600 active:bg-neutral-100 transition-all shadow-sm touch-target"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-10 py-4">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-32 gap-8">
                  <div className="w-16 h-16 border-[5px] border-neutral-50 border-t-black rounded-full animate-spin" />
                  <span className="text-[10px] font-black tracking-[0.4em] uppercase text-neutral-400">Analizăm contextul...</span>
                </div>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                  <span className="text-[10px] font-black tracking-widest uppercase text-black mb-10 block px-5 py-2.5 bg-neutral-50 w-fit rounded-full border border-neutral-100">Plan Strategic</span>
                  <div className="text-xl md:text-2xl font-medium leading-relaxed text-neutral-800 border-l-[6px] border-black pl-8 italic">
                    {manifesto}
                  </div>
                  <button 
                    onClick={() => {setManifesto(null); setPrompt('');}}
                    className="mt-20 text-[11px] font-black tracking-widest uppercase text-neutral-300 hover:text-black transition-colors flex items-center gap-6 group active:scale-95 py-4"
                  >
                    <span>Alt proiect, altă strategie</span>
                    <div className="w-12 h-px bg-neutral-100 group-hover:w-24 transition-all" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="p-6 md:p-8 border-t border-neutral-100 bg-neutral-50/50 pb-12 md:pb-8">
          <form onSubmit={handleManifest} className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ex: Brand local de haine sustenabile..."
              className="w-full bg-white border-2 border-neutral-100 rounded-[2rem] p-6 pr-16 text-base text-black placeholder:text-neutral-300 focus:outline-none focus:border-black min-h-[140px] md:min-h-[160px] resize-none shadow-xl transition-all"
            />
            <button 
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="absolute bottom-6 right-6 w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center disabled:opacity-10 active:scale-[0.85] transition-all shadow-xl touch-target"
            >
              <Send size={24} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudioAI;