import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon: Icon,
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold tracking-wide rounded-full select-none disabled:opacity-50 disabled:cursor-not-allowed tactile-btn';

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  };

  const variants = {
    primary: 'bg-cafferra-teal text-white hover:bg-cafferra-teal-light shadow-cafferra-soft',
    teal: 'bg-cafferra-teal text-white hover:bg-cafferra-teal-light shadow-cafferra-soft',
    dark: 'bg-cafferra-teal-dark text-cafferra-cream hover:bg-cafferra-teal-deep shadow-cafferra-soft',
    forest: 'bg-cafferra-teal-dark text-cafferra-cream hover:bg-cafferra-teal-deep shadow-cafferra-soft',
    gold: 'bg-cafferra-gold text-cafferra-teal-dark hover:brightness-105 shadow-cafferra-soft',
    outline: 'border border-cafferra-teal-dark/30 text-cafferra-teal-dark hover:bg-cafferra-teal/5 hover:border-cafferra-teal',
    ghost: 'text-cafferra-teal-dark hover:bg-cafferra-teal/5',
    white: 'bg-white text-cafferra-teal-dark hover:bg-cafferra-cream shadow-cafferra-soft',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4 mr-2 flex-shrink-0" />}
      {children}
    </button>
  );
}
