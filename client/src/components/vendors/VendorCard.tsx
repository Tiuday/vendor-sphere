import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Package, CheckCircle, MessageCircle, Heart, Clock } from 'lucide-react';
import type { Vendor } from '../../types';
import { springCard } from '../../animations/variants';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { VENDOR_EMOJIS } from '../../utils/mockData';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useChatStore } from '../../store/useChatStore';

interface VendorCardProps {
  vendor: Vendor;
}

export default function VendorCard({ vendor }: VendorCardProps) {
  const { toggleVendor, isVendorSaved } = useWishlistStore();
  const { openChat } = useChatStore();
  const saved = isVendorSaved(vendor.id);
  const emoji = VENDOR_EMOJIS[vendor.category] || '🏪';

  return (
    <motion.div
      variants={springCard}
      whileHover={{ y: -8, boxShadow: '0 16px 48px rgba(255,107,0,0.18)', borderColor: 'rgba(255,107,0,0.35)' }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="bg-white rounded-2xl overflow-hidden border border-[rgba(255,107,0,0.1)] shadow-card cursor-pointer group relative"
    >
      {/* Cover / header */}
      <div
        className="h-32 flex items-center justify-center relative"
        style={{ background: `linear-gradient(135deg, #FFF4EC 0%, #FFE8D0 100%)` }}
      >
        <span className="text-5xl select-none">{emoji}</span>

        {/* Online badge */}
        {vendor.isOnline && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white rounded-full px-2.5 py-1 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-online" />
            <span className="text-[10px] font-outfit font-600 text-green-600">Online</span>
          </div>
        )}

        {/* Wishlist */}
        <motion.button
          whileTap={{ scale: [1, 1.5, 0.9, 1.1, 1] }}
          transition={{ duration: 0.4 }}
          onClick={(e) => { e.preventDefault(); toggleVendor(vendor.id); }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white"
          aria-label={saved ? 'Remove from wishlist' : 'Save vendor'}
        >
          <Heart size={14} fill={saved ? '#FF6B00' : 'none'} stroke={saved ? '#FF6B00' : '#6B5C52'} />
        </motion.button>

        {/* Verified badge */}
        {vendor.isVerified && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="success">
              <CheckCircle size={10} /> Verified
            </Badge>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-syne font-700 text-[#1A0A00] text-base leading-tight line-clamp-1">
            {vendor.name}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star size={12} fill="#F59E0B" stroke="#F59E0B" />
            <span className="text-xs font-outfit font-600 text-[#1A0A00]">{vendor.rating}</span>
          </div>
        </div>

        <Badge variant="gray" className="mb-3">{emoji} {vendor.category}</Badge>

        {vendor.description && (
          <p className="text-xs font-outfit text-[#6B5C52] leading-relaxed mb-3 line-clamp-2">
            {vendor.description}
          </p>
        )}

        <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4 text-xs font-outfit text-[#6B5C52]">
          {vendor.productCount !== undefined && (
            <span className="flex items-center gap-1"><Package size={11} className="text-[#FF6B00]" /> {vendor.productCount} products</span>
          )}
          <span className="flex items-center gap-1">✅ {vendor.totalOrders.toLocaleString()} orders</span>
          {vendor.responseTime && (
            <span className="flex items-center gap-1"><Clock size={11} className="text-[#FF6B00]" /> {vendor.responseTime}</span>
          )}
          {vendor.city && <span>📍 {vendor.city}</span>}
        </div>

        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            icon={<MessageCircle size={13} />}
            onClick={(e) => { e.preventDefault(); openChat(vendor); }}
          >
            Contact
          </Button>
          <Link to={`/vendor/${vendor.slug}`} className="flex-1">
            <Button size="sm" fullWidth>View Store</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
