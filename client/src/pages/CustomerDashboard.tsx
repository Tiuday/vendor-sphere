import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Scale, Star, User, ChevronRight, Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { staggerContainer, springCard, fadeInUp } from '../animations/variants';
import Badge from '../components/ui/Badge';
import { useAuthStore } from '../store/useAuthStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { MOCK_VENDORS, MOCK_PRODUCTS } from '../utils/mockData';

const TABS = ['Orders', 'Wishlist', 'Compare', 'Profile'] as const;
type Tab = typeof TABS[number];

const MOCK_ORDERS = [
  { id: 'ORD001', vendor: 'TechMart Solutions', product: 'Wireless Pro Earbuds', amount: 2499, status: 'DELIVERED', date: 'Apr 20', steps: [true, true, true, true] },
  { id: 'ORD002', vendor: 'SpiceCraft Kitchen', product: 'Kashmiri Saffron (5g)', amount: 899, status: 'SHIPPED', date: 'Apr 23', steps: [true, true, true, false] },
  { id: 'ORD003', vendor: 'GlowUp Beauty', product: 'Vitamin C Glow Serum', amount: 799, status: 'PROCESSING', date: 'Apr 25', steps: [true, true, false, false] },
];

const ORDER_STEPS = ['Ordered', 'Processing', 'Shipped', 'Delivered'];

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('Orders');
  const { user } = useAuthStore();
  const { vendorIds, productIds } = useWishlistStore();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header */}
      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="mb-8">
        <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#FFF4EC] border-2 border-[rgba(255,107,0,0.2)] flex items-center justify-center text-2xl">
            {user?.name?.[0] || '👤'}
          </div>
          <div>
            <h1 className="font-syne font-800 text-2xl text-[#1A0A00]">
              Hey, {user?.name?.split(' ')[0] || 'there'}! 👋
            </h1>
            <p className="text-[#6B5C52] font-outfit text-sm">{user?.email}</p>
          </div>
        </motion.div>

        {/* Quick stats */}
        <motion.div variants={staggerContainer} className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: ShoppingBag, label: 'Orders', value: MOCK_ORDERS.length },
            { icon: Heart, label: 'Saved', value: vendorIds.length + productIds.length },
            { icon: Scale, label: 'Comparing', value: 0 },
          ].map(({ icon: Icon, label, value }) => (
            <motion.div key={label} variants={springCard}
              className="bg-white rounded-2xl p-4 border border-[rgba(255,107,0,0.1)] shadow-card text-center">
              <Icon size={18} className="text-[#FF6B00] mx-auto mb-1.5" />
              <div className="font-syne font-800 text-lg text-[#1A0A00]">{value}</div>
              <div className="text-xs font-outfit text-[#6B5C52]">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#F5EDE6] p-1 rounded-2xl mb-8 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="relative flex-1 px-4 py-2 text-sm font-outfit font-medium rounded-xl whitespace-nowrap"
            style={{ color: activeTab === tab ? '#FF6B00' : '#6B5C52' }}
          >
            {activeTab === tab && (
              <motion.span layoutId="customer-tab" className="absolute inset-0 bg-white rounded-xl shadow-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Orders' && (
        <div className="flex flex-col gap-4">
          {MOCK_ORDERS.map((order) => (
            <motion.div
              key={order.id}
              variants={springCard}
              initial="initial"
              animate="animate"
              className="bg-white rounded-2xl p-5 border border-[rgba(255,107,0,0.1)] shadow-card"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-outfit font-600 text-[#FF6B00]">{order.id}</span>
                    <Badge variant={order.status === 'DELIVERED' ? 'success' : order.status === 'SHIPPED' ? 'gray' : 'warning'}>
                      {order.status}
                    </Badge>
                  </div>
                  <p className="font-syne font-700 text-[#1A0A00]">{order.product}</p>
                  <p className="text-xs font-outfit text-[#6B5C52]">{order.vendor} · {order.date}</p>
                </div>
                <span className="font-syne font-800 text-[#FF6B00]">₹{order.amount.toLocaleString('en-IN')}</span>
              </div>

              {/* Timeline */}
              <div className="flex items-center gap-0">
                {ORDER_STEPS.map((step, i) => (
                  <div key={step} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center">
                      <motion.div
                        initial={{ scale: 0.5 }}
                        animate={{ scale: order.steps[i] ? 1 : 0.85 }}
                        transition={{ delay: i * 0.1, type: 'spring', stiffness: 340 }}
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          order.steps[i] ? 'bg-[#FF6B00]' : 'bg-[#F5EDE6]'
                        }`}
                      >
                        {order.steps[i]
                          ? <CheckCircle size={12} className="text-white" />
                          : <Clock size={12} className="text-[#6B5C52]" />
                        }
                      </motion.div>
                      <span className="text-[9px] font-outfit text-[#6B5C52] mt-1 text-center whitespace-nowrap">{step}</span>
                    </div>
                    {i < ORDER_STEPS.length - 1 && (
                      <div className={`flex-1 h-0.5 mx-1 -mt-4 ${order.steps[i] && order.steps[i+1] ? 'bg-[#FF6B00]' : 'bg-[#F5EDE6]'}`} />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'Wishlist' && (
        <div>
          {vendorIds.length + productIds.length === 0 ? (
            <div className="text-center py-16">
              <Heart size={40} className="text-[#F5EDE6] mx-auto mb-3" />
              <p className="font-syne font-700 text-[#1A0A00] mb-2">No saved items</p>
              <p className="text-sm font-outfit text-[#6B5C52]">Heart vendors and products to save them here</p>
            </div>
          ) : (
            <div className="space-y-6">
              {vendorIds.length > 0 && (
                <div>
                  <h3 className="font-syne font-700 text-[#1A0A00] mb-3">Saved Vendors ({vendorIds.length})</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {MOCK_VENDORS.filter((v) => vendorIds.includes(v.id)).map((v) => (
                      <Link key={v.id} to={`/vendor/${v.slug}`} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-[rgba(255,107,0,0.1)] hover:border-[#FF6B00] transition-colors shadow-card">
                        <div className="w-10 h-10 rounded-xl bg-[#FFF4EC] flex items-center justify-center text-xl">🏪</div>
                        <div className="flex-1 min-w-0">
                          <p className="font-syne font-700 text-[#1A0A00] text-sm">{v.name}</p>
                          <p className="text-xs font-outfit text-[#6B5C52]">{v.category}</p>
                        </div>
                        <ChevronRight size={14} className="text-[#6B5C52]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {productIds.length > 0 && (
                <div>
                  <h3 className="font-syne font-700 text-[#1A0A00] mb-3">Saved Products ({productIds.length})</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {MOCK_PRODUCTS.filter((p) => productIds.includes(p.id)).map((p) => (
                      <Link key={p.id} to={`/product/${p.id}`} className="flex flex-col bg-white rounded-xl p-4 border border-[rgba(255,107,0,0.1)] hover:border-[#FF6B00] transition-colors shadow-card">
                        <span className="text-3xl mb-2">{p.emoji}</span>
                        <p className="font-syne font-700 text-[#1A0A00] text-sm mb-1 line-clamp-2">{p.name}</p>
                        <p className="text-sm font-syne font-800 text-[#FF6B00]">₹{p.price.toLocaleString('en-IN')}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === 'Compare' && (
        <div className="text-center py-16">
          <Scale size={40} className="text-[#F5EDE6] mx-auto mb-3" />
          <p className="font-syne font-700 text-[#1A0A00] mb-2">Price Comparison</p>
          <p className="text-sm font-outfit text-[#6B5C52] mb-6">Add products to compare and find the best deal</p>
          <Link to="/compare">
            <button className="px-6 py-3 bg-[#FF6B00] text-white rounded-xl font-outfit font-medium text-sm hover:bg-[#FF8C38] transition-colors">
              Go to Compare Tool
            </button>
          </Link>
        </div>
      )}

      {activeTab === 'Profile' && (
        <div className="bg-white rounded-2xl p-6 border border-[rgba(255,107,0,0.1)] shadow-card max-w-md">
          <h3 className="font-syne font-700 text-[#1A0A00] mb-5 flex items-center gap-2"><User size={16} /> Profile</h3>
          <div className="flex flex-col gap-4">
            {[
              { label: 'Full Name', value: user?.name || '' },
              { label: 'Email', value: user?.email || '' },
            ].map(({ label, value }) => (
              <div key={label}>
                <label className="text-xs font-outfit font-600 text-[#6B5C52] uppercase tracking-wider mb-1.5 block">{label}</label>
                <input
                  defaultValue={value}
                  className="w-full px-4 py-2.5 rounded-xl border border-[rgba(255,107,0,0.15)] text-sm font-outfit text-[#1A0A00] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.1)] transition"
                />
              </div>
            ))}
            <button className="w-full py-2.5 bg-[#FF6B00] text-white rounded-xl font-outfit font-medium text-sm hover:bg-[#FF8C38] transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
