'use client';

import React, { useState, useEffect } from 'react';

export default function ConeBasicsLab() {
  const [view, setView] = useState<'solid' | 'rotate' | 'net'>('solid');
  const [radius, setRadius] = useState<number>(3);
  const [height, setHeight] = useState<number>(6);
  const [spinDeg, setSpinDeg] = useState<number>(0);
  const [spinning, setSpinning] = useState<boolean>(false);

  useEffect(() => {
    if (view !== 'rotate' || !spinning) return;
    const timer = window.setInterval(() => {
      setSpinDeg((d) => (d + 6) % 360);
    }, 30);
    return () => window.clearInterval(timer);
  }, [view, spinning]);

  const slant = Math.round(Math.sqrt(radius * radius + height * height) * 100) / 100;
  const sectorDeg = Math.min(355, Math.max(15, Math.round((radius / slant) * 360)));
  const baseCirc = Math.round(2 * 3.14 * radius * 100) / 100;

  // Dynamic solid & rotate dimensions (anchored at bottomY)
  const cx = 170;
  const bottomY = 172;
  const rPx = Math.min(82, Math.max(20, radius * 16));
  const ryPx = Math.round(rPx * 0.28);
  const hPx = Math.min(132, Math.max(36, height * 11));
  const apexY = bottomY - hPx;

  // Exact animated triangle projection in 'rotate' view
  const spinRad = (spinDeg * Math.PI) / 180;
  const triTipX = cx + Math.round(rPx * Math.cos(spinRad));
  const triTipY = bottomY + Math.round(ryPx * Math.sin(spinRad));

  // Mathematically exact unfolded sector net dimensions
  const maxSlant = Math.sqrt(5 * 5 + 12 * 12); // 13
  const netScale = 96 / maxSlant;
  const netSlantPx = Math.max(44, Math.round(slant * netScale * 1.15));
  const netBaseR = Math.max(10, Math.round(radius * netScale * 1.15));
  const apexNetX = 170;
  const apexNetY = 24;
  const halfAngle = ((sectorDeg / 2) * Math.PI) / 180;
  const sX0 = apexNetX - netSlantPx * Math.sin(halfAngle);
  const sY0 = apexNetY + netSlantPx * Math.cos(halfAngle);
  const sX1 = apexNetX + netSlantPx * Math.sin(halfAngle);
  const sY1 = apexNetY + netSlantPx * Math.cos(halfAngle);
  const largeArc = sectorDeg > 180 ? 1 : 0;
  const sectorPath = `M ${apexNetX} ${apexNetY} L ${sX0} ${sY0} A ${netSlantPx} ${netSlantPx} 0 ${largeArc} 0 ${sX1} ${sY1} Z`;
  const netCircleY = Math.min(200, Math.max(apexNetY + netSlantPx + netBaseR + 8, sY0 + netBaseR + 10));

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {([
            ['solid', '立体圆锥与高'],
            ['rotate', '直角三角形旋转'],
            ['net', '侧面展开图（扇形）'],
          ] as const).map(([k, label]) => (
            <button
              key={k}
              onClick={() => {
                setView(k);
                if (k !== 'rotate') setSpinning(false);
              }}
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                border: view === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: view === k ? '#2563eb' : '#f8fafc',
                color: view === k ? '#fff' : '#0f172a',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {view === 'rotate' && (
          <button
            onClick={() => setSpinning((s) => !s)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: 'none',
              background: spinning ? '#dc2626' : '#059669',
              color: '#fff',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {spinning ? '暂停旋转' : '开始旋转一周'}
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>底面半径 r = {radius} cm</div>
          <input type="range" min={1} max={5} value={radius} onChange={(e) => setRadius(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>圆锥的高 h = {height} cm</div>
          <input type="range" min={3} max={12} value={height} onChange={(e) => setHeight(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        {view === 'solid' && (
          <svg viewBox="0 0 360 220" style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block', margin: '0 auto' }}>
            <ellipse cx={cx} cy={bottomY} rx={rPx} ry={ryPx} fill="#bfdbfe" stroke="#1e3a8a" strokeWidth={2} />
            <path d={`M ${cx - rPx} ${bottomY} L ${cx} ${apexY} L ${cx + rPx} ${bottomY}`} fill="#93c5fd" fillOpacity={0.72} stroke="#1e3a8a" strokeWidth={2.5} />
            {/* True height line */}
            <line x1={cx} y1={apexY} x2={cx} y2={bottomY} stroke="#ef4444" strokeWidth={3} strokeDasharray="6 4" />
            {/* Right-angle marker */}
            <rect x={cx} y={bottomY - 11} width={11} height={11} fill="none" stroke="#ef4444" strokeWidth={1.8} />
            {/* Radius line */}
            <line x1={cx} y1={bottomY} x2={cx + rPx} y2={bottomY} stroke="#0f172a" strokeWidth={2} />
            <circle cx={cx} cy={apexY} r={4.5} fill="#0f172a" />
            <circle cx={cx} cy={bottomY} r={4} fill="#ef4444" />
            <text x={cx + 10} y={Math.max(16, apexY + 4)} fontSize={12} fontWeight={800} fill="#0f172a">
              顶点（1 个）
            </text>
            <text x={cx - 8} y={Math.round((apexY + bottomY) / 2 + 4)} textAnchor="end" fontSize={12.5} fontWeight={800} fill="#b91c1c">
              h={height}cm
            </text>
            <text x={cx + rPx / 2} y={bottomY - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#0f172a">
              r={radius}cm
            </text>
            <text x={cx + rPx / 2 + 16} y={Math.round((apexY + bottomY) / 2 - 4)} fontSize={11.5} fontWeight={700} fill="#475569">
              母线 l={slant}cm
            </text>
            <text x={cx} y={Math.min(214, bottomY + ryPx + 18)} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a">
              底面：1 个圆（周长 {baseCirc} cm）
            </text>
          </svg>
        )}

        {view === 'rotate' && (
          <svg viewBox="0 0 360 220" style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block', margin: '0 auto' }}>
            {/* Swept base ellipse */}
            <ellipse cx={cx} cy={bottomY} rx={rPx} ry={ryPx} fill="#dbeafe" fillOpacity={0.35} stroke="#60a5fa" strokeWidth={2} strokeDasharray="5 4" />
            {/* Ghost cone silhouette */}
            <path d={`M ${cx - rPx} ${bottomY} L ${cx} ${apexY} L ${cx + rPx} ${bottomY}`} fill="#93c5fd" fillOpacity={0.22} stroke="#93c5fd" strokeWidth={1.5} />
            {/* Rotation axis */}
            <line x1={cx} y1={Math.max(12, apexY - 14)} x2={cx} y2={Math.min(202, bottomY + ryPx + 10)} stroke="#ef4444" strokeWidth={2.5} />
            {/* Rotating right triangle */}
            <polygon points={`${cx},${apexY} ${cx},${bottomY} ${triTipX},${triTipY}`} fill="#fde68a" fillOpacity={0.9} stroke="#b45309" strokeWidth={2.5} />
            <circle cx={triTipX} cy={triTipY} r={4} fill="#b45309" />
            <text x={cx - 10} y={Math.round((apexY + bottomY) / 2)} textAnchor="end" fontSize={12} fontWeight={700} fill="#b91c1c">
              轴 = 高 {height}cm
            </text>
            <text x={cx} y={Math.min(214, bottomY + ryPx + 20)} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0f172a">
              直角三角形绕直角边转一周（当前 {spinDeg}°）→ 圆锥
            </text>
          </svg>
        )}

        {view === 'net' && (
          <svg viewBox="0 0 340 228" style={{ width: '100%', maxWidth: 400, height: 'auto', display: 'block', margin: '0 auto' }}>
            <path d={sectorPath} fill="#a7f3d0" stroke="#047857" strokeWidth={2.2} />
            <circle cx={apexNetX} cy={netCircleY} r={netBaseR} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={2} />
            <circle cx={apexNetX} cy={apexNetY} r={3.5} fill="#047857" />
            <text x={apexNetX} y={apexNetY + Math.round(netSlantPx * 0.62)} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
              扇形（圆心角 ≈ {sectorDeg}°）
            </text>
            <text x={apexNetX} y={netCircleY + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e3a8a">
              r={radius}
            </text>
            <text x={apexNetX} y={222} textAnchor="middle" fontSize={11.5} fill="#475569" fontWeight={600}>
              扇形半径 = 母线长 {slant}cm；弧长 = 底面圆周长 {baseCirc}cm
            </text>
          </svg>
        )}
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <div>
          <strong>关键数值：</strong>底面半径 r = <strong>{radius} cm</strong>，唯一的高 h = <strong>{height} cm</strong>，侧面斜线（母线）l = <strong>{slant} cm</strong>（明显 <strong>l &gt; h</strong>，别把斜线当成高！）。
        </div>
        <div style={{ fontSize: 12.5, color: '#0369a1' }}>
          <strong>展开规律：</strong>圆锥越“瘦高”，侧面展开扇形的圆心角越小（当前约 <strong>{sectorDeg}°</strong>）；越“矮胖”，扇形张得越开！
        </div>
      </div>
    </div>
  );
}
