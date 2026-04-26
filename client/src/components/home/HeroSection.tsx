import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import FloatingOrbs from './FloatingOrbs';
import SearchBar from './SearchBar';
import { fadeInUp, staggerContainer } from '../../animations/variants';

export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] flex flex-col items-center justify-center overflow-hidden bg-[#FFF9F5]"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,107,0,0.12) 0%, transparent 70%), #FFF9F5' }}
    >
      <FloatingOrbs />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-20 text-center">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="flex flex-col items-center"
        >
          {/* Floating badge */}
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 bg-white border border-[rgba(255,107,0,0.2)] rounded-full px-4 py-2 mb-8 shadow-sm"
          >
            <motion.span
              animate={{ boxShadow: ['0 0 0 0 rgba(255,107,0,0.5)', '0 0 0 6px rgba(255,107,0,0)'] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-[#FF6B00]"
            />
            <span className="text-xs font-outfit font-600 text-[#6B5C52]">
              India's fastest-growing vendor marketplace
            </span>
            <Sparkles size={12} className="text-[#FF6B00]" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-6xl lg:text-7xl font-syne font-800 text-[#1A0A00] leading-[1.05] tracking-tight mb-6"
          >
            Where Every Vendor
            <br />
            <span className="relative inline-block">
              <span className="text-[#FF6B00]">Shines Bright</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-2 left-0 right-0 h-1 bg-[#FF6B00] rounded-full origin-left"
              />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl font-outfit font-300 text-[#6B5C52] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Discover, compare, and connect with thousands of verified vendors across India.
            From electronics to handcrafted goods — find everything in one place.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 mb-12">
            <Link to="/register/vendor">
              <Button size="lg" icon={<Sparkles size={16} />}>
                List Your Business
              </Button>
            </Link>
            <Link to="/vendors">
              <Button size="lg" variant="ghost" iconRight={<ArrowRight size={16} />}>
                Explore Vendors
              </Button>
            </Link>
          </motion.div>

          {/* Search */}
          <motion.div variants={fadeInUp} className="w-full max-w-2xl">
            <SearchBar />
          </motion.div>

          {/* Trust line */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-6 mt-10 text-xs font-outfit text-[#6B5C52]"
          >
            {['12,840+ Active Vendors', '4.8★ Average Rating', 'Verified Business Profiles', 'Secure Payments'].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#FF6B00]" />{item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FFF9F5] to-transparent pointer-events-none" />
    </section>
  );
}
