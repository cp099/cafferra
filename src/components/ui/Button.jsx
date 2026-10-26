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
  iconClassName = '',
}) {
  const baseStyles = 'inline-flex items-center justify-center font-bold tracking-wide rounded-full select-none disabled:opacity-50 disabled:cursor-not-allowed tactile-btn';

  const sizes = {
    sm: 'px-4 py-2 text-xs min-h-[38px]',
    md: 'px-5 py-2.5 text-sm min-h-[44px]',
    lg: 'px-7 py-3.5 text-base min-h-[48px]',
  };

  const variants = {
    primary: 'bg-cafferra-teal-dark text-white border-2 border-cafferra-teal-deep hover:bg-cafferra-teal shadow-md shadow-cafferra-teal-dark/30 hover:shadow-lg hover:shadow-cafferra-teal-dark/40 active:scale-[0.98] transition-all duration-150',
    teal: 'bg-cafferra-teal text-white border-2 border-cafferra-teal-deep hover:bg-cafferra-teal-light shadow-md shadow-cafferra-teal/25 hover:shadow-lg active:scale-[0.98] transition-all duration-150',
    dark: 'bg-cafferra-teal-dark text-cafferra-cream border-2 border-cafferra-teal-deep hover:bg-cafferra-teal-deep shadow-md shadow-cafferra-teal-dark/30 active:scale-[0.98] transition-all duration-150',
    forest: 'bg-cafferra-teal-dark text-cafferra-cream border-2 border-cafferra-teal-deep hover:bg-cafferra-teal-deep shadow-md shadow-cafferra-teal-dark/30 active:scale-[0.98] transition-all duration-150',
    gold: 'bg-cafferra-gold text-cafferra-teal-dark font-extrabold border-2 border-cafferra-gold-dark/40 hover:bg-[#ffe67a] shadow-md shadow-cafferra-gold/30 hover:shadow-lg active:scale-[0.98] transition-all duration-150',
    outline: 'bg-white text-cafferra-teal-dark border-2 border-cafferra-teal-dark hover:bg-cafferra-teal-dark hover:text-white shadow-md shadow-cafferra-teal-dark/15 hover:shadow-lg active:scale-[0.98] transition-all duration-150',
    ghost: 'text-cafferra-teal-dark hover:bg-cafferra-teal/10 active:scale-[0.98] transition-all duration-150',
    white: 'bg-white text-cafferra-teal-dark border-2 border-cafferra-teal-dark/30 hover:bg-cafferra-cream shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-150',
  };

  const defaultIconColor = (variant === 'primary' || variant === 'dark' || variant === 'forest') 
    ? 'text-cafferra-gold' 
    : (variant === 'gold')
    ? 'text-cafferra-teal-dark'
    : 'text-cafferra-teal';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`}
    >
      {Icon && <Icon className={`w-4 h-4 mr-2 flex-shrink-0 ${iconClassName || defaultIconColor}`} />}
      {children}
    </button>
  );
}
