import React from 'react';

export default function AmbientBackground() {
  return (
    <div 
      aria-hidden="true" 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Ambient color blooms */}
      <div className="absolute -top-32 -left-20 w-[42rem] h-[42rem] rounded-full bg-gradient-to-br from-cafferra-gold/15 via-cafferra-teal/8 to-transparent blur-3xl opacity-70 animate-pulse duration-10000" />
      <div className="absolute top-1/3 -right-28 w-[45rem] h-[45rem] rounded-full bg-gradient-to-bl from-cafferra-teal/12 via-cafferra-teal-dark/6 to-transparent blur-3xl opacity-60 animate-ambient-drift-2" />
      <div className="absolute bottom-10 -left-28 w-[40rem] h-[40rem] rounded-full bg-gradient-to-tr from-cafferra-gold/12 via-cafferra-cream-warm to-transparent blur-3xl opacity-60 animate-ambient-drift-1" />

      {/* Solid Cream Brand Watermark Graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] max-w-[90vw] pointer-events-none opacity-[0.035] select-none">
        <img 
          src="/brand/logo-primary.png" 
          alt="" 
          className="w-full h-auto filter grayscale contrast-200"
          width="720"
          height="350"
        />
      </div>

      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 960"
      >
        <defs>
          <linearGradient id="abstract-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00474E" stopOpacity="0.0" />
            <stop offset="25%" stopColor="#026E81" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#FFDF5D" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00474E" stopOpacity="0.0" />
          </linearGradient>

          <linearGradient id="abstract-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFDF5D" stopOpacity="0.0" />
            <stop offset="35%" stopColor="#00474E" stopOpacity="0.16" />
            <stop offset="70%" stopColor="#026E81" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFDF5D" stopOpacity="0.0" />
          </linearGradient>

          <linearGradient id="abstract-grad-3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#026E81" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#00474E" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFDF5D" stopOpacity="0.0" />
          </linearGradient>

          <radialGradient id="abstract-radial-orbit" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFDF5D" stopOpacity="0.0" />
            <stop offset="60%" stopColor="#026E81" stopOpacity="0.14" />
            <stop offset="85%" stopColor="#00474E" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#00474E" stopOpacity="0.0" />
          </radialGradient>
        </defs>

        <g className="animate-ambient-steam opacity-80">
          <path
            d="M -100,180 C 180,80 340,320 620,190 C 900,60 1120,310 1540,160"
            fill="none"
            stroke="url(#abstract-grad-1)"
            strokeWidth="1.5"
          />
          <path
            d="M -80,225 C 200,125 360,365 640,235 C 920,105 1140,355 1560,205"
            fill="none"
            stroke="url(#abstract-grad-1)"
            strokeWidth="1.25"
            strokeDasharray="8 6"
          />
          <path
            d="M -60,270 C 220,170 380,410 660,280 C 940,150 1160,400 1580,250"
            fill="none"
            stroke="url(#abstract-grad-1)"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
        </g>

        <g transform="translate(1180, 240)">
          <g className="animate-spin-ultra-slow opacity-75">
            <circle
              cx="0"
              cy="0"
              r="280"
              fill="none"
              stroke="url(#abstract-radial-orbit)"
              strokeWidth="1.25"
              strokeDasharray="6 12"
            />
            <circle
              cx="0"
              cy="0"
              r="210"
              fill="none"
              stroke="#026E81"
              strokeWidth="1"
              strokeOpacity="0.14"
            />
            <circle
              cx="0"
              cy="0"
              r="140"
              fill="none"
              stroke="#FFDF5D"
              strokeWidth="1.25"
              strokeOpacity="0.22"
              strokeDasharray="16 10"
            />
            <circle
              cx="0"
              cy="0"
              r="70"
              fill="none"
              stroke="#00474E"
              strokeWidth="0.75"
              strokeOpacity="0.15"
            />
          </g>
        </g>

        <g className="animate-ambient-drift-1 opacity-70">
          <path
            d="M -120,620 C 160,440 420,780 760,560 C 1080,350 1280,680 1580,490"
            fill="none"
            stroke="url(#abstract-grad-2)"
            strokeWidth="1.5"
          />
          <path
            d="M -100,670 C 180,490 440,830 780,610 C 1100,400 1300,730 1600,540"
            fill="none"
            stroke="url(#abstract-grad-2)"
            strokeWidth="1.2"
            strokeDasharray="12 8"
          />
        </g>

        <g className="animate-ambient-drift-2 opacity-65">
          <path
            d="M -80,820 C 260,710 520,950 860,780 C 1180,620 1360,880 1560,740"
            fill="none"
            stroke="url(#abstract-grad-3)"
            strokeWidth="1.5"
          />
          <path
            d="M -60,870 C 280,760 540,1000 880,830 C 1200,670 1380,930 1580,790"
            fill="none"
            stroke="url(#abstract-grad-3)"
            strokeWidth="1.2"
            strokeDasharray="14 10"
          />
        </g>

        <g transform="translate(160, 780)">
          <g className="animate-spin-ultra-slow opacity-60">
            <ellipse
              cx="0"
              cy="0"
              rx="220"
              ry="180"
              fill="none"
              stroke="#026E81"
              strokeWidth="1"
              strokeOpacity="0.15"
              strokeDasharray="8 12"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="150"
              ry="120"
              fill="none"
              stroke="#FFDF5D"
              strokeWidth="0.75"
              strokeOpacity="0.22"
            />
          </g>
        </g>

        <g className="animate-ambient-steam opacity-60">
          <circle cx="240" cy="220" r="3" fill="#FFDF5D" fillOpacity="0.4" />
          <circle cx="280" cy="190" r="1.5" fill="#00474E" fillOpacity="0.25" />
          <circle cx="680" cy="340" r="2.5" fill="#026E81" fillOpacity="0.3" />
          <circle cx="720" cy="370" r="1.5" fill="#FFDF5D" fillOpacity="0.4" />
          <circle cx="1140" cy="620" r="2" fill="#00474E" fillOpacity="0.25" />
          <circle cx="1260" cy="580" r="3.5" fill="#FFDF5D" fillOpacity="0.35" />
        </g>
      </svg>
    </div>
  );
}