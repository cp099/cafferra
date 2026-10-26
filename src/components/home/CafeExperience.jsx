import React from 'react';

export default function CafeExperience() {
  const pillars = [
    {
      number: '01',
      title: 'For The Modern Cafe Explorer',
      description: 'Artisan cappuccinos, handcrafted pastas, toasted gourmet sandwiches, and a vibrant aesthetic space for work, coffee breaks, and catching up with friends.',
    },
    {
      number: '02',
      title: 'For Traditional Comfort Lovers',
      description: 'Authentic South Indian degree filter coffee in brass dabarahs, crispy dosas, and comforting classics served with warmth and heirloom perfection.',
    },
    {
      number: '03',
      title: 'Where Generations Meet',
      description: 'A welcoming space where college students, parents, and grandparents sit together—enjoying their personal favourites under one roof.',
    },
    {
      number: '04',
      title: 'Acoustic Warmth & Conversations',
      description: 'Comfortable seating, unhurried hospitality, and curated low-tempo soundscapes designed for effortless, memorable conversations.',
    },
  ];

  return (
    <section id="experience" className="py-24 bg-cafferra-cream border-t-2 border-cafferra-teal-dark/15 relative overflow-hidden">
      {/* Compatibility anchor */}
      <span id="vibe" className="sr-only" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cafferra-teal-dark text-white border border-cafferra-teal-deep shadow-sm">
            <span className="w-2 h-2 rounded-full bg-cafferra-gold" />
            <span className="text-xs font-bold uppercase tracking-wider text-cafferra-gold">
              The Experience
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-cafferra-teal-dark tracking-tight uppercase leading-tight">
            Your Kind Of Coffee.<br /> Your Kind Of Food.<br /> Your Kind Of Place.
          </h2>
          <p className="text-base sm:text-lg text-cafferra-teal-dark font-medium leading-relaxed text-balance">
            CAFFERRA brings together the comforting familiarity of Indian culinary classics and the vibrant creativity of contemporary Western café culture in one welcoming space.
          </p>
        </div>

        {/* Asymmetrical Gallery & Pillars Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: 4 Pillars List - High Contrast Pure White Cards */}
          <div className="lg:col-span-5 space-y-4">
            {pillars.map((pillar) => (
              <div 
                key={pillar.number}
                className="flex items-start gap-5 p-5 sm:p-6 rounded-3xl bg-white border-2 border-cafferra-teal-dark/20 hover:border-cafferra-teal transition-all shadow-md hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-2xl bg-cafferra-teal-dark text-cafferra-gold font-display font-extrabold flex items-center justify-center flex-shrink-0 border-2 border-cafferra-teal-deep shadow-sm">
                  {pillar.number}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-bold text-cafferra-teal-dark uppercase tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cafferra-teal-dark/85 font-medium leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Photo Composition & Kannada Cultural Tribute Card */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            <div className="space-y-6">
              <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-xl border-2 border-cafferra-teal-dark/20 bg-cafferra-teal-dark/5">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                  alt="Vibrant cafe interior with warm lighting, wood tables, and guests enjoying conversations"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                  decoding="async"
                  width="800"
                  height="1000"
                />
              </div>

              {/* Kannada Cultural Tribute Card from Client Brief */}
              <div className="p-6 sm:p-7 rounded-3xl bg-cafferra-teal-dark text-cafferra-cream space-y-3 shadow-2xl border-2 border-cafferra-teal-deep">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-cafferra-gold">
                    CAFFERRA | ಕೆಫೆರಾ
                  </span>
                  <span className="text-[11px] uppercase font-extrabold tracking-wider px-3 py-1 rounded-full bg-white/10 text-cafferra-gold border border-cafferra-gold/40 shadow-sm">
                    ಕರ್ನಾಟಕ
                  </span>
                </div>
                <h4 className="font-bold text-base text-white leading-snug font-kannada">
                  ಭಾರತೀಯ ಬೇರುಗಳು. ಜಾಗತಿಕ ರುಚಿಗಳು.
                </h4>
                <p className="text-xs text-cafferra-cream/90 leading-relaxed font-normal font-kannada">
                  ಸಾಂಪ್ರದಾಯಿಕ ಫಿಲ್ಟರ್ ಕಾಫಿ ಮತ್ತು ರುಚಿಕರ ದೋಸೆಯಿಂದ ಹಿಡಿದು ಆಧುನಿಕ ಕ್ಯಾಪುಚಿನೋ, ಪಾಸ್ತಾ ಮತ್ತು ಸ್ಯಾಂಡ್ವಿಚ್ಗಳವರೆಗೆ—CAFFERRAದಲ್ಲಿ ಭಾರತೀಯ ರುಚಿ ಮತ್ತು ಪಾಶ್ಚಾತ್ಯ ಕೆಫೆ ಸಂಸ್ಕೃತಿಯ ಸುಂದರ ಸಂಗಮ. ಎಲ್ಲಾ ತಲೆಮಾರುಗಳಿಗೂ ಇಷ್ಟವಾಗುವ ರುಚಿ.
                </p>
                <div className="pt-1 text-[11px] uppercase tracking-wider text-cafferra-gold font-bold font-display">
                  Bengaluru · Indo-Western Heritage
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:pt-10">
              <div className="rounded-3xl overflow-hidden aspect-square shadow-xl border-2 border-cafferra-teal-dark/20 bg-cafferra-teal-dark/5">
                <img
                  src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80"
                  alt="Outdoor cafe patio with people enjoying cold beverages, coffee, and comfort food"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                  decoding="async"
                  width="800"
                  height="800"
                />
              </div>
              <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-xl border-2 border-cafferra-teal-dark/20 bg-cafferra-teal-dark/5">
                <img
                  src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80"
                  alt="Barista pouring latte art cappuccino with precision"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                  decoding="async"
                  width="800"
                  height="600"
                />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
