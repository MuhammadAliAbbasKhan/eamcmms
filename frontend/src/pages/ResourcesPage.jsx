import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { FileText, Download, CheckCircle2, Search, BookOpen, Layers } from 'lucide-react';

export const ResourcesPage = () => {
  const [downloadModal, setDownloadModal] = useState(null);
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const resources = [
    {
      title: 'Industrial Lubrication Route Best Practices Guide (PDF)',
      category: 'Technical Guide',
      size: '4.2 MB',
      description: 'Step-by-step guide to calculating bearing grease volume, selecting ISO viscosity grades, and avoiding over-greasing.',
    },
    {
      title: 'Preventive Maintenance Audit & Inspection Checklist (XLSX)',
      category: 'Template',
      size: '1.8 MB',
      description: 'Ready-to-use PM inspection template for heavy gearboxes, slurry pumps, and air compressors.',
    },
    {
      title: 'ISO 4406 Oil Cleanliness Code Benchmark Report',
      category: 'Whitepaper',
      size: '3.1 MB',
      description: 'Comprehensive research on extending component fatigue life by maintaining ISO 14/12/9 oil cleanliness standards.',
    },
    {
      title: 'Mobile JSA & Field Safety Compliance Manual',
      category: 'HSE Manual',
      size: '5.5 MB',
      description: 'OSHA-compliant Job Safety Analysis (JSA) guidelines and Lockout/Tagout (LOTO) field procedures.',
    },
  ];

  const handleDownloadSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid work email address.', 'error');
      return;
    }

    showToast(`The PDF specification package for ${downloadModal.title} has been sent to ${email}`, 'success');
    setDownloadModal(null);
    setEmail('');
  };

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px auto' }}>
        <div className="badge-pill badge-cyan" style={{ marginBottom: '12px' }}>
          RESOURCE CENTER & WHITEPAPERS
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '16px' }}>
          EAM & Reliability Knowledge Hub
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6 }}>
          Download technical specification packages, PM audit checklists, and lubrication route calculators compiled by our certified asset management specialists.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {resources.map((item, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="badge-pill badge-green" style={{ marginBottom: '16px' }}>{item.category}</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '10px' }}>{item.title}</h3>
              <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '20px' }}>
                {item.description}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid #1E293B' }}>
              <span style={{ fontSize: '0.8rem', color: '#64748B' }}>File Size: {item.size}</span>
              <button
                onClick={() => setDownloadModal(item)}
                className="btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              >
                <Download style={{ width: '14px', height: '14px' }} /> Download Package
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Download Email Modal */}
      {downloadModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9500, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="glass-card" style={{ maxWidth: '420px', width: '100%', padding: '32px', background: '#0F172A' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '10px' }}>Download Resource Package</h3>
            <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '20px' }}>
              Enter your work email to instantly receive <strong>{downloadModal.title}</strong>.
            </p>
            <form onSubmit={handleDownloadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <input
                type="email"
                required
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  Send PDF Link
                </button>
                <button type="button" onClick={() => setDownloadModal(null)} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
