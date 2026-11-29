import React from 'react';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';

export const BlogPage = () => {
  const posts = [
    {
      title: 'How Lubrication Route Optimization Prevents 80% of Bearing Failures',
      date: 'August 28, 2026',
      author: 'Dr. Marcus Sterling, Certified Maintenance Specialist',
      excerpt: 'Over-greasing is just as dangerous as under-lubrication. Discover how automated grease stroke calculators and ISO cleanliness standards protect heavy industrial pumps.',
    },
    {
      title: 'Transitioning from Reactive Fire-Fighting to Predictive AI Maintenance',
      date: 'August 20, 2026',
      author: 'Elena Vance, Lead Reliability Engineer',
      excerpt: 'Learn how continuous wireless vibration monitoring and oil purity sampling reduce unplanned plant downtime by over 60%.',
    },
    {
      title: 'OSHA Job Safety Analysis (JSA) Integration in Mobile Field CMMS',
      date: 'August 12, 2026',
      author: 'David Chen, HSE Compliance Director',
      excerpt: 'Streamlining Lockout/Tagout (LOTO) protocols directly into digital technician work orders for 100% workplace safety compliance.',
    },
  ];

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px auto' }}>
        <div className="badge-pill badge-cyan" style={{ marginBottom: '12px' }}>
          NEWS & RELIABILITY RESEARCH
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '16px' }}>
          EAM CMMS Insights & Engineering Blog
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6 }}>
          Stay ahead with the latest predictive maintenance strategies, lubrication route techniques, and field safety compliance guidelines.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
        {posts.map((post, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00C4EE', fontSize: '0.8rem', fontWeight: 600, marginBottom: '12px' }}>
                <Calendar style={{ width: '14px', height: '14px' }} /> {post.date}
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px', lineHeight: 1.3 }}>{post.title}</h3>
              <span style={{ fontSize: '0.8rem', color: '#64748B', display: 'block', marginBottom: '12px' }}>By {post.author}</span>
              <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '20px' }}>
                {post.excerpt}
              </p>
            </div>
            <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              Read Full Article <ArrowRight style={{ width: '14px', height: '14px' }} />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
