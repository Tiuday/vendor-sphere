import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type BadgeVariant = 'orange' | 'success' | 'warning' | 'error' | 'gray' | 'dark';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  pulse?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  orange: 'bg-[#FFF4EC] text-[#FF6B00] border border-[rgba(255,107,0,0.25)]',
  success: 'bg-green-50 text-green-600 border border-green-200',
  warning: 'bg-yellow-50 text-yellow-600 border border-yellow-200',
  error: 'bg-red-50 text-red-500 border border-red-200',
  gray: 'bg-[#F5EDE6] text-[#6B5C52] border border-[rgba(255,107,0,0.1)]',
  dark: 'bg-[#1A0A00] text-white',
};

export default function Badge({ children, variant = 'orange', pulse = false, className = '' }: BadgeProps) {
  return (
    <motion.span
      whileHover={pulse ? undefined : { scale: 1.05 }}
      animate={pulse ? {
        boxShadow: [
          '0 0 0 0 rgba(255,107,0,0.35)',
          '0 0 0 6px rgba(255,107,0,0)',
        ],
      } : undefined}
      transition={pulse ? { duration: 1.5, repeat: Infinity } : undefined}
      className={`
        inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-outfit font-medium
        ${variantStyles[variant]} ${className}
      `}
    >
      {children}
    </motion.span>
  );
}
