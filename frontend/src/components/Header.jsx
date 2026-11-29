// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import { ShieldCheck, LogIn, UserPlus, LogOut, Wrench, Activity, ChevronRight } from 'lucide-react';

export function Header({
  currentPage,
  setCurrentPage = () => {},
  user,
  onOpenAuth = () => {},
  onOpenCheckout = () => {},
  onOpenDemo = () => {},
  onLogout = () => {},
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = isMobileMenuOpen ? "auto" : "hidden";
  };

  // Close mobile menu on link click
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = "auto";
  };

  const navItems = [
    {
      label: "Industries",
      items: [
        { label: "Manufacturing", id: "solutions" },
        { label: "Oil & Gas", id: "solutions" },
        { label: "Mining", id: "solutions" },
        { label: "Marine", id: "solutions" },
        { label: "Crane & Rigging", id: "solutions" },
      ],
    },
    {
      label: "Solutions",
      items: [
        { label: "Lubrication Management", id: "solutions" },
        { label: "CMMS & Work Orders", id: "solutions" },
        { label: "Enterprise Asset Management", id: "solutions" },
        { label: "Interactive 2D Simulator", id: "home" },
        { label: "Paid Onsite Services", id: "services" },
      ],
    },
    {
      label: "Resources",
      items: [
        { label: "Resource Center", id: "resources" },
        { label: "Blog & Research", id: "blog" },
        { label: "Integrations & Partners", id: "partners" },
      ],
    },
    {
      label: "Company",
      items: [
        { label: "Our Mission", id: "ourmission" },
        { label: "Pricing Plans", id: "pricing" },
        { label: "Contact Us", id: "contact" },
      ],
    },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 8000,
        background: 'rgba(11, 15, 25, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #1E293B',
        padding: '12px 0',
      }}
    >
      <div className="container-xl" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <div
          onClick={() => { setCurrentPage('home'); closeMobileMenu(); }}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #00C4EE 0%, #0284C7 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(0, 196, 238, 0.4)',
            }}
          >
            <Wrench style={{ color: '#000000', width: '22px', height: '22px' }} />
          </div>
          <div>
            <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.03em' }}>
              EAM CMMS<span style={{ color: '#00C4EE' }}>®</span>
            </span>
            <span style={{ display: 'block', fontSize: '0.68rem', color: '#94A3B8', fontWeight: 600, marginTop: '-4px' }}>
              ENTERPRISE ASSET MANAGEMENT
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {navItems.map((item, idx) => (
            <div key={idx} className="relative group" style={{ position: 'relative' }}>
              <button
                style={{
                  background: 'none',
                  color: '#94A3B8',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  padding: '8px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {item.label}
              </button>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: '100%',
                  display: 'none',
                  background: '#0F172A',
                  border: '1px solid #1E293B',
                  borderRadius: '10px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
                  padding: '8px 0',
                  minWidth: '220px',
                  zIndex: 9000,
                }}
                className="group-hover:block"
              >
                {item.items.map((subItem, subIdx) => (
                  <button
                    key={subIdx}
                    onClick={() => { setCurrentPage(subItem.id); closeMobileMenu(); }}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 16px',
                      fontSize: '0.85rem',
                      color: '#CBD5E1',
                      background: 'none',
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#00C4EE'}
                    onMouseLeave={(e) => e.target.style.color = '#CBD5E1'}
                  >
                    {subItem.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* User Auth & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* User Subscription Badge */}
              <div
                onClick={() => {
                  if (user.is_paid) {
                    setCurrentPage('paidservices');
                  } else {
                    onOpenCheckout();
                  }
                }}
                style={{
                  background: user.is_paid ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 209, 0, 0.15)',
                  border: user.is_paid ? '1px solid #10B981' : '1px solid #FFD100',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: user.is_paid ? '#10B981' : '#FFD100',
                }}
              >
                <ShieldCheck style={{ width: '14px', height: '14px' }} />
                {user.is_paid ? (user.active_plan || 'PAID SUBSCRIBER') : 'FREE TIER (UPGRADE)'}
              </div>

              {/* Admin Portal Button */}
              <button
                onClick={() => setCurrentPage('admin')}
                style={{
                  background: 'rgba(0, 196, 238, 0.1)',
                  border: '1px solid rgba(0, 196, 238, 0.3)',
                  color: '#00C4EE',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Activity style={{ width: '14px', height: '14px' }} /> Admin Portal
              </button>

              {/* Sign Out Button */}
              <button
                onClick={onLogout}
                style={{
                  background: '#1E293B',
                  color: '#94A3B8',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <LogOut style={{ width: '14px', height: '14px' }} /> Sign Out ({user.username || user.email.split('@')[0]})
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => onOpenAuth('login')}
                style={{
                  background: 'none',
                  color: '#F8FAFC',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <LogIn style={{ width: '16px', height: '16px', color: '#00C4EE' }} /> Sign In
              </button>

              <button
                onClick={() => onOpenAuth('register')}
                className="btn-secondary"
                style={{ padding: '8px 16px', fontSize: '0.88rem' }}
              >
                <UserPlus style={{ width: '16px', height: '16px' }} /> Register
              </button>
            </div>
          )}

          {/* Request Demo Trigger */}
          <button
            onClick={onOpenDemo}
            className="btn-primary"
            style={{ padding: '9px 18px', fontSize: '0.88rem' }}
          >
            Request Demo <ChevronRight style={{ width: '16px', height: '16px' }} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;