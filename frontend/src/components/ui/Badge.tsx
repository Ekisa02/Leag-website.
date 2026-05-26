import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
}

const variants = {
  success: 'bg-green-100 text-green-700 border border-green-200',
  warning: 'bg-amber-100 text-amber-700 border border-amber-200',
  danger: 'bg-red-100 text-red-700 border border-red-200',
  info: 'bg-blue-100 text-blue-700 border border-blue-200',
  neutral: 'bg-[var(--color-fog)] text-[var(--color-text-secondary)] border border-[var(--color-border)]',
};

const dotColors = {
  success: 'bg-green-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  info: 'bg-blue-500',
  neutral: 'bg-gray-400',
};

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', size = 'sm', dot = false }) => {
  return (
    <span className={`
      inline-flex items-center gap-1.5 font-medium rounded-full
      ${size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'}
      ${variants[variant]}
    `}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
};

export const SeverityBadge: React.FC<{ severity: 'low' | 'medium' | 'high' }> = ({ severity }) => {
  const map = {
    low: { variant: 'success' as const, label: 'Low Risk' },
    medium: { variant: 'warning' as const, label: 'Moderate' },
    high: { variant: 'danger' as const, label: 'High Risk' },
  };
  return <Badge variant={map[severity].variant} dot>{map[severity].label}</Badge>;
};
