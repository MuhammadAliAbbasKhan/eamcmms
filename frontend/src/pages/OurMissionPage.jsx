import React from 'react';
import { ShieldCheck, Target, Award, Users, Globe } from 'lucide-react';

export const OurMissionPage = () => {
  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 50px auto' }}>
        <div className="badge-pill badge-cyan" style={{ marginBottom: '12px' }}>
          OUR MISSION & VISION
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '16px' }}>
          Zero Unplanned Downtime for Every Industrial Asset
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6 }}>
          We empower maintenance professionals, lubrication technicians, and plant managers with software that simplifies daily work, eliminates grease errors, and maximizes equipment longevity.
        </p>
      </div>

      {/* Grid Pillars */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '50px' }}>
        <div className="glass-card" style={{ padding: '32px' }}>
          <Target style={{ color: '#00C4EE', width: '36px', height: '36px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px' }}>Precision Maintenance</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Eliminate guesswork in maintenance. Every lube point and work order step is backed by exact technical specifications, grease volume calculations, and safety standards.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '32px' }}>
          <Award style={{ color: '#FFD100', width: '36px', height: '36px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px' }}>Field-First Mobile Usability</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Software built for the technicians on the shop floor. Offline capability, high-contrast displays, QR code scanning, and zero complex menus.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '32px' }}>
          <Globe style={{ color: '#10B981', width: '36px', height: '36px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px' }}>Global Asset Reliability</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Connecting enterprise manufacturing, mining fleets, and energy utility infrastructure across North America, Europe, and Asia-Pacific.
          </p>
        </div>
      </div>

    </div>
  );
};
