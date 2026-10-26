import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';

export default function Navbar({ lang = 'en', onToggleLang }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: lang === 'kn' ? 'ಸಂಕಲ್ಪ' : 'The Concept', href: '#concept' },
    { name: lang === 'kn' ? 'ಮೆನು ರುಚಿ' : 'Menu Preview', href: '#menu' },
    { name: lang === 'kn' ? 'ಅನುಭವ' : 'The Experience', href: '#experience' },
    { name: lang === 'kn' ? 'ಆರಂಭಿಕ ಮಾಹಿತಿ' : 'Opening Updates', href: '#updates' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-cafferra-cream/95 backdrop-blur-md shadow-cafferra-soft border-b border-cafferra-teal-dark/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo - Highlighted proudly */}
        <a 
          href="/" 
          aria-label="CAFFERRA Indo-Western Cafe" 
          className="flex items-center gap-3.5 group min-h-[44px]"
        >
          <img
            src={lang === 'kn' ? '/brand/kannada/logo-primary.png' : '/brand/logo-primary.png'}
            alt="CAFFERRA® Official Logo"
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-150 group-hover:scale-[1.02]"
            width="170"
            height="48"
          />
          <div className="hidden lg:flex flex-col pl-3.5 border-l border-cafferra-teal-dark/15 text-left">
            <span className="text-[10px] font-bold tracking-widest uppercase text-cafferra-teal leading-tight font-display">
              Indo-Western Café
            </span>
            <span className="text-[11px] font-medium text-cafferra-teal-dark/70 font-kannada leading-tight">
              ಇಂಡೋ ವೆಸ್ಟರ್ನ್ ಕೆಫೆ
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold tracking-wide text-cafferra-teal-dark/85 hover:text-cafferra-teal transition-colors relative py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-cafferra-teal hover:after:w-full after:transition-all after:duration-150"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions & Language Switcher */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language Toggle Button */}
          {onToggleLang && (
            <button
              type="button"
              onClick={onToggleLang}
              className="tactile-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[40px] rounded-full border border-cafferra-teal-dark/20 bg-cafferra-cream-card text-xs font-bold text-cafferra-teal-dark hover:border-cafferra-teal hover:text-cafferra-teal"
              aria-label={`Switch language to ${lang === 'en' ? 'Kannada' : 'English'}`}
            >
              <Globe className="w-3.5 h-3.5 text-cafferra-teal" />
              <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>
          )}

          <a
            href="#updates"
            className="tactile-btn inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-full bg-cafferra-teal text-white text-xs font-bold tracking-wider uppercase hover:bg-cafferra-teal-light shadow-cafferra-soft"
          >
            <span>{lang === 'kn' ? 'ಆರಂಭಿಕ ಮಾಹಿತಿ' : 'Opening Updates'}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-cafferra-gold" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          {onToggleLang && (
            <button
              type="button"
              onClick={onToggleLang}
              className="tactile-btn inline-flex items-center gap-1 px-3 py-1.5 min-h-[40px] rounded-full border border-cafferra-teal-dark/20 bg-cafferra-cream-card text-xs font-bold text-cafferra-teal-dark"
              aria-label="Toggle language"
            >
              <Globe className="w-3 h-3 text-cafferra-teal" />
              <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'EN'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-cafferra-teal-dark focus:outline-none rounded-xl hover:bg-cafferra-teal-dark/5"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav 
          aria-label="Mobile Navigation Drawer"
          className="md:hidden bg-cafferra-cream/98 backdrop-blur-xl border-b border-cafferra-teal-dark/10 px-6 pt-4 pb-8 space-y-3 animate-fade-in"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-cafferra-teal-dark py-3 border-b border-cafferra-teal-dark/5 min-h-[44px] flex items-center justify-between"
            >
              <span>{link.name}</span>
              <ArrowUpRight className="w-4 h-4 text-cafferra-teal/50" />
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#updates"
              onClick={() => setMobileMenuOpen(false)}
              className="tactile-btn flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-cafferra-teal text-white text-sm font-bold tracking-wider uppercase shadow-cafferra-soft"
            >
              <span>{lang === 'kn' ? 'ಆರಂಭಿಕ ಮಾಹಿತಿ ಪಡೆಯಿರಿ' : 'Get Opening Updates'}</span>
              <ArrowUpRight className="w-4 h-4 text-cafferra-gold" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}