import React, { useState, useEffect } from 'react';
import { ToastProvider } from './context/ToastContext';
import { ToastNotification } from './components/ToastNotification';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Modals
import { AuthModal } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';
import { DemoModal } from './components/DemoModal';

// Pages
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ServicesPage } from './pages/ServicesPage';
import { PaidServicesPage } from './pages/PaidServicesPage';
import { PricingPage } from './pages/PricingPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { PartnersPage } from './pages/PartnersPage';
import { OurMissionPage } from './pages/OurMissionPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  // Modals state
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const [checkoutModal, setCheckoutModal] = useState({ open: false, plan: null });
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('eamcmms_user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('eamcmms_user');
    localStorage.removeItem('eamcmms_token');
    setUser(null);
    setCurrentPage('home');
  };

  const handleOpenAuth = (mode = 'login') => {
    setAuthModal({ open: true, mode });
  };

  const handleOpenCheckout = (plan = null) => {
    if (!user) {
      setAuthModal({ open: true, mode: 'register' });
      return;
    }
    setCheckoutModal({ open: true, plan });
  };

  const handleOpenDemo = () => {
    setDemoModalOpen(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            setCurrentPage={setCurrentPage}
            onOpenAuth={handleOpenAuth}
            onOpenCheckout={handleOpenCheckout}
            onOpenDemo={handleOpenDemo}
          />
        );
      case 'solutions':
        return <SolutionsPage setCurrentPage={setCurrentPage} onOpenDemo={handleOpenDemo} />;
      case 'services':
        return (
          <ServicesPage
            setCurrentPage={setCurrentPage}
            user={user}
            onOpenAuth={handleOpenAuth}
            onOpenCheckout={handleOpenCheckout}
          />
        );
      case 'paidservices':
        return (
          <PaidServicesPage
            setCurrentPage={setCurrentPage}
            user={user}
            onOpenCheckout={handleOpenCheckout}
            onOpenAuth={handleOpenAuth}
          />
        );
      case 'pricing':
        return <PricingPage onOpenCheckout={handleOpenCheckout} />;
      case 'resources':
        return <ResourcesPage />;
      case 'partners':
        return <PartnersPage onOpenDemo={handleOpenDemo} />;
      case 'ourmission':
        return <OurMissionPage />;
      case 'admin':
        return <AdminPage />;
      case 'contact':
        return <ContactPage />;
      case 'blog':
        return <BlogPage />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} onOpenAuth={handleOpenAuth} onOpenCheckout={handleOpenCheckout} onOpenDemo={handleOpenDemo} />;
    }
  };

  return (
    <ToastProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#0B0F19' }}>
        <ToastNotification />

        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          user={user}
          onOpenAuth={handleOpenAuth}
          onOpenCheckout={handleOpenCheckout}
          onOpenDemo={handleOpenDemo}
          onLogout={handleLogout}
        />

        <main style={{ flex: 1 }}>{renderPage()}</main>

        <Footer setCurrentPage={setCurrentPage} />

        {/* Modals */}
        <AuthModal
          isOpen={authModal.open}
          onClose={() => setAuthModal({ open: false, mode: 'login' })}
          initialMode={authModal.mode}
          onAuthSuccess={(u) => setUser(u)}
        />

        <CheckoutModal
          isOpen={checkoutModal.open}
          onClose={() => setCheckoutModal({ open: false, plan: null })}
          selectedPlan={checkoutModal.plan}
          user={user}
          onPaymentSuccess={(u) => setUser(u)}
        />

        <DemoModal isOpen={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
      </div>
    </ToastProvider>
  );
}
