import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scale, Heart, ShoppingCart, Star, Flame } from 'lucide-react';
import type { Product } from '../../types';
import { springCard } from '../../animations/variants';
import Badge from '../ui/Badge';
import { useCompareStore } from '../../store/useCompareStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { MOCK_VENDORS } from '../../utils/mockData';

interface ProductCardProps {
  product: Product;
  hot?: boolean;
}

export default function ProductCard({ product, hot = false }: ProductCardProps) {
  const [cartBounce, setCartBounce] = useState(false);
  const { addItem } = useCompareStore();
  const { toggleProduct, isProductSaved } = useWishlistStore();
  const saved = isProductSaved(product.id);
  const vendor = MOCK_VENDORS.find((v) => v.id === product.vendorId);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      name: product.name,
      emoji: product.emoji || '📦',
      vendorId: product.vendorId,
      vendorName: vendor?.name || '',
      price: product.price,
      oldPrice: product.oldPrice,
      rating: vendor?.rating || 4,
      warranty: '1 year',
      freeShipping: product.price > 999,
      codAvailable: true,
      responseTime: vendor?.responseTime || '~3h',
      inStock: product.stock > 0,
      category: product.category,
    });
  };

  const handleCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 600);
  };

  return (
    <motion.div
      variants={springCard}
      whileHover={{ y: -6, boxShadow: '0 12px 36px rgba(255,107,0,0.15)', borderColor: 'rgba(255,107,0,0.25)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="bg-white rounded-2xl overflow-hidden border border-[rgba(255,107,0,0.08)] shadow-card group"
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image area */}
        <div className="relative h-44 bg-gradient-to-br from-[#FFF4EC] to-[#FFE8D0] flex items-center justify-center overflow-hidden">
          <span className="text-6xl select-none group-hover:scale-110 transition-transform duration-300">
            {product.emoji || '📦'}
          </span>

          {hot && (
            <motion.div
              animate={{ boxShadow: ['0 0 0 0 rgba(255,107,0,0.4)', '0 0 0 8px rgba(255,107,0,0)'] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute top-3 left-3"
            >
              <Badge variant="orange" className="gap-1">
                <Flame size={9} fill="#FF6B00" /> Hot
              </Badge>
            </motion.div>
          )}

          {discount > 0 && (
            <div className="absolute top-3 right-3">
              <Badge variant="error">-{discount}%</Badge>
            </div>
          )}

          {/* Wishlist */}
          <motion.button
            whileTap={{ scale: [1, 1.4, 0.9, 1.1, 1] }}
            transition={{ duration: 0.4 }}
            onClick={(e) => { e.preventDefault(); toggleProduct(product.id); }}
            className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Save product"
          >
            <Heart size={14} fill={saved ? '#FF6B00' : 'none'} stroke={saved ? '#FF6B00' : '#6B5C52'} />
          </motion.button>
        </div>

        {/* Body */}
        <div className="p-4">
          <p className="text-[10px] font-outfit text-[#6B5C52] mb-1 flex items-center gap-1">
            <Star size={9} fill="#F59E0B" stroke="#F59E0B" />
            {vendor?.rating} · {vendor?.name}
          </p>
          <h3 className="font-syne font-700 text-[#1A0A00] text-sm leading-tight mb-2 line-clamp-2">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-syne font-800 text-[#FF6B00]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.oldPrice && (
              <span className="text-xs font-outfit text-[#6B5C52] line-through">
                ₹{product.oldPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <motion.button
              onClick={handleCompare}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-outfit font-600 text-[#FF6B00] border border-[rgba(255,107,0,0.25)] hover:bg-[#FFF4EC] transition-colors"
            >
              <Scale size={10} /> Compare
            </motion.button>
            <motion.button
              onClick={handleCart}
              animate={cartBounce ? {
                scale: [1, 1.3, 0.85, 1.1, 1],
                rotate: [0, -10, 10, -5, 0],
              } : {}}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-[#FF6B00] text-white rounded-lg text-xs font-outfit font-600 hover:bg-[#FF8C38] transition-colors"
            >
              <ShoppingCart size={12} /> Add to Cart
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
