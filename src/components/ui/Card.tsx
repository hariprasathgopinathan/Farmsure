import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border border-bordercolor shadow-subtle p-5 ${
        hoverable
          ? 'transition-all duration-150 hover:shadow-card hover:border-gray-300 cursor-pointer'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
