'use client';

import React, { useState } from 'react';

// 40 apple trees with yields (kg) whose true mean is exactly 50.0 kg (sum = 2000 kg)
const ORCHARD: number[] = [
  44, 52, 48, 56, 46, 54, 50, 42, 58, 50,
  51, 47, 55, 45, 53, 49, 43, 57, 48, 52,
  46, 54, 50, 56, 44, 52, 48, 55, 47, 48,
  53, 45, 57, 43, 49, 51, 54, 46, 52, 50,
];

function getSampleIndices(n: number, seed: number): Set<number> {
  // Deterministic pseudo-random permutation so SSR & client always match
  const arr = Array.from({ length: 40 }, (_, i) => i);
  let s = seed * 9301 + 49297;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return new Set(arr.slice(0, n));
}

export default function SampleToPopulationMeanG8Lab() {
  const [sampleSize, setSampleSize] = useState<number>(10);
  const [seed, setSeed] = useState<number>(1);

  const sampled = getSampleIndices(sampleSize, seed);
  let sampleSum = 0;
  sampled.forEach((idx) => {
    sampleSum += ORCHARD[idx];
  });
  const sampleMean = +(sampleSum / sampleSize).toFixed(2);
  const estTotal = Math.round(sampleMean * 40);
  const trueMean = 50.0;
  const errPct = +((Math.abs(sampleMean - trueMean) / trueMean) * 100).toFixed(1);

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
          果园随机抽样估产：40 棵果树中随机抽 n = {sampleSize} 棵称重
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="800" fill={errPct <= 3 ? '#15803d' : '#ea580c'}>
          估计总产 {estTotal} kg（误差 {errPct}%）
        </text>

        {/* Left: 8x5 Orchard Grid [20..404, 58..270] */}
        <rect x="20" y="58" width="384" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="36" y="79" fontSize="12" fontWeight="700" fill="#475569">
          总体 40 棵果树（绿色高亮 = 随机抽中的 {sampleSize} 棵样本树）
        </text>

        {ORCHARD.map((yieldKg, i) => {
          const col = i % 8;
          const row = Math.floor(i / 8);
          const x = 36 + col * 44;
          const y = 92 + row * 34;
          const isPicked = sampled.has(i);
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <rect
                x="0"
                y="0"
                width="38"
                height="28"
                rx="6"
                fill={isPicked ? '#dcfce7' : '#f8fafc'}
                stroke={isPicked ? '#16a34a' : '#e2e8f0'}
                strokeWidth={isPicked ? 2 : 1}
              />
              <text
                x="19"
                y="18"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight={isPicked ? 800 : 500}
                fill={isPicked ? '#15803d' : '#94a3b8'}
              >
                {yieldKg}
              </text>
            </g>
          );
        })}

        {/* Right: Estimation Card */}
        <rect x="416" y="58" width="228" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="430" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          以样本估计总体（两步法）
        </text>

        <rect x="428" y="94" width="204" height="48" rx="8" fill="#f0fdf4" stroke="#86efac" />
        <text x="440" y="113" fontSize="11.5" fontWeight="700" fill="#15803d">
          ① 算样本平均数 x̄（n = {sampleSize}）
        </text>
        <text x="440" y="133" fontSize="13" fontWeight="800" fill="#0f172a">
          {sampleSum} ÷ {sampleSize} = {sampleMean} kg/棵
        </text>

        <rect x="428" y="150" width="204" height="48" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="440" y="169" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
          ② 估总体总产量（40 棵）
        </text>
        <text x="440" y="189" fontSize="13" fontWeight="800" fill="#0f172a">
          {sampleMean} × 40 ≈ {estTotal} kg
        </text>

        <rect x="428" y="206" width="204" height="52" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="440" y="226" fontSize="11.5" fontWeight="700" fill="#c2410c">
          真实总体：均产 50.0 kg（共 2000 kg）
        </text>
        <text x="440" y="246" fontSize="11" fill="#334155">
          增大样本量 n，估计结果越稳越准！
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
          {[5, 10, 20].map((n) => (
            <button
              key={n}
              onClick={() => setSampleSize(n)}
              style={{
                padding: '6px 12px',
                borderRadius: 8,
                border: sampleSize === n ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
                background: sampleSize === n ? '#f0fdf4' : '#ffffff',
                color: sampleSize === n ? '#15803d' : '#334155',
                fontWeight: sampleSize === n ? 700 : 500,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              抽样 n = {n} 棵
            </button>
          ))}
        </div>

        <button
          onClick={() => setSeed((s) => s + 1)}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: 'none',
            background: '#2563eb',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          🎲 重新随机抽样
        </button>
      </div>
    </div>
  );
}
