import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Star, Truck, Phone, Package, CheckCircle, Clock, Scale, Plus } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Link } from 'react-router-dom';
import { useCompareStore } from '../store/useCompareStore';
import { compareSlotIn, staggerContainer, fadeInUp, pageTransition } from '../animations/variants';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import type { CompareItem } from '../types';

const CRITERIA = [
  { key: 'price', label: 'Price', icon: '₹', format: (v: CompareItem) => `₹${v.price.toLocaleString('en-IN')}`, better: 'lower' },
  { key: 'rating', label: 'Rating', icon: '⭐', format: (v: CompareItem) => `${v.rating}/5`, better: 'higher' },
  { key: 'warranty', label: 'Warranty', icon: '🛡️', format: (v: CompareItem) => v.warranty, better: 'longer' },
  { key: 'freeShipping', label: 'Free Shipping', icon: '🚚', format: (v: CompareItem) => v.freeShipping ? 'Yes' : 'No', better: 'true' },
  { key: 'codAvailable', label: 'COD Available', icon: '💵', format: (v: CompareItem) => v.codAvailable ? 'Yes' : 'No', better: 'true' },
  { key: 'responseTime', label: 'Response Time', icon: '⚡', format: (v: CompareItem) => v.responseTime, better: 'lower' },
  { key: 'inStock', label: 'In Stock', icon: '📦', format: (v: CompareItem) => v.inStock ? 'Yes' : 'No', better: 'true' },
];

function getWinnerIndex(items: CompareItem[], key: string, better: string): number {
  if (items.length === 0) return -1;
  if (better === 'lower') {
    const vals = items.map((i) => key === 'price' ? i.price : parseInt(i.responseTime));
    const min = Math.min(...vals);
    return vals.indexOf(min);
  }
  if (better === 'higher') {
    const vals = items.map((i) => (i as unknown as Record<string, number>)[key]);
    const max = Math.max(...vals);
    return vals.indexOf(max);
  }
  if (better === 'true') {
    return items.findIndex((i) => (i as unknown as Record<string, boolean>)[key] === true);
  }
  if (better === 'longer') {
    const map: Record<string, number> = { '6 months': 6, '1 year': 12, '2 years': 24, '3 years': 36 };
    const vals = items.map((i) => map[i.warranty] || 0);
    const max = Math.max(...vals);
    return vals.indexOf(max);
  }
  return 0;
}

