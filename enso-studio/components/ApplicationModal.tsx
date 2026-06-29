import { m as motion } from "framer-motion";
import { X } from "lucide-react";

interface ApplicationModalProps {
  onClose: () => void;
}

export default function ApplicationModal({ onClose }: ApplicationModalProps) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 pointer-events-none"
      >
        <div className="w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden max-h-[90dvh] md:max-h-[85vh] flex flex-col pointer-events-auto">
          <div className="p-6 md:p-8 relative overflow-y-auto hide-scrollbar">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 active:scale-90 transition-all"
            >
              <X className="w-5 h-5 text-apple-text" />
            </button>

            <div className="mb-8">
              <h3 className="text-2xl font-serif font-medium mb-2">Social Marketing DIY</h3>
              <p className="text-[#86868b] text-sm md:text-base leading-relaxed">
                Sistemul nostru este un serviciu boutique high-end. Pentru a menține calitatea execuției, activăm doar 5 unități pe lună. În acest moment, mai avem <strong>2 locuri disponibile</strong> pentru luna curentă.
              </p>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Formular trimis cu succes! Te vom contacta în curând."); onClose(); }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#86868b] ml-1">Nume</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all" placeholder="Ion Popescu" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#86868b] ml-1">Telefon</label>
                  <input type="tel" required className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all" placeholder="07xx xxx xxx" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#86868b] ml-1">Email</label>
                <input type="email" required className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all" placeholder="ion@companie.ro" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#86868b] ml-1">Companie / Website</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all" placeholder="www.companie.ro" />
              </div>

              <button
                type="submit"
                className="w-full mt-6 px-8 py-3.5 md:py-4 bg-[#111111] text-white rounded-full font-medium text-base md:text-lg shadow-sm hover:shadow-xl hover:bg-black active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Confirmă Programarea
              </button>
              <p className="text-center text-xs text-apple-text-muted mt-4">
                Fără obligații. Discuția de calificare este 100% gratuită.
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </>
  );
}
