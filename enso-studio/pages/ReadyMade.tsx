import React from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const READY_MADE_SITES = [
  {
    id: "luxury-real-estate",
    name: "Aura Real Estate",
    industry: "Imobiliare / Agenții",
    price: "€890",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    features: ["Integrare portofoliu proprietăți", "Formulare calificare lead-uri", "Design luxos dark-mode"]
  },
  {
    id: "premium-dental",
    name: "Lumina Dental Clinic",
    industry: "Medical / Stomatologie",
    price: "€950",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1200",
    features: ["Sistem programări implementat", "Secțiune testimoniale video", "Prezentare servicii detaliată"]
  },
  {
    id: "law-firm",
    name: "Veritas Law Partners",
    industry: "Avocatură / Consultanță",
    price: "€790",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200",
    features: ["Arhitectură de încredere vizuală", "Formulare contact securizate", "Prezentare echipă și expertiză"]
  },
  {
    id: "specialty-coffee",
    name: "Roast & Flow",
    industry: "HoReCa / Cafenea",
    price: "€690",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1200",
    features: ["Meniu digital curat integrat", "Link direct livrări (Glovo/Tazz)", "Design cald, fluid și aerisit"]
  }
];

const ReadyMade: React.FC = () => {
  return (
    <main className="pt-32 pb-12 px-6 md:px-12 bg-white animate-apple font-inter min-h-[70vh]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
          <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-emerald-600 mb-4 block px-1">
            One-Stop Shop
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] text-black mb-8">
            Ecosisteme <span className="text-neutral-300">Digitale.</span>
          </h1>
          <p className="text-neutral-500 text-sm md:text-xl font-medium leading-relaxed">
            Depășim stadiul de simplu template. Îți oferim ecosisteme digitale superioare, validate pe piață și construite strategic pentru rezultate de business. Alegi modelul, noi integrăm amprenta ta și te lansăm online imediat.
          </p>
        </div>

        <div className="relative mt-8 md:mt-12 h-[280px] md:h-[350px] overflow-hidden rounded-[2.5rem] mb-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 blur-xl opacity-40 pointer-events-none select-none transition-all duration-1000">
            {READY_MADE_SITES.slice(0, 2).map((site) => (
              <div key={site.id} className="group flex flex-col bg-neutral-50 rounded-[2.5rem] border border-neutral-100 overflow-hidden hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] transition-all duration-500">
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
                  <img 
                    src={site.image} 
                    alt={site.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-widest text-black border border-white/20 shadow-sm">
                      {site.industry}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 md:p-10 flex flex-col flex-1">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight text-black mb-2">
                        {site.name}
                      </h3>
                    </div>
                    <div className="bg-black text-white px-5 py-2.5 rounded-xl shrink-0">
                      <span className="text-sm font-black tracking-widest">{site.price}</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-10 flex-1 mt-4">
                    {site.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-neutral-600 text-sm md:text-base font-medium">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                          <Check size={12} className="text-emerald-600" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link 
                    to={`/contact?subject=Interes Site: ${site.name}`}
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-white border border-neutral-200 text-black rounded-2xl transition-all duration-300 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 active:scale-[0.98]"
                  >
                    <span className="text-[10px] md:text-xs font-black uppercase tracking-widest mt-0.5">Adaugă Identitatea Ta / Cumpără</span>
                    <ShoppingCart size={16} className="mb-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="bg-white/95 backdrop-blur-xl px-10 py-8 md:px-16 md:py-10 rounded-[3rem] border border-neutral-100 shadow-[0_30px_60px_rgba(0,0,0,0.12)] flex flex-col items-center text-center max-w-[90%] md:max-w-md pointer-events-auto">
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-emerald-600 mb-2 md:mb-3 block">
                Pregătim Lansarea
              </span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-black mb-3 text-nowrap">
                Coming <span className="text-neutral-400">Soon.</span>
              </h2>
              <p className="text-neutral-500 font-medium text-sm md:text-base leading-relaxed">
                Le vom adăuga pe platformă în zilele viitoare. Stai pe aproape.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ReadyMade;
