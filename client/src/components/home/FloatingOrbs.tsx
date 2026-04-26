import { motion } from 'framer-motion';

const ORBS = [
  { size: 400, color: 'rgba(255,107,0,0.18)', top: '-10%', left: '-5%', delay: 0, duration: 14 },
  { size: 300, color: 'rgba(255,140,56,0.14)', top: '20%', right: '-8%', delay: 2, duration: 11 },
  { size: 220, color: 'rgba(255,107,0,0.1)', bottom: '10%', left: '15%', delay: 4, duration: 16 },
];

export default function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          animate={{
            x: [0, 30 * (i % 2 === 0 ? 1 : -1), -20 * (i % 2 === 0 ? 1 : -1), 10, 0],
            y: [0, -20, 30 * (i % 2 === 0 ? 1 : -1), -10, 0],
            scale: [1, 1.06, 0.97, 1.02, 1],
          }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut', delay: orb.delay }}
          style={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            top: orb.top,
            left: orb.left,
            right: (orb as Record<string, unknown>).right as string | undefined,
            bottom: (orb as Record<string, unknown>).bottom as string | undefined,
            filter: 'blur(1px)',
          }}
        />
      ))}
      {/* Animated grid */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
    </div>
  );
}
