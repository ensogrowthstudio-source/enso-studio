import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const MobileCTA: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isCampaignPage = location.pathname === '/campanie' || location.pathname.startsWith('/campanie');
  const isHomePage = location.pathname === '/';
  const isDIYPage = location.pathname === '/social-marketing-diy';

  // State to track if the sticky bar should be visible based on scroll position
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    // If not on homepage or DIY page, we show it by default (unless it's campaign page, handled by isVisible logic)
    if (!isHomePage && !isDIYPage) {
      setShouldShow(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    let retryTimeout: ReturnType<typeof setTimeout> | null = null;

    const initObserver = () => {
      // Target the Hero CTA button (either global or DIY)
      const target = document.getElementById('hero-main-cta');
      
      if (target) {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setShouldShow(false);
            } else if (entry.boundingClientRect.top < 0) {
              setShouldShow(true);
            } else {
              setShouldShow(false);
            }
          },
          { root: null, threshold: 0, rootMargin: "0px" }
        );
        observer.observe(target);
      } else {
        retryTimeout = setTimeout(initObserver, 150);
      }
    };

    initObserver();

    return () => {
      if (observer) observer.disconnect();
      if (retryTimeout) clearTimeout(retryTimeout);
    };
  }, [isHomePage, isDIYPage, location.pathname]);

  const isVisible = !isCampaignPage && shouldShow;

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-[50] transition-transform duration-700 cubic-bezier(0.22, 1, 0.36, 1) ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-white/90 backdrop-blur-xl border-t border-neutral-100 px-4 xs:px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
        <div className="max-w-md mx-auto flex flex-col gap-3">
          
          {/* Main Button - Centered & Wide */}
          <button 
            onClick={() => navigate('/campanie')}
            className="group w-full bg-black text-white flex items-center justify-center gap-3 py-4 rounded-2xl shadow-xl shadow-black/10 active:scale-[0.98] transition-all hover:bg-neutral-800"
          >
            <span className="font-black text-xs uppercase tracking-[0.2em]">
              Start Campanie
            </span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default MobileCTA;