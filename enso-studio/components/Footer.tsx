import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 md:py-20 px-6 md:px-12 bg-white border-t border-neutral-100 safe-bottom transition-all">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center text-center lg:text-left gap-8 md:gap-16 mb-10 md:mb-12">
          <div className="max-w-md">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4 leading-[0.9]">Scalăm <br />împreună?</h2>
            <p className="text-neutral-400 text-sm font-medium leading-relaxed mb-6">
              Analizăm gratuit ecosistemul tău digital și îți propunem o direcție de creștere bazată pe date.
            </p>
            <div className="flex flex-col gap-2 items-center lg:items-start">
              <a href="mailto:braescu.eduard@gmail.com" className="text-sm md:text-base font-black border-b-2 border-black pb-0.5 active:text-neutral-300 active:border-neutral-100 transition-all block w-fit">
                grow@ensostudio.ro
              </a>
              <a href="tel:+40750426147" className="text-sm md:text-base font-black border-b-2 border-black pb-0.5 active:text-neutral-300 active:border-neutral-100 transition-all block w-fit">
                +40 750 426 147
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:gap-24 w-full lg:w-auto">
            <div className="flex flex-col gap-3 text-center lg:text-left">
              <Link to="/despre" className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em] text-neutral-500 hover:text-black transition-colors">
                Studio
              </Link>
              <Link to="/portofoliu" className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em] text-neutral-500 hover:text-black transition-colors">
                Portofoliu
              </Link>
              <Link to="/servicii" className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em] text-neutral-500 hover:text-black transition-colors">
                Servicii
              </Link>
            </div>

            <div className="flex flex-col gap-3 text-center lg:text-left">
              <Link to="/social-marketing-diy" className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em] text-neutral-500 hover:text-black transition-colors">
                Social Marketing DIY
              </Link>
              <Link to="/blog" className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em] text-neutral-500 hover:text-black transition-colors">
                Blog
              </Link>
              <Link to="/contact" className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em] text-neutral-500 hover:text-black transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-black tracking-[0.3em] uppercase text-neutral-300">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
            <p>&copy; 2024 Enso Studio.</p>
          </div>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-black transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-black transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;