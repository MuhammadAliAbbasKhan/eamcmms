import React from 'react';
import { Layers, Cpu, ShieldCheck, Check, ArrowRight } from 'lucide-react';

export const PartnersPage = ({ onOpenDemo }) => {
  const partners = [
    { name: 'SAP S/4HANA & ECC', category: 'ERP Integration', desc: 'Bi-directional work order costing, purchase requisitions, and inventory parts synchronization.' },
    { name: 'Oracle NetSuite', category: 'ERP Integration', desc: 'Automated asset depreciation logs, vendor purchase orders, and maintenance billing.' },
    { name: 'Caterpillar VisionLink', category: 'Heavy Equipment', desc: 'Direct Telematics stream for engine run-hours, fault codes, and fuel consumption.' },
    { name: 'John Deere Ops Center', category: 'Fleet Telematics', desc: 'Seamless API connector for agricultural and construction heavy asset fleets.' },
    { name: 'Honeywell Process', category: 'SCADA / DCS', desc: 'Real-time temperature and pressure threshold alarm triggering for automated work orders.' },
    { name: 'Fluke Reliability Sensors', category: 'IoT Hardware', desc: 'Wireless tri-axial vibration and thermal sensor stream integration.' },
  ];

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px auto' }}>
        <div className="badge-pill badge-cyan" style={{ marginBottom: '12px' }}>
          PARTNER & INTEGRATION ECOSYSTEM
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '16px' }}>
          Connected Industrial Enterprise
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6 }}>
          EAM CMMS® seamlessly connects with your existing ERP software, SCADA control systems, and IoT vibration sensor hardware.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        {partners.map((p, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '28px' }}>
            <div className="badge-pill badge-amber" style={{ marginBottom: '12px' }}>{p.category}</div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '8px' }}>{p.name}</h3>
            <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.5 }}>
              {p.desc}
            </p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '50px', background: '#0F172A', padding: '40px', borderRadius: '16px', border: '1px solid #1E293B', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Need a Custom API Connector for Your Plant?</h2>
        <p style={{ color: '#94A3B8', fontSize: '0.95rem', marginTop: '8px', maxWidth: '600px', margin: '8px auto 24px auto' }}>
          Our solutions engineering team builds custom REST webhooks and SCADA connectors for proprietary industrial hardware.
        </p>
        <button onClick={onOpenDemo} className="btn-primary" style={{ padding: '12px 28px' }}>
          Request Custom Integration Demo
        </button>
      </div>

    </div>
  );
};
