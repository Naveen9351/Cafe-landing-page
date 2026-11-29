import React, { lazy, Suspense, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './components/LandingPage';
import ScrollToTop from './components/common/ScrollToTop';
import SEOManager from './components/common/SEOManager';
import LandingChatbot from './components/LandingChatbot';
import LeadCaptureModal from './components/interactive/LeadCaptureModal';

// Marketing & Feature Subpages
const BookDemoPage = lazy(() => import('./components/BookDemoPage'));
const PricingPage = lazy(() => import('./components/PricingPage'));
const ProductsPage = lazy(() => import('./components/ProductsPage'));
const SolutionsPage = lazy(() => import('./components/SolutionsPage'));

const POSBillingPage = lazy(() => import('./components/FeaturePages').then(m => ({ default: m.POSBillingPage })));
const KitchenOpsPage = lazy(() => import('./components/FeaturePages').then(m => ({ default: m.KitchenOpsPage })));
const InventoryPage = lazy(() => import('./components/FeaturePages').then(m => ({ default: m.InventoryPage })));
const CRMLoyaltyPage = lazy(() => import('./components/FeaturePages').then(m => ({ default: m.CRMLoyaltyPage })));
const AICopilotPage = lazy(() => import('./components/FeaturePages').then(m => ({ default: m.AICopilotPage })));

const AboutPage = lazy(() => import('./components/InfoPages').then(m => ({ default: m.AboutPage })));
const CareersPage = lazy(() => import('./components/InfoPages').then(m => ({ default: m.CareersPage })));
const PressKitPage = lazy(() => import('./components/InfoPages').then(m => ({ default: m.PressKitPage })));
const ContactPage = lazy(() => import('./components/InfoPages').then(m => ({ default: m.ContactPage })));
const PrivacyPolicy = lazy(() => import('./components/legal/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./components/legal/TermsOfService'));

// Main App URL (strictly https://billing.dineviq.com in production)
export const MAIN_APP_URL = (
  typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:3000'
    : (process.env.REACT_APP_MAIN_APP_URL || 'https://billing.dineviq.com')
);

// Seamless redirect to main web application (preserves query params & hashes like ?tenantId=...&t=...)
const ExternalAppRedirect = ({ path, preserveCurrentPath = false }) => {
  React.useEffect(() => {
    const search = typeof window !== 'undefined' ? (window.location.search || '') : '';
    const hash = typeof window !== 'undefined' ? (window.location.hash || '') : '';
    const currentPathname = typeof window !== 'undefined' ? window.location.pathname : '';
    const targetPath = preserveCurrentPath ? currentPathname : (path || currentPathname || '/login');
    window.location.replace(`${MAIN_APP_URL}${targetPath}${search}${hash}`);
  }, [path, preserveCurrentPath]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'sans-serif', color: '#063D32' }}>
      <p>Redirecting to DINEVIQ Portal...</p>
    </div>
  );
};

function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <AuthProvider>
      <Router>
        <SEOManager />
        <ScrollToTop />

        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Routes>
            {/* Main Landing Page */}
            <Route path="/" element={<LandingPage />} />

            {/* Marketing Subpages */}
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/demo" element={<BookDemoPage />} />
            <Route path="/book-demo" element={<BookDemoPage />} />

            {/* Feature Deep-Dive Pages */}
            <Route path="/whatsapp" element={<Navigate to="/" replace />} />
            <Route path="/features/pos-billing" element={<POSBillingPage />} />
            <Route path="/features/kitchen-ops" element={<KitchenOpsPage />} />
            <Route path="/features/inventory" element={<InventoryPage />} />
            <Route path="/features/crm-loyalty" element={<CRMLoyaltyPage />} />
            <Route path="/features/ai-copilot" element={<AICopilotPage />} />

            {/* Company & Legal Info Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/press-kit" element={<PressKitPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/terms" element={<TermsOfService />} />

            {/* Customer Ordering & Table QR Redirects to Main App (Preserves ?tenantId=...&t=...) */}
            <Route path="/menu" element={<ExternalAppRedirect preserveCurrentPath />} />
            <Route path="/menu/*" element={<ExternalAppRedirect preserveCurrentPath />} />
            <Route path="/cart" element={<ExternalAppRedirect preserveCurrentPath />} />
            <Route path="/history" element={<ExternalAppRedirect preserveCurrentPath />} />
            <Route path="/profile" element={<ExternalAppRedirect preserveCurrentPath />} />
            <Route path="/order/*" element={<ExternalAppRedirect preserveCurrentPath />} />
            <Route path="/bill/*" element={<ExternalAppRedirect preserveCurrentPath />} />

            {/* Auth & Portal Redirects to Main App */}
            <Route path="/login" element={<ExternalAppRedirect path="/login" />} />
            <Route path="/register" element={<ExternalAppRedirect path="/register" />} />
            <Route path="/register-business" element={<ExternalAppRedirect path="/register" />} />
            <Route path="/admin/*" element={<ExternalAppRedirect path="/admin/dashboard" />} />
            <Route path="/super-admin/*" element={<ExternalAppRedirect path="/super-admin" />} />

            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>

        {/* Floating Sales Assistant AI & Demo Walkthrough Modal */}
        <LandingChatbot onOpenDemo={() => setIsDemoModalOpen(true)} />
        <LeadCaptureModal
          isOpen={isDemoModalOpen}
          onClose={() => setIsDemoModalOpen(false)}
          title="Schedule a Personalized DINEVIQ Walkthrough"
          subtitle="See how DINEVIQ cuts table turn times and automates your kitchen in under 15 minutes."
        />
      </Router>
    </AuthProvider>
  );
}

export default App;
