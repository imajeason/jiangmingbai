'use client';

import React, { useState } from 'react';

// 20 students' height data (cm): min=148, max=171, range=23
const HEIGHTS = [148, 151, 153, 154, 155, 156, 157, 158, 159, 160, 160, 161, 162, 163, 164, 165, 166, 168, 170, 171];

export default function FreqTableGroupingG7Lab() {
  const [stepWidth, setStepWidth] = useState<number>(5);

  const minVal = 148;
  const maxVal = 171;
  const range = maxVal - minVal; // 23
  const numGroups = Math.ceil((range + 0.001) / stepWidth); // ensure maxVal included in [left, right)

  const groups: Array<{ low: number; high: number; count: number }> = [];
  for (let i = 0; i < numGroups; i++) {
    const low = minVal + i * stepWidth;
    const high = low + stepWidth;
    const count = HEIGHTS.filter((h) => h >= low && h < high).length;
    groups.push({ low, high, count });
  }
  const maxCount = Math.max(...groups.map((g) => g.count), 1);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          频数分布表制作：极差 = 171 - 148 = 23 cm，调节组距看分组效果！
        </text>

        {/* Summary banner */}
        <rect x={36} y={40} width={588} height={38} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={64} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">
          组距 = {stepWidth} cm   ⇒   极差 ÷ 组距 = {(range / stepWidth).toFixed(2)}   ⇒   向上取整分为 {groups.length} 组（左闭右开 [a, b)）
        </text>

        {/* Left: Table rows */}
        <rect x={36} y={90} width={296} height={178} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={114} y={110} textAnchor="middle" fontSize={12} fontWeight={800} fill="#475569">身高分组（cm）</text>
        <text x={242} y={110} textAnchor="middle" fontSize={12} fontWeight={800} fill="#475569">频数</text>
        <text x={300} y={110} textAnchor="middle" fontSize={12} fontWeight={800} fill="#475569">占比</text>
        <line x1={46} y1={118} x2={322} y2={118} stroke="#e2e8f0" />

        {groups.slice(0, 7).map((g, idx) => (
          <g key={g.low}>
            <text x={114} y={136 + idx * 20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1e293b">
              {g.low} ≤ x &lt; {g.high}
            </text>
            <text x={242} y={136 + idx * 20} textAnchor="middle" fontSize={12} fontWeight={800} fill="#0284c7">
              {g.count}
            </text>
            <text x={300} y={136 + idx * 20} textAnchor="middle" fontSize={11} fontWeight={600} fill="#64748b">
              {Math.round((g.count / HEIGHTS.length) * 100)}%
            </text>
          </g>
        ))}

        {/* Right: Live grouped bar preview */}
        <rect x={346} y={90} width={278} height={178} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={485} y={110} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e293b">
          各组频数分布（总频数 = 20）
        </text>
        <line x1={368} y1={236} x2={606} y2={236} stroke="#334155" strokeWidth={1.8} />
        {groups.map((g, idx) => {
          const w = Math.min(44, 224 / groups.length);
          const x = 374 + idx * w;
          const h = (g.count / maxCount) * 100;
          return (
            <g key={g.low}>
              <rect x={x} y={236 - h} width={w - 2} height={h} fill="#38bdf8" stroke="#0284c7" strokeWidth={1.2} />
              <text x={x + (w - 2) / 2} y={230 - h} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#0369a1">{g.count}</text>
              <text x={x + (w - 2) / 2} y={252} textAnchor="middle" fontSize={9} fill="#64748b">{g.low}</text>
            </g>
          );
        })}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[4, 5, 6, 8].map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setStepWidth(w)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: stepWidth === w ? '#0284c7' : '#cbd5e1',
              background: stepWidth === w ? '#0284c7' : '#ffffff',
              color: stepWidth === w ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            组距 = {w} cm（{Math.ceil((23.001) / w)} 组）
          </button>
        ))}
      </div>
    </div>
  );
}
