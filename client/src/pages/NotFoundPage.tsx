import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4"
    >
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="text-8xl mb-6"
      >
        🔍
      </motion.div>
      <h1 className="text-5xl font-syne font-800 text-[#1A0A00] mb-3">404</h1>
      <h2 className="text-xl font-syne font-700 text-[#1A0A00] mb-3">Page not found</h2>
      <p className="text-[#6B5C52] font-outfit mb-8 max-w-sm">
        The page you're looking for has gone missing. Let's get you back on track.
      </p>
      <Link
        to="/"
        className="flex items-center gap-2 px-6 py-3 bg-[#FF6B00] text-white rounded-xl font-outfit font-medium hover:bg-[#FF8C38] transition-colors"
      >
        <ArrowLeft size={16} /> Back to Home
      </Link>
    </motion.div>
  );
}
