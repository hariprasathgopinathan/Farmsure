import React from 'react';
import { ShieldCheck, ShieldAlert, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

export type VerificationState = 'Verified' | 'Pending Verification' | 'Under Review' | 'Rejected' | 'Resubmission Required';

interface VerificationBadgeProps {
  status: VerificationState | boolean | string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  status,
  size = 'md',
  showLabel = true,
  className = '',
}) => {
  // Normalize boolean
  let normalizedStatus: VerificationState = 'Pending Verification';
  if (typeof status === 'boolean') {
    normalizedStatus = status ? 'Verified' : 'Pending Verification';
  } else if (typeof status === 'string') {
    if (status.toLowerCase().includes('verified') && !status.toLowerCase().includes('pending')) {
      normalizedStatus = 'Verified';
    } else if (status.toLowerCase().includes('review')) {
      normalizedStatus = 'Under Review';
    } else if (status.toLowerCase().includes('reject')) {
      normalizedStatus = 'Rejected';
    } else if (status.toLowerCase().includes('resubmi')) {
      normalizedStatus = 'Resubmission Required';
    } else {
      normalizedStatus = 'Pending Verification';
    }
  }

  const config = {
    Verified: {
      bg: 'bg-emerald-50',
      text: 'text-[#245C36]',
      border: 'border-emerald-200',
      icon: <ShieldCheck className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
      label: 'Verified Land',
    },
    'Pending Verification': {
      bg: 'bg-amber-50',
      text: 'text-amber-800',
      border: 'border-amber-200',
      icon: <Clock className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
      label: 'Pending Verification',
    },
    'Under Review': {
      bg: 'bg-blue-50',
      text: 'text-blue-800',
      border: 'border-blue-200',
      icon: <Clock className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
      label: 'Under Review',
    },
    Rejected: {
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
      icon: <ShieldAlert className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
      label: 'Rejected',
    },
    'Resubmission Required': {
      bg: 'bg-orange-50',
      text: 'text-orange-800',
      border: 'border-orange-200',
      icon: <AlertTriangle className={size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />,
      label: 'Resubmission Required',
    },
  }[normalizedStatus];

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1.5 gap-2',
  }[size];

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${config.bg} ${config.text} ${config.border} ${sizeClasses} ${className}`}
    >
      {config.icon}
      {showLabel && <span>{config.label}</span>}
    </span>
  );
};

