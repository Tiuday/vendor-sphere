import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Ticker from './components/layout/Ticker';
import Footer from './components/layout/Footer';
import AdsBanner from './components/layout/AdsBanner';
import ChatWidget from './components/chat/ChatWidget';
import { useAuthStore } from './store/useAuthStore';
import LoginModal from './components/auth/LoginModal';
import SignupModal from './components/auth/SignupModal';
import { VendorCardSkeleton } from './components/ui/Skeleton';

function RegisterVendorRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    useAuthStore.getState().openSignup();
    navigate('/', { replace: true });
  }, [navigate]);
  return null;
}

// Lazy-loaded pages
const HomePage = lazy(() => import('./pages/HomePage'));
const VendorsPage = lazy(() => import('./pages/VendorsPage'));
const VendorProfilePage = lazy(() => import('./pages/VendorProfilePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ComparePage = lazy(() => import('./pages/ComparePage'));
const VendorDashboardPage = lazy(() => import('./pages/VendorDashboardPage'));
const CustomerDashboard = lazy(() => import('./pages/CustomerDashboard'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array(6).fill(null).map((_, i) => <VendorCardSkeleton key={i} />)}
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <>
      {!isDashboard && <Ticker />}
      {!isDashboard && <Navbar />}

      <AnimatePresence mode="wait">
        <Suspense fallback={<PageSkeleton />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/vendors" element={<VendorsPage />} />
            <Route path="/vendor/:id" element={<VendorProfilePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/register/vendor" element={<RegisterVendorRedirect />} />
            <Route path="/dashboard/vendor" element={<VendorDashboardPage />} />
            <Route path="/dashboard/customer" element={<CustomerDashboard />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AnimatePresence>

      {!isDashboard && <AdsBanner />}
      {!isDashboard && <Footer />}

      <ChatWidget />
      <LoginModal />
      <SignupModal />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1A0A00',
            color: '#FFF9F5',
            fontFamily: 'Outfit, sans-serif',
            fontSize: '13px',
            borderRadius: '12px',
            padding: '10px 14px',
            border: '1px solid rgba(255,107,0,0.25)',
          },
          success: {
            iconTheme: { primary: '#FF6B00', secondary: '#FFF4EC' },
          },
        }}
      />
    </BrowserRouter>
  );
}
