import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '../../utils/mockData';
import { staggerContainer, fadeInUp } from '../../animations/variants';

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatItem({ stat, started }: { stat: typeof STATS[0]; started: boolean }) {
  const count = useCountUp(stat.value, 2200, started);

  const formatted = count >= 1_000_000
    ? `${(count / 1_000_000).toFixed(1)}M`
    : count >= 1_000
    ? `${(count / 1_000).toFixed(0)}K`
    : count.toString();

  return (
    <motion.div variants={fadeInUp} className="text-center group">
      <div className="text-3xl mb-2">{stat.icon}</div>
      <div className="text-3xl sm:text-4xl font-syne font-800 text-[#1A0A00] mb-1">
        {formatted}{stat.suffix}
      </div>
      <div className="text-sm font-outfit text-[#6B5C52]">{stat.label}</div>
    </motion.div>
  );
}

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref} className="py-12 bg-white/60 backdrop-blur-sm border-y border-[rgba(255,107,0,0.1)]">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate={inView ? 'animate' : 'initial'}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} started={inView} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
