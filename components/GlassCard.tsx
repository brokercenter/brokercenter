import React from 'react';

type GlassVariant = 'dark' | 'white';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  noPadding?: boolean;
  variant?: GlassVariant; // New variant prop
  style?: React.CSSProperties;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  hoverEffect = false,
  onClick,
  noPadding = false,
  variant = 'dark', // Default to Dark Glass
  style
}) => {
  const isWhite = variant === 'white';

  const baseStyles = `
    relative overflow-hidden
    rounded-[20px]
    transition-all duration-300 ease-out
    ${noPadding ? '' : 'p-6'}
    ${className}
  `;

  const darkStyles = `
    bg-glass-dark
    backdrop-blur-xl
    border border-glass-darkBorder
    shadow-glass-dark
    text-ink-primary
    ${hoverEffect ? 'hover:bg-glass-darkHover hover:border-brand/30 cursor-pointer' : ''}
  `;

  const whiteStyles = `
    bg-glass-white
    backdrop-blur-2xl
    border border-glass-whiteBorder
    shadow-glass-white
    text-ink-onWhite-primary
    ${hoverEffect ? 'hover:bg-glass-whiteHover cursor-pointer transform hover:-translate-y-1' : ''}
  `;

  return (
    <div 
      onClick={onClick}
      className={`${baseStyles} ${isWhite ? whiteStyles : darkStyles}`}
      style={style}
    >
      {/* Subtle Top Highlight for 3D effect */}
      <div className={`absolute top-0 left-0 right-0 h-[1px] opacity-40 ${isWhite ? 'bg-white' : 'bg-gradient-to-r from-transparent via-white/10 to-transparent'}`} />
      
      {children}
    </div>
  );
};