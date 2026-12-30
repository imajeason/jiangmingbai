'use client';

import React, { useState } from 'react';

export default function WeightedMeanG8Lab() {
  const [wInterview, setWInterview] = useState<number>(60); // 20..80 (%)
  const wWritten = 100 - wInterview;

  // Candidate A: Written 90, Interview 75
  // Candidate B: Written 78, Interview 93
  const scoreA = +((90 * wWritten + 75 * wInterview) / 100).toFixed(1);
  const scoreB = +((78 * wWritten + 93 * wInterview) / 100).toFixed(1);
  const winner = scoreA > scoreB ? 'A' : scoreB > scoreA ? 'B' : 'TIE';

  // Bar width scale: score 60..100 -> 0..190px
  const barW = (s: number) => Math.max(20, ((s - 60) / 40) * 190);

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
          招聘权重实验：笔试占 {wWritten}%，面试占 {wInterview}%（同分不同权，冠军会反转！）
        </text>
        <text
          x="630"
          y="35"
          textAnchor="end"
          fontSize="13.5"
          fontWeight="800"
          fill={winner === 'A' ? '#2563eb' : winner === 'B' ? '#16a34a' : '#ea580c'}
        >
          {winner === 'A' ? '🏆 录用甲（笔试强）' : winner === 'B' ? '🏆 录用乙（面试强）' : '⚖ 两人完全平手！'}
        </text>

        {/* Top weight split bar */}
        <rect x="20" y="58" width="624" height="44" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <rect x="32" y="68" width={(wWritten / 100) * 600} height="24" rx="5" fill="#3b82f6" />
        <rect
          x={32 + (wWritten / 100) * 600}
          y="68"
          width={(wInterview / 100) * 600}
          height="24"
          rx="5"
          fill="#16a34a"
        />
        <text x={32 + ((wWritten / 100) * 600) / 2} y="84" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">
          笔试权重 {wWritten}%
        </text>
        <text
          x={32 + (wWritten / 100) * 600 + ((wInterview / 100) * 600) / 2}
          y="84"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#ffffff"
        >
          面试权重 {wInterview}%
        </text>

        {/* Candidate A Card */}
        <rect
          x="20"
          y="112"
          width="304"
          height="158"
          rx="10"
          fill={winner === 'A' ? '#eff6ff' : '#ffffff'}
          stroke={winner === 'A' ? '#2563eb' : '#cbd5e1'}
          strokeWidth={winner === 'A' ? 2.5 : 1.5}
        />
        <text x="36" y="136" fontSize="14" fontWeight="800" fill="#1d4ed8">
          候选人甲 {winner === 'A' ? '★ 胜出' : ''}
        </text>
        <text x="36" y="158" fontSize="12.5" fill="#334155">
          笔试：90 分   ｜   面试：75 分
        </text>
        <text x="36" y="182" fontSize="11.5" fill="#64748b">
          90 × {wWritten}% + 75 × {wInterview}%
        </text>
        {/* Horizontal bar */}
        <rect x="36" y="196" width="210" height="22" rx="6" fill="#e2e8f0" />
        <rect x="36" y="196" width={barW(scoreA)} height="22" rx="6" fill="#2563eb" />
        <text x="256" y="212" fontSize="15" fontWeight="800" fill="#1d4ed8">
          {scoreA}
        </text>
        <text x="36" y="248" fontSize="11.5" fill="#475569">
          算术平均分 = 82.5（不加权时不如乙）
        </text>

        {/* Candidate B Card */}
        <rect
          x="340"
          y="112"
          width="304"
          height="158"
          rx="10"
          fill={winner === 'B' ? '#f0fdf4' : '#ffffff'}
          stroke={winner === 'B' ? '#16a34a' : '#cbd5e1'}
          strokeWidth={winner === 'B' ? 2.5 : 1.5}
        />
        <text x="356" y="136" fontSize="14" fontWeight="800" fill="#15803d">
          候选人乙 {winner === 'B' ? '★ 胜出' : ''}
        </text>
        <text x="356" y="158" fontSize="12.5" fill="#334155">
          笔试：78 分   ｜   面试：93 分
        </text>
        <text x="356" y="182" fontSize="11.5" fill="#64748b">
          78 × {wWritten}% + 93 × {wInterview}%
        </text>
        {/* Horizontal bar */}
        <rect x="356" y="196" width="210" height="22" rx="6" fill="#e2e8f0" />
        <rect x="356" y="196" width={barW(scoreB)} height="22" rx="6" fill="#16a34a" />
        <text x="576" y="212" fontSize="15" fontWeight="800" fill="#15803d">
          {scoreB}
        </text>
        <text x="356" y="248" fontSize="11.5" fill="#475569">
          算术平均分 = 85.5（偏重面试时大胜）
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
            [20, '重笔试 8:2'],
            [40, '临界反转 6:4'],
            [50, '对半开 5:5'],
            [70, '重面试 3:7'],
          ].map(([w, lbl]) => (
            <button
              key={w as number}
              onClick={() => setWInterview(w as number)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: wInterview === w ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: wInterview === w ? '#eff6ff' : '#ffffff',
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
          <span>面试权重 {wInterview}%</span>
          <input
            type="range"
            min={20}
            max={80}
            step={5}
            value={wInterview}
            onChange={(e) => setWInterview(parseInt(e.target.value, 10))}
            style={{ width: 140 }}
          />
        </label>
      </div>
    </div>
  );
}
