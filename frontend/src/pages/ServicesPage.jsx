import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';
import { Wrench, ShieldCheck, Lock, CheckCircle2, AlertCircle, Clock, MapPin, Send, Plus } from 'lucide-react';

export const ServicesPage = ({ setCurrentPage, user, onOpenAuth, onOpenCheckout }) => {
  const [formData, setFormData] = useState({
    service_type: 'Onsite Asset Tagging & PM Calibration',
    facility_location: 'Houston Industrial Hub',
    rack_count: '45 Heavy Machinery Assets',
    urgency: 'Priority (3 Days)',
    details: '',
  });
  const [serviceRequests, setServiceRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingRequests, setFetchingRequests] = useState(false);
  const { showToast } = useToast();

  const isSubscriber = user && user.is_paid;

  useEffect(() => {
    if (user && user.email && isSubscriber) {
      fetchUserRequests(user.email);
    }
  }, [user, isSubscriber]);

  const fetchUserRequests = async (email) => {
    setFetchingRequests(true);
    try {
      const res = await axios.get(`/api/v1/services/list/?email=${encodeURIComponent(email)}`);
      if (res.data.success) {
        setServiceRequests(res.data.requests || []);
      }
    } catch (err) {
      console.log('Error fetching service requests:', err);
    } finally {
      setFetchingRequests(false);
    }
  };

  const handleSubmitService = async (e) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth('login');
      return;
    }
    if (!isSubscriber) {
      onOpenCheckout();
      return;
    }

    setLoading(true);

    try {
      const payload = {
        user_email: user.email,
        user_name: user.username || user.email.split('@')[0],
        company: user.company || 'Enterprise Industrial Client',
        ...formData,
      };

      const res = await axios.post('/api/v1/services/request/', payload);
      if (res.data.success) {
        showToast(res.data.message, 'success');
        setFormData({ ...formData, details: '' });
        fetchUserRequests(user.email);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Service request submission failed.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      {/* Page Title Header */}
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px auto' }}>
        <div className="badge-pill badge-cyan" style={{ marginBottom: '12px' }}>
          ENTERPRISE SERVICES & DEPLOYMENT
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '16px' }}>
          Onsite Implementation & Engineering Dispatch
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6 }}>
          From initial physical QR/RFID asset tagging to vibration sensor calibration and custom SAP/Oracle ERP connector deployment, our field engineers accelerate your asset reliability journey.
        </p>
      </div>

      {/* Services Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '50px' }}>
        <div className="glass-card" style={{ padding: '28px' }}>
          <Wrench style={{ color: '#00C4EE', width: '32px', height: '32px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>Physical Asset Tagging</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>
            Onsite installation of industrial-grade stainless steel QR codes, RFID tags, and lube point identification markers.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '28px' }}>
          <Clock style={{ color: '#10B981', width: '32px', height: '32px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>Lube Route Calibration</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>
            Field audit of all equipment lubricant requirements, grease volume calculations, and color-coded dispenser setup.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '28px' }}>
          <MapPin style={{ color: '#FFD100', width: '32px', height: '32px', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>Custom ERP Integration</h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>
            Bi-directional synchronization of work orders, parts inventory, and labor hours with SAP, Oracle, NetSuite, or Caterpillar VisionLink.
          </p>
        </div>
      </div>

      {/* Gated Service Portal Section */}
      <div className="glass-card" style={{ padding: '40px', background: '#0F172A', border: '1px solid #1E293B' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid #1E293B' }}>
          <div>
            <span style={{ fontSize: '0.82rem', color: '#00C4EE', fontWeight: 700, textTransform: 'uppercase' }}>GATED PAID SERVICE PORTAL</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Dispatch Priority Onsite Field Engineers</h2>
          </div>

          {user && isSubscriber ? (
            <div className="badge-pill badge-green">
              <ShieldCheck style={{ width: '16px', height: '16px' }} /> PAID SUBSCRIBER UNLOCKED
            </div>
          ) : (
            <div className="badge-pill badge-amber">
              <Lock style={{ width: '16px', height: '16px' }} /> SUBSCRIPTION REQUIRED
            </div>
          )}
        </div>

        {!user ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', background: '#1E293B', borderRadius: '16px' }}>
            <Lock style={{ width: '48px', height: '48px', color: '#FFD100', margin: '0 auto 16px auto' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Sign In Required</h3>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem', maxWidth: '500px', margin: '8px auto 20px auto' }}>
              Please register or sign in to your EAM CMMS account to request priority onsite asset engineering dispatches.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <button onClick={() => onOpenAuth('login')} className="btn-primary">Sign In Now</button>
              <button onClick={() => onOpenAuth('register')} className="btn-secondary">Register Account</button>
            </div>
          </div>
        ) : !isSubscriber ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', background: '#1E293B', borderRadius: '16px' }}>
            <Lock style={{ width: '48px', height: '48px', color: '#FFD100', margin: '0 auto 16px auto' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Subscriber Upgrade Required</h3>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem', maxWidth: '540px', margin: '8px auto 20px auto' }}>
              Logged in as <strong>{user.username || user.email}</strong>. Service engineer dispatches and custom site integration request forms are reserved for active paid subscribers.
            </p>
            <button onClick={onOpenCheckout} className="btn-amber" style={{ padding: '12px 28px' }}>
              Upgrade to Paid Plan ($499/mo)
            </button>
          </div>
        ) : (
          <div>
            {/* Active Subscriber Request Form */}
            <form onSubmit={handleSubmitService} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '6px' }}>
                  Requested Service Type *
                </label>
                <select
                  value={formData.service_type}
                  onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
                >
                  <option value="Onsite Asset Tagging & PM Calibration">Onsite Asset Tagging & PM Calibration</option>
                  <option value="Precision Lubrication Audit & Route Setup">Precision Lubrication Audit & Route Setup</option>
                  <option value="IoT Vibration & Temperature Sensor Calibration">IoT Vibration Sensor Calibration</option>
                  <option value="Custom SAP/Oracle ERP Connector Integration">Custom SAP/Oracle ERP Integration</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '6px' }}>
                  Facility Location *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Houston Plant 3"
                  value={formData.facility_location}
                  onChange={(e) => setFormData({ ...formData, facility_location: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '6px' }}>
                  Machinery / Asset Count *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 45 Assets"
                  value={formData.rack_count}
                  onChange={(e) => setFormData({ ...formData, rack_count: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '6px' }}>
                  Dispatch Urgency
                </label>
                <select
                  value={formData.urgency}
                  onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                >
                  <option value="Emergency (24-48 Hours)">Emergency (24-48 Hours)</option>
                  <option value="Priority (3 Days)">Priority (3 Days)</option>
                  <option value="Standard (7 Days)">Standard (7 Days)</option>
                </select>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '6px' }}>
                  Specific Requirements & Machinery Specs
                </label>
                <textarea
                  rows={3}
                  placeholder="Detail equipment types, bearing specifications, or ERP system versions..."
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '14px 28px' }}>
                  {loading ? 'Dispatching Request...' : 'Submit Priority Engineer Dispatch'}
                </button>
              </div>
            </form>

            {/* List Existing Requests */}
            {serviceRequests.length > 0 && (
              <div style={{ marginTop: '40px', paddingTop: '30px', borderTop: '1px solid #1E293B' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '16px' }}>Your Active Service Dispatches</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {serviceRequests.map((req) => (
                    <div key={req.id} style={{ background: '#1E293B', padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <span style={{ color: '#00C4EE', fontWeight: 700 }}>Request #{req.id}</span>
                        <h4 style={{ fontSize: '1.05rem', marginTop: '2px' }}>{req.service_type}</h4>
                        <span style={{ color: '#94A3B8', fontSize: '0.82rem' }}>{req.facility_location} • {req.rack_count}</span>
                      </div>
                      <div className="badge-pill badge-green">
                        {req.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};

export default ServicesPage;

