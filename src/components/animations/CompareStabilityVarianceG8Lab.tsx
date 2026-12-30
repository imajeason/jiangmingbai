'use client';

import React, { useState } from 'react';

type Goal = 'stable' | 'record';

export default function CompareStabilityVarianceG8Lab() {
  const [goal, setGoal] = useState<Goal>('stable');

  // Shooter A: [8.5, 8.8, 9.0, 8.7, 9.0] -> mean = 8.80, s^2 = 0.036, max = 9.0
  // Shooter B: [7.0, 9.8, 7.2, 10.0, 10.0] -> mean = 8.80, s^2 = 1.936, max = 10.0
  const aScores = [8.5, 8.8, 9.0, 8.7, 9.0];
  const bScores = [7.0, 9.8, 7.2, 10.0, 10.0];

  const toX = (i: number) => 66 + i * 74;
  const toY = (v: number) => 242 - ((v - 6.5) / 4.0) * 156;

  const aPts = aScores.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');
  const bPts = bScores.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');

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
          决赛派谁出战？甲、乙平均分同为 8.8 环，但波动截然不同！
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13.5" fontWeight="800" fill={goal === 'stable' ? '#2563eb' : '#ea580c'}>
          {goal === 'stable' ? '✓ 推荐派甲（方差极小更稳）' : '✓ 推荐派乙（能打 10 环破纪录）'}
        </text>

        {/* Left: Dual Trajectory Chart [20..404, 58..270] */}
        <rect x="20" y="58" width="384" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Reference lines */}
        {[7, 8.8, 10].map((v) => (
          <g key={v}>
            <line
              x1="48"
              y1={toY(v)}
              x2="390"
              y2={toY(v)}
              stroke={v === 8.8 ? '#64748b' : v === 10 && goal === 'record' ? '#ea580c' : '#e2e8f0'}
              strokeWidth={v === 8.8 ? 1.6 : 1.2}
              strokeDasharray={v === 8.8 ? '5 4' : ''}
            />
            <text x="42" y={toY(v) + 4} textAnchor="end" fontSize="10.5" fontWeight={v === 8.8 ? 700 : 500} fill="#64748b">
              {v}
            </text>
          </g>
        ))}

        {/* B trajectory (orange, volatile) */}
        <polyline
          points={bPts}
          fill="none"
          stroke="#ea580c"
          strokeWidth={goal === 'record' ? 3.2 : 2}
          opacity={goal === 'record' ? 1 : 0.65}
        />
        {bScores.map((v, i) => (
          <circle key={`b${i}`} cx={toX(i)} cy={toY(v)} r={goal === 'record' ? 5.5 : 4} fill="#ea580c" stroke="#ffffff" strokeWidth="1.5" />
        ))}

        {/* A trajectory (blue, steady) */}
        <polyline
          points={aPts}
          fill="none"
          stroke="#2563eb"
          strokeWidth={goal === 'stable' ? 3.2 : 2}
          opacity={goal === 'stable' ? 1 : 0.65}
        />
        {aScores.map((v, i) => (
          <circle key={`a${i}`} cx={toX(i)} cy={toY(v)} r={goal === 'stable' ? 5.5 : 4} fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
        ))}

        {[1, 2, 3, 4, 5].map((n, i) => (
          <text key={n} x={toX(i)} y="260" textAnchor="middle" fontSize="11" fill="#64748b">
            第{n}轮
          </text>
        ))}

        {/* Right: Decision Card */}
        <rect x="416" y="58" width="228" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="430" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          两选手核心指标 PK
        </text>

        <rect
          x="428"
          y="94"
          width="204"
          height="54"
          rx="8"
          fill={goal === 'stable' ? '#eff6ff' : '#f8fafc'}
          stroke={goal === 'stable' ? '#2563eb' : '#e2e8f0'}
          strokeWidth={goal === 'stable' ? 2 : 1}
        />
        <text x="440" y="114" fontSize="12.5" fontWeight="800" fill="#1d4ed8">
          蓝线 · 甲选手 {goal === 'stable' ? '★ 胜出' : ''}
        </text>
        <text x="440" y="135" fontSize="11.5" fill="#334155">
          均分 8.8 ｜ 方差 0.04（极稳）
        </text>

        <rect
          x="428"
          y="156"
          width="204"
          height="54"
          rx="8"
          fill={goal === 'record' ? '#fff7ed' : '#f8fafc'}
          stroke={goal === 'record' ? '#ea580c' : '#e2e8f0'}
          strokeWidth={goal === 'record' ? 2 : 1}
        />
        <text x="440" y="176" fontSize="12.5" fontWeight="800" fill="#c2410c">
          橙线 · 乙选手 {goal === 'record' ? '★ 胜出' : ''}
        </text>
        <text x="440" y="197" fontSize="11.5" fill="#334155">
          均分 8.8 ｜ 方差 1.94（上限 10）
        </text>

        <rect x="428" y="218" width="204" height="42" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="440" y="236" fontSize="11.5" fontWeight="700" fill="#15803d">
          决策口诀：
        </text>
        <text x="440" y="252" fontSize="11" fill="#334155">
          {goal === 'stable' ? '先看均分，再选方差小求稳！' : '冲高分纪录看峰值，不只看稳！'}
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
          onClick={() => setGoal('stable')}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: goal === 'stable' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
            background: goal === 'stable' ? '#eff6ff' : '#ffffff',
            color: goal === 'stable' ? '#1d4ed8' : '#334155',
            fontWeight: goal === 'stable' ? 700 : 500,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          目标 1：选稳健主力（比谁方差小）
        </button>
        <button
          onClick={() => setGoal('record')}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            border: goal === 'record' ? '1.5px solid #ea580c' : '1px solid #cbd5e1',
            background: goal === 'record' ? '#fff7ed' : '#ffffff',
            color: goal === 'record' ? '#c2410c' : '#334155',
            fontWeight: goal === 'record' ? 700 : 500,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          目标 2：选冲金破纪录选手（看上限）
        </button>
      </div>
    </div>
  );
}
