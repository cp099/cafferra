import React, { useState } from 'react';
import { Coffee, Utensils, Sparkles, GlassWater, ArrowRight, Check } from 'lucide-react';
import Badge from '../ui/Badge';

export default function DualCraftStory({ lang = 'en' }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const menuItems = [
    {
      category: 'coffee',
      name: 'Degree Filter Kaapi',
      kannada: 'ದಕ್ಷಿಣ ಭಾರತೀಯ ಡಿಗ್ರಿ ಫಿಲ್ಟರ್ ಕಾಫಿ',
      description: 'Slow-dripped Chikmagalur plantation peaberry blend served piping hot in heirloom brass dabarah.',
      badge: 'Heritage Classic',
      badgeColor: 'teal',
      type: 'Indian',
    },
    {
      category: 'coffee',
      name: 'Velvety Double Cappuccino',
      kannada: 'ಕ್ಯಾಪುಚಿನೊ ಸ್ಪೆಷಲ್',
      description: 'Double shot medium roast espresso with micro-foam steamed milk and artisanal crema art.',
      badge: 'Specialty Espresso',
      badgeColor: 'gold',
      type: 'Western',
    },
    {
      category: 'comforts',
      name: 'Ghee Roast Masala Dosa',
      kannada: 'ತುಪ್ಪದ ಮಸಾಲೆ ದೋಸೆ',
      description: 'Golden fermented batter crisped with pure aromatic ghee, spiced potato bhaji, coconut and tomato chutney.',
      badge: 'House Heirloom',
      badgeColor: 'teal',
      type: 'Indian',
    },
    {
      category: 'kitchen',
      name: 'Artisan Grilled Sourdough Panini',
      kannada: 'ಗ್ರಿಲ್ಡ್ ಪಾನಿನಿ ಸ್ಯಾಂಡ್‌ವಿಚ್',
      description: 'Wild yeast sourdough, fresh mozzarella, sun-dried tomatoes, basil pesto, and charred bell peppers.',
      badge: 'Artisan Kitchen',
      badgeColor: 'gold',
      type: 'Western',
    },
    {
      category: 'comforts',
      name: 'Steamed Idli & Medu Vada Platter',
      kannada: 'ಇಡ್ಲಿ ಮತ್ತು ಗರಿಗರಿ ವಡೆ',
      description: 'Pillow-soft steamed rice cakes paired with golden spiced lentil fritters, sambar, and fresh coconut chutney.',
      badge: 'Traditional Comfort',
      badgeColor: 'teal',
      type: 'Indian',
    },
    {
      category: 'kitchen',
      name: 'Tossed Truffle Herb Pasta',
      kannada: 'ಕ್ರೀಮಿ ಹರ್ಬ್ ಪಾಸ್ತಾ',
      description: 'Al dente penne folded in a velvety parmesan cream reduction with crushed garlic and fresh garden herbs.',
      badge: 'Contemporary Gourmet',
      badgeColor: 'gold',
      type: 'Western',
    },
    {
      category: 'coolers',
      name: 'Hibiscus Spiced Cold Brew',
      kannada: 'ತಂಪು ಕೋಲ್ಡ್ ಬ್ರೂ',
      description: '18-hour cold steeped single-origin coffee infused with tart hibiscus petals and botanical citrus.',
      badge: 'Signature Refreshment',
      badgeColor: 'gold',
      type: 'Western',
    },
    {
      category: 'coolers',
      name: 'Authentic Masala Buttermilk',
      kannada: 'ಮಜ್ಜಿಗೆ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಪಾನೀಯ',
      description: 'Chilled hand-churned yogurt seasoned with roasted cumin, fresh ginger, green chillies, and curry leaves.',
      badge: 'Cooling Classic',
      badgeColor: 'teal',
      type: 'Indian',
    },
  ];

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="concept" className="py-24 bg-cafferra-cream border-b border-cafferra-teal-dark/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16 space-y-4">
          <Badge variant="teal">
            {lang === 'kn' ? 'ಎರಡು ಆಹಾರ ಸಂಸ್ಕೃತಿಗಳು' : 'The Indo-Western Concept'}
          </Badge>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-cafferra-teal-dark tracking-tight uppercase leading-tight">
            {lang === 'kn' ? 'ಒಂದೇ ಕೆಫೆ. ಎರಡು ಆಹಾರ ಸಂಸ್ಕೃತಿಗಳು.' : 'One Café. Two Food Cultures.'}
          </h2>
          <p className="text-base sm:text-lg text-cafferra-teal-dark/80 font-normal leading-relaxed text-balance">
            {lang === 'kn'
              ? 'CAFFERRAಗೆ ಸುಸ್ವಾಗತ. ಸಾಂಪ್ರದಾಯಿಕ ದಕ್ಷಿಣ ಭಾರತೀಯ ಫಿಲ್ಟರ್ ಕಾಫಿ ಮತ್ತು ದೋಸೆಯನ್ನು ಪ್ರೀತಿಸುವ ಹಿರಿಯರು, ಮತ್ತು ಆಧುನಿಕ ಕ್ಯಾಪುಚಿನೊ ಹಾಗೂ ಪಾಸ್ತಾವನ್ನು ಇಷ್ಟಪಡುವ ಯುವಕರು — ಎಲ್ಲರೂ ಒಂದೇ ಮೇಜಿನ ಬಳಿ ಕುಳಿತು ತಮ್ಮಿಷ್ಟದ ಆಹಾರವನ್ನು ಆನಂದಿಸಬಹುದಾದ ವಿಶೇಷ ತಾಣ.'
              : 'Welcome to CAFFERRA. An Indo-Western café designed so that younger coffee enthusiasts craving espresso, cappuccino, and pasta, and traditional coffee lovers craving hot filter kaapi and crisp ghee dosa, feel equally celebrated under one roof.'}
          </p>
        </div>

        {/* Asymmetrical 2-Column Broadside Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          
          {/* Column 1: South Indian Roots */}
          <div className="bg-cafferra-cream-card rounded-3xl p-8 sm:p-10 border border-cafferra-teal-dark/15 shadow-cafferra-soft flex flex-col justify-between group hover:border-cafferra-teal/40 transition-colors">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-cafferra-teal font-bold font-display">
                  {lang === 'kn' ? 'ಭಾಗ 01' : 'Pillar 01'}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-cafferra-teal/10 text-cafferra-teal-dark border border-cafferra-teal/20">
                  {lang === 'kn' ? 'ಭಾರತೀಯ ಬೇರುಗಳು' : 'Indian Roots'}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-cafferra-teal-dark uppercase tracking-tight">
                  {lang === 'kn' ? 'ಸಾಂಪ್ರದಾಯಿಕ ದಕ್ಷಿಣ ಭಾರತೀಯ ಸವಿ' : 'Authentic South Indian Comforts'}
                </h3>
                <p className="text-sm font-semibold text-cafferra-teal font-kannada">
                  ಕಾಫಿ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಉಪಹಾರ
                </p>
              </div>

              <p className="text-sm sm:text-base text-cafferra-teal-dark/80 leading-relaxed">
                {lang === 'kn'
                  ? 'ಚಿಕ್ಕಮಗಳೂರಿನ ತೋಟಗಳಿಂದ ಆಯ್ದ ಕಾಫಿ ಬೀಜಗಳಿಂದ ತಯಾರಿಸಿದ ಘಮಘಮಿಸುವ ಡಿಗ್ರಿ ಫಿಲ್ಟರ್ ಕಾಫಿ, ಪರಿಮಳಯುಕ್ತ ತುಪ್ಪದ ಗರಿಗರಿ ದೋಸೆ, ಮಲ್ಲಿಗೆಯಂತಹ ಮೃದು ಇಡ್ಲಿ ಮತ್ತು ಗರಿಗರಿ ವಡೆ. ಕುಟುಂಬದ ಪರಂಪರೆಯ ರುಚಿ.'
                  : 'From the comforting aroma of freshly brewed South Indian filter kaapi in traditional dabarah sets to the irresistible crunch of golden dosas, soft steamed idlis, and crispy vadas. Authentic recipes perfected over generations.'}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {['Degree Filter Kaapi', 'Ghee Roast Dosa', 'Steamed Idli & Vada', 'Authentic Sambar & Chutneys'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-cafferra-cream-warm text-cafferra-teal-dark border border-cafferra-teal-dark/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl overflow-hidden aspect-[16/10] bg-cafferra-teal-dark/5 relative">
              <img
                src="https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80"
                alt="Golden crispy South Indian dosa"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width="800"
                height="500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-cafferra-cream/90 backdrop-blur-md text-[11px] font-bold text-cafferra-teal-dark border border-cafferra-teal/20">
                  {lang === 'kn' ? 'ಪಾರಂಪರಿಕ ರುಚಿ' : 'Heirloom Perfection'}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Western Cafe Culture */}
          <div className="bg-cafferra-cream-card rounded-3xl p-8 sm:p-10 border border-cafferra-teal-dark/15 shadow-cafferra-soft flex flex-col justify-between group hover:border-cafferra-gold/60 transition-colors">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-cafferra-gold-dark font-bold font-display">
                  {lang === 'kn' ? 'ಭಾಗ 02' : 'Pillar 02'}
                </span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-cafferra-gold/25 text-cafferra-teal-dark border border-cafferra-gold/40">
                  {lang === 'kn' ? 'ಜಾಗತಿಕ ಕೆಫೆ ಸಂಸ್ಕೃತಿ' : 'Global Café Culture'}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-cafferra-teal-dark uppercase tracking-tight">
                  {lang === 'kn' ? 'ಆಧುನಿಕ ಬರಿಸ್ತಾ ಮತ್ತು ಪಾಶ್ಚಾತ್ಯ ಖಾದ್ಯ' : 'Contemporary Barista & Kitchen'}
                </h3>
                <p className="text-sm font-semibold text-cafferra-gold-dark font-kannada">
                  ಸ್ಪೆಷಾಲಿಟಿ ಕಾಫಿ ಮತ್ತು ರುಚಿಕರ ಪಾಸ್ತಾ
                </p>
              </div>

              <p className="text-sm sm:text-base text-cafferra-teal-dark/80 leading-relaxed">
                {lang === 'kn'
                  ? 'ಮಾಸ್ಟರ್ ಬರಿಸ್ತಾ ಕೈಚಳಕದ ಎಸ್‌ಪ್ರೆಸ್ಸೊ, ಸಿಲ್ಕಿ ಕ್ಯಾಪುಚಿನೊ, ಗರಿಗರಿಯಾಗಿ ಸುಟ್ಟ ಸೋರ್‌ಡೊ ಪಾನಿನಿಗಳು, ಮತ್ತು ತಾಜಾ ಗಿಡಮೂಲಿಕೆಗಳ ಪರಿಮಳಯುಕ್ತ ಪಾಸ್ತಾ. ಆಧುನಿಕ ಕೆಫೆ ಸಂಸ್ಕೃತಿಯ ಸವಿಯಾದ ಅನುಭವ.'
                  : 'Masterfully pulled espresso, silky flat whites, artisanal pastas, pressed sourdough paninis, and slow-steeped botanical cold brews. A vibrant, modern food program tailored for today’s urban palate.'}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {['Signature Cappuccino', 'Al Dente Pesto Pasta', 'Grilled Sourdough Panini', 'Artisanal Cold Brew'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-cafferra-gold-soft text-cafferra-teal-dark border border-cafferra-gold/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl overflow-hidden aspect-[16/10] bg-cafferra-teal-dark/5 relative">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                alt="Contemporary cafe cappuccino and artisan plate"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width="800"
                height="500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-cafferra-cream/90 backdrop-blur-md text-[11px] font-bold text-cafferra-teal-dark border border-cafferra-gold/40">
                  {lang === 'kn' ? 'ಆಧುನಿಕ ಬರಿಸ್ತಾ ಕ್ರಾಫ್ಟ್' : 'Modern Barista Craft'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* SECTION: MENU PREVIEW LEDGER */}
        <div id="menu" className="pt-12 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 pb-6 border-b border-cafferra-teal-dark/15">
            <div>
              <Badge variant="teal" className="mb-3">
                {lang === 'kn' ? 'ಮೆನು ರುಚಿ' : 'Curated Menu'}
              </Badge>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-cafferra-teal-dark uppercase tracking-tight">
                {lang === 'kn' ? 'ಆಯ್ದ ಮೆನು ಖಾದ್ಯಗಳು' : 'The Café Ledger Preview'}
              </h3>
              <p className="text-sm text-cafferra-teal-dark/70 mt-1">
                {lang === 'kn' ? 'ಉಭಯ ಸಂಸ್ಕೃತಿಗಳ ಅತ್ಯುತ್ತಮ ರುಚಿಗಳು' : 'Dual-culture culinary craft prepared fresh daily'}
              </p>
            </div>

            {/* Category Filter Chips with Emil Kowalski tactile scale */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: lang === 'kn' ? 'ಎಲ್ಲವೂ' : 'All Offerings' },
                { id: 'coffee', label: lang === 'kn' ? 'ಕಾಫಿ & ಎಸ್‌ಪ್ರೆಸ್ಸೊ' : 'Kaapi & Espresso' },
                { id: 'comforts', label: lang === 'kn' ? 'ದೋಸೆ & ಉಪಹಾರ' : 'Indian Comforts' },
                { id: 'kitchen', label: lang === 'kn' ? 'ಪಾಸ್ತಾ & ಸ್ಯಾಂಡ್‌ವಿಚ್' : 'Artisan Kitchen' },
                { id: 'coolers', label: lang === 'kn' ? 'ತಂಪು ಪಾನೀಯಗಳು' : 'Coolers' },
              ].map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`tactile-btn px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors ${
                    activeCategory === cat.id
                      ? 'bg-cafferra-teal text-white shadow-cafferra-soft'
                      : 'bg-cafferra-cream-card text-cafferra-teal-dark border border-cafferra-teal-dark/15 hover:border-cafferra-teal'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => (
              <div 
                key={item.name}
                className="p-6 rounded-2xl bg-cafferra-cream-card border border-cafferra-teal-dark/15 hover:border-cafferra-teal/40 transition-colors shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cafferra-cream-warm text-cafferra-teal-dark border border-cafferra-teal-dark/10">
                      {item.type === 'Indian' ? '🇮🇳 Indian Craft' : '☕ Western Craft'}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-cafferra-teal">
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="font-display text-lg font-bold text-cafferra-teal-dark uppercase tracking-tight pt-1">
                    {item.name}
                  </h4>
                  <p className="text-xs font-semibold text-cafferra-teal font-kannada">
                    {item.kannada}
                  </p>
                  <p className="text-xs sm:text-sm text-cafferra-teal-dark/80 leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-cafferra-teal-dark/60">
              {lang === 'kn' 
                ? 'ಪೂರ್ಣ ಮೆನು ಆರಂಭಿಕ ಸಮಾರಂಭದಲ್ಲಿ ಬಿಡುಗಡೆಯಾಗಲಿದೆ' 
                : 'Full menu ledger revealing at the grand launch in Bengaluru'}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}