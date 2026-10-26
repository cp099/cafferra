import React from 'react';
import Badge from '../ui/Badge';
import { Sparkles, HeartHandshake, Compass, Users } from 'lucide-react';

export default function CafeExperience({ lang = 'en' }) {
  const pillars = [
    {
      number: '01',
      icon: Compass,
      title: lang === 'kn' ? 'ಆಧುನಿಕ ಕೆಫೆ ಪ್ರಿಯರಿಗಾಗಿ' : 'For The Modern Café Explorer',
      description: lang === 'kn'
        ? 'ಆರ್ಟಿಸನ್ ಕ್ಯಾಪುಚಿನೊ, ರುಚಿಕರ ಪಾಸ್ತಾ, ಗರಿಗರಿ ಸ್ಯಾಂಡ್‌ವಿಚ್‌ಗಳು ಮತ್ತು ಸ್ನೇಹಿತರೊಂದಿಗೆ ಹರಟೆ ಹೊಡೆಯಲು ಆಹ್ಲಾದಕರ ಪರಿಸರ.'
        : 'Artisan cappuccinos, handcrafted pastas, toasted gourmet paninis, and a luminous space for work, morning rituals, and catching up with friends.',
    },
    {
      number: '02',
      icon: Sparkles,
      title: lang === 'kn' ? 'ಸಾಂಪ್ರದಾಯಿಕ ಕಾಫಿ ಪ್ರಿಯರಿಗಾಗಿ' : 'For Traditional Comfort Lovers',
      description: lang === 'kn'
        ? 'ಹಿತ್ತಾಳೆಯ ಲೋಟ-ತಟ್ಟೆಯಲ್ಲಿ ಬಿಸಿ ಫಿಲ್ಟರ್ ಕಾಫಿ, ಗರಿಗರಿ ದೋಸೆ ಮತ್ತು ಮನೆ ಊಟದಂತಹ ನಂಬಿಕಸ್ಥ ಸವಿ.'
        : 'Authentic South Indian degree filter kaapi in brass dabarahs, crisp ghee roast dosas, and comforting classics served with warmth.',
    },
    {
      number: '03',
      icon: Users,
      title: lang === 'kn' ? 'ಎಲ್ಲಾ ತಲೆಮಾರುಗಳು ಒಟ್ಟಿಗೆ' : 'Where Generations Gather',
      description: lang === 'kn'
        ? 'ಯುವಕರು, ಪೋಷಕರು ಮತ್ತು ಹಿರಿಯರು ಎಲ್ಲರೂ ಒಟ್ಟಿಗೆ ಕುಳಿತು ತಮಗೆ ಇಷ್ಟವಾದದ್ದನ್ನು ಆಯ್ಕೆ ಮಾಡಿಕೊಳ್ಳುವ ಮುಕ್ತ ಸ್ಥಳ.'
        : 'A welcoming sanctuary where college students, parents, and grandparents sit together—each finding their personal favourite on one menu.',
    },
    {
      number: '04',
      icon: HeartHandshake,
      title: lang === 'kn' ? 'ಸಾವಧಾನ ಸತ್ಕಾರ ಮತ್ತು ಮಾತುಕತೆ' : 'Acoustic Warmth & Unhurried Hospitality',
      description: lang === 'kn'
        ? 'ಆರಾಮದಾಯಕ ಆಸನಗಳು, ಸೌಮ್ಯ ಸಂಗೀತ ಮತ್ತು ಎಂದೂ ಮುಗಿಯದ ಮಾತುಕತೆಗಳಿಗಾಗಿ ಸೃಷ್ಟಿಸಿದ ತಾಣ.'
        : 'Comfortable seating, considerate hospitality, and curated low-tempo soundscapes designed for effortless, memorable conversations.',
    },
  ];

  return (
    <section id="experience" className="py-24 bg-cafferra-cream border-t border-cafferra-teal-dark/15 relative overflow-hidden">
      <span id="vibe" className="sr-only" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <Badge variant="teal">
            {lang === 'kn' ? 'ಅನುಭವ' : 'The Experience'}
          </Badge>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-cafferra-teal-dark tracking-tight uppercase leading-tight">
            {lang === 'kn'
              ? 'ನಿಮ್ಮಿಷ್ಟದ ಕಾಫಿ. ನಿಮ್ಮಿಷ್ಟದ ಆಹಾರ. ನಿಮ್ಮದೇ ಸ್ಥಳ.'
              : 'Your Kind Of Coffee.\nYour Kind Of Food.\nYour Kind Of Place.'}
          </h2>
          <p className="text-base sm:text-lg text-cafferra-teal-dark/80 font-normal leading-relaxed text-balance">
            {lang === 'kn'
              ? 'CAFFERRA ಭಾರತೀಯ ಪಾಕಪದ್ಧತಿಯ ಆತ್ಮೀಯತೆ ಮತ್ತು ಸಮಕಾಲೀನ ಪಾಶ್ಚಾತ್ಯ ಕೆಫೆ ಸಂಸ್ಕೃತಿಯ ಸೃಜನಶೀಲತೆಯನ್ನು ಒಂದೇ ಸುಂದರ ಪರಿಸರದಲ್ಲಿ ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ.'
              : 'CAFFERRA brings together the comforting familiarity of Indian culinary classics and the vibrant creativity of contemporary Western café culture in one welcoming space.'}
          </p>
        </div>

        {/* 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left: 4 Pillars */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            {pillars.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <div 
                  key={pillar.number}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-cafferra-cream-card border border-cafferra-teal-dark/15 hover:border-cafferra-teal/40 transition-colors shadow-sm"
                >
                  <div className="w-9 h-9 rounded-xl bg-cafferra-teal/10 flex items-center justify-center flex-shrink-0 text-cafferra-teal mt-0.5">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-xs text-cafferra-teal">
                        {pillar.number}
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-bold text-cafferra-teal-dark uppercase tracking-tight">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-cafferra-teal-dark/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Architectural Deep Teal Plinth displaying White Branding */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-cafferra-teal-dark text-cafferra-cream p-8 sm:p-12 shadow-cafferra-card relative overflow-hidden border border-cafferra-teal/30">
            {/* Watermark in background */}
            <div className="absolute -right-16 -bottom-16 w-80 h-80 opacity-10 pointer-events-none select-none">
              <img 
                src="/brand/logo-icon-white.png" 
                alt="" 
                className="w-full h-full object-contain"
                width="320"
                height="320"
              />
            </div>

            <div className="relative z-10 space-y-8">
              {/* White Branding Display */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/15">
                <img
                  src={lang === 'kn' ? '/brand/kannada/logo-white.png' : '/brand/logo-white.png'}
                  alt="CAFFERRA Official White Logo"
                  className="h-12 sm:h-16 w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                  width="220"
                  height="64"
                />
                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-cafferra-gold text-cafferra-teal-deep">
                    {lang === 'kn' ? 'ಕರ್ನಾಟಕ' : 'Bengaluru · EST. 2026'}
                  </span>
                </div>
              </div>

              {/* Cultural Narrative Quote */}
              <div className="space-y-4">
                <h4 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-cafferra-gold">
                  {lang === 'kn' ? 'ಭಾರತೀಯ ಬೇರುಗಳು. ಜಾಗತಿಕ ರುಚಿಗಳು.' : 'Two Cultures. One Living Sanctuary.'}
                </h4>
                <p className="text-sm sm:text-base text-cafferra-cream/90 font-normal leading-relaxed">
                  {lang === 'kn'
                    ? 'ಚಿಕ್ಕಮಗಳೂರಿನ ಕಾಫಿ ತೋಟಗಳ ಸುವಾಸನೆ ಮತ್ತು ಮಿಲನ್ ಕೆಫೆಗಳ ಕೌಶಲ್ಯ ಇಲ್ಲಿ ಒಂದಾಗುತ್ತವೆ. ಯಾವುದೇ ಮುಜುಗರವಿಲ್ಲದೆ, ನಿಮ್ಮ ಅಜ್ಜ-ಅಜ್ಜಿ ಡಿಗ್ರಿ ಫಿಲ್ಟರ್ ಕಾಫಿ ಸವಿಯುವಾಗ, ನೀವು ಕೋಲ್ಡ್ ಬ್ರೂ ಮತ್ತು ಕ್ರಿಸ್ಪಿ ಪಾನಿನಿ ಆನಂದಿಸಬಹುದು.'
                    : 'A culinary bridge where the heritage aroma of Chikmagalur coffee estates blends naturally with the espresso precision of Milanese café culture. No compromises: grandparents enjoy their steaming degree filter kaapi in brass dabarahs while the next generation savours cold brew and artisan sourdough panini.'}
                </p>
              </div>

              {/* Secondary Stamp Badge */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                  <img 
                    src="/brand/logo-icon-gold.png" 
                    alt="" 
                    className="w-6 h-6 object-contain" 
                    width="24"
                    height="24"
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-cafferra-gold">
                    REST AND RESET · EST. 2026
                  </span>
                </div>
                <span className="text-xs text-cafferra-cream/70 font-kannada font-medium">
                  ಇಂಡೋ ವೆಸ್ಟರ್ನ್ ಕೆಫೆ ಅನುಭವ
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}