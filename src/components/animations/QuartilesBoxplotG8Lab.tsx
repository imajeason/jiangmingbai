'use client';

import React, { useState } from 'react';

export default function QuartilesBoxplotG8Lab() {
  const [maxVal, setMaxVal] = useState<number>(96); // 92 .. 126

  // 11 sorted values: min=58, Q1=68 (3rd), Q2=76 (6th), Q3=86 (9th), max=maxVal (11th)
  const data = [58, 64, 68, 70, 73, 76, 80, 83, 86, 90, maxVal];
  const minVal = 58;
  const q1 = 68;
  const q2 = 76;
  const q3 = 86;
  const iqr = q3 - q1; // 18 (stays constant!)
  const range = maxVal - minVal;

  // Map 50..130 -> svg x in [50..610]
  const toX = (v: number) => 50 + ((v - 50) / 80) * 560;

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
          四分位数与箱线图（11 个排序数据）：Q₁、Q₂、Q₃ 把数据切成 4 等份
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill="#2563eb">
          四分位距 IQR = {iqr}（恒稳！）
        </text>

        {/* Main Boxplot Stage */}
        <rect x="20" y="58" width="624" height="148" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Number axis */}
        <line x1="44" y1="176" x2="618" y2="176" stroke="#64748b" strokeWidth="1.6" />
        {[50, 60, 70, 80, 90, 100, 110, 120, 130].map((v) => (
          <g key={v}>
            <line x1={toX(v)} y1="171" x2={toX(v)} y2="181" stroke="#64748b" strokeWidth="1.2" />
            <text x={toX(v)} y="196" textAnchor="middle" fontSize="10.5" fill="#64748b">
              {v}
            </text>
          </g>
        ))}

        {/* Raw data dots along y=156 */}
        {data.map((v, idx) => {
          const isQ = idx === 2 || idx === 5 || idx === 8;
          const isMax = idx === 10;
          return (
            <circle
              key={idx}
              cx={toX(v)}
              cy="158"
              r={isMax ? 5.5 : isQ ? 5 : 3.5}
              fill={isMax ? '#dc2626' : isQ ? '#2563eb' : '#94a3b8'}
            />
          );
        })}

        {/* Boxplot at y=108 (height 44: y=86..130) */}
        {/* Left whisker: min to Q1 */}
        <line x1={toX(minVal)} y1="108" x2={toX(q1)} y2="108" stroke="#475569" strokeWidth="2.5" />
        <line x1={toX(minVal)} y1="94" x2={toX(minVal)} y2="122" stroke="#475569" strokeWidth="2.5" />
        {/* Right whisker: Q3 to max */}
        <line x1={toX(q3)} y1="108" x2={toX(maxVal)} y2="108" stroke="#dc2626" strokeWidth="2.5" />
        <line x1={toX(maxVal)} y1="94" x2={toX(maxVal)} y2="122" stroke="#dc2626" strokeWidth="2.5" />

        {/* Central Box: Q1 to Q3 (middle 50%) */}
        <rect
          x={toX(q1)}
          y="86"
          width={toX(q3) - toX(q1)}
          height="44"
          rx="4"
          fill="#dbeafe"
          stroke="#2563eb"
          strokeWidth="2.5"
        />
        {/* Median line Q2 */}
        <line x1={toX(q2)} y1="86" x2={toX(q2)} y2="130" stroke="#16a34a" strokeWidth="3.2" />

        {/* Five-number labels */}
        <text x={toX(minVal)} y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
          min={minVal}
        </text>
        <text x={toX(q1)} y="78" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
          Q₁={q1}
        </text>
        <text x={toX(q2)} y="78" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#15803d">
          Q₂={q2}
        </text>
        <text x={toX(q3)} y="78" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1d4ed8">
          Q₃={q3}
        </text>
        <text x={toX(maxVal)} y="80" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#dc2626">
          max={maxVal}
        </text>
        <text x={(toX(q1) + toX(q3)) / 2} y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
          中间 50% 数据（箱宽 IQR = {iqr}）
        </text>

        {/* Bottom explanation cards */}
        <rect x="20" y="216" width="306" height="54" rx="9" fill="#eff6ff" stroke="#93c5fd" />
        <text x="34" y="238" fontSize="12.5" fontWeight="800" fill="#1d4ed8">
          五数概括：58 ｜ 68 ｜ 76 ｜ 86 ｜ {maxVal}
        </text>
        <text x="34" y="258" fontSize="11.5" fill="#334155">
          Q₁=25%处，Q₂=中位数，Q₃=75%处，四段各占 25%
        </text>

        <rect x="338" y="216" width="306" height="54" rx="9" fill="#fef2f2" stroke="#fca5a5" />
        <text x="352" y="238" fontSize="12.5" fontWeight="800" fill="#dc2626">
          极差 = {range}（随极端值猛涨） vs IQR = {iqr}（纹丝不动）
        </text>
        <text x="352" y="258" fontSize="11.5" fill="#334155">
          拖动最大值，右侧须子拉长，但蓝色箱子完全不受影响！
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
        <div style={{ display: 'flex', gap: 6 }}>
          {[94, 110, 126].map((v) => (
            <button
              key={v}
              onClick={() => setMaxVal(v)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: maxVal === v ? '1.5px solid #dc2626' : '1px solid #cbd5e1',
                background: maxVal === v ? '#fef2f2' : '#ffffff',
                color: '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              最大值 = {v}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#dc2626', fontWeight: 700 }}>
          <span>拉动极端最大值 max = {maxVal}</span>
          <input
            type="range"
            min={92}
            max={126}
            step={2}
            value={maxVal}
            onChange={(e) => setMaxVal(parseInt(e.target.value, 10))}
            style={{ width: 150 }}
          />
        </label>
      </div>
    </div>
  );
}
