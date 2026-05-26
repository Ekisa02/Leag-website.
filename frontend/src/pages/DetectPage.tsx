import React from 'react';
import { motion } from 'framer-motion';
import { DiseaseDetector } from '@/components/features/DiseaseDetector';

export const DetectPage: React.FC = () => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
    <DiseaseDetector />
  </motion.div>
);
