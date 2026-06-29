import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-apple">
      <span className="text-[120px] font-black text-neutral-100 leading-none select-none">404</span>
      <h1 className="text-3xl md:text-5xl font-black tracking-tighter mb-4 -mt-6 relative z-10">
        Pagină inexistentă.
      </h1>
      <p className="text-neutral-500 font-medium mb-10 max-w-sm">
        Link-ul pe care l-ai accesat nu mai există sau a fost mutat.
      </p>
      <Link 
        to="/" 
        className="group flex items-center gap-3 px-8 py-4 bg-black text-white rounded-2xl active:scale-95 transition-all shadow-xl shadow-black/10"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-[10px] font-black uppercase tracking-widest">Înapoi la Studio</span>
      </Link>
    </div>
  );
};

export default NotFound;