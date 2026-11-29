import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';
import { ShieldCheck, Wrench, FileText, Lock, CheckCircle2, Cpu, RefreshCw, Calendar, Zap } from 'lucide-react';

export const PaidServicesPage = ({ setCurrentPage, user, onOpenCheckout, onOpenAuth }) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const isSubscriber = user && user.is_paid;

  useEffect(() => {
    if (user && user.email && isSubscriber) {
      axios.get(`/api/v1/services/list/?email=${encodeURIComponent(user.email)}`)
        .then((res) => {
          if (res.data.success) setRequests(res.data.requests || []);
        })
        .catch((err) => console.log(err));
    }
  }, [user, isSubscriber]);

  if (!user || !isSubscriber) {
    return (
      <div className="container-xl" style={{ paddingTop: '60px', paddingBottom: '60px', textAlign: 'center' }}>
        <div className="glass-card" style={{ maxWidth: '560px', margin: '0 auto', padding: '48px', background: '#0F172A' }}>
          <Lock style={{ width: '54px', height: '54px', color: '#FFD100', margin: '0 auto 16px auto' }} />
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Paid Services Portal Restricted</h2>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem', marginTop: '12px', lineHeight: 1.6 }}>
            The Paid Services Portal is strictly reserved for active EAM CMMS® monthly subscribers.
          </p>
          <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
            {!user ? (
              <button onClick={() => onOpenAuth('login')} className="btn-primary">Sign In</button>
            ) : (
              <button onClick={onOpenCheckout} className="btn-amber">Activate Subscription ($499/mo)</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      {/* Header Banner */}
      <div
        className="glass-card"
        style={{
          padding: '32px',
          background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
          marginBottom: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        <div>
          <div className="badge-pill badge-green" style={{ marginBottom: '8px' }}>
            <ShieldCheck style={{ width: '14px', height: '14px' }} /> SUBSCRIBER PORTAL UNLOCKED
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#FFFFFF' }}>
            Paid Enterprise Services Portal
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '0.92rem', marginTop: '4px' }}>
            Welcome, <strong>{user.username || user.email}</strong>. Plan: <span style={{ color: '#00C4EE' }}>{user.active_plan}</span> (Active until {user.paid_until || '2026-10-03'}).
          </p>
        </div>

        <button onClick={() => setCurrentPage('services')} className="btn-primary">
          <Wrench style={{ width: '16px', height: '16px' }} /> Dispatch Field Specialist
        </button>
      </div>

      {/* Feature Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div className="glass-card" style={{ padding: '28px' }}>
          <Zap style={{ color: '#00C4EE', width: '32px', height: '32px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>Priority Field Engineer Support</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.5 }}>
            Direct 24/7 hotline to lead reliability engineers for urgent machinery vibration diagnostics and oil contamination troubleshooting.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '28px' }}>
          <FileText style={{ color: '#10B981', width: '32px', height: '32px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>Fluid Analysis Lab Testing</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.5 }}>
            Pre-paid oil sample bottle kits with prepaid shipping. Upload lab spectroscopic results directly into asset history.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '28px' }}>
          <Cpu style={{ color: '#FFD100', width: '32px', height: '32px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>SAP / Oracle Connector Sync</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.5 }}>
            Custom API webhook credentials for integrating work order inventory parts and cost codes directly with ERP accounting.
          </p>
        </div>
      </div>

      {/* Requests History List */}
      <div style={{ marginTop: '40px' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '16px' }}>Active Priority Dispatches</h3>
        {requests.length === 0 ? (
          <div className="glass-card" style={{ padding: '32px', textAlign: 'center', color: '#94A3B8' }}>
            No active dispatches submitted yet. Click 'Dispatch Field Specialist' to request onsite engineers.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {requests.map((r) => (
              <div key={r.id} className="glass-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFFFFF' }}>{r.service_type}</h4>
                  <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Location: {r.facility_location} • Capacity: {r.rack_count}</p>
                </div>
                <span className="badge-pill badge-green">{r.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default PaidServicesPage;

