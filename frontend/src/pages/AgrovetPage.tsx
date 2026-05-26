import React from 'react';
import { motion } from 'framer-motion';
import { AgrovetLocator } from '@/components/features/AgrovetLocator';

export const AgrovetPage: React.FC = () => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
    <AgrovetLocator />
  </motion.div>
);
