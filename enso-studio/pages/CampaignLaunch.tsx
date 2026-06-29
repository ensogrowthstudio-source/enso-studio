import React, { useState, useEffect } from 'react';
import { ArrowRight, X, Check, Smartphone, Layout, TrendingUp, Zap, ChevronLeft, Building2, User, Briefcase, Sparkles, Tag, Image, PlayCircle, MousePointerClick, ShoppingBag, Globe, Mail, Phone, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

// Types
type Mode = 'discount' | 'standard' | null;
type ContactMethod = 'email' | 'phone';

interface FormData {
  services: string[];
  scope: string[];
  name: string;
  company: string;
  industry: string;
  contact: string; // phone
  email: string;
}

const SCOPE_OPTIONS = [
  { id: 'static', label: 'Static Ads', desc: 'Bannere & Vizualuri', icon: <Image size={24} /> },
  { id: 'motion', label: 'Motion Ads', desc: 'Video & Animații', icon: <PlayCircle size={24} /> },
  { id: 'ugc', label: 'UGC Content', desc: 'Creatori & Realism', icon: <Smartphone size={24} /> },
  { id: 'landing', label: 'Landing Page', desc: 'Vânzare Directă', icon: <MousePointerClick size={24} /> },
  { id: 'shop', label: 'Magazin Online', desc: 'E-commerce', icon: <ShoppingBag size={24} /> },
  { id: 'presentation', label: 'Website', desc: 'Prezentare Brand', icon: <Globe size={24} /> },
];

const INITIAL_DATA: FormData = {
  services: [],
  scope: [],
  name: '',
  company: '',
  industry: '',
  contact: '',
  email: ''
};

const CampaignLaunch: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>(null);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // New States for Modal 2026 UX
  const [contactMethod, setContactMethod] = useState<ContactMethod>('email');
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds

  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);

  // Updated steps list
  const steps = ['Servicii', 'Viziune', 'Identitate'];

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep, mode]);

  // Countdown Timer Logic
  useEffect(() => {
    if (showContactPopup && mode === 'discount' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showContactPopup, mode, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startDiscountFlow = () => {
    setMode('discount');
    setCurrentStep(0);
  };

  const startStandardFlow = () => {
    setMode('standard');
    setCurrentStep(2); // Jump straight to Identity (Step 3)
  };

  // Reset the entire flow and form data
  const resetFlow = () => {
    setFormData(INITIAL_DATA);
    setMode(null);
    setCurrentStep(0);
    setIsSuccess(false);
    setShowContactPopup(false);
    setContactMethod('email');
  };

  const handleNext = () => {
    if (currentStep < 2) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setIsAnimating(false);
      }, 300);
    } else {
      setShowContactPopup(true);
    }
  };

  const handleBack = () => {
    if (mode === 'standard') {
      resetFlow(); 
      return;
    }
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else {
      resetFlow();
    }
  };

  const toggleService = (id: string) => {
    setFormData(prev => {
      const exists = prev.services.includes(id);
      return {
        ...prev,
        services: exists 
          ? prev.services.filter(s => s !== id)
          : [...prev.services, id]
      };
    });
  };

  const toggleScope = (id: string) => {
    setFormData(prev => {
      const exists = prev.scope.includes(id);
      return {
        ...prev,
        scope: exists 
          ? prev.scope.filter(s => s !== id)
          : [...prev.scope, id]
      };
    });
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    
    const subject = `Enso Studio Project: ${formData.company || 'New Client'} (${mode === 'discount' ? 'Discount Offer' : 'Standard'})`;
    const body = `Salut Eduard,

Doresc sa lansez o campanie prin Enso Studio. Iata detaliile proiectului:

CLIENT INFO
----------------
Nume: ${formData.name}
Companie: ${formData.company}
Industrie: ${formData.industry}

CONTACT
----------------
Email: ${formData.email}
Telefon/Whatsapp: ${formData.contact}
Metoda preferata: ${contactMethod.toUpperCase()}

PROIECT
----------------
Tip Oferta: ${mode === 'discount' ? 'Activeaza Oferta (-20%)' : 'Standard'}
Servicii: ${formData.services.join(', ') || 'Nespecificat'}
Elemente Vizuale: ${formData.scope.join(', ') || 'Nespecificat'}

Multumesc!`;

    try {
      await fetch("https://formsubmit.co/ajax/005a2918296c423658854257c78d8bc3", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: subject,
          _template: "table",
          message: body,
          email: formData.email,
          nume: formData.name,
          telefon: formData.contact,
          companie: formData.company
        })
      });

      setIsSubmitting(false);
      setShowContactPopup(false);
      setIsSuccess(true);
    } catch (error) {
      console.error("Eroare la trimiterea formularului:", error);
      setIsSubmitting(false);
      alert("A apărut o problemă la trimitere! Te rog încearcă din nou.");
    }
  };

  const isStepValid = () => {
    if (currentStep === 0) return formData.services.length > 0;
    if (currentStep === 1) return formData.scope.length > 0;
    if (currentStep === 2) return formData.name.length > 2; 
    return true;
  };

  // Improved Validation based on selected method
  const isContactValid = () => {
    if (contactMethod === 'email') {
      return formData.email.includes('@') && formData.email.includes('.');
    } else {
      return formData.contact.length > 8 && /^\d+$/.test(formData.contact.replace(/\s/g, '').replace(/\+/g, ''));
    }
  };

  const getButtonText = () => {
    if (currentStep === 2) return 'Finalizare';
    if (mode === 'discount' && currentStep === 0) return 'Continuă (-20%)';
    return 'Continuă';
  };

  // --- RENDER: GATE (INITIAL CHOICE) ---
  if (!mode) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative z-[9999] animate-in fade-in" style={{ animationDuration: '0.7s' }}>
        <button onClick={() => navigate('/')} className="absolute top-6 right-6 p-2 rounded-full bg-neutral-50 text-neutral-400 hover:text-black transition-colors">
          <X size={24} />
        </button>

        <div className="max-w-md w-full text-center space-y-8">
           <div className="flex justify-center mb-6">
             <div className="w-16 h-16 bg-emerald-600 rounded-[1.25rem] flex items-center justify-center shadow-2xl shadow-emerald-600/30 rotate-12 transition-transform duration-500 hover:rotate-0 hover:scale-105">
                <div className="w-6 h-6 border-[3px] border-white rounded-full" />
             </div>
           </div>
           
           <div>
             <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Start Project.</h1>
             <p className="text-neutral-500 font-medium text-lg leading-relaxed">
               Completează formularul interactiv pentru a primi o estimare și o strategie preliminară.
             </p>
           </div>

           <div className="flex flex-col gap-3 pt-4 w-full">
             <button 
               onClick={startDiscountFlow}
               className="group w-full py-5 bg-black text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] sm:text-xs flex items-center justify-between px-6 sm:px-8 shadow-xl shadow-black/10 active:scale-[0.98] transition-all"
             >
               <span className="flex items-center gap-3">
                 Obține ofertă (-20%)
                 <span className="bg-white/20 text-white px-2 py-0.5 rounded text-[8px] sm:text-[9px]">LIMITED</span>
               </span>
               <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
             </button>

             <button 
               onClick={() => { navigate('/social-marketing-diy'); }}
               className="group w-full py-5 bg-white border border-neutral-200 text-black hover:bg-neutral-50 rounded-2xl font-bold uppercase tracking-widest text-[10px] sm:text-xs flex items-center justify-between px-6 sm:px-8 shadow-sm active:scale-[0.98] transition-all relative overflow-hidden"
             >
               <span className="flex items-center gap-3 relative z-10">
                 Social Marketing DIY
                 <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded text-[8px] sm:text-[9px]">UNIC ÎN ROMÂNIA</span>
               </span>
               <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform relative z-10 text-neutral-400" />
             </button>
           </div>
           
           <div className="pt-8 md:pt-14 pb-4">
             <button 
               onClick={startStandardFlow}
               className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-black transition-colors underline underline-offset-4 decoration-neutral-200 hover:decoration-black"
             >
               Nu, vreau doar o cotație standard
             </button>
           </div>
        </div>
      </div>
    );
  }

  // --- RENDER: SUCCESS STATE ---
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in fade-in" style={{ animationDuration: '0.7s' }}>
        <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mb-8 shadow-2xl shadow-green-500/30">
          <Check size={40} strokeWidth={3} />
        </div>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">Felicitări!</h2>
        <p className="text-neutral-500 font-medium text-lg max-w-md mb-12">
          {mode === 'discount' ? 'Oferta a fost activată.' : 'Solicitarea a fost inițiată.'} <br/>
          Te rugăm să verifici clientul de email pentru a confirma trimiterea datelor către noi.
        </p>
        <Link 
          to="/" 
          className="px-10 py-4 bg-neutral-100 text-black font-black uppercase tracking-widest text-xs rounded-xl hover:bg-neutral-200 transition-colors"
        >
          Înapoi la Studio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col relative z-[9999]">
      
      {/* 1. HEADER */}
      <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 px-6 py-4 flex items-center justify-between safe-top border-b border-neutral-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-emerald-600/20 shadow-sm">
            <div className="w-2 h-2 border-[2px] border-white rounded-full" />
          </div>
          {mode === 'discount' && (
             <span className="bg-black text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider hidden md:block">
               Discount Activ
             </span>
          )}
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2">
          {steps.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === currentStep ? 'w-8 bg-black' : idx < currentStep ? 'w-1.5 bg-black' : 'w-1.5 bg-neutral-200'
              }`}
            />
          ))}
        </div>

        <button onClick={resetFlow} className="p-2 -mr-2 text-neutral-400 hover:text-black transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* 2. MAIN WIZARD */}
      <div className="flex-1 pt-24 pb-32 px-6 max-w-5xl mx-auto w-full">
        <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          
          {/* STEP 1 */}
          {currentStep === 0 && (
            <div className="animate-in slide-in-from-bottom-8" style={{ animationDuration: '0.8s' }}>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-4 block">Pasul 01/03</span>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2">Cu ce începem?</h1>
              <p className="text-neutral-500 font-medium mb-10">Alege serviciile principale pentru proiect.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {[
                  { id: 'web', label: 'Web Development', desc: 'Site-uri, Magazine Online', icon: <Layout size={24} /> },
                  { id: 'marketing', label: 'Marketing 360', desc: 'Ads, Social Media, Funnels', icon: <TrendingUp size={24} /> },
                  { id: 'branding', label: 'Branding & Design', desc: 'Identitate vizuală, UI/UX', icon: <Zap size={24} /> },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => toggleService(s.id)}
                    className={`p-6 md:p-8 rounded-[2rem] border-2 text-left transition-all duration-200 flex flex-col gap-6 group active:scale-[0.98] ${
                      formData.services.includes(s.id)
                        ? 'border-black bg-black text-white shadow-xl shadow-black/20'
                        : 'border-neutral-100 bg-white text-black hover:border-neutral-200'
                    }`}
                  >
                    <div className={formData.services.includes(s.id) ? 'text-white' : 'text-neutral-400 group-hover:text-black'}>
                      {s.icon}
                    </div>
                    <div>
                      <div className="font-bold text-xl leading-tight mb-2">{s.label}</div>
                      <div className={`text-sm font-medium ${formData.services.includes(s.id) ? 'text-neutral-400' : 'text-neutral-400'}`}>
                        {s.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 1 && (
            <div className="animate-in slide-in-from-bottom-8" style={{ animationDuration: '0.8s' }}>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-4 block">Pasul 02/03</span>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2">Viziunea Ta.</h1>
              <p className="text-neutral-500 font-medium mb-8">Ce formate vizuale și platforme se potrivesc?</p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {SCOPE_OPTIONS.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => toggleScope(s.id)}
                    style={{ animationDelay: `${idx * 100}ms` }}
                    className={`
                      relative p-4 md:p-6 rounded-2xl border-2 text-left transition-all duration-300 flex flex-col gap-3 group active:scale-[0.95]
                      animate-in slide-in-from-bottom-8
                      ${formData.scope.includes(s.id)
                        ? 'border-black bg-black text-white shadow-xl shadow-black/20 scale-[1.02] z-10'
                        : 'border-neutral-100 bg-white text-black hover:border-neutral-200 hover:shadow-md'}
                    `}
                  >
                    <div className={`
                      absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300
                      ${formData.scope.includes(s.id) ? 'bg-white text-black scale-100' : 'bg-neutral-100 text-neutral-300 scale-0'}
                    `}>
                      <Check size={12} strokeWidth={4} />
                    </div>

                    <div className={`transition-colors ${formData.scope.includes(s.id) ? 'text-white' : 'text-neutral-400 group-hover:text-black'}`}>
                      {s.icon}
                    </div>
                    <div>
                      <div className="font-bold text-sm md:text-lg leading-tight">{s.label}</div>
                      <div className={`text-[10px] md:text-xs font-medium mt-1 ${formData.scope.includes(s.id) ? 'text-neutral-400' : 'text-neutral-400'}`}>
                        {s.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 2 && (
            <div className="animate-in slide-in-from-bottom-8" style={{ animationDuration: '0.8s' }}>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-400 mb-4 block">Pasul 03/03</span>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2">Despre Tine.</h1>
              <p className="text-neutral-500 font-medium mb-12">Spune-ne cine ești pentru a personaliza propunerea.</p>

              <div className="space-y-8 md:space-y-12 max-w-xl">
                 <div className="group relative transition-all animate-in slide-in-from-bottom-8 duration-700">
                    <label className="block text-[11px] font-black uppercase tracking-widest text-neutral-400 mb-2 group-focus-within:text-black transition-colors flex items-center gap-2">
                      <User size={12} /> Numele Tău
                    </label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Ex: Alexandru Ionescu"
                      className="w-full bg-transparent border-b-2 border-neutral-100 py-3 md:py-4 text-2xl md:text-3xl font-bold text-black placeholder:text-neutral-300 focus:outline-none focus:border-black transition-all rounded-none"
                      autoFocus
                    />
                 </div>
                 
                 <div className="group relative transition-all animate-in slide-in-from-bottom-8 duration-700 delay-100">
                    <label className="block text-[11px] font-black uppercase tracking-widest text-neutral-400 mb-2 group-focus-within:text-black transition-colors flex items-center gap-2">
                      <Building2 size={12} /> Companie / Brand
                    </label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      placeholder="Ex: Start-up SRL"
                      className="w-full bg-transparent border-b-2 border-neutral-100 py-3 md:py-4 text-2xl md:text-3xl font-bold text-black placeholder:text-neutral-300 focus:outline-none focus:border-black transition-all rounded-none"
                    />
                 </div>

                 <div className="group relative transition-all animate-in slide-in-from-bottom-8 duration-700 delay-200">
                    <label className="block text-[11px] font-black uppercase tracking-widest text-neutral-400 mb-2 group-focus-within:text-black transition-colors flex items-center gap-2">
                      <Briefcase size={12} /> Industrie
                    </label>
                    <input 
                      type="text" 
                      value={formData.industry}
                      onChange={(e) => setFormData({...formData, industry: e.target.value})}
                      placeholder="Ex: Fashion, Imobiliare"
                      className="w-full bg-transparent border-b-2 border-neutral-100 py-3 md:py-4 text-2xl md:text-3xl font-bold text-black placeholder:text-neutral-300 focus:outline-none focus:border-black transition-all rounded-none"
                    />
                 </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* 3. NAVIGATION FOOTER */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-md border-t border-neutral-100 safe-bottom z-40">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          
          <button 
            onClick={handleBack}
            className="p-4 rounded-xl hover:bg-neutral-50 text-neutral-400 hover:text-black transition-colors active:scale-95"
          >
            <ChevronLeft size={24} />
          </button>

          <button 
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`
              flex-1 md:flex-none md:w-auto px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all shadow-xl
              ${isStepValid() 
                ? 'bg-black text-white shadow-black/20 hover:bg-neutral-800 active:scale-[0.98]' 
                : 'bg-neutral-100 text-neutral-300 cursor-not-allowed'}
            `}
          >
            {getButtonText()}
            <ArrowRight size={16} />
          </button>

        </div>
      </div>

      {/* 4. REIMAGINED CONTACT MODAL (2026 UX) */}
      {showContactPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Glass Overlay */}
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => setShowContactPopup(false)} />
          
          <div className="relative w-full max-w-lg bg-white/80 backdrop-blur-xl border border-white/50 rounded-[2.5rem] p-6 md:p-12 shadow-2xl shadow-black/20 animate-in zoom-in-95 fade-in duration-500 max-h-[90vh] overflow-y-auto hide-scrollbar">
             
             <button 
               onClick={() => setShowContactPopup(false)}
               className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 flex items-center justify-center bg-white rounded-full text-neutral-400 hover:text-black shadow-sm transition-all active:scale-90 z-20"
             >
               <X size={20} />
             </button>

             {/* Header with Countdown */}
             <div className="text-center mb-4 md:mb-10 mt-2">
               {mode === 'discount' && (
                 <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-[11px] font-bold uppercase tracking-widest mb-6 shadow-lg shadow-black/20 animate-pulse">
                   <Clock size={12} />
                   <span className="font-mono tabular-nums tracking-normal">{formatTime(timeLeft)}</span>
                   <span className="opacity-50 mx-1">|</span>
                   <span>-20% OFF</span>
                 </div>
               )}
               <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-2 md:mb-3">Ultimul Pas.</h2>
               <p className="text-neutral-500 font-medium text-sm md:text-base">Cum preferi să primești oferta?</p>
             </div>

             {/* Toggle Control */}
             <div className="flex bg-neutral-100 p-1.5 rounded-2xl mb-4 md:mb-10 relative">
               <button 
                 onClick={() => setContactMethod('email')}
                 className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${contactMethod === 'email' ? 'bg-white text-black shadow-lg shadow-black/5' : 'text-neutral-400 hover:text-neutral-600'}`}
               >
                 <Mail size={16} /> Email
               </button>
               <button 
                 onClick={() => setContactMethod('phone')}
                 className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${contactMethod === 'phone' ? 'bg-white text-black shadow-lg shadow-black/5' : 'text-neutral-400 hover:text-neutral-600'}`}
               >
                 <Phone size={16} /> Telefon
               </button>
             </div>

             {/* Dynamic Input Area */}
             <div className="mb-4 md:mb-10 min-h-[80px] md:min-h-[100px] flex flex-col justify-center">
               {contactMethod === 'email' ? (
                 <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                   <label className="block text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2 pl-2">Adresa de Email</label>
                   <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="hello@company.com"
                      className="w-full bg-transparent border-b-2 border-neutral-200 py-3 text-2xl md:text-3xl font-bold text-black placeholder:text-neutral-200 focus:outline-none focus:border-black transition-all rounded-none"
                      autoFocus
                    />
                 </div>
               ) : (
                 <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2 pl-2">Număr Whatsapp / Tel</label>
                    <input 
                      type="tel" 
                      value={formData.contact}
                      onChange={(e) => setFormData({...formData, contact: e.target.value})}
                      placeholder="07xx xxx xxx"
                      className="w-full bg-transparent border-b-2 border-neutral-200 py-3 text-2xl md:text-3xl font-bold text-black placeholder:text-neutral-200 focus:outline-none focus:border-black transition-all rounded-none"
                      autoFocus
                    />
                 </div>
               )}
             </div>

             {/* Action Button */}
             <button
                onClick={handleFinalSubmit}
                disabled={!isContactValid() || isSubmitting}
                className={`w-full py-6 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl flex items-center justify-center gap-3 ${
                  isContactValid() 
                    ? 'bg-black text-white shadow-black/20 hover:scale-[1.02] active:scale-[0.98]' 
                    : 'bg-neutral-100 text-neutral-300 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? 'Se procesează...' : (mode === 'discount' ? 'Activează Oferta' : 'Trimite Proiectul')}
                {!isSubmitting && <ArrowRight size={16} />}
              </button>
             
             <p className="text-center text-[10px] text-neutral-400 mt-6 font-medium flex items-center justify-center gap-2">
               <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
               Datele tale sunt 100% confidențiale.
             </p>
          </div>
        </div>
      )}

    </div>
  );
};

export default CampaignLaunch;