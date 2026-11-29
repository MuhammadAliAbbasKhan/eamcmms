import React, { useState } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';
import { X, LogIn, UserPlus, Shield, Lock, Mail, Building, User } from 'lucide-react';

export const AuthModal = ({ isOpen, onClose, initialMode = 'login', onAuthSuccess }) => {
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    company: '',
  });
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    setLoading(true);
    const endpoint = isRegister ? '/api/v1/auth/register/' : '/api/v1/auth/login/';

    try {
      const res = await axios.post(endpoint, formData);
      if (res.data.success) {
        showToast(res.data.message, 'success');
        if (res.data.user) {
          localStorage.setItem('eamcmms_user', JSON.stringify(res.data.user));
          if (res.data.token) {
            localStorage.setItem('eamcmms_token', res.data.token);
          }
          onAuthSuccess(res.data.user);
        }
        onClose();
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Authentication failed. Please check your network connection.';
      showToast(errMsg, 'error');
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
        background: 'rgba(0, 0, 0, 0.75)',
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
          maxWidth: '440px',
          padding: '32px',
          position: 'relative',
          background: '#0F172A',
        }}
      >
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', color: '#94A3B8' }}
        >
          <X style={{ width: '20px', height: '20px' }} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(0, 196, 238, 0.15)',
              color: '#00C4EE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px auto',
              border: '1px solid rgba(0, 196, 238, 0.3)',
            }}
          >
            {isRegister ? <UserPlus style={{ width: '24px', height: '24px' }} /> : <LogIn style={{ width: '24px', height: '24px' }} />}
          </div>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
            {isRegister ? 'Register EAM CMMS Account' : 'Sign In to EAM CMMS Portal'}
          </h2>
          <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginTop: '4px' }}>
            {isRegister
              ? 'Register your user account to access asset maintenance & lubrication routes.'
              : 'Enter your registered email and password to sign in.'}
          </p>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {isRegister && (
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                Full Name / Username
              </label>
              <div style={{ position: 'relative' }}>
                <User style={{ position: 'absolute', left: '12px', top: '12px', width: '16px', height: '16px', color: '#64748B' }} />
                <input
                  type="text"
                  placeholder="e.g. John Miller"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  style={{ paddingLeft: '38px' }}
                />
              </div>
            </div>
          )}

          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
              Work Email Address *
            </label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', left: '12px', top: '12px', width: '16px', height: '16px', color: '#64748B' }} />
              <input
                type="email"
                placeholder="name@company.com"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{ paddingLeft: '38px' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
              Account Password *
            </label>
            <div style={{ position: 'relative' }}>
              <Lock style={{ position: 'absolute', left: '12px', top: '12px', width: '16px', height: '16px', color: '#64748B' }} />
              <input
                type="password"
                placeholder="••••••••••••"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                style={{ paddingLeft: '38px' }}
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                Company / Facility Name
              </label>
              <div style={{ position: 'relative' }}>
                <Building style={{ position: 'absolute', left: '12px', top: '12px', width: '16px', height: '16px', color: '#64748B' }} />
                <input
                  type="text"
                  placeholder="e.g. Apex Industrial Solutions"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  style={{ paddingLeft: '38px' }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
          >
            {loading ? 'Processing...' : isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        {/* Toggle Mode Footer */}
        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: '#94A3B8' }}>
          {isRegister ? 'Already have an account?' : "Don't have an account yet?"}{' '}
          <button
            onClick={() => setIsRegister(!isRegister)}
            style={{ background: 'none', color: '#00C4EE', fontWeight: 700, textDecoration: 'underline' }}
          >
            {isRegister ? 'Sign In' : 'Register Account'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;

