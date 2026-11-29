import React, { useState } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';
import { X, Calendar, Building, Mail, User, CheckCircle2 } from 'lucide-react';

export const DemoModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    capacity: '50-250 Assets',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.company) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post('/api/v1/contact/submit/', formData);
      if (res.data.success) {
        showToast('Demo request submitted! An EAM CMMS Specialist will contact you.', 'success');
        setSubmitted(true);
      }
    } catch (err) {
      showToast('Submission failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9500,
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '480px',
          padding: '32px',
          position: 'relative',
          background: '#0F172A',
        }}
      >
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', color: '#94A3B8' }}
        >
          <X style={{ width: '20px', height: '20px' }} />
        </button>

        {!submitted ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(0, 196, 238, 0.15)',
                  color: '#00C4EE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Calendar style={{ width: '22px', height: '22px' }} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Schedule Live Demo</h2>
                <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>See EAM CMMS® in Action for Your Plant</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Work Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="s.jenkins@plant.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Apex Manufacturing & Logistics"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Estimated Facility Asset Count
                </label>
                <select
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                >
                  <option value="1-50 Assets">1 - 50 Machinery Assets</option>
                  <option value="50-250 Assets">50 - 250 Machinery Assets</option>
                  <option value="250-1000 Assets">250 - 1,000 Machinery Assets</option>
                  <option value="1000+ Enterprise">1,000+ Enterprise Plant Fleet</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Maintenance Requirements / Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your lubrication route, PM work order, or sensor integration goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '10px', padding: '12px' }}
              >
                {loading ? 'Submitting Request...' : 'Confirm Demo Session'}
              </button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <CheckCircle2 style={{ width: '54px', height: '54px', color: '#10B981', margin: '0 auto 16px auto' }} />
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Demo Request Confirmed!</h3>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginTop: '8px', lineHeight: 1.5 }}>
              Thank you, {formData.name}. An EAM CMMS Solutions Engineer has received your request for {formData.company}. We have sent a calendar invite to <strong>{formData.email}</strong>.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="btn-secondary"
              style={{ marginTop: '24px' }}
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoModal;

