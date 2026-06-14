import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const Home = lazy(() => import('@/pages/Home'));
const MenuPage = lazy(() => import('@/pages/Menu'));
const AdminLogin = lazy(() => import('@/pages/admin/Login'));
const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'));

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('bf-token');
  if (!token) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-charcoal">
      <div className="text-center">
        <div className="w-12 h-12 mx-auto border-2 border-accent border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-warm-white/50 text-sm font-body">Loading...</p>
      </div>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isHomePage = location.pathname === '/';

  return (
    <div className="relative min-h-screen bg-charcoal text-warm-white">
      {!isAdminRoute && <Navbar />}

      <AnimatePresence mode="wait">
        <Suspense fallback={<PageLoader />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center pt-20">
                  <div className="text-center">
                    <h1 className="text-6xl font-heading font-bold text-gradient mb-4">404</h1>
                    <p className="text-warm-white/60 mb-8">Page not found</p>
                    <a
                      href="/"
                      className="inline-flex items-center px-6 py-3 rounded-xl bg-accent text-charcoal font-semibold hover:bg-accent-light transition-colors"
                    >
                      Return Home
                    </a>
                  </div>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </AnimatePresence>

      {!isAdminRoute && <Footer />}

      {/* Floating Reservation FAB */}
      {!isAdminRoute && !isHomePage && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => {
            const el = document.getElementById('reservation');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
            else window.location.href = '/#reservation';
          }}
          className="fixed bottom-8 right-8 z-40 w-16 h-16 rounded-full bg-gradient-to-r from-accent to-accent-light text-charcoal shadow-2xl shadow-accent/40 flex items-center justify-center hover:scale-110 transition-transform duration-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
            <path d="M7 2v20" />
            <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
          </svg>
        </motion.button>
      )}

    </div>
  );
}