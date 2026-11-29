import React from 'react';

export const PrivacyPolicyPage = () => {
  return (
    <div className="container-xl" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="glass-card" style={{ padding: '40px', background: '#0F172A', maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '20px' }}>Privacy Policy</h1>
        <p style={{ color: '#94A3B8', marginBottom: '16px' }}>Effective Date: January 1, 2026</p>

        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '20px', color: '#00C4EE' }}>1. Data Collection</h3>
        <p style={{ color: '#94A3B8', lineHeight: 1.6, marginTop: '8px' }}>
          EAM CMMS LLC collects industrial plant telemetry (vibration harmonics, oil cleanliness ISO counts, work order logs) and user authentication credentials (work email, name, company) required for software operation and cloud sync with MongoDB Atlas.
        </p>

        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '20px', color: '#00C4EE' }}>2. Data Security & Storage</h3>
        <p style={{ color: '#94A3B8', lineHeight: 1.6, marginTop: '8px' }}>
          All database records are protected by 256-bit SSL encryption both in transit and at rest. We do not sell or monetize customer machinery logs or contact details.
        </p>

        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '20px', color: '#00C4EE' }}>3. Contact & Rights</h3>
        <p style={{ color: '#94A3B8', lineHeight: 1.6, marginTop: '8px' }}>
          For inquiries or data deletion requests, contact privacy@eamcmms.com or support@eamcmms.com.
        </p>
      </div>
    </div>
  );
};
