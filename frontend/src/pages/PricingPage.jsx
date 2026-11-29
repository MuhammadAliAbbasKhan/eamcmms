import React from 'react';
import { Check, Zap, ShieldCheck, HelpCircle } from 'lucide-react';

export const PricingPage = ({ onOpenCheckout }) => {
  const plans = [
    {
      id: 'professional',
      name: 'Professional EAM',
      price: '$150',
      amount: 150,
      description: 'Ideal for single manufacturing facilities & local plant operations.',
      features: [
        'Up to 50 Asset Digital Twins',
        'Mobile Preventive Maintenance Work Orders',
        'Basic Lubrication Route Scheduler',
        'Standard Email Support',
        'SQLite Local ORM Backup',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise CMMS Package',
      popular: true,
      price: '$499',
      amount: 499,
      description: 'Complete reliability suite for multi-site heavy industrial plants.',
      features: [
        'Unlimited Machinery & Plant Asset Twins',
        'Automated Lube Route & Grease Stroke Calculator',
        'Field JSA Safety & OSHA Compliance Checklists',
        'MongoDB Atlas Cloud Dual-Sync Database',
        'Gated Paid Services Portal & Onsite Dispatch Access',
        '24/7 Priority Engineer Hotline',
      ],
    },
    {
      id: 'fleet',
      name: 'Industrial Fleet & Heavy Machinery',
      price: '$1,250',
      amount: 1250,
      description: 'Designed for global mining, construction fleets & energy utilities.',
      features: [
        'Multi-Region Fleet & GPS Asset Tracking',
        'IoT Vibration & Thermal Telemetry Stream',
        'Custom SAP, Oracle & CAT VisionLink Connectors',
        'Fluid Analysis Lab Sample Testing Integration',
        'Dedicated Enterprise Reliability Specialist',
        '99.99% SLA Uptime Guarantee',
      ],
    },
  ];

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 50px auto' }}>
        <div className="badge-pill badge-cyan" style={{ marginBottom: '12px' }}>
          TRANSPARENT ENTERPRISE PRICING
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '16px' }}>
          Invest in Reliability. Eliminate Downtime.
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6 }}>
          Select the optimal plan for your facility scale. All plans include 30-day single payment protection and full access to mobile field apps.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', alignItems: 'stretch' }}>
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="glass-card"
            style={{
              padding: '36px 28px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: plan.popular ? '#0F172A' : '#0B0F19',
              borderColor: plan.popular ? '#00C4EE' : '#1E293B',
              boxShadow: plan.popular ? '0 10px 40px rgba(0, 196, 238, 0.2)' : 'none',
            }}
          >
            {plan.popular && (
              <div
                style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #00C4EE 0%, #0284C7 100%)',
                  color: '#000000',
                  fontWeight: 900,
                  fontSize: '0.78rem',
                  padding: '4px 16px',
                  borderRadius: '20px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                MOST POPULAR FOR PLANTS
              </div>
            )}

            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px' }}>{plan.name}</h3>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8', minHeight: '40px' }}>{plan.description}</p>

              <div style={{ margin: '24px 0', borderBottom: '1px solid #1E293B', paddingBottom: '20px' }}>
                <span style={{ fontSize: '3rem', fontWeight: 900, color: '#FFFFFF' }}>{plan.price}</span>
                <span style={{ color: '#94A3B8', fontSize: '0.9rem' }}> / month</span>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                {plan.features.map((feat, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: '#CBD5E1' }}>
                    <Check style={{ color: plan.popular ? '#00C4EE' : '#10B981', width: '18px', height: '18px', flexShrink: 0, marginTop: '2px' }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onOpenCheckout(plan)}
              className={plan.popular ? 'btn-primary' : 'btn-secondary'}
              style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
            >
              Select Plan & Checkout
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};

export default PricingPage;

