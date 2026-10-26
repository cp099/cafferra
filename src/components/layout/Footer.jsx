import React from 'react';
import { ArrowUp, ShieldCheck, FileText, Cookie, MapPin } from 'lucide-react';

export default function Footer({ onOpenPrivacy, onOpenTerms, onOpenCookies, lang = 'en' }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cafferra-teal-deep text-cafferra-cream border-t border-cafferra-teal/20 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Presentation Column */}
          <div className="md:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={lang === 'kn' ? '/brand/kannada/logo-white.png' : '/brand/logo-white.png'}
                alt="CAFFERRA Official White Logo"
                className="h-11 sm:h-14 w-auto object-contain"
                loading="lazy"
                decoding="async"
                width="190"
                height="58"
              />
            </div>

            <p className="text-sm text-cafferra-cream/80 max-w-sm leading-relaxed">
              {lang === 'kn'
                ? 'ಭಾರತೀಯ ಪಾಕಪದ್ಧತಿಯ ಸುವಾಸನೆ ಮತ್ತು ಆಧುನಿಕ ಪಾಶ್ಚಾತ್ಯ ಕೆಫೆ ಸಂಸ್ಕೃತಿಯ ಸೃಜನಶೀಲತೆಯ ಸುಂದರ ಸಂಗಮ. ನಿಮ್ಮಿಷ್ಟದ ಕಾಫಿ. ನಿಮ್ಮಿಷ್ಟದ ಆಹಾರ. ನಿಮ್ಮದೇ ಸ್ಥಳ.'
                : 'An Indo-Western café bringing together the comforting warmth of Indian culinary traditions and the creativity of modern café culture. Your kind of coffee. Your kind of food. Your kind of place.'}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-cafferra-teal text-white uppercase tracking-widest">
                Indo-Western Café
              </span>
              <span className="text-xs text-cafferra-gold tracking-wider uppercase font-kannada font-bold">
                ಇಂಡೋ ವೆಸ್ಟರ್ನ್ ಕೆಫೆ
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-cafferra-cream/70 pt-1">
              <MapPin className="w-3.5 h-3.5 text-cafferra-gold" />
              <span>Bengaluru, Karnataka, India</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-cafferra-gold">
              {lang === 'kn' ? 'ವಿಭಾಗಗಳು' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-cafferra-cream/80">
              <li>
                <a href="#concept" className="hover:text-cafferra-gold transition-colors py-1 inline-block">
                  {lang === 'kn' ? 'ಸಂಕಲ್ಪ' : 'The Concept'}
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-cafferra-gold transition-colors py-1 inline-block">
                  {lang === 'kn' ? 'ಮೆನು ರುಚಿ' : 'Menu Preview'}
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-cafferra-gold transition-colors py-1 inline-block">
                  {lang === 'kn' ? 'ಅನುಭವ' : 'The Experience'}
                </a>
              </li>
              <li>
                <a href="#updates" className="hover:text-cafferra-gold transition-colors py-1 inline-block">
                  {lang === 'kn' ? 'ಆರಂಭಿಕ ಮಾಹಿತಿ' : 'Opening Updates'}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-cafferra-gold">
              {lang === 'kn' ? 'ಕಾನೂನು & ಗೌಪ್ಯತೆ' : 'Legal & Trust'}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-cafferra-cream/80">
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-cafferra-gold transition-colors py-1 inline-flex items-center gap-1.5 text-left"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-cafferra-teal-light" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTerms}
                  className="hover:text-cafferra-gold transition-colors py-1 inline-flex items-center gap-1.5 text-left"
                >
                  <FileText className="w-3.5 h-3.5 text-cafferra-teal-light" />
                  <span>Terms of Service</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookies}
                  className="hover:text-cafferra-gold transition-colors py-1 inline-flex items-center gap-1.5 text-left"
                >
                  <Cookie className="w-3.5 h-3.5 text-cafferra-teal-light" />
                  <span>Cookie Preferences</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cafferra-cream/60">
          <p>
            &copy; {new Date().getFullYear()} CAFFERRA® (ಕೆಫೆರಾ). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-display tracking-widest uppercase text-[10px] text-cafferra-gold">
              REST AND RESET · EST. 2026
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="tactile-btn p-2 rounded-full bg-white/10 hover:bg-white/20 text-cafferra-cream"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}