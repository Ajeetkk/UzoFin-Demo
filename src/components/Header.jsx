import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import useSoundEffect from '../hooks/useSoundEffect';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { playHoverSound, playClickSound } = useSoundEffect();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="flex flex-col items-start leading-[1.1]">
          <div className="text-2xl font-bold text-white tracking-widest flex items-center gap-[1px]">
            Uz
            <div className="w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 inline-block mx-0.5" />
            Fin
          </div>
          <span className="text-[0.55rem] text-textMuted tracking-wider uppercase opacity-80 mt-1">Connect. Control. Comply</span>
        </div>


        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <a href="#aibanking" className="text-[0.95rem] font-medium text-white hover:text-cyan-400 transition-colors" onMouseEnter={playHoverSound} onClick={playClickSound}>AI Banking</a>
          <a href="#payments" className="text-[0.95rem] font-medium text-textMuted hover:text-white transition-colors flex items-center gap-1" onMouseEnter={playHoverSound} onClick={playClickSound}>Payments <ChevronDown size={16} /></a>
          <a href="#payouts" className="text-[0.95rem] font-medium text-textMuted hover:text-white transition-colors flex items-center gap-1" onMouseEnter={playHoverSound} onClick={playClickSound}>Payouts <ChevronDown size={16} /></a>
          <a href="#support" className="text-[0.95rem] font-medium text-textMuted hover:text-white transition-colors" onMouseEnter={playHoverSound} onClick={playClickSound}>Support</a>



        </nav>


        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => {
            setMobileMenuOpen(!mobileMenuOpen);
            playClickSound();
          }}
          onMouseEnter={playHoverSound}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass border-t border-border p-6 flex flex-col gap-4 shadow-xl">
          <a href="#aibanking" className="text-lg font-medium text-textMain hover:text-cyan-400 transition-colors">AI Banking</a>
          <a href="#payments" className="text-lg font-medium text-textMain hover:text-cyan-400 transition-colors flex items-center gap-2">Payments <ChevronDown size={20} /></a>
          <a href="#payouts" className="text-lg font-medium text-textMain hover:text-cyan-400 transition-colors flex items-center gap-2">Payouts <ChevronDown size={20} /></a>
          <a href="#support" className="text-lg font-medium text-textMain hover:text-cyan-400 transition-colors">Support</a>
        </div>
      )}
    </div>
  );
};

export default Header;
