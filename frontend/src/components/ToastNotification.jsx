import React from 'react';
import { useToast } from '../context/ToastContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastNotification = () => {
  const { toast, hideToast } = useToast();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 style={{ color: '#10B981', width: '20px', height: '20px' }} />,
    error: <AlertCircle style={{ color: '#EF4444', width: '20px', height: '20px' }} />,
    info: <Info style={{ color: '#00C4EE', width: '20px', height: '20px' }} />,
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '24px',
        right: '24px',
        zIndex: 9999,
        background: '#111827',
        border: '1px solid #1E293B',
        boxShadow: '0 10px 30px rgba(0,0,0,0.7)',
        borderRadius: '12px',
        padding: '12px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        maxWidth: '420px',
        color: '#F8FAFC',
        fontSize: '0.9rem',
      }}
    >
      {icons[toast.type] || icons.info}
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button onClick={hideToast} style={{ background: 'none', border: 'none', color: '#94A3B8' }}>
        <X style={{ width: '16px', height: '16px' }} />
      </button>
    </div>
  );
};
