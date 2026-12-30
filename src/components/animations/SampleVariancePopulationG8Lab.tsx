'use client';

import React, { useState } from 'react';

// 4 seeded sample draws of 6 parts (target diameter = 10.00 mm)
const DRAWS = [
  {
    a: [9.98, 10.01, 10.0, 9.99, 10.02, 10.0],
    b: [9.88, 10.12, 9.92, 10.08, 9.94, 10.06],
  },
  {
    a: [10.01, 9.99, 10.0, 10.02, 9.98, 10.0],
    b: [10.15, 9.85, 10.04, 9.96, 10.1, 9.9],
  },
  {
    a: [9.99, 10.0, 10.01, 10.0, 9.99, 10.01],
    b: [9.9, 10.1, 9.86, 10.14, 9.95, 10.05],
  },
  {
    a: [10.02, 9.98, 10.01, 9.99, 10.0, 10.0],
    b: [9.89, 10.11, 9.93, 10.07, 10.09, 9.91],
  },
];

function calcVar(arr: number[]) {
  const mean = arr.reduce((s, v) => s + v, 0) / arr.length;
  const v = arr.reduce((s, x) => s + (x - mean) ** 2, 0) / arr.length;
  return +v.toFixed(5);
}

export default function SampleVariancePopulationG8Lab() {
  const [drawIdx, setDrawIdx] = useState<number>(0);
  const { a, b } = DRAWS[drawIdx];
  const varA = calcVar(a);
  const varB = calcVar(b);

  // Map 9.80..10.20 -> x in [60..590]
  const toX = (v: number) => 60 + ((v - 9.8) / 0.4) * 530;

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox="0 0 660 285"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
          borderRadius: 12,
          border: '1px solid #e2e8f0',
        }}
      >
        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          精密零件抽检（标准 10.00 mm）：随机各抽 6 件，用样本方差估整批质量
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill="#15803d">
          第 {drawIdx + 1} 次抽检：甲机床更稳定 ✓
        </text>

        {/* Tolerance Gauge Stage */}
        <rect x="20" y="58" width="624" height="146" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Green acceptable zone 9.95..10.05 */}
        <rect x={toX(9.95)} y="66" width={toX(10.05) - toX(9.95)} height="122" fill="#f0fdf4" />
        <line x1={toX(10.0)} y1="66" x2={toX(10.0)} y2="188" stroke="#16a34a" strokeWidth="2" strokeDasharray="5 4" />
        <text x={toX(10.0)} y="80" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803d">
          标准尺寸 10.00 mm
        </text>

        {/* Axis ticks */}
        {[9.85, 9.95, 10.0, 10.05, 10.15].map((v) => (
          <text key={v} x={toX(v)} y="198" textAnchor="middle" fontSize="10.5" fill="#64748b">
            {v.toFixed(2)}
          </text>
        ))}

        {/* Machine A dots */}
        <text x="30" y="114" fontSize="12.5" fontWeight="800" fill="#2563eb">甲机床</text>
        <line x1="84" y1="110" x2="620" y2="110" stroke="#e2e8f0" strokeWidth="1.5" />
        {a.map((v, i) => (
          <circle key={`a${i}`} cx={toX(v)} cy="110" r="6" fill="#2563eb" opacity="0.85" stroke="#ffffff" strokeWidth="1.5" />
        ))}

        {/* Machine B dots */}
        <text x="30" y="160" fontSize="12.5" fontWeight="800" fill="#ea580c">乙机床</text>
        <line x1="84" y1="156" x2="620" y2="156" stroke="#e2e8f0" strokeWidth="1.5" />
        {b.map((v, i) => (
          <circle key={`b${i}`} cx={toX(v)} cy="156" r="6" fill="#ea580c" opacity="0.85" stroke="#ffffff" strokeWidth="1.5" />
        ))}

        {/* Bottom Verdict Cards */}
        <rect x="20" y="214" width="304" height="56" rx="9" fill="#eff6ff" stroke="#93c5fd" />
        <text x="34" y="236" fontSize="13" fontWeight="800" fill="#1d4ed8">
          甲机床样本：均径 10.00 ｜ 方差 s² = {varA}
        </text>
        <text x="34" y="256" fontSize="11.5" fill="#334155">
          6 个样本全落在绿色精密区 ⇒ 估计整批零件极稳定！
        </text>

        <rect x="340" y="214" width="304" height="56" rx="9" fill="#fff7ed" stroke="#fdba74" />
        <text x="354" y="236" fontSize="13" fontWeight="800" fill="#c2410c">
          乙机床样本：均径 10.00 ｜ 方差 s² = {varB}
        </text>
        <text x="354" y="256" fontSize="11.5" fill="#334155">
          样本方差远大于甲 ⇒ 估计整批尺寸波动大、需检修！
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        <button
          onClick={() => setDrawIdx((i) => (i + 1) % DRAWS.length)}
          style={{
            padding: '7px 16px',
            borderRadius: 8,
            border: 'none',
            background: '#2563eb',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          🎲 重新随机抽检 6 个零件（当前第 {drawIdx + 1}/4 批）
        </button>
      </div>
    </div>
  );
}
