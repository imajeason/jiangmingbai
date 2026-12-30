'use client';

import React, { useState } from 'react';

export default function ArithmeticMeanG8Lab() {
  const [x5, setX5] = useState<number>(95);

  const scores = [76, 82, 84, 78, x5];
  const sum = scores.reduce((a, b) => a + b, 0);
  const mean = +(sum / scores.length).toFixed(1);

  // Bar area [30..410, 76..238]: value 40..120 -> y in [236..86]
  const toY = (v: number) => 236 - ((v - 40) / 80) * 148;
  const meanY = toY(mean);

  const aboveSum = scores.filter((s) => s > mean).reduce((acc, s) => acc + (s - mean), 0);
  const belowSum = scores.filter((s) => s < mean).reduce((acc, s) => acc + (mean - s), 0);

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
          算术平均数：“移多补少”拉平基准线（绿色高出 = 橙色缺少）
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13.5" fontWeight="800" fill="#dc2626">
          平均数 x̄ = {mean} 分
        </text>

        {/* Left: Bar Chart [20..416, 58..270] */}
        <rect x="20" y="58" width="396" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <line x1="48" y1="236" x2="398" y2="236" stroke="#64748b" strokeWidth="1.5" />

        {scores.map((s, i) => {
          const bx = 66 + i * 66;
          const by = toY(s);
          const isLast = i === 4;
          const isAbove = s > mean;
          return (
            <g key={i}>
              {/* Base bar */}
              <rect
                x={bx}
                y={Math.max(by, meanY)}
                width="40"
                height={Math.max(0, 236 - Math.max(by, meanY))}
                rx="4"
                fill={isLast ? '#93c5fd' : '#cbd5e1'}
              />
              {/* Excess above mean (green) */}
              {isAbove && (
                <rect
                  x={bx}
                  y={by}
                  width="40"
                  height={Math.max(0, meanY - by)}
                  rx="4"
                  fill="#4ade80"
                />
              )}
              {/* Deficit below mean (dashed orange box) */}
              {!isAbove && mean - s > 0.05 && (
                <rect
                  x={bx}
                  y={meanY}
                  width="40"
                  height={Math.max(0, by - meanY)}
                  rx="4"
                  fill="#fed7aa"
                  stroke="#ea580c"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
              )}
              <text x={bx + 20} y={by - 6} textAnchor="middle" fontSize="12" fontWeight="800" fill={isLast ? '#1d4ed8' : '#0f172a'}>
                {s}
              </text>
              <text x={bx + 20} y="254" textAnchor="middle" fontSize="11" fontWeight={isLast ? 800 : 500} fill={isLast ? '#1d4ed8' : '#64748b'}>
                {isLast ? '第5人(调)' : `第${i + 1}人`}
              </text>
            </g>
          );
        })}

        {/* Mean horizontal dashed line */}
        <line x1="42" y1={meanY} x2="404" y2={meanY} stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 4" />
        <rect x="314" y={meanY - 22} width="92" height="19" rx="4" fill="#dc2626" />
        <text x="360" y={meanY - 9} textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
          平均线 {mean}
        </text>

        {/* Right: Formula & Deviation Balance */}
        <rect x="428" y="58" width="216" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="442" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          平均数的本质与敏感性
        </text>

        <rect x="440" y="94" width="192" height="50" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="452" y="113" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
          总分 ÷ 人数 = 平均数
        </text>
        <text x="452" y="133" fontSize="13" fontWeight="800" fill="#0f172a">
          {sum} ÷ 5 = {mean}
        </text>

        <rect x="440" y="152" width="192" height="52" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="452" y="172" fontSize="11.5" fontWeight="700" fill="#15803d">
          移多补少守恒（偏差和 = 0）
        </text>
        <text x="452" y="192" fontSize="12" fontWeight="700" fill="#0f172a">
          多出 +{aboveSum.toFixed(1)} = 缺少 -{belowSum.toFixed(1)}
        </text>

        <rect x="440" y="212" width="192" height="48" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="452" y="231" fontSize="11.5" fontWeight="700" fill="#c2410c">
          极端值拉扯效应
        </text>
        <text x="452" y="249" fontSize="11" fill="#334155">
          拖动第 5 人，红线立刻跟着跑！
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
          {[45, 80, 115].map((v) => (
            <button
              key={v}
              onClick={() => setX5(v)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: x5 === v ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: x5 === v ? '#eff6ff' : '#ffffff',
                color: '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {v === 45 ? '极低分 45' : v === 80 ? '居中 80' : '极高分 115'}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#1d4ed8', fontWeight: 700 }}>
          <span>第 5 人成绩 = {x5} 分</span>
          <input
            type="range"
            min={45}
            max={115}
            step={5}
            value={x5}
            onChange={(e) => setX5(parseInt(e.target.value, 10))}
            style={{ width: 150 }}
          />
        </label>
      </div>
    </div>
  );
}
