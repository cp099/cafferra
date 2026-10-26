import React from 'react';

export default function Badge({ children, variant = 'teal', className = '' }) {
  const variants = {
    teal: 'bg-cafferra-teal/15 text-cafferra-teal-dark border-cafferra-teal/30',
    sage: 'bg-cafferra-teal/15 text-cafferra-teal-dark border-cafferra-teal/30',
    forest: 'bg-cafferra-teal-dark text-cafferra-cream border-transparent',
    dark: 'bg-cafferra-teal-dark text-cafferra-cream border-transparent',
    gold: 'bg-cafferra-gold/30 text-cafferra-teal-dark border-cafferra-gold/50',
    cream: 'bg-cafferra-cream-warm text-cafferra-teal-dark border-cafferra-teal-dark/15',
    outline: 'bg-transparent text-cafferra-teal-dark border-cafferra-teal-dark/25',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide border uppercase ${variants[variant] || variants.teal} ${className}`}
    >
      {children}
    </span>
  );
}
