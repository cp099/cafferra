import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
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
    { name: 'The Concept', href: '#concept' },
    { name: 'Menu Preview', href: '#menu' },
    { name: 'The Experience', href: '#experience' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-cafferra-cream/95 backdrop-blur-md shadow-lg border-b-2 border-cafferra-teal-dark/15 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="/" 
          aria-label="CAFFERRA Indo-Western Cafe" 
          className="flex items-center gap-3.5 group min-h-[44px]"
        >
          <img
            src="/brand/logo-primary.png"
            alt="CAFFERRA® Official Logo"
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-150 group-hover:scale-[1.02]"
            width="170"
            height="48"
          />
          <div className="hidden lg:flex flex-col pl-3.5 border-l-2 border-cafferra-teal-dark/20 text-left">
            <span className="text-[10px] font-extrabold tracking-widest uppercase text-cafferra-teal leading-tight font-display">
              Indo-Western Cafe
            </span>
            <span className="text-[11px] font-bold text-cafferra-teal-dark font-kannada leading-tight">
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
              className="text-sm font-bold tracking-wide text-cafferra-teal-dark hover:text-cafferra-teal transition-colors relative py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-cafferra-teal hover:after:w-full after:transition-all after:duration-150"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Action */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#updates"
            className="tactile-btn inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-cafferra-teal-dark text-white text-xs font-extrabold tracking-wider uppercase border-2 border-cafferra-teal-deep hover:bg-cafferra-teal shadow-md shadow-cafferra-teal-dark/30 hover:shadow-lg transition-all duration-150"
          >
            <span>Opening Updates</span>
            <ArrowUpRight className="w-4 h-4 text-cafferra-gold" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-cafferra-teal-dark focus:outline-none rounded-xl hover:bg-cafferra-teal-dark/10"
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
          className="md:hidden bg-cafferra-cream/98 backdrop-blur-xl border-b-2 border-cafferra-teal-dark/15 px-6 pt-4 pb-8 space-y-3 animate-fade-in"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-cafferra-teal-dark py-3 border-b border-cafferra-teal-dark/10 min-h-[44px] flex items-center justify-between"
            >
              <span>{link.name}</span>
              <ArrowUpRight className="w-4 h-4 text-cafferra-teal" />
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#updates"
              onClick={() => setMobileMenuOpen(false)}
              className="tactile-btn flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-cafferra-teal-dark text-white text-sm font-extrabold tracking-wider uppercase border-2 border-cafferra-teal-deep hover:bg-cafferra-teal shadow-md shadow-cafferra-teal-dark/30"
            >
              <span>Get Opening Updates</span>
              <ArrowUpRight className="w-4 h-4 text-cafferra-gold" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
