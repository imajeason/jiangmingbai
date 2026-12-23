'use client';

import React, { useState, useEffect } from 'react';

export default function CircleBasicsLab() {
  const [radius, setRadius] = useState<number>(62);
  const [angleDeg, setAngleDeg] = useState<number>(35);
  const [showSymmetry, setShowSymmetry] = useState<boolean>(false);
  const [showChord, setShowChord] = useState<boolean>(false);
  const [drawing, setDrawing] = useState<boolean>(false);
  const [sweepDeg, setSweepDeg] = useState<number>(360);

  useEffect(() => {
    if (!drawing) return;
    const timer = window.setInterval(() => {
      setSweepDeg((d) => {
        if (d + 6 >= 360) {
          setDrawing(false);
          return 360;
        }
        return d + 6;
      });
    }, 25);
    return () => window.clearInterval(timer);
  }, [drawing]);

  const startCompass = () => {
    setSweepDeg(0);
    setDrawing(true);
  };

  const cx = 180;
  const cy = 122;
  const rad = (angleDeg * Math.PI) / 180;
  const ax = cx + radius * Math.cos(rad);
  const ay = cy - radius * Math.sin(rad);
  const bx = cx - radius * Math.cos(rad);
  const by = cy + radius * Math.sin(rad);

  // Swept arc for compass drawing animation
  const sweepRad = (sweepDeg * Math.PI) / 180;
  const sx = cx + radius * Math.cos(sweepRad);
  const sy = cy - radius * Math.sin(sweepRad);
  const largeSweep = sweepDeg > 180 ? 1 : 0;
  const arcPath =
    sweepDeg >= 360
      ? ''
      : `M ${cx + radius} ${cy} A ${radius} ${radius} 0 ${largeSweep} 0 ${sx} ${sy}`;

  // Non-diameter chord for comparison
  const c1x = cx + radius * Math.cos((135 * Math.PI) / 180);
  const c1y = cy - radius * Math.sin((135 * Math.PI) / 180);
  const c2x = cx + radius * Math.cos((25 * Math.PI) / 180);
  const c2y = cy - radius * Math.sin((25 * Math.PI) / 180);
  const chordLenCm = ((Math.hypot(c2x - c1x, c2y - c1y)) / 20).toFixed(1);

  const rCm = (radius / 20).toFixed(1);
  const dCm = ((radius * 2) / 20).toFixed(1);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 12 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>半径 r = {rCm} cm（圆规张开距离）</div>
          <input type="range" min={30} max={88} value={radius} onChange={(e) => setRadius(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>旋转直径方向：{angleDeg}°</div>
          <input type="range" min={0} max={180} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10, justifyContent: 'flex-end' }}>
        <button
          onClick={startCompass}
          style={{
            padding: '5px 12px',
            borderRadius: 999,
            border: 'none',
            background: '#059669',
            color: '#fff',
            fontSize: 12.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {drawing ? '画圆中…' : '模拟圆规画圆'}
        </button>
        <button
          onClick={() => setShowChord((s) => !s)}
          style={{
            padding: '5px 12px',
            borderRadius: 999,
            border: '1px solid #c4b5fd',
            background: showChord ? '#7c3aed' : '#f5f3ff',
            color: showChord ? '#fff' : '#6d28d9',
            fontSize: 12.5,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {showChord ? '隐藏对比弦' : '对比：直径最长'}
        </button>
        <button
          onClick={() => setShowSymmetry((s) => !s)}
          style={{
            padding: '5px 12px',
            borderRadius: 999,
            border: '1px solid #93c5fd',
            background: showSymmetry ? '#2563eb' : '#eff6ff',
            color: showSymmetry ? '#fff' : '#1d4ed8',
            fontSize: 12.5,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {showSymmetry ? '隐藏对称轴' : '显示无数条对称轴'}
        </button>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', textAlign: 'center' }}>
        <svg viewBox="0 0 360 244" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {showSymmetry &&
            [0, 30, 60, 90, 120, 150].map((deg) => {
              const a = (deg * Math.PI) / 180;
              const len = radius + 22;
              return (
                <line
                  key={deg}
                  x1={cx - len * Math.cos(a)}
                  y1={cy + len * Math.sin(a)}
                  x2={cx + len * Math.cos(a)}
                  y2={cy - len * Math.sin(a)}
                  stroke="#94a3b8"
                  strokeWidth={1.2}
                  strokeDasharray="5 4"
                />
              );
            })}

          {sweepDeg >= 360 ? (
            <circle cx={cx} cy={cy} r={radius} fill="#dbeafe" fillOpacity={0.45} stroke="#1d4ed8" strokeWidth={2.5} />
          ) : (
            <>
              <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="4 4" />
              {sweepDeg > 0 && <path d={arcPath} fill="none" stroke="#1d4ed8" strokeWidth={3} />}
              {/* Compass leg line */}
              <line x1={cx} y1={cy} x2={sx} y2={sy} stroke="#059669" strokeWidth={2.5} />
              <circle cx={sx} cy={sy} r={4.5} fill="#059669" />
            </>
          )}

          {showChord && (
            <>
              <line x1={c1x} y1={c1y} x2={c2x} y2={c2y} stroke="#7c3aed" strokeWidth={2.5} strokeDasharray="6 3" />
              <text x={(c1x + c2x) / 2} y={(c1y + c2y) / 2 - 7} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#6d28d9">
                普通弦={chordLenCm}cm &lt; d
              </text>
            </>
          )}

          {/* Diameter & Radius */}
          <line x1={bx} y1={by} x2={ax} y2={ay} stroke="#f59e0b" strokeWidth={3} />
          <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#ef4444" strokeWidth={3.5} />
          <circle cx={cx} cy={cy} r={4.5} fill="#0f172a" />
          <circle cx={ax} cy={ay} r={4} fill="#ef4444" />
          <circle cx={bx} cy={by} r={4} fill="#f59e0b" />
          <text x={cx + 8} y={cy + 16} fontSize={12.5} fontWeight={800} fill="#0f172a">O</text>
          <text x={(cx + ax) / 2} y={(cy + ay) / 2 - 8} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b91c1c">r={rCm}</text>
          <text x={(cx + bx) / 2} y={(cy + by) / 2 + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">r={rCm}</text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' }}>
        <span>半径 <strong>r = {rCm} cm</strong></span>
        <span>直径 <strong>d = 2r = {dCm} cm</strong></span>
        <span>对称轴：<strong>无数条</strong>（过圆心的直线）</span>
      </div>
    </div>
  );
}
