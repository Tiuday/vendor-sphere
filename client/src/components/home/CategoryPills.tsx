import { motion } from 'framer-motion';
import { CATEGORIES } from '../../types';
import { staggerContainer } from '../../animations/variants';

interface CategoryPillsProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryPills({ active, onChange }: CategoryPillsProps) {
  return (
    <div className="overflow-x-auto scrollbar-hide pb-2">
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="flex gap-2 min-w-max px-1"
      >
        {CATEGORIES.map((cat) => {
          const isActive = active === cat.label;
          return (
            <motion.button
              key={cat.label}
              onClick={() => onChange(cat.label)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={isActive ? { scale: 1.05 } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 340, damping: 22 }}
              className={`
                flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-outfit font-medium
                whitespace-nowrap transition-colors duration-200 select-none
                ${isActive
                  ? 'bg-[#FF6B00] text-white shadow-orange'
                  : 'bg-white text-[#6B5C52] border border-[rgba(255,107,0,0.15)] hover:border-[#FF6B00] hover:text-[#FF6B00]'
                }
              `}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
