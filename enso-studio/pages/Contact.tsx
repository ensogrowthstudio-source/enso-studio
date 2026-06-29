import React from 'react';
import { Instagram, ArrowRight, MessageCircle, MapPin, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-white animate-apple">
      <div className="px-6 md:px-12 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center md:text-left">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-400 mb-4 block">
            Contact
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.95] mb-6">
            Să vorbim.
          </h1>
          <p className="max-w-xl text-base md:text-lg text-neutral-500 font-medium leading-relaxed">
            Suntem aici pentru a discuta despre următorul tău proiect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          
          {/* Left Column: Actions - Reduced width from col-span-4 to col-span-3 */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            
            {/* WhatsApp Card - Compacted */}
            <a 
              href="https://wa.me/40750426147" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-6 bg-[#25D366]/5 hover:bg-[#25D366] rounded-[2rem] transition-all duration-500 border border-[#25D366]/20 relative overflow-hidden"
            >
              <div className="relative z-10 flex flex-col h-full gap-8">
                <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#25D366] shadow-sm">
                      <MessageCircle size={20} />
                    </div>
                    <ArrowRight className="text-[#25D366] group-hover:text-white opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" size={18} />
                </div>
                
                <div>
                  <h3 className="text-[9px] font-black uppercase tracking-widest text-neutral-500 group-hover:text-white/90 mb-1 transition-colors">Whatsapp</h3>
                  <div className="text-lg font-black tracking-tight text-neutral-900 group-hover:text-white transition-colors whitespace-nowrap">
                    +40 750 426 147
                  </div>
                </div>
              </div>
            </a>

            {/* Secondary Grid - Stacking vertically on narrow columns if needed, but 2 cols works for icons */}
            <div className="grid grid-cols-2 gap-4">
               {/* Instagram */}
               <a 
                  href="https://www.instagram.com/enso.growthstudio/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-5 bg-neutral-50 hover:bg-black hover:text-white rounded-[2rem] transition-all duration-500 border border-neutral-100 flex flex-col justify-between gap-6"
                >
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-sm group-hover:bg-neutral-800 group-hover:text-white transition-colors">
                    <Instagram size={18} />
                  </div>
                  <div>
                    <h3 className="text-[9px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-neutral-500 mb-1">Social</h3>
                    <div className="font-bold text-xs">@enso.growthstudio</div>
                  </div>
               </a>

               {/* Email */}
               <a 
                  href="mailto:braescu.eduard@gmail.com"
                  className="group p-5 bg-neutral-50 hover:bg-black hover:text-white rounded-[2rem] transition-all duration-500 border border-neutral-100 flex flex-col justify-between gap-6"
                >
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-sm group-hover:bg-neutral-800 group-hover:text-white transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h3 className="text-[9px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-neutral-500 mb-1">Email</h3>
                    <div className="font-bold text-xs truncate">grow@ensostudio.ro</div>
                  </div>
               </a>
            </div>

            {/* Address Card */}
            <div className="p-6 bg-white border border-neutral-100 rounded-[2rem] shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 w-8 h-8 rounded-full bg-neutral-50 flex items-center justify-center text-black shrink-0 border border-neutral-100">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <h3 className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-2">Adresă</h3>
                    <p className="text-sm font-bold leading-tight mb-0.5">
                      Bucharest, str. Polona 68
                    </p>
                    <p className="text-neutral-400 font-medium text-xs">Sector 1, București</p>
                  </div>
                </div>
            </div>

          </div>

          {/* Right Column: Map - Increased width from col-span-8 to col-span-9 */}
          <div className="lg:col-span-9 h-[400px] lg:h-auto min-h-[300px]">
             <div className="w-full h-full rounded-[2rem] overflow-hidden shadow-sm bg-neutral-100 relative border border-neutral-100">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d712.0374085088282!2d26.101684369636427!3d44.450602855545974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1f8b29e7dfc25%3A0x462700afc3f43c20!2sStrada%20Polon%C4%83%2068%2C%20030167%20Bucure%C8%99ti!5e0!3m2!1sro!2sro!4v1770638751678!5m2!1sro!2sro" 
                 width="100%" 
                 height="100%" 
                 style={{border:0}} 
                 allowFullScreen 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
                 className="grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100"
               ></iframe>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;