import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { LayoutDashboard, Package, ShoppingBag, MessageCircle, Settings, BarChart2, ChevronRight, TrendingUp, Users, Eye, DollarSign, Plus, Edit2, Trash2, Menu, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { staggerContainer, springCard, fadeInUp } from '../animations/variants';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { MOCK_PRODUCTS } from '../utils/mockData';
import { useAuthStore } from '../store/useAuthStore';

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Overview', key: 'overview' },
  { icon: Package, label: 'My Products', key: 'products' },
  { icon: ShoppingBag, label: 'Orders', key: 'orders' },
  { icon: MessageCircle, label: 'Messages', key: 'messages' },
  { icon: BarChart2, label: 'Analytics', key: 'analytics' },
  { icon: Settings, label: 'Settings', key: 'settings' },
];

const REVENUE_DATA = [
  { month: 'Nov', revenue: 18000, orders: 42 },
  { month: 'Dec', revenue: 27000, orders: 68 },
  { month: 'Jan', revenue: 22000, orders: 51 },
  { month: 'Feb', revenue: 31000, orders: 74 },
  { month: 'Mar', revenue: 28000, orders: 65 },
  { month: 'Apr', revenue: 39000, orders: 93 },
];

const MOCK_ORDERS = [
  { id: 'ORD001', customer: 'Rahul K.', product: 'Wireless Pro Earbuds', amount: 2499, status: 'DELIVERED' },
  { id: 'ORD002', customer: 'Priya M.', product: 'Mechanical Gaming Keyboard', amount: 3299, status: 'PROCESSING' },
  { id: 'ORD003', customer: 'Ananya S.', product: 'Wireless Pro Earbuds', amount: 2499, status: 'PENDING' },
  { id: 'ORD004', customer: 'Vijay P.', product: 'Smart LED Bulb Pack', amount: 999, status: 'SHIPPED' },
];

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'warning',
  PROCESSING: 'orange',
  SHIPPED: 'gray',
  DELIVERED: 'success',
  CANCELLED: 'error',
};

