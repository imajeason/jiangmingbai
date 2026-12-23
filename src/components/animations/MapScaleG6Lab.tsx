'use client';

import React, { useState } from 'react';

const SCALES = [
  { label: '1 : 100000', kmPerCm: 1, desc: '图上 1 cm = 实际 1 km（100,000 cm）' },
  { label: '1 : 500000', kmPerCm: 5, desc: '图上 1 cm = 实际 5 km（500,000 cm）' },
  { label: '1 : 2000000', kmPerCm: 20, desc: '图上 1 cm = 实际 20 km（2,000,000 cm）' },
  { label: '1 : 5000000', kmPerCm: 50, desc: '图上 1 cm = 实际 50 km（5,000,000 cm）' },
];

export default function MapScaleG6Lab() {
  const [scaleIdx, setScaleIdx] = useState<number>(2);
  const [mapCm, setMapCm] = useState<number>(4);

  const sc = SCALES[scaleIdx];
  const actualKm = mapCm * sc.kmPerCm;
  const barW = Math.min(340, mapCm * 38);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {SCALES.map((s, i) => (
          <button
            key={s.label}
            onClick={() => setScaleIdx(i)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: scaleIdx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: scaleIdx === i ? '#2563eb' : '#f8fafc',
              color: scaleIdx === i ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 12, fontSize: 13.5, marginBottom: 14 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>图上距离：{mapCm} cm（拖动尺子测量！）</div>
        <input type="range" min={1} max={9} value={mapCm} onChange={(e) => setMapCm(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0' }}>
        <svg viewBox="0 0 460 120" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Ruler bar */}
          <line x1={40} y1={52} x2={40 + barW} y2={52} stroke="#2563eb" strokeWidth={5} />
          <circle cx={40} cy={52} r={7} fill="#ef4444" />
          <circle cx={40 + barW} cy={52} r={7} fill="#10b981" />
          <text x={40} y={36} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#991b1b">A市</text>
          <text x={40 + barW} y={36} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">B市</text>
          {/* Ruler tick marks */}
          {Array.from({ length: mapCm + 1 }).map((_, i) => (
            <g key={i}>
              <line x1={40 + i * 38} y1={62} x2={40 + i * 38} y2={74} stroke="#475569" strokeWidth={1.6} />
              <text x={40 + i * 38} y={88} textAnchor="middle" fontSize={11} fill="#475569">{i}cm</text>
            </g>
          ))}
          <text x={230} y={110} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1e3a8a">
            线段比例尺：{sc.desc}
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <div><strong>实际距离（每份数 × 份数）：</strong>{sc.kmPerCm} km × {mapCm} = <strong>{actualKm} km</strong></div>
        <div style={{ fontSize: 12.5, color: '#0369a1' }}><strong>单位换算口诀：</strong>1 km = 1,000 m = <strong>100,000 cm</strong>（去 5 个 0 变 km，加 5 个 0 变 cm！）</div>
      </div>
    </div>
  );
}