export default function ComparePage() {
  const { items, removeItem, clearAll, getBestValue } = useCompareStore();
  const bestItem = getBestValue();
  const confettiRef = useRef<HTMLButtonElement>(null);

  const fireConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#FF8C38', '#FFF4EC', '#CC5500', '#FFFFFF'],
    });
  };

  const emptySlots = Array(Math.max(0, 3 - items.length)).fill(null);

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="mb-8">
          <motion.div variants={fadeInUp} className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-syne font-800 text-[#1A0A00] mb-1">
                Price Comparison
              </h1>
              <p className="text-[#6B5C52] font-outfit text-sm">
                Add up to 3 products to compare side-by-side
              </p>
            </div>
            {items.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAll} icon={<X size={14} />}>
                Clear All
              </Button>
            )}
          </motion.div>
        </motion.div>

        {/* Slots row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* Filled slots */}
          <AnimatePresence>
            {items.map((item, i) => (
              <motion.div
                key={item.productId}
                variants={compareSlotIn}
                initial="initial"
                animate="animate"
                exit="exit"
                className={`relative bg-white rounded-2xl p-5 border-2 shadow-card ${
                  bestItem?.productId === item.productId
                    ? 'border-green-400 shadow-[0_0_24px_rgba(34,197,94,0.2)]'
                    : 'border-[rgba(255,107,0,0.15)]'
                }`}
              >
                {bestItem?.productId === item.productId && items.length > 1 && (
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2"
                  >
                    <Badge variant="success" className="shadow-sm">
                      <Trophy size={10} fill="currentColor" /> Best Value
                    </Badge>
                  </motion.div>
                )}

                <button
                  onClick={() => removeItem(item.productId)}
                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#F5EDE6] flex items-center justify-center text-[#6B5C52] hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <X size={12} />
                </button>

                <div className="text-4xl text-center mb-3">{item.emoji}</div>
                <h3 className="font-syne font-700 text-[#1A0A00] text-sm text-center mb-1 line-clamp-2">{item.name}</h3>
                <p className="text-xs font-outfit text-[#6B5C52] text-center mb-3">{item.vendorName}</p>
                <div className="text-center">
                  <span className="text-xl font-syne font-800 text-[#FF6B00]">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  {item.oldPrice && (
                    <span className="text-xs text-[#6B5C52] line-through ml-2">
                      ₹{item.oldPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty slots */}
          {emptySlots.map((_, i) => (
            <Link key={`empty-${i}`} to="/products">
              <motion.div
                whileHover={{ borderColor: '#FF6B00', boxShadow: '0 0 0 1px rgba(255,107,0,0.2)' }}
                className="bg-white rounded-2xl p-5 border-2 border-dashed border-[rgba(255,107,0,0.15)] flex flex-col items-center justify-center min-h-[180px] cursor-pointer transition-all group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, backgroundColor: '#FF6B00' }}
                  transition={{ type: 'spring', stiffness: 340 }}
                  className="w-10 h-10 rounded-xl bg-[#FFF4EC] flex items-center justify-center mb-2 group-hover:[&_svg]:text-white"
                >
                  <Plus size={18} className="text-[#FF6B00] transition-colors" />
                </motion.div>
                <span className="text-xs font-outfit text-[#6B5C52] group-hover:text-[#FF6B00] transition-colors">
                  Add Product
                </span>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Comparison table */}
        {items.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="bg-white rounded-2xl border border-[rgba(255,107,0,0.1)] shadow-card overflow-hidden mb-6"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-[#FFF4EC]">
                  <th className="text-left px-6 py-3 text-xs font-outfit font-600 text-[#6B5C52] uppercase tracking-wider w-1/4">Criteria</th>
                  {items.map((item) => (
                    <th key={item.productId} className="px-6 py-3 text-center text-xs font-outfit font-600 text-[#1A0A00] truncate">
                      {item.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CRITERIA.map(({ key, label, icon, format, better }, rowIdx) => {
                  const winnerIdx = getWinnerIndex(items, key, better);
                  return (
                    <tr key={key} className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-[#FFF9F5]'}>
                      <td className="px-6 py-3.5 text-sm font-outfit text-[#6B5C52]">
                        <span className="mr-2">{icon}</span>{label}
                      </td>
                      {items.map((item, colIdx) => {
                        const isWinner = colIdx === winnerIdx;
                        return (
                          <td
                            key={item.productId}
                            className={`px-6 py-3.5 text-center text-sm font-outfit font-medium transition-colors ${
                              isWinner
                                ? 'text-green-600 bg-green-50'
                                : 'text-[#1A0A00]'
                            }`}
                          >
                            {isWinner && <CheckCircle size={11} className="inline mr-1 text-green-500" />}
                            {format(item)}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </motion.div>
        )}

        {/* Find Best Deal CTA */}
        {items.length > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              ref={confettiRef}
              size="lg"
              icon={<Trophy size={18} />}
              onClick={fireConfetti}
            >
              Find Best Deal
            </Button>
            {bestItem && (
              <Link to={`/product/${bestItem.productId}`}>
                <Button size="lg" variant="ghost">
                  Order {bestItem.name}
                </Button>
              </Link>
            )}
          </div>
        )}

        {/* Empty state */}
        {items.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24"
          >
            <Scale size={64} className="text-[#F5EDE6] mx-auto mb-6" />
            <h2 className="text-2xl font-syne font-800 text-[#1A0A00] mb-3">Nothing to compare yet</h2>
            <p className="text-[#6B5C52] font-outfit mb-8 max-w-sm mx-auto">
              Browse products and tap the Compare button to add items here. Compare up to 3 products side-by-side.
            </p>
            <Link to="/products">
              <Button size="lg">Browse Products</Button>
            </Link>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
