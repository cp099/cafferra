import React from 'react';
import { Coffee, Utensils, Sparkles, GlassWater } from 'lucide-react';

export default function DualCraftStory() {
  const menuCategories = [
    {
      title: 'Indian Classics',
      kannada: 'ಭಾರತೀಯ ತಿನಿಸುಗಳು',
      description: 'Filter coffee, traditional tea, golden crispy dosa, idli, vada, pongal, and familiar comforts.',
      icon: Coffee,
      badge: 'Heritage Recipes',
      badgeStyle: 'bg-cafferra-gold text-cafferra-teal-dark border border-cafferra-gold-dark/40',
      items: ['South Indian Filter Kaapi', 'Ghee Roast & Crispy Dosa', 'Steamed Idli & Medu Vada', 'Khara Pongal & Special Chutneys'],
    },
    {
      title: 'Coffeehouse Favourites',
      kannada: 'ಸ್ಪೆಷಾಲಿಟಿ ಕಾಫಿ',
      description: 'Masterfully pulled espresso, velvety cappuccino, silky latte, americano, and slow-steeped cold coffee.',
      icon: Sparkles,
      badge: 'Modern Barista Craft',
      badgeStyle: 'bg-cafferra-teal text-white border border-cafferra-teal-deep',
      items: ['Signature Cappuccino', 'Velvety Cafe Latte', 'Iced Spanish Latte', 'Single-Origin Americano'],
    },
    {
      title: 'Global Cafe Bites',
      kannada: 'ಪಾಶ್ಚಾತ್ಯ ತಿನಿಸುಗಳು',
      description: 'Gourmet toasted sandwiches, tossed artisan pasta, café burgers, and contemporary Western-style comfort food.',
      icon: Utensils,
      badge: 'Contemporary Kitchen',
      badgeStyle: 'bg-cafferra-teal-dark text-cafferra-gold border border-cafferra-gold/40',
      items: ['Creamy Pesto & Arabbiata Pasta', 'Artisan Grilled Sourdough Panini', 'Crispy Gourmet Burgers', 'Garlic Herb Toast'],
    },
    {
      title: 'Coolers & Refreshers',
      kannada: 'ತಂಪು ಪಾನೀಯಗಳು',
      description: 'Artisanal iced teas, botanical coolers, chilled beverages, and vibrant thirst-quenchers for every mood.',
      icon: GlassWater,
      badge: 'All-Day Sips',
      badgeStyle: 'bg-cafferra-teal-light text-white border border-cafferra-teal-deep',
      items: ['Hibiscus Berry Iced Tea', 'Mint Lime Cold Brew', 'Tropical Passion Cooler', 'Creamy Kaapi Frappé'],
    },
  ];

  return (
    <section id="concept" className="py-24 bg-cafferra-cream border-b-2 border-cafferra-teal-dark/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cafferra-teal-dark text-white border border-cafferra-teal-deep shadow-sm">
            <span className="w-2 h-2 rounded-full bg-cafferra-gold" />
            <span className="text-xs font-bold uppercase tracking-wider text-cafferra-gold">
              The Indo-Western Concept
            </span>
          </div>

          {/* Note: Plain ASCII 'E' in 'Cafe' to prevent Akira Expanded glyph-fallback glitch */}
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-cafferra-teal-dark tracking-tight uppercase leading-tight">
            One Cafe.<br className="hidden sm:inline" /> Two Food Cultures.
          </h2>
          <p className="text-base sm:text-lg text-cafferra-teal-dark font-medium leading-relaxed text-balance">
            Welcome to CAFFERRA, where the comfort of Indian favourites meets the creativity of modern Western café culture. A space created so youngsters who love cappuccino and pasta, and traditional coffee lovers craving hot filter kaapi and crispy dosa, feel equally at home.
          </p>
        </div>

        {/* 2-Column Split: Indian Roots vs Global Flavours - High Contrast White Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 mb-20">
          
          {/* Card 1: Indian Roots */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-cafferra-teal-dark/20 shadow-xl flex flex-col justify-between group hover:border-cafferra-teal transition-all duration-300">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-cafferra-teal font-extrabold font-display">
                  Two Food Cultures · 01
                </span>
                <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-cafferra-teal text-white shadow-sm">
                  Indian Roots
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-cafferra-teal-dark uppercase tracking-tight">
                  Authentic South Indian Comforts
                </h3>
                <p className="text-sm font-bold text-cafferra-teal font-kannada">
                  ಕಾಫಿ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಉಪಹಾರ
                </p>
              </div>

              <p className="text-sm sm:text-base text-cafferra-teal-dark/90 leading-relaxed font-medium">
                From the comforting aroma of freshly brewed South Indian filter kaapi in traditional dabarah sets to the irresistible crunch of golden dosas, soft steamed idlis, and crispy vadas. Authentic flavours crafted with heirloom recipes.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {['Degree Filter Kaapi', 'Ghee Roast Dosa', 'Steamed Idli & Vada', 'Authentic Sambar & Chutneys'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-cafferra-cream-warm text-cafferra-teal-dark border border-cafferra-teal-dark/20 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl overflow-hidden aspect-[16/10] bg-cafferra-teal-dark/5 relative border-2 border-cafferra-teal-dark/15 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80"
                alt="Golden crispy South Indian dosa"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="eager"
                decoding="async"
                width="800"
                height="500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-full bg-cafferra-teal-dark/95 backdrop-blur-md text-xs font-bold text-cafferra-gold border border-cafferra-gold/40 shadow-lg font-kannada">
                  ಪಾರಂಪರಿಕ ರುಚಿ · Heirloom Perfection
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Western Cafe Culture */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-cafferra-teal-dark/20 shadow-xl flex flex-col justify-between group hover:border-cafferra-teal transition-all duration-300">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-cafferra-teal font-extrabold font-display">
                  Two Food Cultures · 02
                </span>
                <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-cafferra-teal-dark text-cafferra-gold border border-cafferra-gold/30 shadow-sm">
                  Global Cafe Culture
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-cafferra-teal-dark uppercase tracking-tight">
                  Contemporary Barista &amp; Kitchen
                </h3>
                <p className="text-sm font-bold text-cafferra-teal font-kannada">
                  ಸ್ಪೆಷಾಲಿಟಿ ಕಾಫಿ ಮತ್ತು ರುಚಿಕರ ಪಾಸ್ತಾ
                </p>
              </div>

              <p className="text-sm sm:text-base text-cafferra-teal-dark/90 leading-relaxed font-medium">
                Masterfully pulled espresso, silky flat whites, artisanal pastas, pressed sourdough paninis, and slow-steeped botanical cold brews. A vibrant, modern food program tailored for today’s urban palate.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {['Signature Cappuccino', 'Al Dente Pesto Pasta', 'Grilled Sourdough Panini', 'Artisanal Cold Brew'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-cafferra-cream-warm text-cafferra-teal-dark border border-cafferra-teal-dark/20 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl overflow-hidden aspect-[16/10] bg-cafferra-teal-dark/5 relative border-2 border-cafferra-teal-dark/15 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                alt="Contemporary cafe cappuccino and artisan plate"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="eager"
                decoding="async"
                width="800"
                height="500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-full bg-cafferra-teal-dark/95 backdrop-blur-md text-xs font-bold text-cafferra-gold border border-cafferra-gold/40 shadow-lg font-kannada">
                  ಆಧುನಿಕ ಬರಿಸ್ತಾ ಕ್ರಾಫ್ಟ್ · Modern Craft
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Menu Categories Grid Anchor - Four Curated Categories */}
        <div id="menu" className="pt-4 mb-20 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold tracking-widest uppercase text-cafferra-teal">
              From Filter Coffee To Cappuccino
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-cafferra-teal-dark uppercase tracking-tight">
              A Menu For Every Generation
            </h3>
            <p className="text-sm sm:text-base text-cafferra-teal-dark/90 font-medium">
              Four thoughtfully curated categories bringing together familiar comfort and contemporary discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuCategories.map((cat) => {
              const IconComponent = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="p-6 rounded-3xl bg-white border-2 border-cafferra-teal-dark/20 hover:border-cafferra-teal shadow-lg hover:shadow-xl flex flex-col justify-between transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-cafferra-teal-dark text-cafferra-gold flex items-center justify-center border-2 border-cafferra-teal-deep shadow-sm group-hover:bg-cafferra-teal group-hover:text-white transition-colors">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm ${cat.badgeStyle}`}>
                        {cat.badge}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display text-lg font-bold text-cafferra-teal-dark uppercase tracking-tight">
                        {cat.title}
                      </h4>
                      <p className="text-xs font-bold text-cafferra-teal font-kannada mt-0.5">
                        {cat.kannada}
                      </p>
                    </div>

                    <p className="text-xs text-cafferra-teal-dark/85 leading-relaxed font-medium">
                      {cat.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t-2 border-cafferra-teal-dark/10">
                      {cat.items.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs text-cafferra-teal-dark font-semibold">
                          <span className="w-2 h-2 rounded-full bg-cafferra-teal flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cafferra-teal-dark/80 bg-white px-4 py-2 rounded-full border border-cafferra-teal-dark/20 shadow-sm">
              Full menu ledger revealing at the grand launch in Bengaluru · ಸಂಪೂರ್ಣ ಮೆನು ಶೀಘ್ರದಲ್ಲೇ
            </span>
          </div>
        </div>

        {/* The Client Brand Promise Banner - Anchored Solid Midnight Forest Teal */}
        <div className="mt-12 p-8 sm:p-12 rounded-3xl bg-cafferra-teal-dark text-cafferra-cream relative overflow-hidden shadow-2xl border-2 border-cafferra-teal-deep">
          <div className="relative z-10 max-w-2xl space-y-4">
            <p className="text-xs font-extrabold tracking-widest uppercase text-cafferra-gold">
              One Cafe · Every Generation
            </p>
            <h4 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white leading-tight">
              Two Food Cultures. One Welcoming Space.
            </h4>
            <p className="text-sm sm:text-base text-cafferra-cream/90 leading-relaxed font-normal">
              Whether you are catching up with friends over cappuccino and pasta, taking a quick coffee break, enjoying a family outing with hot filter coffee and crispy dosa, or simply craving comfort food—CAFFERRA brings traditions and new tastes together where good conversations come naturally.
            </p>
            <div className="pt-2 text-xs font-bold uppercase tracking-wider text-cafferra-gold font-display">
              CAFFERRA. Your kind of coffee. Your kind of food. Your kind of place.
            </div>
          </div>
          
          {/* Pristine cream hand logo watermark emblem */}
          <div 
            aria-hidden="true" 
            className="absolute -right-8 -bottom-10 opacity-25 pointer-events-none w-64 h-64"
          >
            <img 
              src="/brand/logo-icon-cream.png" 
              alt="" 
              className="w-full h-full object-contain" 
              loading="eager"
              decoding="async"
              width="256"
              height="256"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
