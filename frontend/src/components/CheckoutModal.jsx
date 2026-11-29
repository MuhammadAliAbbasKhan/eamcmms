import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';
import { X, CreditCard, ShieldCheck, Lock, Check, Zap } from 'lucide-react';

export const CheckoutModal = ({ isOpen, onClose, selectedPlan, user, onPaymentSuccess }) => {
  const [formData, setFormData] = useState({
    cardholder: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [alreadyPaid, setAlreadyPaid] = useState(false);
  const { showToast } = useToast();

  const plan = selectedPlan || {
    id: 'enterprise',
    name: 'Enterprise CMMS Package',
    price: '$499',
    amount: 499,
    cycle: 'monthly',
  };

  useEffect(() => {
    if (user) {
      const parsed = typeof user === 'string' ? JSON.parse(user) : user;
      setFormData((prev) => ({
        ...prev,
        email: parsed.email || '',
        cardholder: parsed.username || '',
      }));
      if (parsed.is_paid) {
        setAlreadyPaid(true);
      }
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.cardholder.trim()) errs.cardholder = 'Cardholder name required.';
    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16) {
      errs.cardNumber = 'Valid 16-digit card number required.';
    }
    if (!formData.expiry || !formData.expiry.includes('/')) {
      errs.expiry = 'MM/YY required.';
    }
    if (!formData.cvc || formData.cvc.length < 3) {
      errs.cvc = '3-digit CVC required.';
    }
    if (!formData.email || !formData.email.includes('@')) {
      errs.email = 'Valid email address required.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePay = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const payload = {
        email: formData.email,
        cardholder: formData.cardholder,
        cardNumber: formData.cardNumber,
        plan_id: plan.id,
        plan_name: plan.name,
        amount: plan.amount,
        billing_cycle: plan.cycle || 'monthly',
      };

      const res = await axios.post('/api/v1/checkout/subscribe/', payload);

      if (res.data.success) {
        if (res.data.already_paid) {
          showToast(res.data.message, 'info');
          setAlreadyPaid(true);
        } else {
          showToast(res.data.message, 'success');
          if (res.data.user) {
            localStorage.setItem('eamcmms_user', JSON.stringify(res.data.user));
            onPaymentSuccess(res.data.user);
          }
          onClose();
        }
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Stripe payment gateway failed. Please check details.';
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
          maxWidth: '500px',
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

        {/* Modal Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(16, 185, 129, 0.15)',
              color: '#10B981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CreditCard style={{ width: '22px', height: '22px' }} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Stripe Billing Checkout</h2>
            <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>256-Bit Encrypted Subscription Payment</span>
          </div>
        </div>

        {/* Plan Summary Box */}
        <div
          style={{
            background: '#1E293B',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px',
            border: '1px solid #334155',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <span style={{ fontSize: '0.78rem', color: '#00C4EE', fontWeight: 700, textTransform: 'uppercase' }}>Selected Plan</span>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF' }}>{plan.name}</h4>
            <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>30 Days Unlimited EAM CMMS Access</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#FFD100' }}>{plan.price}</span>
            <span style={{ display: 'block', fontSize: '0.75rem', color: '#94A3B8' }}>/ month</span>
          </div>
        </div>

        {/* Single Monthly Payment Protection Alert */}
        {alreadyPaid && (
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid #10B981',
              borderRadius: '10px',
              padding: '12px 14px',
              marginBottom: '20px',
              fontSize: '0.85rem',
              color: '#10B981',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
            }}
          >
            <ShieldCheck style={{ width: '20px', height: '20px', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Active Subscription Detected!</strong>
              <p style={{ marginTop: '2px', color: '#CBD5E1', fontSize: '0.82rem' }}>
                Your account is already active for this month. You do not need to pay again. Paid Services Portal is fully unlocked.
              </p>
            </div>
          </div>
        )}

        {/* Payment Form */}
        <form onSubmit={handlePay} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
              Work Email Address *
            </label>
            <input
              type="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>

          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
              Cardholder Name *
            </label>
            <input
              type="text"
              placeholder="e.g. John Miller"
              value={formData.cardholder}
              onChange={(e) => setFormData({ ...formData, cardholder: e.target.value })}
            />
            {errors.cardholder && <div className="form-error">{errors.cardholder}</div>}
          </div>

          <div>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
              Card Number *
            </label>
            <input
              type="text"
              placeholder="4242 •••• •••• 4242"
              maxLength={19}
              value={formData.cardNumber}
              onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
            />
            {errors.cardNumber && <div className="form-error">{errors.cardNumber}</div>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                Expiry (MM/YY) *
              </label>
              <input
                type="text"
                placeholder="12/28"
                maxLength={5}
                value={formData.expiry}
                onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
              />
              {errors.expiry && <div className="form-error">{errors.expiry}</div>}
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: '4px' }}>
                CVC Code *
              </label>
              <input
                type="text"
                placeholder="123"
                maxLength={4}
                value={formData.cvc}
                onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
              />
              {errors.cvc && <div className="form-error">{errors.cvc}</div>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-amber"
            style={{ width: '100%', justifyContent: 'center', marginTop: '10px', padding: '14px' }}
          >
            {loading ? 'Processing Stripe Intent...' : `Pay ${plan.price} USD & Activate Subscription`}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '16px', color: '#64748B', fontSize: '0.78rem' }}>
          <Lock style={{ width: '14px', height: '14px' }} /> Powered by Stripe SSL Payments & MongoDB Atlas Dual Sync
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;

