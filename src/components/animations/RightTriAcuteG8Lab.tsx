'use client';

import React, { useState } from 'react';

export default function RightTriAcuteG8Lab() {
  const [angleA, setAngleA] = useState<number>(35);
  const [showAlt, setShowAlt] = useState<boolean>(true);
  const angleB = 90 - angleA;

  // Right triangle with C on semicircle over AB for classic "double perpendicular" model
  const ax = 86;
  const ay = 204;
  const bx = 336;
  const by = 204;
  const R = 125;
  const mx = 211;
  const theta = (2 * angleB * Math.PI) / 180;
  const topCx = mx + R * Math.cos(Math.PI - theta);
  const topCy = ay - R * Math.sin(Math.PI - theta);
  const dx = topCx;
  const dy = ay;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          Rt△ABC 两锐角互余（∠A + ∠B = 90°）与高频“双垂直”模型
        </text>

        <polygon points={`${ax},${ay} ${bx},${by} ${topCx},${topCy}`} fill="rgba(59, 130, 246, 0.12)" stroke="#1e293b" strokeWidth={2.5} />

        {/* Altitude CD */}
        {showAlt && (
          <g>
            <line x1={topCx} y1={topCy} x2={dx} y2={dy} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="5 3" />
            <rect x={dx} y={dy - 12} width={12} height={12} fill="none" stroke="#e11d48" strokeWidth={1.6} />
            <text x={dx} y={dy + 18} textAnchor="middle" fontSize={12} fontWeight={900} fill="#be123c">D</text>
            <text x={topCx - 22} y={topCy + 34} fontSize={11.5} fontWeight={800} fill="#ea580c">{angleB}°</text>
            <text x={topCx + 10} y={topCy + 34} fontSize={11.5} fontWeight={800} fill="#2563eb">{angleA}°</text>
          </g>
        )}

        <text x={ax - 12} y={ay + 12} fontSize={13} fontWeight={900} fill="#2563eb">A ({angleA}°)</text>
        <text x={bx - 16} y={by + 16} fontSize={13} fontWeight={900} fill="#ea580c">B ({angleB}°)</text>
        <text x={topCx} y={topCy - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1e293b">C (90°)</text>

        {/* Right info box */}
        <rect x={378} y={48} width={248} height={184} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={502} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">互余与同角余角相等</text>
        <text x={502} y={106} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1d4ed8">
          ∠A + ∠B = {angleA}° + {angleB}° = 90°
        </text>
        <rect x={394} y={122} width={216} height={94} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={502} y={144} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">双垂直必背结论：</text>
        <text x={502} y={168} textAnchor="middle" fontSize={13} fontWeight={800} fill="#ea580c">∠ACD = ∠B = {angleB}°</text>
        <text x={502} y={192} textAnchor="middle" fontSize={13} fontWeight={800} fill="#2563eb">∠BCD = ∠A = {angleA}°</text>
        <text x={502} y={210} textAnchor="middle" fontSize={11} fontWeight={600} fill="#047857">（依据：同角的余角相等）</text>

        <rect x={36} y={242} width={588} height={32} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={263} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          逆用判定：只要三角形里有两个角加起来等于 90°，它就一定是直角三角形！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#2563eb' }}>
          调节 ∠A = {angleA}°（∠B 自动 = {angleB}°）
          <input type="range" min={20} max={70} step={5} value={angleA} onChange={(e) => setAngleA(Number(e.target.value))} />
        </label>
        <button
          type="button"
          onClick={() => setShowAlt((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #e11d48',
            background: showAlt ? '#fff1f2' : '#ffffff',
            color: '#be123c',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showAlt ? '隐藏斜边高 CD' : '显示双垂直高 CD'}
        </button>
      </div>
    </div>
  );
}
