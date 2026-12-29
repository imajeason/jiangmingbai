'use client';

import React, { useState } from 'react';

interface TriPreset {
  id: string;
  label: string;
  pts: [[number, number], [number, number], [number, number]];
  byAngle: string;
  bySide: string;
  angles: string;
  note: string;
}

const PRESETS: TriPreset[] = [
  {
    id: 'equi',
    label: '等边三角形',
    pts: [[180, 62], [96, 208], [264, 208]],
    byAngle: '锐角三角形（三个角都是 60°）',
    bySide: '等腰三角形（特例：等边三角形）',
    angles: '60°、60°、60°',
    note: '易错点：按边分只有“不等边”和“等腰”两大类，等边三角形是特殊的等腰三角形！',
  },
  {
    id: 'iso-acute',
    label: '等腰锐角三角形',
    pts: [[180, 56], [116, 210], [244, 210]],
    byAngle: '锐角三角形（三个角都 < 90°）',
    bySide: '等腰三角形（AB = AC）',
    angles: '46°、67°、67°',
    note: '有两条边相等（腰），两腰所夹的角叫顶角，底边上的两个角叫底角。',
  },
  {
    id: 'right-scalene',
    label: '直角不等边三角形',
    pts: [[102, 74], [102, 208], [276, 208]],
    byAngle: '直角三角形（∠B = 90°）',
    bySide: '三边都不相等的三角形',
    angles: '90°、37°、53°',
    note: '记作 Rt△ABC，直角的对边 AC 叫斜边，另外两条叫直角边。',
  },
  {
    id: 'obtuse-iso',
    label: '等腰钝角三角形',
    pts: [[180, 146], [76, 206], [284, 206]],
    byAngle: '钝角三角形（∠A = 120° > 90°）',
    bySide: '等腰三角形（AB = AC）',
    angles: '120°、30°、30°',
    note: '只要有一个内角大于 90° 就是钝角三角形，另外两个角必为锐角！',
  },
];

export default function TriangleConceptG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const t = PRESETS[idx];
  const [A, B, C] = t.pts;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          三角形的双重身份证：按“角”分（锐/直/钝）与按“边”分（不等边/等腰）
        </text>

        {/* Triangle canvas */}
        <rect x={36} y={44} width={286} height={190} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <polygon
          points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`}
          fill="rgba(59, 130, 246, 0.16)"
          stroke="#2563eb"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <text x={A[0]} y={A[1] - 10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">A</text>
        <text x={B[0] - 12} y={B[1] + 14} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">B</text>
        <text x={C[0] + 12} y={C[1] + 14} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1d4ed8">C</text>

        {/* Side labels a, b, c */}
        <text x={(B[0] + C[0]) / 2} y={B[1] + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">边 a (BC)</text>
        <text x={(A[0] + C[0]) / 2 + 14} y={(A[1] + C[1]) / 2} fontSize={12} fontWeight={700} fill="#475569">b</text>
        <text x={(A[0] + B[0]) / 2 - 18} y={(A[1] + B[1]) / 2} fontSize={12} fontWeight={700} fill="#475569">c</text>

        {/* Classification card */}
        <rect x={340} y={44} width={284} height={190} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={482} y={72} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e293b">△ABC 分类档案</text>
        <rect x={358} y={86} width={248} height={42} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={482} y={103} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1d4ed8">按内角分类</text>
        <text x={482} y={121} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">{t.byAngle}</text>

        <rect x={358} y={138} width={248} height={42} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={482} y={155} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">按边长分类</text>
        <text x={482} y={173} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">{t.bySide}</text>

        <text x={482} y={208} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#475569">三个内角：{t.angles}</text>

        {/* Bottom note */}
        <rect x={36} y={244} width={588} height={32} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={265} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#854d0e">{t.note}</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {PRESETS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? '#0284c7' : '#cbd5e1',
              background: idx === i ? '#0284c7' : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
