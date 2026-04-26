import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Package, CheckCircle, MessageCircle, Heart, MapPin, Clock, ShieldCheck, Award, ArrowLeft } from 'lucide-react';
import { MOCK_VENDORS, MOCK_PRODUCTS, VENDOR_EMOJIS } from '../utils/mockData';
import ProductCard from '../components/products/ProductCard';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { staggerContainer, fadeInUp, pageTransition } from '../animations/variants';
import { useWishlistStore } from '../store/useWishlistStore';
import { useChatStore } from '../store/useChatStore';

const TABS = ['Products', 'Reviews', 'About', 'Contact'] as const;
type Tab = typeof TABS[number];

const MOCK_REVIEWS = [
  { id: 'r1', user: 'Priya M.', rating: 5, comment: 'Excellent quality products! Delivery was super fast and vendor was very responsive.', date: 'Apr 2025' },
  { id: 'r2', user: 'Rahul K.', rating: 4, comment: 'Good vendor, products matched description. Would buy again.', date: 'Mar 2025' },
  { id: 'r3', user: 'Ananya S.', rating: 5, comment: 'Amazing experience! The packaging was great and product quality exceeded expectations.', date: 'Mar 2025' },
];

export default function VendorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('Products');
  const { toggleVendor, isVendorSaved } = useWishlistStore();
  const { openChat } = useChatStore();

  const vendor = MOCK_VENDORS.find((v) => v.slug === id || v.id === id);

  if (!vendor) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <span className="text-6xl">🔍</span>
        <h2 className="font-syne font-800 text-2xl text-[#1A0A00]">Vendor not found</h2>
        <Link to="/vendors"><Button variant="ghost">← Back to Vendors</Button></Link>
      </div>
    );
  }

  const emoji = VENDOR_EMOJIS[vendor.category] || '🏪';
  const saved = isVendorSaved(vendor.id);
  const vendorProducts = MOCK_PRODUCTS.filter((p) => p.vendorId === vendor.id);
  const starCounts = [5, 4, 3, 2, 1].map((s) => ({ star: s, count: Math.floor(Math.random() * 40 + 5) }));
  const totalReviews = starCounts.reduce((a, b) => a + b.count, 0);

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <Link to="/vendors" className="inline-flex items-center gap-1.5 text-sm font-outfit text-[#6B5C52] hover:text-[#FF6B00] transition-colors">
          <ArrowLeft size={14} /> Back to Vendors
        </Link>
      </div>

      {/* Hero Banner */}
      <div className="relative h-52 sm:h-64 bg-gradient-to-br from-[#FFF4EC] via-[#FFE8D0] to-[#FF6B00]/20 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <span className="text-[20rem] select-none">{emoji}</span>
        </div>

        {/* Floating avatar */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 z-10">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22, delay: 0.2 }}
            className="relative"
          >
            <div className="w-24 h-24 rounded-2xl bg-white border-4 border-white shadow-orange-lg flex items-center justify-center text-5xl">
              {emoji}
            </div>
            {vendor.isOnline && (
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-white animate-online" />
            )}
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pt-16 pb-16">
        {/* Vendor info */}
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="text-center mb-8">
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-2">
            <h1 className="text-2xl sm:text-3xl font-syne font-800 text-[#1A0A00]">{vendor.name}</h1>
            {vendor.isVerified && <CheckCircle size={20} className="text-green-500" fill="rgba(34,197,94,0.15)" />}
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <Badge variant="gray">{emoji} {vendor.category}</Badge>
            {vendor.city && <Badge variant="gray"><MapPin size={10} /> {vendor.city}, {vendor.state}</Badge>}
            {vendor.isVerified && <Badge variant="success"><ShieldCheck size={10} /> GST Verified</Badge>}
          </motion.div>

          {vendor.description && (
            <motion.p variants={fadeInUp} className="text-[#6B5C52] font-outfit text-sm max-w-2xl mx-auto leading-relaxed mb-6">
              {vendor.description}
            </motion.p>
          )}

          {/* Stats bar */}
          <motion.div
            variants={fadeInUp}
            className="inline-flex flex-wrap justify-center gap-6 bg-white rounded-2xl px-6 py-4 shadow-card border border-[rgba(255,107,0,0.1)] mb-6 text-sm"
          >
            <div className="text-center">
              <div className="font-syne font-800 text-[#1A0A00] text-lg">{vendorProducts.length}</div>
              <div className="text-xs font-outfit text-[#6B5C52]">Products</div>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-1 font-syne font-800 text-[#1A0A00] text-lg justify-center">
                <Star size={14} fill="#F59E0B" stroke="#F59E0B" />{vendor.rating}
              </div>
              <div className="text-xs font-outfit text-[#6B5C52]">Rating</div>
            </div>
            <div className="text-center">
              <div className="font-syne font-800 text-[#1A0A00] text-lg">{vendor.totalOrders.toLocaleString()}</div>
              <div className="text-xs font-outfit text-[#6B5C52]">Orders</div>
            </div>
            {vendor.responseTime && (
              <div className="text-center">
                <div className="font-syne font-800 text-[#1A0A00] text-lg flex items-center gap-1 justify-center">
                  <Clock size={13} className="text-[#FF6B00]" />{vendor.responseTime}
                </div>
                <div className="text-xs font-outfit text-[#6B5C52]">Response</div>
              </div>
            )}
          </motion.div>

          {/* Actions */}
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3">
            <Button icon={<MessageCircle size={15} />} onClick={() => openChat(vendor)}>
              Message Vendor
            </Button>
            <motion.button
              whileTap={{ scale: [1, 1.4, 0.9, 1.1, 1] }}
              transition={{ duration: 0.4 }}
              onClick={() => toggleVendor(vendor.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[rgba(255,107,0,0.2)] text-sm font-outfit font-medium text-[#6B5C52] hover:border-[#FF6B00] hover:text-[#FF6B00] transition-colors"
            >
              <Heart size={15} fill={saved ? '#FF6B00' : 'none'} stroke={saved ? '#FF6B00' : 'currentColor'} />
              {saved ? 'Following' : 'Follow'}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 bg-[#F5EDE6] p-1 rounded-2xl mb-8 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="relative flex-1 px-4 py-2 text-sm font-outfit font-medium rounded-xl transition-colors whitespace-nowrap"
              style={{ color: activeTab === tab ? '#FF6B00' : '#6B5C52' }}
            >
              {activeTab === tab && (
                <motion.span
                  layoutId="tab-bg"
                  className="absolute inset-0 bg-white rounded-xl shadow-sm"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === 'Products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {vendorProducts.length === 0 ? (
                <div className="text-center py-16">
                  <Package size={40} className="text-[#F5EDE6] mx-auto mb-3" />
                  <p className="font-outfit text-[#6B5C52]">No products listed yet</p>
                </div>
              ) : (
                <motion.div variants={staggerContainer} initial="initial" animate="animate"
                  className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {vendorProducts.map((p) => <ProductCard key={p.id} product={p} />)}
                </motion.div>
              )}
            </motion.div>
          )}

          {activeTab === 'Reviews' && (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Rating summary */}
                <div className="bg-white rounded-2xl p-6 border border-[rgba(255,107,0,0.1)] shadow-card">
                  <div className="text-center mb-4">
                    <div className="text-5xl font-syne font-800 text-[#1A0A00]">{vendor.rating}</div>
                    <div className="flex items-center justify-center gap-1 my-1">
                      {[1,2,3,4,5].map((s) => (
                        <Star key={s} size={14} fill={s <= Math.round(vendor.rating) ? '#F59E0B' : 'none'} stroke="#F59E0B" />
                      ))}
                    </div>
                    <div className="text-xs font-outfit text-[#6B5C52]">{totalReviews} reviews</div>
                  </div>
                  {starCounts.map(({ star, count }) => (
                    <div key={star} className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-outfit text-[#6B5C52] w-4">{star}</span>
                      <div className="flex-1 h-1.5 bg-[#F5EDE6] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(count / totalReviews) * 100}%` }}
                          transition={{ duration: 0.8, delay: 0.1 * (5 - star) }}
                          className="h-full bg-[#FF6B00] rounded-full"
                        />
                      </div>
                      <span className="text-xs font-outfit text-[#6B5C52] w-6 text-right">{count}</span>
                    </div>
                  ))}
                </div>

                {/* Reviews list */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                  {MOCK_REVIEWS.map((r) => (
                    <div key={r.id} className="bg-white rounded-2xl p-5 border border-[rgba(255,107,0,0.08)] shadow-card">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-[#FFF4EC] flex items-center justify-center text-sm font-syne font-700 text-[#FF6B00]">
                            {r.user[0]}
                          </div>
                          <span className="font-outfit font-medium text-sm text-[#1A0A00]">{r.user}</span>
                        </div>
                        <span className="text-xs font-outfit text-[#6B5C52]">{r.date}</span>
                      </div>
                      <div className="flex gap-0.5 mb-2">
                        {[1,2,3,4,5].map((s) => <Star key={s} size={11} fill={s <= r.rating ? '#F59E0B' : 'none'} stroke="#F59E0B" />)}
                      </div>
                      <p className="text-sm font-outfit text-[#6B5C52] leading-relaxed">{r.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'About' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="bg-white rounded-2xl p-8 border border-[rgba(255,107,0,0.1)] shadow-card"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { label: 'Business Name', value: vendor.name },
                  { label: 'Category', value: vendor.category },
                  { label: 'Location', value: vendor.city ? `${vendor.city}, ${vendor.state}` : '—' },
                  { label: 'GST Number', value: vendor.gstNumber || 'Verified (hidden)' },
                  { label: 'Phone', value: vendor.phone || '+91 ××× ××× ×××' },
                  { label: 'Member Since', value: new Date(vendor.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-xs font-outfit font-600 text-[#6B5C52] uppercase tracking-wider mb-1">{label}</p>
                    <p className="text-sm font-outfit text-[#1A0A00] font-medium">{value}</p>
                  </div>
                ))}
              </div>

              {vendor.description && (
                <div className="mt-6 pt-6 border-t border-[rgba(255,107,0,0.1)]">
                  <p className="text-xs font-outfit font-600 text-[#6B5C52] uppercase tracking-wider mb-2">About</p>
                  <p className="text-sm font-outfit text-[#1A0A00] leading-relaxed">{vendor.description}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mt-6">
                {[vendor.isVerified && { icon: <Award size={13} />, label: 'Verified Business', color: 'success' },
                  vendor.totalOrders > 1000 && { icon: '🏆', label: 'Top Vendor', color: 'orange' },
                  vendor.rating >= 4.5 && { icon: <Star size={13} />, label: 'Top Rated', color: 'warning' },
                ].filter(Boolean).map((badge: any, i) => (
                  <Badge key={i} variant={badge.color}>{badge.icon} {badge.label}</Badge>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="max-w-lg mx-auto"
            >
              <div className="bg-white rounded-2xl p-8 border border-[rgba(255,107,0,0.1)] shadow-card">
                <h3 className="font-syne font-700 text-[#1A0A00] text-lg mb-6">Send a message</h3>
                <div className="flex flex-col gap-4">
                  <input placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-[rgba(255,107,0,0.15)] font-outfit text-sm text-[#1A0A00] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.1)]" />
                  <input placeholder="Your email" className="w-full px-4 py-3 rounded-xl border border-[rgba(255,107,0,0.15)] font-outfit text-sm text-[#1A0A00] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.1)]" />
                  <textarea
                    rows={4}
                    placeholder="Your message..."
                    className="w-full px-4 py-3 rounded-xl border border-[rgba(255,107,0,0.15)] font-outfit text-sm text-[#1A0A00] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.1)] resize-none"
                  />
                  <Button fullWidth onClick={() => openChat(vendor)}>Send via Chat</Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
