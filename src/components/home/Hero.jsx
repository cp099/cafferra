import React, { useState, useEffect } from 'react';
import { Bell, ArrowDown } from 'lucide-react';
import Button from '../ui/Button';

export default function Hero() {
  const [isKannadaLogo, setIsKannadaLogo] = useState(false);

  // Random cadence interval to automatically cycle between English & Kannada logo in the background
  useEffect(() => {
    let timeoutId;
    const scheduleNextToggle = () => {
      // Random interval between 4200ms and 6500ms for natural organic rhythm
      const randomDelay = Math.floor(Math.random() * 2300) + 4200;
      timeoutId = setTimeout(() => {
        setIsKannadaLogo((prev) => !prev);
        scheduleNextToggle();
      }, randomDelay);
    };

    scheduleNextToggle();
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-grain">
      {/* Ambient background bloom */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[54rem] h-[34rem] bg-gradient-to-b from-cafferra-teal/20 via-cafferra-gold/15 to-transparent rounded-full blur-3xl pointer-events-none" 
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 w-full relative z-10 text-center">

        {/* HERO BRAND LOGO DISPLAY - Smooth automatic animation between English and Kannada */}
        <div className="space-y-6 max-w-4xl mx-auto mb-10">
          <div className="relative mx-auto flex flex-col items-center justify-center pt-4">
            
            {/* Aspect ratio box keeping both layers perfectly aligned with zero layout shift */}
            <div 
              className="relative w-full max-w-[340px] sm:max-w-[480px] md:max-w-[620px] lg:max-w-[700px] aspect-[700/354] mx-auto select-none"
              aria-label="CAFFERRA Brand Logo (alternates automatically between English and Kannada)"
            >
              {/* English Logo */}
              <img 
                src="/brand/logo-primary.png"
                alt="CAFFERRA® - Indo-Western Cafe"
                className={`absolute inset-0 w-full h-full object-contain drop-shadow-md transition-all duration-700 ease-emil-out ${
                  isKannadaLogo 
                    ? 'opacity-0 scale-95 pointer-events-none' 
                    : 'opacity-100 scale-100 pointer-events-auto'
                }`}
                loading="eager"
                fetchpriority="high"
                decoding="async"
                width="700"
                height="354"
              />

              {/* Kannada Logo */}
              <img 
                src="/brand/kannada/logo-primary.png"
                alt="ಕೆಫೆರಾ ಇಂಡೋ ವೆಸ್ಟರ್ನ್ ಕೆಫೆ"
                className={`absolute inset-0 w-full h-full object-contain drop-shadow-md transition-all duration-700 ease-emil-out ${
                  isKannadaLogo 
                    ? 'opacity-100 scale-100 pointer-events-auto' 
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}
                loading="eager"
                fetchpriority="high"
                decoding="async"
                width="700"
                height="354"
              />
            </div>
          </div>

          <h1 className="sr-only">
            CAFFERRA® — Indian Roots. Global Flavours. ಕೆಫೆರಾ — ಭಾರತೀಯ ಬೇರುಗಳು. ಜಾಗತಿಕ ರುಚಿಗಳು.
          </h1>

          <div className="space-y-3 pt-4">
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-cafferra-teal-dark uppercase leading-tight">
              Indian Roots. Global Flavours.
            </h2>

            {/* Note: Plain ASCII 'E' in 'Cafe' to prevent Akira Expanded glyph-fallback glitch */}
            <p className="font-display text-xs sm:text-sm font-bold text-cafferra-teal tracking-wider uppercase">
              One Cafe. Two Food Cultures. A World Of Flavour.
            </p>

            <p className="text-base sm:text-lg text-cafferra-teal-dark font-medium leading-relaxed max-w-2xl mx-auto text-balance">
              Where the warmth of Indian culinary tradition meets the creativity of modern Western café culture. From freshly brewed South Indian filter kaapi and golden dosa to crafted cappuccinos, sandwiches, and artisanal pasta.
            </p>
          </div>
        </div>

        {/* CTA Buttons - High Contrast Bold Styling */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <a href="#updates" className="min-h-[48px] inline-flex">
            <Button variant="primary" size="lg" icon={Bell} className="min-h-[48px]">
              Get Opening Updates
            </Button>
          </a>
          <a href="#concept" className="min-h-[48px] inline-flex">
            <Button variant="outline" size="lg" icon={ArrowDown} className="min-h-[48px]">
              Explore The Concept
            </Button>
          </a>
        </div>

        {/* Hero Visual Card Showcase */}
        <div className="relative mx-auto max-w-5xl rounded-[2.25rem] overflow-hidden shadow-cafferra-card border-2 border-cafferra-teal-dark/20 bg-white aspect-[16/9] sm:aspect-[21/9]">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80"
            alt="CAFFERRA Indo-Western Cafe welcoming ambiance"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            width="1600"
            height="686"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-cafferra-teal-deep/90 via-cafferra-teal-dark/30 to-transparent" />
          
          {/* Bottom Card Strip - Anchored in Deep Midnight Teal */}
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-cafferra-teal-dark/95 backdrop-blur-xl border border-white/20 shadow-2xl text-cafferra-cream">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-cafferra-gold/20 flex items-center justify-center flex-shrink-0 border border-cafferra-gold/40">
                <img 
                  src="/brand/logo-icon-gold.png"
                  alt="" 
                  aria-hidden="true"
                  className="w-7 h-7 object-contain" 
                  width="28"
                  height="28"
                />
              </div>
              <div>
                <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                  One Cafe · Every Generation
                </p>
                <p className="text-xs text-cafferra-cream/80">
                  Traditional South Indian Favourites & Contemporary Western Café
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cafferra-gold font-display">
                Bengaluru Flagship
              </span>
              <span className="text-xs font-semibold text-cafferra-cream font-kannada">
                · ಕರ್ನಾಟಕ
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
