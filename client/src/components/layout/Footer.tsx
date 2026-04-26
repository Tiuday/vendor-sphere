import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight, Share2, Globe, Briefcase } from 'lucide-react';

const FOOTER_LINKS = {
  Platform: [
    { label: 'Browse Vendors', to: '/vendors' },
    { label: 'Browse Products', to: '/products' },
    { label: 'Price Comparison', to: '/compare' },
    { label: 'Flash Deals', to: '/deals' },
  ],
  Vendors: [
    { label: 'List Your Business', to: '/register/vendor' },
    { label: 'Vendor Dashboard', to: '/dashboard/vendor' },
    { label: 'Pricing Plans', to: '/pricing' },
    { label: 'Success Stories', to: '/stories' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Blog', to: '/blog' },
    { label: 'Press', to: '/press' },
  ],
  Support: [
    { label: 'Help Center', to: '/help' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1A0A00] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-syne font-800 tracking-tight">
                Vendor<span className="text-[#FF6B00]">Sphere</span>
              </span>
            </Link>
            <p className="text-[#6B5C52] font-outfit text-sm leading-relaxed mb-6">
              India's fastest-growing vendor marketplace. Connect with thousands of verified vendors across every category.
            </p>
            <div className="flex flex-col gap-2 text-sm text-[#6B5C52] font-outfit mb-6">
              <span className="flex items-center gap-2"><Mail size={14} className="text-[#FF6B00]" /> hello@vendorsphere.in</span>
              <span className="flex items-center gap-2"><Phone size={14} className="text-[#FF6B00]" /> +91 98765 43210</span>
              <span className="flex items-center gap-2"><MapPin size={14} className="text-[#FF6B00]" /> Bengaluru, Karnataka, India</span>
            </div>
            {/* Social links */}
            <div className="flex gap-3">
              {[
                { Icon: Share2, href: '#' },
                { Icon: Globe, href: '#' },
                { Icon: Briefcase, href: '#' },
              ].map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  whileHover={{ y: -3, backgroundColor: '#FF6B00' }}
                  transition={{ type: 'spring', stiffness: 340, damping: 22 }}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#6B5C52] hover:text-white transition-colors"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-syne font-700 text-white text-sm mb-4">{section}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm font-outfit text-[#6B5C52] hover:text-[#FF6B00] transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-outfit text-[#6B5C52]">
          <span>© {new Date().getFullYear()} VendorSphere. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with <span className="text-[#FF6B00]">♥</span> for India's vendors
          </span>
        </div>
      </div>
    </footer>
  );
}
