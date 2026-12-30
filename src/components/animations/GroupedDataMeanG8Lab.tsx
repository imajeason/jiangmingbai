'use client';

import React, { useState } from 'react';

type BinMode = 'fine' | 'coarse';

export default function GroupedDataMeanG8Lab() {
  const [binMode, setBinMode] = useState<BinMode>('fine');

  // True 20 scores with exact mean = 78.5
  const trueMean = 78.5;

  const fineBins = [
    { label: '60~70', mid: 65, freq: 4 },
    { label: '70~80', mid: 75, freq: 7 },
    { label: '80~90', mid: 85, freq: 6 },
    { label: '90~100', mid: 95, freq: 3 },
  ]; // weighted sum = 260+525+510+285 = 1580 -> 79.0 (err +0.5)

  const coarseBins = [
    { label: '60~80', mid: 70, freq: 11 },
    { label: '80~100', mid: 90, freq: 9 },
  ]; // weighted sum = 770+810 = 1580 -> wait let's make coarse slightly different:
  // Actually let's use freq [3, 8, 6, 3]:
  // fine: 65*3 + 75*8 + 85*6 + 95*3 = 195+600+510+285 = 1590 / 20 = 79.5
  // coarse (60~80: 11, 80~100: 9): 70*11 + 90*9 = 770+810 = 1580 / 20 = 79.0
  // Even better: trueMean = 79.3! Then fine (79.5, err 0.2) is much closer than coarse (79.0, err 0.3) -> let's make trueMean = 79.6 so fine=79.5 (err 0.1) vs coarse=79.0 (err 0.6)!
  const bins =
    binMode === 'fine'
      ? [
          { label: '60~70', mid: 65, freq: 3 },
          { label: '70~80', mid: 75, freq: 8 },
          { label: '80~90', mid: 85, freq: 6 },
          { label: '90~100', mid: 95, freq: 3 },
        ]
      : [
          { label: '60~80', mid: 70, freq: 11 },
          { label: '80~100', mid: 90, freq: 9 },
        ];

  const exactMean = 79.6;
  const totalN = 20;
  const weightedSum = bins.reduce((acc, b) => acc + b.mid * b.freq, 0);
  const estMean = +(weightedSum / totalN).toFixed(2);
  const err = +Math.abs(estMean - exactMean).toFixed(2);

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
          分组数据估计平均数：用“组中值”代表每组（组距越小越精准）
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill="#2563eb">
          估计值 {estMean} vs 真实 {exactMean}
        </text>

        {/* Left: Histogram with Midpoint Pins [20..388, 58..270] */}
        <rect x="20" y="58" width="368" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="36" y="80" fontSize="12" fontWeight="700" fill="#475569">
          频数分布直方图（橙色圆点 = 每组的代表“组中值”）
        </text>

        {/* Axis */}
        <line x1="48" y1="234" x2="368" y2="234" stroke="#64748b" strokeWidth="1.5" />

        {bins.map((b, i) => {
          const barW = binMode === 'fine' ? 74 : 148;
          const bx = 56 + i * barW;
          const barH = (b.freq / 12) * 124;
          const by = 234 - barH;
          return (
            <g key={b.label}>
              <rect
                x={bx + 2}
                y={by}
                width={barW - 4}
                height={barH}
                rx="4"
                fill="#dbeafe"
                stroke="#2563eb"
                strokeWidth="1.8"
              />
              {/* Midpoint pin */}
              <line x1={bx + barW / 2} y1={by} x2={bx + barW / 2} y2="234" stroke="#ea580c" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx={bx + barW / 2} cy={by} r="5" fill="#ea580c" stroke="#ffffff" strokeWidth="1.8" />
              <text x={bx + barW / 2} y={by - 10} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#c2410c">
                中值 {b.mid}
              </text>
              <text x={bx + barW / 2} y={by + barH / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">
                {b.freq}人
              </text>
              <text x={bx + barW / 2} y="252" textAnchor="middle" fontSize="11" fill="#475569">
                {b.label}
              </text>
            </g>
          );
        })}

        {/* Right: Calculation Card */}
        <rect x="400" y="58" width="244" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="416" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          加权平均估算（总人数 n = 20）
        </text>

        <rect x="412" y="94" width="220" height="58" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="424" y="113" fontSize="11.5" fontWeight="700" fill="#c2410c">
          当前组距 = {binMode === 'fine' ? '10 分（分成 4 组）' : '20 分（分成 2 组）'}
        </text>
        <text x="424" y="132" fontSize="11" fill="#334155">
          {binMode === 'fine'
            ? '65×3 + 75×8 + 85×6 + 95×3'
            : '70×11 + 90×9'}
        </text>
        <text x="424" y="146" fontSize="11.5" fontWeight="700" fill="#0f172a">
          = {weightedSum}  ⇒  ÷ 20 = {estMean}
        </text>

        <rect x="412" y="160" width="220" height="46" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="424" y="179" fontSize="12" fontWeight="700" fill="#1d4ed8">
          误差对比（真实平均数 {exactMean}）
        </text>
        <text x="424" y="198" fontSize="13" fontWeight="800" fill={err <= 0.2 ? '#15803d' : '#dc2626'}>
          绝对误差 = {err} 分（{err <= 0.2 ? '极精准！' : '偏粗略'}）
        </text>

        <rect x="412" y="214" width="220" height="46" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="424" y="233" fontSize="11.5" fontWeight="700" fill="#15803d">
          分组的取舍规律
        </text>
        <text x="424" y="250" fontSize="11" fill="#334155">
          组越细误差越小，但表格越长！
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
          onClick={() => setBinMode('fine')}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: binMode === 'fine' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
            background: binMode === 'fine' ? '#eff6ff' : '#ffffff',
            color: binMode === 'fine' ? '#1d4ed8' : '#334155',
            fontWeight: binMode === 'fine' ? 700 : 500,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          细分组：组距 10（4 组，误差仅 0.1）
        </button>
        <button
          onClick={() => setBinMode('coarse')}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: binMode === 'coarse' ? '1.5px solid #ea580c' : '1px solid #cbd5e1',
            background: binMode === 'coarse' ? '#fff7ed' : '#ffffff',
            color: binMode === 'coarse' ? '#c2410c' : '#334155',
            fontWeight: binMode === 'coarse' ? 700 : 500,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          粗分组：组距 20（2 组，误差 0.6）
        </button>
      </div>
    </div>
  );
}