export default function VendorDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuthStore();
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true });

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex">
      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 h-screen z-30 w-60 bg-white border-r border-[rgba(255,107,0,0.1)] flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-5 border-b border-[rgba(255,107,0,0.1)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFF4EC] flex items-center justify-center text-xl">🏪</div>
            <div>
              <p className="font-syne font-700 text-[#1A0A00] text-sm">{user?.name || 'Vendor Name'}</p>
              <p className="text-xs font-outfit text-[#6B5C52]">Vendor Account</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 overflow-y-auto">
          {SIDEBAR_ITEMS.map(({ icon: Icon, label, key }) => (
            <motion.button
              key={key}
              onClick={() => { setActiveTab(key); setSidebarOpen(false); }}
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 text-sm font-outfit font-medium transition-colors ${
                activeTab === key
                  ? 'bg-[#FFF4EC] text-[#FF6B00] border-l-2 border-[#FF6B00]'
                  : 'text-[#6B5C52] hover:bg-[#FFF4EC] hover:text-[#FF6B00]'
              }`}
            >
              <Icon size={16} />
              {label}
              {activeTab === key && <ChevronRight size={14} className="ml-auto" />}
            </motion.button>
          ))}
        </nav>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/20 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-[rgba(255,107,0,0.1)] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg hover:bg-[#FFF4EC]" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} className="text-[#6B5C52]" />
            </button>
            <h1 className="font-syne font-800 text-[#1A0A00] text-lg capitalize">{activeTab}</h1>
          </div>
          {activeTab === 'products' && (
            <Button size="sm" icon={<Plus size={14} />}>Add Product</Button>
          )}
        </div>

        <div className="p-6 max-w-5xl mx-auto">
          {activeTab === 'overview' && <OverviewTab statsRef={statsRef} statsInView={statsInView} />}
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'orders' && <OrdersTab orders={MOCK_ORDERS} />}
          {activeTab === 'analytics' && <AnalyticsTab data={REVENUE_DATA} />}
          {activeTab === 'messages' && <MessagesTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, change, color }: {
  icon: string; label: string; value: string; change: string; color: string;
}) {
  return (
    <motion.div
      variants={springCard}
      whileHover={{ y: -4, boxShadow: '0 8px 28px rgba(255,107,0,0.14)' }}
      className="bg-white rounded-2xl p-5 border border-[rgba(255,107,0,0.1)] shadow-card"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-[#FFF4EC] flex items-center justify-center text-xl">{icon}</div>
        <span className={`text-xs font-outfit font-600 px-2 py-0.5 rounded-full ${
          change.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'
        }`}>{change}</span>
      </div>
      <p className="text-2xl font-syne font-800 text-[#1A0A00] mb-1">{value}</p>
      <p className="text-xs font-outfit text-[#6B5C52]">{label}</p>
    </motion.div>
  );
}

function OverviewTab({ statsRef, statsInView }: { statsRef: React.RefObject<HTMLDivElement | null>; statsInView: boolean }) {
  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate">
      <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statsInView && [
          { icon: '💰', label: 'Revenue (Apr)', value: '₹39,000', change: '+23%' },
          { icon: '📦', label: 'Orders', value: '93', change: '+14%' },
          { icon: '👁️', label: 'Store Views', value: '4,210', change: '+8%' },
          { icon: '💬', label: 'Messages', value: '28', change: '+5%' },
        ].map((s) => <StatCard key={s.label} {...s} color="orange" />)}
      </div>

      <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-5 border border-[rgba(255,107,0,0.1)] shadow-card mb-4">
        <h3 className="font-syne font-700 text-[#1A0A00] mb-4">Revenue Overview</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={[
            { month: 'Nov', revenue: 18000 }, { month: 'Dec', revenue: 27000 },
            { month: 'Jan', revenue: 22000 }, { month: 'Feb', revenue: 31000 },
            { month: 'Mar', revenue: 28000 }, { month: 'Apr', revenue: 39000 },
          ]}>
            <XAxis dataKey="month" tick={{ fontFamily: 'Outfit', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontFamily: 'Outfit', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ fontFamily: 'Outfit', fontSize: 12, borderRadius: 12, border: '1px solid rgba(255,107,0,0.15)' }} />
            <Line type="monotone" dataKey="revenue" stroke="#FF6B00" strokeWidth={2.5} dot={{ fill: '#FF6B00', r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}

function ProductsTab() {
  const products = MOCK_PRODUCTS.filter((p) => p.vendorId === '1');
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[rgba(255,107,0,0.1)]">
            {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
              <th key={h} className="text-left py-3 px-4 text-xs font-outfit font-600 text-[#6B5C52] uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b border-[rgba(255,107,0,0.06)] hover:bg-[#FFF4EC]/50 transition-colors">
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.emoji}</span>
                  <div>
                    <p className="font-outfit font-medium text-[#1A0A00] text-sm">{p.name}</p>
                    <p className="text-xs text-[#6B5C52]">{p.tags.slice(0, 2).join(', ')}</p>
                  </div>
                </div>
              </td>
              <td className="py-3 px-4 text-sm font-outfit text-[#6B5C52]">{p.category}</td>
              <td className="py-3 px-4 text-sm font-syne font-700 text-[#FF6B00]">₹{p.price.toLocaleString('en-IN')}</td>
              <td className="py-3 px-4 text-sm font-outfit text-[#1A0A00]">{p.stock}</td>
              <td className="py-3 px-4"><Badge variant={p.isActive ? 'success' : 'gray'}>{p.isActive ? 'Active' : 'Inactive'}</Badge></td>
              <td className="py-3 px-4">
                <div className="flex gap-2">
                  <button className="p-1.5 rounded-lg hover:bg-[#FFF4EC] text-[#6B5C52] hover:text-[#FF6B00] transition-colors"><Edit2 size={13} /></button>
                  <button className="p-1.5 rounded-lg hover:bg-red-50 text-[#6B5C52] hover:text-red-500 transition-colors"><Trash2 size={13} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OrdersTab({ orders }: { orders: typeof MOCK_ORDERS }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-[rgba(255,107,0,0.1)]">
            {['Order ID', 'Customer', 'Product', 'Amount', 'Status'].map((h) => (
              <th key={h} className="text-left py-3 px-4 text-xs font-outfit font-600 text-[#6B5C52] uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b border-[rgba(255,107,0,0.06)] hover:bg-[#FFF4EC]/50 transition-colors">
              <td className="py-3 px-4 text-sm font-outfit font-600 text-[#FF6B00]">{o.id}</td>
              <td className="py-3 px-4 text-sm font-outfit text-[#1A0A00]">{o.customer}</td>
              <td className="py-3 px-4 text-sm font-outfit text-[#6B5C52]">{o.product}</td>
              <td className="py-3 px-4 text-sm font-syne font-700 text-[#1A0A00]">₹{o.amount.toLocaleString('en-IN')}</td>
              <td className="py-3 px-4">
                <Badge variant={STATUS_COLORS[o.status] as 'orange' | 'success' | 'warning' | 'error' | 'gray' | 'dark'}>{o.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AnalyticsTab({ data }: { data: typeof REVENUE_DATA }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="bg-white rounded-2xl p-5 border border-[rgba(255,107,0,0.1)] shadow-card">
        <h3 className="font-syne font-700 text-[#1A0A00] mb-4">Monthly Revenue</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <XAxis dataKey="month" tick={{ fontFamily: 'Outfit', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontFamily: 'Outfit', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${v/1000}k`} />
            <Tooltip contentStyle={{ fontFamily: 'Outfit', borderRadius: 12, fontSize: 12 }} />
            <Bar dataKey="revenue" fill="#FF6B00" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-2xl p-5 border border-[rgba(255,107,0,0.1)] shadow-card">
        <h3 className="font-syne font-700 text-[#1A0A00] mb-4">Orders Per Month</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <XAxis dataKey="month" tick={{ fontFamily: 'Outfit', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontFamily: 'Outfit', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontFamily: 'Outfit', borderRadius: 12, fontSize: 12 }} />
            <Line type="monotone" dataKey="orders" stroke="#FF6B00" strokeWidth={2.5} dot={{ fill: '#FF6B00', r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function MessagesTab() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-[rgba(255,107,0,0.1)] shadow-card text-center">
      <MessageCircle size={40} className="text-[#F5EDE6] mx-auto mb-3" />
      <p className="font-syne font-700 text-[#1A0A00] mb-2">Messages</p>
      <p className="text-sm font-outfit text-[#6B5C52]">Open the chat widget to see your conversations.</p>
    </div>
  );
}

function SettingsTab() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[rgba(255,107,0,0.1)] shadow-card max-w-lg">
      <h3 className="font-syne font-700 text-[#1A0A00] mb-5">Store Settings</h3>
      <div className="flex flex-col gap-4">
        {['Business Name', 'Category', 'Phone', 'Address', 'GST Number'].map((field) => (
          <div key={field}>
            <label className="text-xs font-outfit font-600 text-[#6B5C52] uppercase tracking-wider mb-1.5 block">{field}</label>
            <input
              placeholder={`Enter ${field.toLowerCase()}`}
              className="w-full px-4 py-2.5 rounded-xl border border-[rgba(255,107,0,0.15)] text-sm font-outfit text-[#1A0A00] focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.1)] transition"
            />
          </div>
        ))}
        <Button>Save Changes</Button>
      </div>
    </div>
  );
}
