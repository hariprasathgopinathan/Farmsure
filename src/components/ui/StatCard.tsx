import React from 'react';
import { Card } from './Card';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  onClick?: () => void;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subValue,
  icon,
  trend,
  onClick,
  className = '',
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl p-5 border border-[#E5E7EB] shadow-card hover:shadow-elevation transition-all duration-200 relative overflow-hidden flex flex-col justify-between group ${
        onClick ? 'cursor-pointer hover:border-[#245C36]/30' : ''
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">{label}</p>
          <h3 className="text-2xl font-bold font-heading text-[#1F2937] mt-1.5 tracking-tight group-hover:text-[#245C36] transition-colors">
            {value}
          </h3>
        </div>
        <div className="w-11 h-11 rounded-xl bg-[#F4F8F4] border border-[#CFDFD1]/40 flex items-center justify-center text-[#245C36] shrink-0 group-hover:scale-105 transition-transform">
          {icon}
        </div>
      </div>

      {(subValue || trend) && (
        <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs">
          {subValue && <span className="text-[#6B7280] font-medium">{subValue}</span>}
          {trend && (
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                trend.isPositive ? 'text-emerald-700' : 'text-rose-600'
              }`}
            >
              <span>{trend.isPositive ? '↑' : '↓'}</span>
              <span>{trend.value}</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
