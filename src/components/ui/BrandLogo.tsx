import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  isLink?: boolean;
  href?: string;
  className?: string;
  variant?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showWordmark = true,
  isLink = true,
  href = '/',
  className = '',
  variant = 'light',
}) => {
  const imgSizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-12 h-12 rounded-2xl',
    xl: 'w-16 h-16 rounded-3xl',
  }[size];

  const titleSizes = {
    sm: 'text-base font-bold',
    md: 'text-xl font-bold',
    lg: 'text-2xl font-extrabold',
    xl: 'text-3xl font-extrabold',
  }[size];

  const subSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-[11px]',
    xl: 'text-xs',
  }[size];

  const textColor = variant === 'dark' ? 'text-white' : 'text-[#1F2937]';
  const subColor = variant === 'dark' ? 'text-emerald-300' : 'text-[#6B7280]';

  const content = (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo.png"
        alt="FarmSure Logo"
        className={`${imgSizes} object-cover shadow-subtle border border-[#245C36]/20 shrink-0 group-hover:scale-105 transition-transform duration-200 bg-[#245C36]`}
      />
      {showWordmark && (
        <div className="leading-tight">
          <span className={`${titleSizes} ${textColor} font-heading font-bold block tracking-tight`}>
            Farm<span className="text-[#245C36]">Sure</span>
          </span>
          <span className={`${subSizes} ${subColor} font-medium tracking-wide uppercase block`}>
            Agricultural SaaS
          </span>
        </div>
      )}
    </div>
  );

  if (isLink) {
    return (
      <Link to={href} className="inline-flex items-center focus:outline-hidden group">
        {content}
      </Link>
    );
  }

  return content;
};
