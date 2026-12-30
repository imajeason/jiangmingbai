'use client';

import React, { useState } from 'react';

export default function OutlierMeanVsMedianG8Lab() {
  const [judge7, setJudge7] = useState<number>(4.0); // 3.0 .. 10.0

  // 7 diving judges: 6 normal + 1 controversial
  const raw = [8.5, 8.6, 8.7, 8.8, 8.9, 9.0, judge7];
  const sorted = [...raw].sort((a, b) => a - b);

  const rawMean = +(raw.reduce((a, b) => a + b, 0) / 7).toFixed(2);
  const trimmed = sorted.slice(1, 6);
  const trimMean = +(trimmed.reduce((a, b) => a + b, 0) / 5).toFixed(2);
  const median = sorted[3];

  // Bar scale: 6.0 .. 10.0 -> width 0 .. 260
  const barW = (v: number) => Math.max(18, ((v - 6.0) / 4.0) * 260);
  const isOutlier = judge7 < 7.5 || judge7 > 9.6;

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
          跳水裁判打分实验：7 号争议裁判打 {judge7.toFixed(1)} 分，谁被带偏了？
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill={isOutlier ? '#dc2626' : '#15803d'}>
          {isOutlier ? `⚠ 极端值拉偏原始均分！` : '打分一致，三者几乎重合'}
        </text>

        {/* Top: 7 Judge Cards */}
        <rect x="20" y="58" width="624" height="84" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="36" y="77" fontSize="11.5" fontWeight="700" fill="#475569">
          7 位裁判打分（灰色删除线 = 截尾法去掉的 1 个最高分和 1 个最低分）
        </text>

        {raw.map((score, i) => {
          const x = 36 + i * 86;
          const isJ7 = i === 6;
          const isMin = score === sorted[0] && raw.indexOf(score) === i;
          const isMax = score === sorted[6] && raw.lastIndexOf(score) === i;
          const dropped = isMin || isMax;
          return (
            <g key={i} transform={`translate(${x}, 86)`}>
              <rect
                x="0"
                y="0"
                width="74"
                height="44"
                rx="8"
                fill={isJ7 ? '#fef2f2' : dropped ? '#f1f5f9' : '#eff6ff'}
                stroke={isJ7 ? '#dc2626' : dropped ? '#94a3b8' : '#3b82f6'}
                strokeWidth={isJ7 ? 2.2 : 1.5}
              />
              <text x="37" y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill={isJ7 ? '#dc2626' : '#64748b'}>
                {isJ7 ? '7号(争议)' : `${i + 1}号裁判`}
              </text>
              <text
                x="37"
                y="36"
                textAnchor="middle"
                fontSize="16"
                fontWeight="800"
                fill={isJ7 ? '#dc2626' : dropped ? '#94a3b8' : '#0f172a'}
                textDecoration={dropped ? 'line-through' : 'none'}
              >
                {score.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Bottom: 3 Horizontal Bars Comparison */}
        <rect x="20" y="152" width="624" height="118" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Row 1: Raw Mean */}
        <text x="36" y="182" fontSize="12.5" fontWeight="800" fill="#dc2626">
          ① 原始平均分（全算）
        </text>
        <rect x="190" y="168" width="268" height="20" rx="5" fill="#f1f5f9" />
        <rect x="190" y="168" width={barW(rawMean)} height="20" rx="5" fill="#ef4444" />
        <text x="470" y="183" fontSize="13.5" fontWeight="800" fill="#dc2626">
          {rawMean.toFixed(2)} 分（受极端值猛拉！）
        </text>

        {/* Row 2: Trimmed Mean */}
        <text x="36" y="216" fontSize="12.5" fontWeight="800" fill="#2563eb">
          ② 去极值平均（留 5 个）
        </text>
        <rect x="190" y="202" width="268" height="20" rx="5" fill="#f1f5f9" />
        <rect x="190" y="202" width={barW(trimMean)} height="20" rx="5" fill="#3b82f6" />
        <text x="470" y="217" fontSize="13.5" fontWeight="800" fill="#1d4ed8">
          {trimMean.toFixed(2)} 分（公平稳健 ✓）
        </text>

        {/* Row 3: Median */}
        <text x="36" y="250" fontSize="12.5" fontWeight="800" fill="#15803d">
          ③ 中位数（排正中间）
        </text>
        <rect x="190" y="236" width="268" height="20" rx="5" fill="#f1f5f9" />
        <rect x="190" y="236" width={barW(median)} height="20" rx="5" fill="#16a34a" />
        <text x="470" y="251" fontSize="13.5" fontWeight="800" fill="#15803d">
          {median.toFixed(2)} 分（几乎纹丝不动 ✓）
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
          {[3.0, 5.0, 8.8, 10.0].map((v) => (
            <button
              key={v}
              onClick={() => setJudge7(v)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: Math.abs(judge7 - v) < 0.01 ? '1.5px solid #dc2626' : '1px solid #cbd5e1',
                background: Math.abs(judge7 - v) < 0.01 ? '#fef2f2' : '#ffffff',
                color: '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {v === 3.0 ? '恶意低分 3.0' : v === 8.8 ? '正常 8.8' : `${v.toFixed(1)} 分`}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#dc2626', fontWeight: 700 }}>
          <span>7 号裁判打分 = {judge7.toFixed(1)}</span>
          <input
            type="range"
            min={3}
            max={10}
            step={0.2}
            value={judge7}
            onChange={(e) => setJudge7(parseFloat(e.target.value))}
            style={{ width: 150 }}
          />
        </label>
      </div>
    </div>
  );
}
