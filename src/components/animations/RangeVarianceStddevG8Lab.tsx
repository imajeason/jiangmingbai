'use client';

import React, { useState } from 'react';

export default function RangeVarianceStddevG8Lab() {
  const [spread, setSpread] = useState<number>(1.0); // 0 .. 3.0

  // Shooter A: 5 shots symmetric around mean 8.0
  const shotsA = [
    +(8 - spread).toFixed(1),
    +(8 - spread / 2).toFixed(1),
    8,
    +(8 + spread / 2).toFixed(1),
    +(8 + spread).toFixed(1),
  ];
  // Shooter B fixed: [6, 7, 8, 9, 10] -> mean 8, range 4, var 2.0
  const varA = +(shotsA.reduce((acc, v) => acc + (v - 8) ** 2, 0) / 5).toFixed(2);
  const stdA = +Math.sqrt(varA).toFixed(2);
  const rangeA = +(2 * spread).toFixed(1);

  const varB = 2.0;
  const moreStable = varA < varB ? 'A' : varA > varB ? 'B' : 'EQ';

  // Plot area [20..404, 58..270]: score 4..12 -> y in [242..82], mean 8 -> y=162
  const toY = (v: number) => 242 - ((v - 4) / 8) * 160;
  const toX = (i: number) => 76 + i * 74;

  const linePts = shotsA.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');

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
          同平均数（8.0 环）比稳定性：方差 s² 越小，折线越平缓越稳定！
        </text>
        <text
          x="630"
          y="35"
          textAnchor="end"
          fontSize="13"
          fontWeight="800"
          fill={moreStable === 'A' ? '#15803d' : moreStable === 'B' ? '#dc2626' : '#2563eb'}
        >
          {moreStable === 'A'
            ? `✓ 甲更稳定（${varA} < 2.0）`
            : moreStable === 'B'
              ? `乙更稳定（甲 ${varA} > 2.0）`
              : '甲乙稳定性完全相同（s² = 2.0）'}
        </text>

        {/* Left: Deviation Plot */}
        <rect x="20" y="58" width="388" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Y axis labels */}
        {[5, 8, 11].map((v) => (
          <g key={v}>
            <line x1="48" y1={toY(v)} x2="394" y2={toY(v)} stroke={v === 8 ? '#dc2626' : '#e2e8f0'} strokeWidth={v === 8 ? 1.8 : 1} strokeDasharray={v === 8 ? '5 4' : ''} />
            <text x="42" y={toY(v) + 4} textAnchor="end" fontSize="11" fontWeight={v === 8 ? 800 : 500} fill={v === 8 ? '#dc2626' : '#64748b'}>
              {v}
            </text>
          </g>
        ))}
        <text x="388" y={toY(8) - 6} textAnchor="end" fontSize="11" fontWeight="700" fill="#dc2626">
          平均线 x̄ = 8.0
        </text>

        {/* Squared deviation vertical bars */}
        {shotsA.map((v, i) => {
          const cx = toX(i);
          const cy = toY(v);
          const my = toY(8);
          return (
            <g key={i}>
              <line x1={cx} y1={my} x2={cx} y2={cy} stroke="#93c5fd" strokeWidth="6" opacity="0.65" />
            </g>
          );
        })}

        {/* Polyline & Points */}
        <polyline points={linePts} fill="none" stroke="#2563eb" strokeWidth="2.8" />
        {shotsA.map((v, i) => (
          <g key={i}>
            <circle cx={toX(i)} cy={toY(v)} r="5.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
            <text x={toX(i)} y={toY(v) + (v >= 8 ? -10 : 17)} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
              {v}
            </text>
            <text x={toX(i)} y="260" textAnchor="middle" fontSize="11" fill="#64748b">
              第{i + 1}枪
            </text>
          </g>
        ))}

        {/* Right: Metrics Dashboard */}
        <rect x="420" y="58" width="224" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="434" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          甲的三项离散指标（乙固定 s²=2）
        </text>

        <rect x="432" y="94" width="200" height="46" rx="8" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="444" y="113" fontSize="11.5" fontWeight="700" fill="#475569">
          ① 极差 = 最大 - 最小
        </text>
        <text x="444" y="132" fontSize="13" fontWeight="800" fill="#0f172a">
          {shotsA[4]} - {shotsA[0]} = {rangeA} 环
        </text>

        <rect
          x="432"
          y="148"
          width="200"
          height="52"
          rx="8"
          fill={moreStable === 'A' ? '#f0fdf4' : '#fef2f2'}
          stroke={moreStable === 'A' ? '#86efac' : '#fca5a5'}
        />
        <text x="444" y="168" fontSize="11.5" fontWeight="700" fill={moreStable === 'A' ? '#15803d' : '#dc2626'}>
          ② 方差 s² = Σ(xᵢ - 8)² ÷ 5
        </text>
        <text x="444" y="189" fontSize="14" fontWeight="800" fill="#0f172a">
          s² = {varA}  （乙为 2.00）
        </text>

        <rect x="432" y="208" width="200" height="50" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="444" y="227" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
          ③ 标准差 s = √s²（同单位）
        </text>
        <text x="444" y="247" fontSize="13" fontWeight="800" fill="#0f172a">
          s = {stdA} 环
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {[
            [0, '零波动 (s²=0)'],
            [1, '较稳定 (s²=0.5)'],
            [2, '与乙齐平 (s²=2)'],
            [3, '剧烈波动 (s²=4.5)'],
          ].map(([v, lbl]) => (
            <button
              key={v as number}
              onClick={() => setSpread(v as number)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: Math.abs(spread - (v as number)) < 0.01 ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: Math.abs(spread - (v as number)) < 0.01 ? '#eff6ff' : '#ffffff',
                color: '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>波动幅度 ±{spread.toFixed(1)}</span>
          <input
            type="range"
            min={0}
            max={3}
            step={0.5}
            value={spread}
            onChange={(e) => setSpread(parseFloat(e.target.value))}
            style={{ width: 130 }}
          />
        </label>
      </div>
    </div>
  );
}
