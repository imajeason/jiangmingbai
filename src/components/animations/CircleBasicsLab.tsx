'use client';

import React, { useState } from 'react';

export default function CircleBasicsLab() {
  const [radius, setRadius] = useState<number>(62);
  const [angleDeg, setAngleDeg] = useState<number>(35);
  const [showSymmetry, setShowSymmetry] = useState<boolean>(false);

  const cx = 180;
  const cy = 120;
  const rad = (angleDeg * Math.PI) / 180;
  const ax = cx + radius * Math.cos(rad);
  const ay = cy - radius * Math.sin(rad);
  const bx = cx - radius * Math.cos(rad);
  const by = cy + radius * Math.sin(rad);

  const rCm = (radius / 20).toFixed(1);
  const dCm = ((radius * 2) / 20).toFixed(1);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>半径 r = {rCm} cm（圆规张开距离）</div>
          <input type="range" min={30} max={90} value={radius} onChange={(e) => setRadius(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>旋转直径方向：{angleDeg}°</div>
          <input type="range" min={0} max={180} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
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
        <svg viewBox="0 0 360 240" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {showSymmetry &&
            [0, 30, 60, 90, 120, 150].map((deg) => {
              const a = (deg * Math.PI) / 180;
              const len = radius + 24;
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
          <circle cx={cx} cy={cy} r={radius} fill="#dbeafe" fillOpacity={0.45} stroke="#1d4ed8" strokeWidth={2.5} />
          {/* Diameter */}
          <line x1={bx} y1={by} x2={ax} y2={ay} stroke="#f59e0b" strokeWidth={3} />
          {/* Radius OA */}
          <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="#ef4444" strokeWidth={3.5} />
          <circle cx={cx} cy={cy} r={4.5} fill="#0f172a" />
          <circle cx={ax} cy={ay} r={4} fill="#ef4444" />
          <circle cx={bx} cy={by} r={4} fill="#f59e0b" />
          <text x={cx + 8} y={cy + 16} fontSize={13} fontWeight={800} fill="#0f172a">O（圆心）</text>
          <text x={(cx + ax) / 2 + 6} y={(cy + ay) / 2 - 8} fontSize={13} fontWeight={800} fill="#b91c1c">r={rCm}</text>
          <text x={(cx + bx) / 2 - 22} y={(cy + by) / 2 + 16} fontSize={12.5} fontWeight={700} fill="#b45309">r={rCm}</text>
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
