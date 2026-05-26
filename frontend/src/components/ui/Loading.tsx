import React from 'react';
import { motion } from 'framer-motion';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg' | 'full';
  text?: string;
}

export const Loading: React.FC<LoadingProps> = ({ size = 'md', text }) => {
  if (size === 'full') {
    return (
      <div className="fixed inset-0 bg-[var(--color-mist)] flex flex-col items-center justify-center z-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-3 border-[var(--color-border)] border-t-[var(--color-leaf)] rounded-full"
          style={{ borderWidth: 3 }}
        />
        <p className="mt-4 text-[var(--color-text-secondary)] font-medium text-sm">{text || 'Loading...'}</p>
      </div>
    );
  }

  const sizeMap = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-10 h-10' };

  return (
    <div className="flex items-center gap-2">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className={`${sizeMap[size]} border-2 border-[var(--color-border)] border-t-[var(--color-leaf)] rounded-full`}
      />
      {text && <span className="text-sm text-[var(--color-text-muted)]">{text}</span>}
    </div>
  );
};

export const PageLoader: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-[var(--color-mist)]">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-4"
    >
      <div className="w-16 h-16 relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 border-3 border-[var(--color-border)] border-t-[var(--color-leaf)] rounded-full"
          style={{ borderWidth: 3 }}
        />
        <div className="absolute inset-2 rounded-full gradient-leaf opacity-20" />
      </div>
      <div className="text-center">
        <p className="font-semibold text-[var(--color-earth)] font-poppins">AgroShield360</p>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">Climate-smart farming intelligence</p>
      </div>
    </motion.div>
  </div>
);
