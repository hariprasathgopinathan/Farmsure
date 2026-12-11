import React from 'react';

export type GeneralStatus =
  | 'Draft'
  | 'Awaiting Confirmation'
  | 'Confirmed'
  | 'Active'
  | 'Completed'
  | 'Cancelled'
  | 'Disputed'
  | 'Pending'
  | 'Approved'
  | 'Declined'
  | 'Under Discussion'
  | 'Available'
  | 'Arranged';

interface StatusBadgeProps {
  status: GeneralStatus | string;
  size?: 'sm' | 'md';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  className = '',
}) => {
  const getStyle = (s: string) => {
    const lower = s.toLowerCase();
    if (lower.includes('active') || lower.includes('confirmed') || lower.includes('approved') || lower.includes('available')) {
      return 'bg-emerald-50 text-[#245C36] border-emerald-200';
    }
    if (lower.includes('pending') || lower.includes('awaiting') || lower.includes('discussion')) {
      return 'bg-amber-50 text-amber-800 border-amber-200';
    }
    if (lower.includes('completed') || lower.includes('arranged')) {
      return 'bg-blue-50 text-blue-800 border-blue-200';
    }
    if (lower.includes('disputed') || lower.includes('cancelled') || lower.includes('declined') || lower.includes('reject')) {
      return 'bg-rose-50 text-rose-700 border-rose-200';
    }
    return 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center font-medium rounded-md border ${getStyle(status)} ${sizeClass} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80" />
      {status}
    </span>
  );
};

