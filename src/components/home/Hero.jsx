import React from 'react';
import { Bell, ArrowDown, Sparkles } from 'lucide-react';
import Button from '../ui/Button';

export default function Hero({ lang = 'en' }) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-grain">
      {/* Ambient background bloom */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[54rem] h-[34rem] bg-gradient-to-b from-cafferra-teal/15 via-cafferra-gold/8 to-transparent rounded-full blur-3xl pointer-events-none" 
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 w-full relative z-10 text-center">
        
        {/* Cultural Bridge Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cafferra-cream-card border border-cafferra-teal-dark/15 shadow-sm mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-cafferra-teal animate-pulse" />
          <span className="text-xs font-bold tracking-widest uppercase text-cafferra-teal-dark">
            {lang === 'kn' ? 'ಇಂಡೋ ವೆಸ್ಟರ್ನ್ ಕೆಫೆ · CAFFERRA | ಕೆಫೆರಾ' : 'Indo-Western Café · CAFFERRA | ಕೆಫೆರಾ'}
          </span>
        </div>

        {/* HERO BRAND LOGO DISPLAY - Highlighted prominently as requested */}
        <div className="space-y-6 max-w-4xl mx-auto mb-10">
          <div className="relative mx-auto flex flex-col items-center justify-center pt-2">
            <img 
              src={lang === 'kn' ? '/brand/kannada/logo-primary.png' : '/brand/logo-primary.png'}
              alt={lang === 'kn' ? 'ಕೆಫೆರಾ ಇಂಡೋ ವೆಸ್ಟರ್ನ್ ಕೆಫೆ' : 'CAFFERRA® - Indo-Western Café'}
              className="w-full max-w-[340px] sm:max-w-[480px] md:max-w-[620px] lg:max-w-[700px] h-auto object-contain drop-shadow-sm transition-transform duration-200 hover:scale-[1.01]"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              width="700"
              height="354"
            />

            {/* Subtle Kannada or English counter-label */}
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-cafferra-teal-dark/60 font-kannada">
                {lang === 'kn' ? 'ಕಫೆರಾ · ಇಂಡೋ ವೆಸ್ಟರ್ನ್ ಕೆಫೆ' : 'CAFFERRA · ಭಾರತೀಯ ಬೇರುಗಳು. ಜಾಗತಿಕ ರುಚಿಗಳು.'}
              </span>
            </div>
          </div>

          <h1 className="sr-only">
            {lang === 'kn' 
              ? 'ಕೆಫೆರಾ — ಭಾರತೀಯ ಬೇರುಗಳು. ಜಾಗತಿಕ ರುಚಿಗಳು.' 
              : 'CAFFERRA® — Indian Roots. Global Flavours.'}
          </h1>

          <div className="space-y-3 pt-2">
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-cafferra-teal-dark uppercase leading-tight">
              {lang === 'kn' ? 'ಭಾರತೀಯ ಬೇರುಗಳು. ಜಾಗತಿಕ ರುಚಿಗಳು.' : 'Indian Roots. Global Flavours.'}
            </h2>

            <p className="font-display text-xs sm:text-sm font-bold text-cafferra-gold-dark tracking-wide uppercase">
              {lang === 'kn' 
                ? 'ಒಂದೇ ಕೆಫೆ. ಎರಡು ಆಹಾರ ಸಂಸ್ಕೃತಿಗಳು. ಅಪರಿಮಿತ ರುಚಿ.' 
                : 'One Café. Two Food Cultures. A World Of Flavour.'}
            </p>

            <p className="text-base sm:text-lg text-cafferra-teal-dark/85 font-normal leading-relaxed max-w-2xl mx-auto text-balance">
              {lang === 'kn'
                ? 'ಸಾಂಪ್ರದಾಯಿಕ ದಕ್ಷಿಣ ಭಾರತೀಯ ಫಿಲ್ಟರ್ ಕಾಫಿ ಮತ್ತು ಗರಿಗರಿ ತುಪ್ಪದ ದೋಸೆಯಿಂದ ಆರಂಭಿಸಿ, ಆಧುನಿಕ ಎಸ್‌ಪ್ರೆಸ್ಸೊ, ಸಿಲ್ಕಿ ಕ್ಯಾಪುಚಿನೊ, ಪಾಸ್ತಾ ಮತ್ತು ಸ್ಯಾಂಡ್‌ವಿಚ್‌ಗಳವರೆಗೆ — ಎಲ್ಲಾ ತಲೆಮಾರುಗಳು ಒಟ್ಟಿಗೆ ಆನಂದಿಸುವ ಸುಂದರ ತಾಣ.'
                : 'Where the warmth of Indian culinary tradition meets the creativity of modern Western café culture. From freshly brewed South Indian filter kaapi and golden dosa to crafted cappuccinos, sandwiches, and artisanal pasta.'}
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <a href="#updates" className="min-h-[44px] inline-flex">
            <Button variant="primary" size="lg" icon={Bell} className="min-h-[44px]">
              {lang === 'kn' ? 'ಆರಂಭಿಕ ಮಾಹಿತಿ ಪಡೆಯಿರಿ' : 'Get Opening Updates'}
            </Button>
          </a>
          <a href="#concept" className="min-h-[44px] inline-flex">
            <Button variant="outline" size="lg" icon={ArrowDown} className="min-h-[44px]">
              {lang === 'kn' ? 'ಸಂಕಲ್ಪ ತಿಳಿಯಿರಿ' : 'Explore The Concept'}
            </Button>
          </a>
        </div>

        {/* Hero Visual Card Showcase */}
        <div className="relative mx-auto max-w-5xl rounded-[2.25rem] overflow-hidden shadow-cafferra-card border border-cafferra-teal-dark/15 bg-cafferra-cream-card aspect-[16/9] sm:aspect-[21/9]">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80"
            alt="CAFFERRA Indo-Western Cafe welcoming ambiance"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
            loading="lazy"
            decoding="async"
            width="1600"
            height="686"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-cafferra-teal-deep/80 via-cafferra-teal-dark/25 to-transparent" />
          
          {/* Bottom Card Strip with Secondary Stamp */}
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-cafferra-cream/95 backdrop-blur-xl border border-white/50 shadow-cafferra-soft">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-cafferra-teal/10 flex items-center justify-center flex-shrink-0 border border-cafferra-teal/20">
                <img 
                  src={lang === 'kn' ? '/brand/kannada/logo-icon.png' : '/brand/logo-icon.png'}
                  alt="" 
                  aria-hidden="true"
                  className="w-7 h-7 object-contain" 
                  width="28"
                  height="28"
                />
              </div>
              <div>
                <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-cafferra-teal-dark">
                  {lang === 'kn' ? 'ಒಂದೇ ಕೆಫೆ · ಎಲ್ಲಾ ತಲೆಮಾರುಗಳು' : 'One Café · Every Generation'}
                </p>
                <p className="text-xs text-cafferra-taupe">
                  {lang === 'kn' ? 'ಸಾಂಪ್ರದಾಯಿಕ ದಕ್ಷಿಣ ಭಾರತೀಯ ಉಪಹಾರ ಮತ್ತು ಸಮಕಾಲೀನ ಕೆಫೆ' : 'Traditional South Indian Favourites & Contemporary Western Café'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-cafferra-teal">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cafferra-teal-soft border border-cafferra-teal/20">
                <Sparkles className="w-3.5 h-3.5 text-cafferra-gold-dark" />
                <span>{lang === 'kn' ? 'ಬೆಂಗಳೂರು · ಶೀಘ್ರದಲ್ಲೇ' : 'Bengaluru · Coming Soon'}</span>
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}