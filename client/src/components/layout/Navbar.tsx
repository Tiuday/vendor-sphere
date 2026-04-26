import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Bell, User, ChevronDown, LayoutDashboard, LogOut, Scale } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useCompareStore } from '../../store/useCompareStore';
import Button from '../ui/Button';

const NAV_LINKS = [
  { label: 'Vendors', to: '/vendors' },
  { label: 'Products', to: '/products' },
  { label: 'Compare', to: '/compare' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout, openLogin, openSignup } = useAuthStore();
  const { items: compareItems } = useCompareStore();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(255,107,0,0.1)] border-b border-[rgba(255,107,0,0.1)]'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <span className="text-2xl font-syne font-800 text-[#1A0A00] tracking-tight">
                Vendor<span className="text-[#FF6B00]">Sphere</span>
              </span>
              <motion.span
                animate={{ boxShadow: ['0 0 0 0 rgba(255,107,0,0.5)', '0 0 0 6px rgba(255,107,0,0)'] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -top-0.5 -right-1.5 w-2 h-2 rounded-full bg-[#FF6B00]"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} label={link.label} active={location.pathname.startsWith(link.to)} />
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Compare badge */}
            {compareItems.length > 0 && (
              <Link to="/compare" className="relative">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="p-2 rounded-xl bg-[#FFF4EC] text-[#FF6B00] border border-[rgba(255,107,0,0.2)]"
                >
                  <Scale size={18} />
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF6B00] text-white text-[10px] flex items-center justify-center font-bold">
                    {compareItems.length}
                  </span>
                </motion.div>
              </Link>
            )}

            {user ? (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FFF4EC] transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-[#FF6B00] text-white flex items-center justify-center text-xs font-bold">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-outfit font-medium text-[#1A0A00]">{user.name.split(' ')[0]}</span>
                  <ChevronDown size={14} className={`text-[#6B5C52] transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </motion.button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-card-hover border border-[rgba(255,107,0,0.1)] py-1.5 overflow-hidden"
                    >
                      <Link
                        to={user.role === 'VENDOR' ? '/dashboard/vendor' : '/dashboard/customer'}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-outfit text-[#1A0A00] hover:bg-[#FFF4EC] hover:text-[#FF6B00] transition-colors"
                      >
                        <LayoutDashboard size={15} /> Dashboard
                      </Link>
                      <Link to="/profile" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-outfit text-[#1A0A00] hover:bg-[#FFF4EC] hover:text-[#FF6B00] transition-colors">
                        <User size={15} /> Profile
                      </Link>
                      <Link to="/notifications" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-outfit text-[#1A0A00] hover:bg-[#FFF4EC] hover:text-[#FF6B00] transition-colors">
                        <Bell size={15} /> Notifications
                      </Link>
                      <hr className="my-1 border-[rgba(255,107,0,0.1)]" />
                      <button
                        onClick={logout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-outfit text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut size={15} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={openLogin}>Log in</Button>
                <Button size="sm" onClick={openSignup}>Get Started</Button>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2 rounded-xl text-[#1A0A00] hover:bg-[#FFF4EC]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="md:hidden bg-white border-t border-[rgba(255,107,0,0.1)] overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-3 rounded-xl text-sm font-outfit font-medium transition-colors ${
                    location.pathname.startsWith(link.to)
                      ? 'bg-[#FFF4EC] text-[#FF6B00]'
                      : 'text-[#1A0A00] hover:bg-[#FFF4EC] hover:text-[#FF6B00]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {!user && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-[rgba(255,107,0,0.1)]">
                  <Button variant="ghost" size="sm" fullWidth onClick={openLogin}>Log in</Button>
                  <Button size="sm" fullWidth onClick={openSignup}>Get Started</Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function NavLink({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Link to={to} className="relative px-4 py-2 group">
      <span className={`text-sm font-outfit font-medium transition-colors ${active ? 'text-[#FF6B00]' : 'text-[#1A0A00] group-hover:text-[#FF6B00]'}`}>
        {label}
      </span>
      <motion.span
        layoutId={`nav-underline-${to}`}
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B00] rounded-full origin-left"
        style={{ scaleX: active ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      />
      {!active && (
        <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#FF6B00] rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
      )}
    </Link>
  );
}
