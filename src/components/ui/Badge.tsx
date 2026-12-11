import React from 'react';
import { getStatusColor } from '../../utils/formatters';

interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'status' | 'primary' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger';
  statusText?: string;
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'status',
  statusText,
  size = 'md',
  className = '',
  icon,
}) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs';

  if (variant === 'status' && statusText) {
    const { bg, text, border } = getStatusColor(statusText);
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${bg} ${text} ${border} ${sizeClasses} ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
        {icon}
        {children || statusText}
      </span>
    );
  }

  let styleClasses = 'bg-stone-100 text-stone-700 border-stone-200';
  if (variant === 'primary') {
    styleClasses = 'bg-primary-50 text-primary-700 border-primary-200';
  } else if (variant === 'success') {
    styleClasses = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  } else if (variant === 'warning') {
    styleClasses = 'bg-amber-50 text-amber-700 border-amber-200';
  } else if (variant === 'danger') {
    styleClasses = 'bg-rose-50 text-rose-700 border-rose-200';
  } else if (variant === 'outline') {
    styleClasses = 'bg-transparent text-secondary border-bordercolor';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${styleClasses} ${sizeClasses} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
};
