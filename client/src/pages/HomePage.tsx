import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Star, Headphones, TrendingUp, Globe2, Timer } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import StatsCounter from '../components/home/StatsCounter';
import CategoryPills from '../components/home/CategoryPills';
import VendorCard from '../components/vendors/VendorCard';
import ProductCard from '../components/products/ProductCard';
import { MOCK_VENDORS, MOCK_PRODUCTS } from '../utils/mockData';
import { staggerContainer, fadeInUp, springCard } from '../animations/variants';
import Button from '../components/ui/Button';

const FEATURES = [
  { icon: Shield, title: 'Verified Vendors', desc: 'Every vendor is GST-verified and reviewed before listing.' },
  { icon: TrendingUp, title: 'Best Price Guarantee', desc: 'Compare prices across vendors and get the best deal.' },
  { icon: Zap, title: 'Instant Connection', desc: 'Chat directly with vendors — avg response in under 2 hours.' },
  { icon: Star, title: 'Genuine Reviews', desc: 'Only customers who ordered can leave reviews.' },
  { icon: Globe2, title: 'Pan-India Delivery', desc: 'Vendors ship across India — track every order in real time.' },
  { icon: Headphones, title: '24/7 Support', desc: 'Our team is always available to help vendors and buyers.' },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const vendorRef = useRef<HTMLElement>(null);
  const productRef = useRef<HTMLElement>(null);
  const featureRef = useRef<HTMLElement>(null);
  const vendorInView = useInView(vendorRef, { once: true, margin: '-80px' });
  const productInView = useInView(productRef, { once: true, margin: '-80px' });
  const featureInView = useInView(featureRef, { once: true, margin: '-80px' });

  const filteredVendors = activeCategory === 'All'
    ? MOCK_VENDORS
    : MOCK_VENDORS.filter((v) => v.category === activeCategory);

  const filteredProducts = activeCategory === 'All'
    ? MOCK_PRODUCTS
    : MOCK_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <main>
      <HeroSection />
      <StatsCounter />

      {/* Category + Vendors */}
      <section ref={vendorRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate={vendorInView ? 'animate' : 'initial'}
        >
          <motion.div variants={fadeInUp} className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-3xl font-syne font-800 text-[#1A0A00] mb-1">Featured Vendors</h2>
              <p className="text-[#6B5C52] font-outfit text-sm">Handpicked businesses you can trust</p>
            </div>
            <Link to="/vendors">
              <Button variant="ghost" size="sm" iconRight={<ArrowRight size={14} />}>View All</Button>
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp} className="mb-8">
            <CategoryPills active={activeCategory} onChange={setActiveCategory} />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredVendors.slice(0, 6).map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Top Products */}
      <section
        ref={productRef}
        className="py-16"
        style={{ background: 'linear-gradient(180deg, #FFF9F5 0%, #FFF4EC 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={productInView ? 'animate' : 'initial'}
          >
            <motion.div variants={fadeInUp} className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-syne font-800 text-[#1A0A00] mb-1">
                  🔥 Trending Products
                </h2>
                <p className="text-[#6B5C52] font-outfit text-sm">
                  Fastest-selling items this week
                </p>
              </div>
              <Link to="/products">
                <Button variant="ghost" size="sm" iconRight={<ArrowRight size={14} />}>View All</Button>
              </Link>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {filteredProducts.slice(0, 8).map((product, i) => (
                <ProductCard key={product.id} product={product} hot={i < 3} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Flash Deal Banner */}
      <FlashDealBanner />

      {/* Features */}
      <section ref={featureRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate={featureInView ? 'animate' : 'initial'}
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-syne font-800 text-[#1A0A00] mb-3">
              Why VendorSphere?
            </h2>
            <p className="text-[#6B5C52] font-outfit max-w-xl mx-auto">
              Built for India's vendors and buyers — transparent, fast, and trustworthy.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={springCard}
                whileHover={{
                  y: -6,
                  boxShadow: '0 12px 36px rgba(255,107,0,0.14)',
                }}
                className="bg-white rounded-2xl p-6 border border-[rgba(255,107,0,0.08)] shadow-card group cursor-default"
              >
                <motion.div
                  whileHover={{ backgroundColor: '#FF6B00', rotate: -5, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 22 }}
                  className="w-12 h-12 rounded-2xl bg-[#FFF4EC] flex items-center justify-center mb-4 group-hover:[&_svg]:text-white"
                >
                  <Icon size={22} className="text-[#FF6B00] transition-colors" />
                </motion.div>
                <h3 className="font-syne font-700 text-[#1A0A00] text-base mb-2">{title}</h3>
                <p className="text-sm font-outfit text-[#6B5C52] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#FF6B00] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          >
            <h2 className="text-3xl sm:text-4xl font-syne font-800 text-white mb-4">
              Ready to grow your business?
            </h2>
            <p className="text-white/80 font-outfit mb-8 text-lg">
              Join 12,840+ vendors already selling on VendorSphere.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register/vendor">
                <Button
                  size="lg"
                  className="bg-white text-[#FF6B00] hover:bg-[#FFF4EC] shadow-none"
                >
                  List Your Business — Free
                </Button>
              </Link>
              <Link to="/vendors">
                <Button
                  size="lg"
                  variant="ghost"
                  className="border-white/40 text-white hover:bg-white/10"
                  iconRight={<ArrowRight size={16} />}
                >
                  Browse Vendors
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function FlashDealBanner() {
  const [timeLeft] = useState({ h: 1, m: 42, s: 8 });

  return (
    <div className="bg-[#1A0A00] py-8">
      <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ boxShadow: ['0 0 0 0 rgba(255,107,0,0.5)', '0 0 0 12px rgba(255,107,0,0)'] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="w-12 h-12 rounded-2xl bg-[#FF6B00] flex items-center justify-center"
          >
            <Timer size={22} className="text-white" />
          </motion.div>
          <div>
            <p className="text-[10px] font-outfit font-600 tracking-widest uppercase text-[#6B5C52]">Flash Deal</p>
            <h3 className="font-syne font-800 text-white text-lg">40% Off on Electronics</h3>
            <p className="text-xs font-outfit text-[#6B5C52]">VoltVibe Electronics · Limited stock</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {[
            { v: timeLeft.h, label: 'HR' },
            { v: timeLeft.m, label: 'MIN' },
            { v: timeLeft.s, label: 'SEC' },
          ].map(({ v, label }, i) => (
            <div key={label} className="flex items-center gap-3">
              <div className="text-center">
                <div className="bg-[#FF6B00] text-white font-syne font-800 text-xl w-12 h-12 rounded-xl flex items-center justify-center">
                  {String(v).padStart(2, '0')}
                </div>
                <span className="text-[9px] font-outfit text-[#6B5C52] tracking-widest mt-1 block">{label}</span>
              </div>
              {i < 2 && <span className="text-[#FF6B00] font-bold text-xl pb-4">:</span>}
            </div>
          ))}
          <Link to="/vendor/voltvibe">
            <Button size="sm" className="ml-2">Shop Now</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
