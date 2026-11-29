import React, { useState } from 'react';
import { Layers, CheckSquare, Droplet, ShieldCheck, Truck, Cpu, Check, ArrowRight } from 'lucide-react';

export const SolutionsPage = ({ setCurrentPage, onOpenDemo }) => {
  const [activeTab, setActiveTab] = useState('lube');

  const tabs = [
    { id: 'lube', label: 'Lubrication Management', icon: <Droplet style={{ width: '18px', height: '18px' }} /> },
    { id: 'pm', label: 'PM & Work Orders', icon: <CheckSquare style={{ width: '18px', height: '18px' }} /> },
    { id: 'assets', label: 'Asset Health & Twin', icon: <Layers style={{ width: '18px', height: '18px' }} /> },
    { id: 'safety', label: 'Field Safety & HSE', icon: <ShieldCheck style={{ width: '18px', height: '18px' }} /> },
    { id: 'fleet', label: 'Heavy Fleet Tracking', icon: <Truck style={{ width: '18px', height: '18px' }} /> },
  ];

  return (
    <div className="container-xl" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px auto' }}>
        <div className="badge-pill badge-cyan" style={{ marginBottom: '12px' }}>
          ENTERPRISE SOLUTION SUITE
        </div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, marginBottom: '16px' }}>
          Complete EAM & CMMS Capabilities
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.6 }}>
          Modular, cloud-connected software designed to simplify maintenance operations, eliminate oil contamination, and enforce workplace safety across global industrial facilities.
        </p>
      </div>

      {/* Tabs Bar */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '40px' }}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: isActive ? '#00C4EE' : '#1E293B',
                color: isActive ? '#000000' : '#F8FAFC',
                fontWeight: 700,
                fontSize: '0.9rem',
                padding: '10px 20px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content Display */}
      <div className="glass-card" style={{ padding: '40px', background: '#0F172A' }}>
        {activeTab === 'lube' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div>
              <div className="badge-pill badge-green" style={{ marginBottom: '12px' }}>PATENTED LUBRICATION ENGINE</div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '16px' }}>
                Precision Lubrication Management & Route Scheduling
              </h2>
              <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
                Up to 80% of premature bearing failures are caused by improper lubrication or oil contamination. EAM CMMS® optimizes every lube point with exact lubricant specifications, grease gun volume calculators, and color-coded route execution.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#F8FAFC', fontSize: '0.9rem' }}>
                  <Check style={{ color: '#10B981', width: '18px', height: '18px' }} /> Color-coded lubricant compatibility matrix prevents cross-contamination.
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#F8FAFC', fontSize: '0.9rem' }}>
                  <Check style={{ color: '#10B981', width: '18px', height: '18px' }} /> Automated grease stroke calculator based on bearing dimensions and RPM.
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#F8FAFC', fontSize: '0.9rem' }}>
                  <Check style={{ color: '#10B981', width: '18px', height: '18px' }} /> Direct oil analysis lab sample integration (ISO 4406 cleanliness particle counts).
                </li>
              </ul>
            </div>
            <div style={{ background: '#1E293B', padding: '24px', borderRadius: '16px', border: '1px solid #334155' }}>
              <h4 style={{ color: '#00C4EE', marginBottom: '12px' }}>Sample Lube Route Execution</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
                <div style={{ background: '#0F172A', padding: '10px', borderRadius: '8px', borderLeft: '4px solid #10B981' }}>
                  <strong>Lube Point #081 - Pump Bearing DE</strong><br />
                  <span style={{ color: '#94A3B8' }}>Polyurea Grease Grade 2 • 4 Pumps (12g) • Due: Today</span>
                </div>
                <div style={{ background: '#0F172A', padding: '10px', borderRadius: '8px', borderLeft: '4px solid #FFD100' }}>
                  <strong>Lube Point #082 - Conveyor Drive Gearbox</strong><br />
                  <span style={{ color: '#94A3B8' }}>Synthetic ISO VG 220 • Oil Change 45L • Due: 2 Days</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pm' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div>
              <div className="badge-pill badge-amber" style={{ marginBottom: '12px' }}>AUTOMATED WORKFLOWS</div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '16px' }}>
                Preventive Maintenance & Mobile Work Orders
              </h2>
              <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
                Shift from reactive fire-fighting to structured preventive maintenance. Technicians receive offline-capable mobile work orders with step-by-step checklists, safety protocols, and spare parts allocation.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#F8FAFC', fontSize: '0.9rem' }}>
                  <Check style={{ color: '#FFD100', width: '18px', height: '18px' }} /> Calendar & run-hour meter trigger automated work order generation.
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#F8FAFC', fontSize: '0.9rem' }}>
                  <Check style={{ color: '#FFD100', width: '18px', height: '18px' }} /> Offline mobile app synchronizes automatically when re-entering WiFi.
                </li>
              </ul>
            </div>
            <div style={{ background: '#1E293B', padding: '24px', borderRadius: '16px', border: '1px solid #334155' }}>
              <h4 style={{ color: '#FFD100', marginBottom: '12px' }}>Work Order Dispatch Card</h4>
              <div style={{ background: '#0F172A', padding: '14px', borderRadius: '10px', fontSize: '0.85rem' }}>
                <span style={{ color: '#10B981', fontWeight: 700 }}>WO #49201 - PRIORITY HIGH</span>
                <h5 style={{ fontSize: '1rem', marginTop: '4px' }}>Replace Primary Seal on Slurry Pump</h5>
                <p style={{ color: '#94A3B8', marginTop: '4px' }}>Assigned: Tech Team B • Est. Time: 2.5 Hrs</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assets' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>Digital Twin Asset Health Monitoring</h2>
            <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Full equipment hierarchy mapping from plant region down to individual component sub-assemblies. Continuous IoT telemetry streams keep your team ahead of unexpected failures.
            </p>
          </div>
        )}

        {activeTab === 'safety' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>Job Safety Analysis & Field HSE Compliance</h2>
            <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Enforce mandatory safety checks before any work order can be started. Digital Lockout/Tagout (LOTO) protocols ensure technician safety.
            </p>
          </div>
        )}

        {activeTab === 'fleet' && (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '12px' }}>Heavy Machinery & Fleet Asset Management</h2>
            <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Track excavators, haul trucks, cranes, and mobile compressors with GPS geotagging, fuel consumption telemetry, and engine hour logs.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

export default SolutionsPage;

