import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const AnimatedButton = ({
  children,
  className = '',
  type = 'button',
  disabled,
  onClick
}: {
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}) => {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`btn ${className}`.trim()}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};
