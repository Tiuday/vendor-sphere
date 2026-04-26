import { motion } from 'framer-motion';
import { ExternalLink, Play, Star, Zap } from 'lucide-react';
import { staggerContainer, fadeInUp } from '../../animations/variants';

const AD_SLOTS = [
  {
    type: 'Sponsored',
    label: 'Featured Vendor',
    filled: true,
    content: {
      emoji: '⚡',
      title: 'TechMart Solutions',
      description: 'Premium electronics at unbeatable prices. 500+ products.',
      cta: 'Shop Now',
      tag: 'Verified Partner',
    },
  },
  { type: 'Banner Ad', size: '300 × 250', filled: false },
  { type: 'Targeted Ad', size: '320 × 100', filled: false },
  { type: 'Video Ad', size: 'In-feed Video', filled: false },
];

export default function AdsBanner() {
  return (
    <section className="bg-[#1A0A00] border-t-[3px] border-[#FF6B00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <span className="text-[10px] font-outfit font-600 tracking-[0.15em] uppercase text-[#6B5C52]">
            Advertisement
          </span>
          <a
            href="mailto:ads@vendorsphere.in"
            className="text-xs font-outfit text-[#FF6B00] hover:underline flex items-center gap-1"
          >
            Advertise with us <ExternalLink size={11} />
          </a>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {AD_SLOTS.map((slot, i) => (
            <motion.div key={i} variants={fadeInUp}>
              {slot.filled && slot.content ? (
                <FilledAdSlot slot={slot} />
              ) : (
                <EmptyAdSlot slot={slot} />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FilledAdSlot({ slot }: { slot: typeof AD_SLOTS[0] }) {
  const c = slot.content!;
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 8px 32px rgba(255,107,0,0.3)' }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#CC5500] p-5 cursor-pointer h-full min-h-[160px] flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-outfit font-600 tracking-[0.12em] uppercase text-white/70">{slot.content?.tag}</span>
          <span className="flex items-center gap-1 text-[10px] text-white/80 font-outfit"><Star size={9} fill="white" /> Sponsored</span>
        </div>
        <div className="text-3xl mb-2">{c.emoji}</div>
        <h4 className="font-syne font-700 text-white text-base mb-1">{c.title}</h4>
        <p className="text-white/80 text-xs font-outfit leading-relaxed">{c.description}</p>
      </div>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="mt-4 bg-white text-[#FF6B00] text-xs font-outfit font-600 px-4 py-2 rounded-xl w-full flex items-center justify-center gap-1.5"
      >
        <Zap size={12} fill="#FF6B00" /> {c.cta}
      </motion.button>
    </motion.div>
  );
}

function EmptyAdSlot({ slot }: { slot: typeof AD_SLOTS[0] }) {
  return (
    <motion.a
      href="mailto:ads@vendorsphere.in"
      whileHover={{ borderColor: '#FF6B00', boxShadow: '0 0 0 1px rgba(255,107,0,0.3)' }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border-2 border-dashed border-white/10 p-5 flex flex-col items-center justify-center text-center cursor-pointer min-h-[160px] group transition-all"
    >
      {slot.type === 'Video Ad' ? (
        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center mb-3 group-hover:border-[#FF6B00] transition-colors">
          <Play size={16} className="text-[#6B5C52] group-hover:text-[#FF6B00] transition-colors" />
        </div>
      ) : (
        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center mb-3 group-hover:border-[#FF6B00] transition-colors">
          <ExternalLink size={16} className="text-[#6B5C52] group-hover:text-[#FF6B00] transition-colors" />
        </div>
      )}
      <span className="text-xs font-outfit font-600 text-[#6B5C52] group-hover:text-[#FF6B00] transition-colors mb-1">{slot.type}</span>
      {slot.size && <span className="text-[10px] font-outfit text-white/20">{slot.size}</span>}
      <span className="text-[10px] font-outfit text-white/30 mt-2">Click to advertise</span>
    </motion.a>
  );
}
