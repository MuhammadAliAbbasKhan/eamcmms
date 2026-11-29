import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';
import { ShieldCheck, Activity, Users, CreditCard, Database, Lock, RefreshCw, Server, AlertTriangle } from 'lucide-react';

export const AdminPage = () => {
  const [passcode, setPasscode] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!passcode) return;

    setLoading(true);
    try {
      const res = await axios.get('/api/v1/admin/analytics/', {
        headers: { 'X-Admin-Passcode': passcode },
      });

      if (res.data.success) {
        setAuthenticated(true);
        setData(res.data);
        showToast('Executive Admin Access Granted', 'success');
      }
    } catch (err) {
      showToast('Unauthorized Admin Passcode!', 'error');
    } finally {
      setLoading(false);
    }
  };

  const refreshAnalytics = async () => {
    if (!passcode) return;
    setLoading(true);
    try {
      const res = await axios.get('/api/v1/admin/analytics/', {
        headers: { 'X-Admin-Passcode': passcode },
      });
      if (res.data.success) {
        setData(res.data);
        showToast('Analytics refreshed.', 'info');
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="container-xl" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        <div className="glass-card" style={{ maxWidth: '440px', margin: '0 auto', padding: '36px', background: '#0F172A', textAlign: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 209, 0, 0.15)', color: '#FFD100', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
            <Lock style={{ width: '24px', height: '24px' }} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Executive Admin Portal</h2>
          <p style={{ color: '#94A3B8', fontSize: '0.85rem', marginTop: '6px', marginBottom: '24px' }}>
            Enter Executive Passcode to inspect dual DB sync status, user counts, and live service requests.
          </p>
          <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input
              type="password"
              placeholder="Enter Admin Passcode"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              style={{ textAlign: 'center', letterSpacing: '0.2em' }}
            />
            <button type="submit" disabled={loading} className="btn-amber" style={{ justifyContent: 'center' }}>
              {loading ? 'Verifying...' : 'Authenticate Admin'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      {/* Admin Title */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <div className="badge-pill badge-green" style={{ marginBottom: '6px' }}>
            <ShieldCheck style={{ width: '14px', height: '14px' }} /> EXECUTIVE SYSTEM ANALYTICS
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 900 }}>EAM CMMS® Admin Control Center</h1>
        </div>

        <button onClick={refreshAnalytics} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
          <RefreshCw style={{ width: '16px', height: '16px' }} /> Refresh Telemetry
        </button>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <div className="glass-card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>Active Industrial Plants</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#00C4EE' }}>{data?.activeFacilities || 114}</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>Total Managed Machinery Twins</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#10B981' }}>{data?.totalManagedAssets || 14500}</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>Registered Accounts</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#F8FAFC' }}>{data?.totalUsers || 0}</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>Paid Subscribers</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#FFD100' }}>{data?.paidSubscribers || 0}</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>Monthly Subscription ARR</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#00C4EE' }}>${(data?.monthlyRevenue || 184200).toLocaleString()}</span>
        </div>
      </div>

      {/* Cloud Mongo Dual Sync Status Card */}
      <div className="glass-card" style={{ padding: '24px', marginBottom: '32px', background: '#0F172A', borderLeft: '4px solid #10B981' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Database style={{ color: '#10B981', width: '24px', height: '24px' }} />
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>MongoDB Atlas Cloud Dual Sync Status</h3>
            <span style={{ color: '#10B981', fontWeight: 700, fontSize: '0.88rem' }}>{data?.mongoSyncStatus}</span>
          </div>
        </div>
      </div>

      {/* Service Dispatches & Subscriptions Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        
        {/* Service Requests */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '16px' }}>Onsite Service Dispatches</h3>
          {data?.serviceRequests?.length === 0 ? (
            <p style={{ color: '#94A3B8', fontSize: '0.85rem' }}>No service dispatches submitted yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {data?.serviceRequests?.map((req) => (
                <div key={req.id} style={{ background: '#1E293B', padding: '10px 14px', borderRadius: '8px', fontSize: '0.82rem' }}>
                  <span style={{ color: '#00C4EE', fontWeight: 700 }}>#{req.id} - {req.service_type}</span>
                  <div style={{ color: '#94A3B8' }}>{req.user_email} • {req.company}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* System Event Logs */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '16px' }}>Real-Time System Event Logs</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
            {data?.logs?.map((log, idx) => (
              <div key={idx} style={{ background: '#0F172A', padding: '8px 12px', borderRadius: '6px', borderLeft: '3px solid #00C4EE' }}>
                <span style={{ color: '#64748B', marginRight: '8px' }}>[{log.timestamp}]</span>
                <span style={{ color: '#CBD5E1' }}>{log.message}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
