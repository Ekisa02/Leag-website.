import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { ToastContainer } from '@/components/ui/Toast';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProtectedRoute, PublicOnlyRoute } from '@/components/layout/ProtectedRoute';
import { PageLoader } from '@/components/ui/Loading';

const LandingPage = lazy(() => import('@/pages/LandingPage').then(m => ({ default: m.LandingPage })));
const AuthPage = lazy(() => import('@/pages/AuthPage').then(m => ({ default: m.AuthPage })));
const DashboardOverview = lazy(() => import('@/pages/DashboardOverview').then(m => ({ default: m.DashboardOverview })));
const DetectPage = lazy(() => import('@/pages/DetectPage').then(m => ({ default: m.DetectPage })));
const ScanHistoryPage = lazy(() => import('@/pages/ScanHistoryPage').then(m => ({ default: m.ScanHistoryPage })));
const AnalyticsPage = lazy(() => import('@/pages/AnalyticsPage').then(m => ({ default: m.AnalyticsPage })));
const WeatherPage = lazy(() => import('@/pages/WeatherPage').then(m => ({ default: m.WeatherPage })));
const AgrovetPage = lazy(() => import('@/pages/AgrovetPage').then(m => ({ default: m.AgrovetPage })));

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60 * 1000, retry: 1 } },
});

const AuthListener: React.FC = () => {
  const { setUser } = useAuthStore();
  useEffect(() => {
    const unsub = authService.onAuthStateChanged((firebaseUser) => {
      if (firebaseUser) {
        setUser({ uid: firebaseUser.uid, email: firebaseUser.email, displayName: firebaseUser.displayName, photoURL: firebaseUser.photoURL });
      } else {
        setUser(null);
      }
    });
    return () => unsub();
  }, []);
  return null;
};

const DashPage: React.FC<{ Page: React.ComponentType }> = ({ Page }) => (
  <ProtectedRoute>
    <DashboardLayout>
      <Suspense fallback={<PageLoader />}>
        <Page />
      </Suspense>
    </DashboardLayout>
  </ProtectedRoute>
);

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <AuthListener />
      <ToastContainer />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<PublicOnlyRoute><AuthPage /></PublicOnlyRoute>} />
          <Route path="/dashboard" element={<DashPage Page={DashboardOverview} />} />
          <Route path="/dashboard/detect" element={<DashPage Page={DetectPage} />} />
          <Route path="/dashboard/history" element={<DashPage Page={ScanHistoryPage} />} />
          <Route path="/dashboard/analytics" element={<DashPage Page={AnalyticsPage} />} />
          <Route path="/dashboard/weather" element={<DashPage Page={WeatherPage} />} />
          <Route path="/dashboard/agrovets" element={<DashPage Page={AgrovetPage} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
