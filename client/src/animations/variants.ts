import type { Variants } from 'framer-motion';

export const floatAnimation = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
};

export const springCard: Variants = {
  initial: { opacity: 0, y: 40, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } },
};

export const staggerContainer: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.08 } },
};

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export const orbFloat = {
  animate: {
    x: [0, 30, -20, 10, 0],
    y: [0, -20, 30, -10, 0],
    scale: [1, 1.05, 0.98, 1.02, 1],
    transition: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
  },
};

export const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 0 0 rgba(255,107,0,0.3)',
      '0 0 0 16px rgba(255,107,0,0)',
    ],
    transition: { duration: 1.5, repeat: Infinity },
  },
};

export const slideInFromRight: Variants = {
  initial: { x: '100%', opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  exit: { x: '100%', opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } },
};

export const scaleIn: Variants = {
  initial: { scale: 0.85, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 320, damping: 26 } },
  exit: { scale: 0.85, opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25, ease: 'easeIn' } },
};

export const slideFromLeft: Variants = {
  initial: { x: -40, opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 280, damping: 24 } },
  exit: { x: 40, opacity: 0, transition: { duration: 0.2 } },
};

export const compareSlotIn: Variants = {
  initial: { scale: 0.5, opacity: 0, y: 20 },
  animate: { scale: 1, opacity: 1, y: 0, transition: { type: 'spring', stiffness: 340, damping: 22 } },
  exit: { scale: 0.6, opacity: 0, transition: { duration: 0.2 } },
};

export const heartBurst = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.4, 0.9, 1.15, 1],
    transition: { duration: 0.5, ease: 'easeInOut' },
  },
};

export const stepSlide = (direction: 'in' | 'out', fromRight = true): Variants => ({
  initial: { x: direction === 'in' ? (fromRight ? 60 : -60) : 0, opacity: direction === 'in' ? 0 : 1 },
  animate: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 280, damping: 26 } },
  exit: { x: direction === 'out' ? (fromRight ? -60 : 60) : 0, opacity: 0, transition: { duration: 0.2 } },
});
