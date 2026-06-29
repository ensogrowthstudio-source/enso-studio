import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const NavLink: React.FC<React.PropsWithChildren<{ to: string; active: boolean; onClick?: () => void }>> = ({ to, children, active, onClick }) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`relative text-[13px] font-bold uppercase tracking-widest transition-colors duration-300 ${active ? 'text-black' : 'text-neutral-400 hover:text-black'
        }`}
    >
      {children}
      {active && (
        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-black rounded-full" />
      )}
    </Link>
  );
};

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  // Hide Navbar completely on the Campaign Launch page & Ecosystem page (they have their own headers)
  if (location.pathname === '/campanie') return null;

  return (
    <>
      {/* Main Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[50] px-6 md:px-12 py-5 transition-all duration-300 apple-blur border-b border-neutral-100/50 safe-top">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex items-center gap-3 group z-50 relative">
            <div className="w-8 h-8 bg-emerald-600 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:rotate-12 shadow-lg shadow-emerald-600/20">
              <div className="w-3 h-3 border-[2px] border-white rounded-full" />
            </div>
            <span className="text-lg font-black tracking-tighter">Enso Studio.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            <NavLink to="/despre" active={location.pathname === '/despre'}>Studio</NavLink>
            <NavLink to="/portofoliu" active={location.pathname === '/portofoliu'}>Portofoliu</NavLink>
            <NavLink to="/servicii" active={location.pathname === '/servicii'}>Servicii</NavLink>
            <NavLink to="/social-marketing-diy" active={location.pathname === '/social-marketing-diy'}>Social Marketing DIY</NavLink>
            <NavLink to="/blog" active={location.pathname === '/blog'}>Blog</NavLink>
            <NavLink to="/contact" active={location.pathname === '/contact'}>Contact</NavLink>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden relative z-50 p-2 -mr-2 text-black active:scale-90 transition-transform"
            aria-label="Open menu"
          >
            <Menu size={28} strokeWidth={2} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-white transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.725,0,1)] ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
      >
        <div className="flex flex-col h-full safe-top safe-bottom p-6">

          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-600 rounded-xl flex items-center justify-center shadow-emerald-600/20 shadow-lg">
                <div className="w-3 h-3 border-[2px] border-white rounded-full" />
              </div>
              <span className="text-xl font-black tracking-tighter">Enso Studio.</span>
            </div>
            <button
              onClick={closeMenu}
              className="p-3 bg-neutral-50 rounded-full active:scale-90 transition-transform"
            >
              <X size={24} />
            </button>
          </div>

          {/* Mobile Links - Staggered Animation Effect */}
          <div className="flex flex-col gap-6 flex-1">
            {[
              { to: '/despre', label: 'Studio' },
              { to: '/portofoliu', label: 'Portofoliu' },
              { to: '/servicii', label: 'Servicii' },
              { to: '/social-marketing-diy', label: 'Social Marketing DIY' },
              { to: '/blog', label: 'Blog' },
              { to: '/contact', label: 'Contact' }
            ].map((link, idx) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                style={{ transitionDelay: `${idx * 100}ms` }}
                className={`text-4xl font-black tracking-tighter text-black transition-all duration-500 ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                  }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="w-12 h-1 bg-neutral-100 rounded-full mt-6" />
          </div>

          {/* Bottom Action Area (Thumb Zone) */}
          <div className="flex flex-col gap-4 mt-auto">
            {/* Social Links */}
            <div className="flex justify-center gap-6 mt-6 pt-6 border-t border-neutral-50">
              <a href="https://www.instagram.com/enso.growthstudio/" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">Instagram</a>
              <a href="#" className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;