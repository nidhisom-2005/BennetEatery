import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { staggerChild } from '../motion';

export const GlassCard = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  return (
    <motion.section variants={staggerChild} className={`glass-card ${className}`.trim()}>
      {children}
    </motion.section>
  );
};
