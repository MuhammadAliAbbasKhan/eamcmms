import React from 'react';

export const TermsPage = () => {
  return (
    <div className="container-xl" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="glass-card" style={{ padding: '40px', background: '#0F172A', maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '20px' }}>Terms of Service</h1>
        <p style={{ color: '#94A3B8', marginBottom: '16px' }}>Effective Date: January 1, 2026</p>

        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '20px', color: '#00C4EE' }}>1. Subscription Terms</h3>
        <p style={{ color: '#94A3B8', lineHeight: 1.6, marginTop: '8px' }}>
          EAM CMMS® provides software subscriptions on a monthly basis. Single monthly payment protection ensures subscribers are not double-billed within active 30-day periods.
        </p>

        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '20px', color: '#00C4EE' }}>2. Acceptable Use</h3>
        <p style={{ color: '#94A3B8', lineHeight: 1.6, marginTop: '8px' }}>
          Users agree to provide accurate information during user registration and field service dispatch requests.
        </p>
      </div>
    </div>
  );
};
