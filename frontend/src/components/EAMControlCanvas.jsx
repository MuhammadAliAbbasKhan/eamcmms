import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RefreshCw, Zap, ShieldCheck, AlertTriangle } from 'lucide-react';

export const EAMControlCanvas = () => {
  const canvasRef = useRef(null);
  const [isRunning, setIsRunning] = useState(true);
  const [speed, setSpeed] = useState(1.0);
  const [selectedAsset, setSelectedAsset] = useState('Hydraulic Pump Unit #14');
  const [vibration, setVibration] = useState(0.82);
  const [oilPurity, setOilPurity] = useState(99.4);
  const [pmCompliance, setPmCompliance] = useState(98.7);
  const [mtbf, setMtbf] = useState(1420);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let tick = 0;

    const render = () => {
      if (isRunning) tick += 0.05 * speed;

      const width = canvas.width;
      const height = canvas.height;

      // Background grid
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Hydraulic Pump / Industrial Asset Schematic
      const centerX = width / 3;
      const centerY = height / 2;

      // Main Outer Housing
      ctx.strokeStyle = '#00C4EE';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 90, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(0, 196, 238, 0.05)';
      ctx.fill();

      // Rotating Impeller Gear
      const gearTeeth = 8;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(tick);
      ctx.fillStyle = '#0284C7';
      for (let i = 0; i < gearTeeth; i++) {
        ctx.rotate((Math.PI * 2) / gearTeeth);
        ctx.fillRect(-8, -75, 16, 25);
      }
      ctx.restore();

      // Inner Shaft Core
      ctx.fillStyle = '#FFD100';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 25, 0, Math.PI * 2);
      ctx.fill();

      // Fluid Pipe Inflow
      ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 2;
      ctx.fillRect(40, centerY - 20, centerX - 130, 40);
      ctx.strokeRect(40, centerY - 20, centerX - 130, 40);

      // Fluid Pipe Outflow
      ctx.fillRect(centerX + 90, centerY - 20, 180, 40);
      ctx.strokeRect(centerX + 90, centerY - 20, 180, 40);

      // Moving Lubricant Molecules
      ctx.fillStyle = '#00C4EE';
      for (let p = 0; p < 6; p++) {
        const px = ((tick * 40 + p * 30) % 180) + centerX + 90;
        ctx.beginPath();
        ctx.arc(px, centerY + Math.sin(tick + p) * 6, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Real-time Vibration Spectrum Waveform (Right Panel Canvas)
      const waveX = width - 240;
      const waveY = 80;
      const waveW = 200;
      const waveH = 100;

      ctx.fillStyle = 'rgba(17, 24, 39, 0.8)';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.fillRect(waveX, waveY, waveW, waveH);
      ctx.strokeRect(waveX, waveY, waveW, waveH);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px Inter, sans-serif';
      ctx.fillText('VIBRATION SPECTRUM (ISO 10816)', waveX + 10, waveY - 8);

      // Draw Wave
      ctx.strokeStyle = '#00C4EE';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < waveW; i++) {
        const vx = waveX + i;
        const vy = waveY + waveH / 2 + Math.sin(tick * 3 + i * 0.08) * (vibration * 15) + Math.cos(tick * 5 + i * 0.12) * 5;
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.stroke();

      // Real-time Oil Purity & Temperature Gauge
      const gaugeX = width - 240;
      const gaugeY = 230;
      ctx.fillStyle = 'rgba(17, 24, 39, 0.8)';
      ctx.fillRect(gaugeX, gaugeY, waveW, 100);
      ctx.strokeRect(gaugeX, gaugeY, waveW, 100);

      ctx.fillStyle = '#94A3B8';
      ctx.fillText('OIL LUBRICANT CLEANLINESS', gaugeX + 10, gaugeY - 8);

      // Progress bar oil
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(gaugeX + 15, gaugeY + 35, 170, 16);
      ctx.fillStyle = '#10B981';
      ctx.fillRect(gaugeX + 15, gaugeY + 35, (oilPurity / 100) * 170, 16);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 12px Inter';
      ctx.fillText(`ISO 4406: 14/12/9 (${oilPurity}%)`, gaugeX + 15, gaugeY + 75);

      // Operational Status Box
      ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
      ctx.strokeStyle = '#10B981';
      ctx.fillRect(40, height - 70, 260, 45);
      ctx.strokeRect(40, height - 70, 260, 45);
      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 13px Outfit, sans-serif';
      ctx.fillText('✓ STATUS: OPTIMAL PREDICTIVE HEALTH', 55, height - 42);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isRunning, speed, vibration, oilPurity]);

  return (
    <div className="glass-card" style={{ padding: '24px', overflow: 'hidden' }}>
      {/* Header Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap style={{ color: '#00C4EE', width: '20px', height: '20px' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>EAM Real-Time Telemetry Simulator</h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
            Interactive vibration, oil purity, and thermal monitoring for critical plant equipment.
          </p>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <select
            value={selectedAsset}
            onChange={(e) => setSelectedAsset(e.target.value)}
            style={{ width: '220px', background: '#0F172A', borderColor: '#1E293B' }}
          >
            <option value="Hydraulic Pump Unit #14">Hydraulic Pump Unit #14</option>
            <option value="Main Conveyor Drive Gearbox">Main Conveyor Drive Gearbox</option>
            <option value="High-Pressure Air Compressor #03">Air Compressor #03</option>
            <option value="Cooling Tower Fan Bearing #09">Cooling Fan Bearing #09</option>
          </select>

          <button
            onClick={() => setIsRunning(!isRunning)}
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
          >
            {isRunning ? <Pause style={{ width: '16px', height: '16px' }} /> : <Play style={{ width: '16px', height: '16px' }} />}
            {isRunning ? 'Pause' : 'Start'}
          </button>

          <button
            onClick={() => {
              setVibration(0.82);
              setOilPurity(99.4);
              setSpeed(1.0);
            }}
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
          >
            <RefreshCw style={{ width: '16px', height: '16px' }} /> Reset
          </button>
        </div>
      </div>

      {/* HTML5 Canvas Element */}
      <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #1E293B', background: '#0F172A' }}>
        <canvas ref={canvasRef} width={840} height={380} style={{ width: '100%', height: 'auto', display: 'block' }} />
      </div>

      {/* Real-time Metric Cards Bar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '16px',
          marginTop: '20px',
        }}
      >
        <div style={{ background: '#0F172A', padding: '12px 16px', borderRadius: '10px', border: '1px solid #1E293B' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>Vibration Amplitude</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#00C4EE' }}>{vibration} mm/s</span>
        </div>

        <div style={{ background: '#0F172A', padding: '12px 16px', borderRadius: '10px', border: '1px solid #1E293B' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>Oil Lubricant Purity</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10B981' }}>{oilPurity}%</span>
        </div>

        <div style={{ background: '#0F172A', padding: '12px 16px', borderRadius: '10px', border: '1px solid #1E293B' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>PM Compliance Rate</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFD100' }}>{pmCompliance}%</span>
        </div>

        <div style={{ background: '#0F172A', padding: '12px 16px', borderRadius: '10px', border: '1px solid #1E293B' }}>
          <span style={{ fontSize: '0.78rem', color: '#94A3B8', display: 'block' }}>Mean Time Between Failures</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F8FAFC' }}>{mtbf} hrs</span>
        </div>
      </div>
    </div>
  );
};
