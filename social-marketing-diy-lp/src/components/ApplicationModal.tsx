import { m as motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, Loader2 } from "lucide-react";
import React, { useState, useEffect } from "react";

interface ApplicationModalProps {
  onClose: () => void;
}

export default function ApplicationModal({ onClose }: ApplicationModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  // Lock body scroll when modal is open to prevent background scrolling on mobile
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/braescu.eduard@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Nume: data.name,
          Telefon: data.phone,
          Email: data.email,
          Companie: data.company,
          _subject: "Cerere Nouă Demo - Asistent Digital",
          _template: "table"
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          onClose();
        }, 4000);
      } else {
        throw new Error("Ceva nu a funcționat. Te rugăm să încerci din nou.");
      }
    } catch (err) {
      setError("A apărut o eroare la trimiterea mesajului. Te rugăm să încerci din nou.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-gray-900/40 backdrop-blur-[4px] z-[100]"
      />
      
      {/* Modal Wrapper - Mobile First (Bottom sheet on mobile, centered on sm+) */}
      <div className="fixed inset-0 z-[101] flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="w-full max-w-lg bg-white sm:bg-white/98 sm:backdrop-blur-xl border-t sm:border border-gray-200 rounded-t-[2rem] sm:rounded-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] sm:shadow-[0_20px_60px_rgba(0,0,0,0.1)] relative pointer-events-auto flex flex-col max-h-[95dvh] sm:max-h-[90vh] will-change-transform"
        >
          {/* Subtle top highlight */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/5 to-transparent" />
          
          {/* Close Button - Highly visible, fixed at top right */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 border border-gray-200 transition-colors z-20"
            aria-label="Închide modalul"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4 text-gray-500" />
          </button>
          
          {/* Scrollable Content Area */}
          <div className="overflow-y-auto overscroll-contain p-6 sm:p-8 hide-scrollbar">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-6 border border-green-100">
                    <CheckCircle2 className="w-8 h-8 text-enso-green" />
                  </div>
                  <h3 className="text-2xl font-serif font-medium text-gray-900 mb-3">Cerere Trimisă!</h3>
                  <p className="text-gray-600 text-sm max-w-xs mx-auto">
                    Îți mulțumim pentru interes. Te vom contacta în cel mai scurt timp pentru a stabili detaliile sesiunii demo.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="mb-6 pr-10 pt-2 sm:pt-0">
                    <h3 className="text-2xl sm:text-3xl font-serif font-medium text-gray-900 mb-2">Programează un Demo</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Datorită naturii personalizate a acestui serviciu, acceptăm doar 5 clienți pe lună. Lasă-ne datele tale și te vom contacta pentru a stabili o sesiune demo.
                    </p>
                  </div>

                  <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold uppercase tracking-widest text-gray-500 ml-1">Nume</label>
                        <input type="text" name="name" required disabled={isSubmitting} className="w-full px-4 py-3 sm:py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-enso-green focus:border-enso-green focus:bg-white transition-all disabled:opacity-50 text-base sm:text-sm" placeholder="Ion Popescu" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-semibold uppercase tracking-widest text-gray-500 ml-1">Telefon</label>
                        <input type="tel" name="phone" required disabled={isSubmitting} className="w-full px-4 py-3 sm:py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-enso-green focus:border-enso-green focus:bg-white transition-all disabled:opacity-50 text-base sm:text-sm" placeholder="07xx xxx xxx" />
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-widest text-gray-500 ml-1">Email</label>
                      <input type="email" name="email" required disabled={isSubmitting} className="w-full px-4 py-3 sm:py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-enso-green focus:border-enso-green focus:bg-white transition-all disabled:opacity-50 text-base sm:text-sm" placeholder="ion@companie.ro" />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-widest text-gray-500 ml-1">Companie / Website</label>
                      <input type="text" name="company" disabled={isSubmitting} className="w-full px-4 py-3 sm:py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-enso-green focus:border-enso-green focus:bg-white transition-all disabled:opacity-50 text-base sm:text-sm" placeholder="www.companie.ro" />
                    </div>

                    {error && (
                      <p className="text-red-500 text-xs text-center">{error}</p>
                    )}

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="relative w-full mt-4 py-3.5 bg-gray-900 text-white rounded-xl font-semibold text-base hover:bg-black transition-all duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.15)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 overflow-hidden group"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Se trimite...</span>
                        </>
                      ) : (
                        <>
                          <span className="relative z-10">Confirmă Programarea</span>
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-[11px] text-gray-500 mt-4 uppercase tracking-wider pb-4 sm:pb-0">
                      Fără obligații. Discuția de calificare este 100% gratuită.
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </>
  );
}
