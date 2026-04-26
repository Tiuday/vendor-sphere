import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import VendorCard from '../components/vendors/VendorCard';
import { VendorCardSkeleton } from '../components/ui/Skeleton';
import { MOCK_VENDORS } from '../utils/mockData';
import { CATEGORIES } from '../types';
import { staggerContainer, fadeInUp } from '../animations/variants';
import { pageTransition } from '../animations/variants';

const SORT_OPTIONS = [
  { label: 'Top Rated', value: 'rating' },
  { label: 'Most Orders', value: 'orders' },
  { label: 'Newest', value: 'newest' },
  { label: 'Most Products', value: 'products' },
];

export default function VendorsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('rating');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const vendors = useMemo(() => {
    let list = [...MOCK_VENDORS];
    if (search) list = list.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()) || v.category.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') list = list.filter((v) => v.category === category);
    if (verifiedOnly) list = list.filter((v) => v.isVerified);
    list.sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'orders') return b.totalOrders - a.totalOrders;
      if (sort === 'products') return (b.productCount || 0) - (a.productCount || 0);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    return list;
  }, [search, category, sort, verifiedOnly]);

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <motion.div variants={fadeInUp} initial="initial" animate="animate" className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-syne font-800 text-[#1A0A00] mb-2">
            Vendor Directory
          </h1>
          <p className="text-[#6B5C52] font-outfit">
            {vendors.length} vendors found
          </p>
        </motion.div>

        {/* Search + Sort bar */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B5C52]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search vendors..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[rgba(255,107,0,0.15)] bg-white text-sm font-outfit text-[#1A0A00] placeholder-[#6B5C52]/50 focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.15)] transition"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5C52] hover:text-[#FF6B00]">
                <X size={14} />
              </button>
            )}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-[rgba(255,107,0,0.15)] bg-white text-sm font-outfit text-[#1A0A00] focus:outline-none focus:border-[#FF6B00] cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[rgba(255,107,0,0.15)] bg-white text-sm font-outfit text-[#6B5C52] hover:text-[#FF6B00] hover:border-[#FF6B00] transition-colors lg:hidden"
          >
            <SlidersHorizontal size={15} /> Filters
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters */}
          <aside className={`w-56 flex-shrink-0 ${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="bg-white rounded-2xl p-5 border border-[rgba(255,107,0,0.1)] sticky top-24">
              <h3 className="font-syne font-700 text-[#1A0A00] text-sm mb-4">Filters</h3>

              {/* Category */}
              <div className="mb-5">
                <p className="text-xs font-outfit font-600 text-[#6B5C52] uppercase tracking-wider mb-2">Category</p>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.label}
                    onClick={() => setCategory(cat.label)}
                    className={`w-full text-left text-sm font-outfit px-2 py-1.5 rounded-lg transition-colors mb-0.5 ${
                      category === cat.label ? 'bg-[#FFF4EC] text-[#FF6B00]' : 'text-[#6B5C52] hover:bg-[#FFF4EC] hover:text-[#FF6B00]'
                    }`}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                ))}
              </div>

              {/* Verified toggle */}
              <div>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <div
                    onClick={() => setVerifiedOnly(!verifiedOnly)}
                    className={`w-9 h-5 rounded-full transition-colors relative ${verifiedOnly ? 'bg-[#FF6B00]' : 'bg-[#F5EDE6]'}`}
                  >
                    <motion.span
                      animate={{ x: verifiedOnly ? 16 : 2 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm"
                    />
                  </div>
                  <span className="text-sm font-outfit text-[#1A0A00]">Verified Only</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {vendors.length === 0 ? (
              <div className="text-center py-20">
                <span className="text-5xl mb-4 block">🔍</span>
                <h3 className="font-syne font-700 text-[#1A0A00] mb-2">No vendors found</h3>
                <p className="text-sm font-outfit text-[#6B5C52]">Try adjusting your filters</p>
              </div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {vendors.map((vendor) => (
                  <VendorCard key={vendor.id} vendor={vendor} />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
