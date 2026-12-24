'use client';

import React, { useState } from 'react';

const CASES = [
  { label: '1.8', min: 1.75, max: 1.85, place: '十分位（0.1）', sig: '2 位（1, 8）' },
  { label: '1.80', min: 1.795, max: 1.805, place: '百分位（0.01）', sig: '3 位（1, 8, 0）' },
  { label: '3.2 万', min: 31500, max: 32500, place: '千位（还原为 32000，2 在千位！）', sig: '2 位（3, 2）' },
  { label: '1.5 × 10⁴', min: 14500, max: 15500, place: '千位（还原为 15000，5 在千位！）', sig: '2 位（1, 5）' },
];

export default function ApproxSigFigsG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {CASES.map((item, i) => (
          <button
            key={item.label}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#2563eb' : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 13.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            近似数 {item.label}
          </button>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 440 96" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={30} y1={52} x2={410} y2={52} stroke="#94a3b8" strokeWidth={2.5} />
          <rect x={110} y={40} width={220} height={24} rx={6} fill="#bfdbfe" stroke="#2563eb" strokeWidth={2} />
          <circle cx={110} cy={52} r={5.5} fill="#2563eb" />
          <circle cx={330} cy={52} r={5.5} fill="#ffffff" stroke="#2563eb" strokeWidth={2.5} />
          <text x={220} y={24} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">
            准确值 x 所在的真实范围：{c.min} ≤ x &lt; {c.max}
          </text>
          <text x={110} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">{c.min}（含）</text>
          <text x={330} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">{c.max}（不含）</text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
        <div style={{ background: '#eff6ff', borderRadius: 10, padding: 12, fontSize: 13.5, color: '#1e3a8a' }}>
          <strong>精确到：</strong>{c.place}
        </div>
        <div style={{ background: '#ecfdf5', borderRadius: 10, padding: 12, fontSize: 13.5, color: '#065f46' }}>
          <strong>有效数字：</strong>{c.sig}
        </div>
      </div>
    </div>
  );
}
