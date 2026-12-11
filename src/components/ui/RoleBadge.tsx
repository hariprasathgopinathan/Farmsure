import React from 'react';
import { UserRole } from '../../types';
import { Sprout, Briefcase, Landmark, ShieldCheck } from 'lucide-react';

interface RoleBadgeProps {
  role: UserRole;
  showIcon?: boolean;
  className?: string;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role, showIcon = true, className = '' }) => {
  const configs: Record<UserRole, { label: string; icon: React.ReactNode; bg: string; text: string; border: string }> = {
    farmer: {
      label: 'Farmer',
      icon: <Sprout className="w-3.5 h-3.5 text-primary" />,
      bg: 'bg-primary-50',
      text: 'text-primary-700',
      border: 'border-primary-200',
    },
    buyer: {
      label: 'Agri Buyer',
      icon: <Briefcase className="w-3.5 h-3.5 text-blue-600" />,
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
    },
    landowner: {
      label: 'Landowner',
      icon: <Landmark className="w-3.5 h-3.5 text-amber-700" />,
      bg: 'bg-amber-50',
      text: 'text-amber-800',
      border: 'border-amber-200',
    },
    admin: {
      label: 'Platform Admin',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />,
      bg: 'bg-purple-50',
      text: 'text-purple-700',
      border: 'border-purple-200',
    },
  };

  const config = configs[role] || configs.farmer;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border} ${className}`}
    >
      {showIcon && config.icon}
      <span>{config.label}</span>
    </span>
  );
};
