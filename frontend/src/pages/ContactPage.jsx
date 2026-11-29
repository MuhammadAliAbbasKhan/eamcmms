import React, { useState } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    capacity: '50-250 Assets',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill in required fields.', 'error');
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post('/api/v1/contact/submit/', formData);
      if (res.data.success) {
        showToast(res.data.message, 'success');
        setSubmitted(true);
      }
    } catch (err) {
      showToast('Submission failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px auto' }}>
        <div className="badge-pill badge-cyan" style={{ marginBottom: '12px' }}>
          24/7 ENTERPRISE SUPPORT
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '16px' }}>
          Contact EAM CMMS Specialists
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6 }}>
          Have questions about work order workflows, lubrication route setup, or pricing? Speak directly with our certified reliability engineering team.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px' }}>
        
        {/* Left Contact Info */}
        <div className="glass-card" style={{ padding: '36px', background: '#0F172A' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '24px' }}>Global Headquarters</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
              <Mail style={{ color: '#00C4EE', width: '22px', height: '22px', marginTop: '2px' }} />
              <div>
                <strong style={{ color: '#FFFFFF' }}>Email Support</strong>
                <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>support@eamcmms.com</p>
                <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>info@eamcmms.com</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
              <Phone style={{ color: '#10B981', width: '22px', height: '22px', marginTop: '2px' }} />
              <div>
                <strong style={{ color: '#FFFFFF' }}>Direct Hotline</strong>
                <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>+1 (800) 555-EAM-CMMS</p>
                <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>Mon-Fri 8:00 AM - 6:00 PM EST</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
              <MapPin style={{ color: '#FFD100', width: '22px', height: '22px', marginTop: '2px' }} />
              <div>
                <strong style={{ color: '#FFFFFF' }}>Houston Plant Technology Hub</strong>
                <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>1400 Industrial Parkway, Suite 800</p>
                <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>Houston, TX 77002, USA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="glass-card" style={{ padding: '36px', background: '#0F172A' }}>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px' }}>Send Us a Message</h2>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Robert Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Work Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="rvance@plant.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Vance Heavy Industries"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                  Inquiry Details / Message *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us how EAM CMMS can assist your plant maintenance..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '12px' }}>
                {loading ? 'Sending Message...' : 'Send Inquiry Message'}
              </button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <CheckCircle2 style={{ width: '48px', height: '48px', color: '#10B981', margin: '0 auto 16px auto' }} />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Message Sent!</h3>
              <p style={{ color: '#94A3B8', marginTop: '8px' }}>
                Thank you for reaching out. An EAM CMMS Specialist will contact you at <strong>{formData.email}</strong> within 24 business hours.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
