import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  onClick?: () => void;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  glass = false,
  onClick,
  padding = 'md',
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -3, boxShadow: 'var(--shadow-float)' } : undefined}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`
        rounded-[var(--radius-lg)] shadow-[var(--shadow-soft)]
        ${glass ? 'glass' : 'bg-[var(--color-card)]'}
        ${paddingMap[padding]}
        ${hover ? 'cursor-pointer' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};
