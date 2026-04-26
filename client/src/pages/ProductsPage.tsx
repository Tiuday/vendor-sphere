import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/products/ProductCard';
import { MOCK_PRODUCTS } from '../utils/mockData';
import { CATEGORIES } from '../types';
import { staggerContainer, fadeInUp, pageTransition } from '../animations/variants';
import CategoryPills from '../components/home/CategoryPills';

const SORT_OPTIONS = [
  { label: 'Trending', value: 'trending' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Newest', value: 'newest' },
  { label: 'Top Rated', value: 'rating' },
];

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('trending');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000]);

  const products = useMemo(() => {
    let list = [...MOCK_PRODUCTS];
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') list = list.filter((p) => p.category === category);
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    list.sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price;
      if (sort === 'price_desc') return b.price - a.price;
      if (sort === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return 0;
    });
    return list;
  }, [search, category, sort, priceRange]);

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div variants={fadeInUp} initial="initial" animate="animate" className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-syne font-800 text-[#1A0A00] mb-2">Products</h1>
          <p className="text-[#6B5C52] font-outfit text-sm">{products.length} products found</p>
        </motion.div>

        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B5C52]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[rgba(255,107,0,0.15)] bg-white text-sm font-outfit focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.15)] transition"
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
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Category pills */}
        <div className="mb-8">
          <CategoryPills active={category} onChange={setCategory} />
        </div>

        {/* Price range */}
        <div className="bg-white rounded-2xl p-4 mb-8 border border-[rgba(255,107,0,0.1)] inline-flex items-center gap-4">
          <span className="text-xs font-outfit font-600 text-[#6B5C52] whitespace-nowrap">Price Range</span>
          <input
            type="range"
            min={0}
            max={20000}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, Number(e.target.value)])}
            className="w-32 sm:w-48"
          />
          <span className="text-xs font-outfit font-600 text-[#FF6B00] whitespace-nowrap">
            ₹0 — ₹{priceRange[1].toLocaleString('en-IN')}
          </span>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">📦</span>
            <h3 className="font-syne font-700 text-[#1A0A00] mb-2">No products found</h3>
            <p className="text-sm font-outfit text-[#6B5C52]">Try adjusting your search or filters</p>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} hot={i < 3} />
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
