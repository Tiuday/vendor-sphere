import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, Store, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../../types';
import Button from '../ui/Button';

const SUGGESTIONS = [
  { type: 'vendor', label: 'TechMart Solutions', sub: 'Electronics' },
  { type: 'product', label: 'Wireless Pro Earbuds', sub: '₹2,499 — TechMart' },
  { type: 'vendor', label: 'SpiceCraft Kitchen', sub: 'Food & Drinks' },
  { type: 'product', label: 'Vitamin C Glow Serum', sub: '₹799 — GlowUp Beauty' },
  { type: 'vendor', label: 'FashionForward', sub: 'Fashion' },
];

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [category, setCategory] = useState('All');
  const [catOpen, setCatOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const filtered = query.length > 1
    ? SUGGESTIONS.filter((s) => s.label.toLowerCase().includes(query.toLowerCase()))
    : [];

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/products?search=${encodeURIComponent(query)}&category=${category}`);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && focused) handleSearch();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [query, focused, category]);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <motion.div
        animate={focused ? { boxShadow: '0 0 0 4px rgba(255,107,0,0.15)' } : { boxShadow: '0 2px 12px rgba(26,10,0,0.08)' }}
        transition={{ duration: 0.25 }}
        className="flex items-center bg-white rounded-2xl overflow-hidden border border-[rgba(255,107,0,0.15)]"
      >
        {/* Category picker */}
        <div className="relative">
          <button
            onClick={() => setCatOpen(!catOpen)}
            className="flex items-center gap-1.5 px-4 py-3.5 text-sm font-outfit text-[#6B5C52] border-r border-[rgba(255,107,0,0.1)] whitespace-nowrap hover:text-[#FF6B00] transition-colors"
          >
            {category}
            <ChevronDown size={14} className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {catOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-card-hover border border-[rgba(255,107,0,0.1)] py-1.5 z-50 min-w-[160px] max-h-64 overflow-y-auto"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.label}
                    onClick={() => { setCategory(cat.label); setCatOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm font-outfit transition-colors ${
                      category === cat.label ? 'text-[#FF6B00] bg-[#FFF4EC]' : 'text-[#1A0A00] hover:bg-[#FFF4EC] hover:text-[#FF6B00]'
                    }`}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search vendors, products, brands..."
          className="flex-1 px-4 py-3.5 text-sm font-outfit text-[#1A0A00] placeholder-[#6B5C52]/50 outline-none bg-transparent"
          aria-label="Search"
        />

        <div className="pr-2">
          <Button size="sm" onClick={handleSearch} icon={<Search size={15} />}>
            Search
          </Button>
        </div>
      </motion.div>

      {/* Suggestions */}
      <AnimatePresence>
        {focused && filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ type: 'spring', stiffness: 340, damping: 26 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-card-hover border border-[rgba(255,107,0,0.1)] py-2 z-40"
          >
            {filtered.map((item, i) => (
              <button
                key={i}
                onMouseDown={() => {
                  setQuery(item.label);
                  navigate(item.type === 'vendor' ? `/vendors?search=${encodeURIComponent(item.label)}` : `/products?search=${encodeURIComponent(item.label)}`);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#FFF4EC] transition-colors text-left"
              >
                {item.type === 'vendor'
                  ? <Store size={14} className="text-[#FF6B00] flex-shrink-0" />
                  : <Package size={14} className="text-[#6B5C52] flex-shrink-0" />
                }
                <div>
                  <div className="text-sm font-outfit font-medium text-[#1A0A00]">{item.label}</div>
                  <div className="text-xs text-[#6B5C52]">{item.sub}</div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
