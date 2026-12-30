'use client';

import React, { useState } from 'react';

interface DomainCase {
  id: string;
  label: string;
  expr: string;
  cond: string;
  check: (x: number) => boolean;
  reason: (x: number) => string;
  bound: number;
  solid: boolean;
}

const CASES: DomainCase[] = [
  {
    id: 'd1',
    label: '√(x - 2)',
    expr: '√(x - 2)',
    cond: '被开方数 x - 2 ≥ 0  ⇒  x ≥ 2（含端点 2，实心点！）',
    check: (x) => x >= 2,
    reason: (x) => (x >= 2 ? `x - 2 = ${x - 2} ≥ 0，有意义！√${x - 2} ≈ ${Math.sqrt(x - 2).toFixed(2)}` : `x - 2 = ${x - 2} < 0，负数在实数范围不能开平方！`),
    bound: 2,
    solid: true,
  },
  {
    id: 'd2',
    label: '1 / √(x - 2)',
    expr: '1 / √(x - 2)',
    cond: '既要被开方数 ≥ 0 又要分母 ≠ 0  ⇒  x > 2（不含 2，空心圈！）',
    check: (x) => x > 2,
    reason: (x) => (x > 2 ? `x - 2 = ${x - 2} > 0，分母非零且非负，有意义！` : x === 2 ? 'x = 2 使分母 √0 = 0，分式无意义！' : `x - 2 = ${x - 2} < 0，根号内不能为负！`),
    bound: 2,
    solid: false,
  },
  {
    id: 'd3',
    label: '√(x + 1) / (x - 2)',
    expr: '√(x + 1) / (x - 2)',
    cond: 'x + 1 ≥ 0 且 x - 2 ≠ 0  ⇒  x ≥ -1 且 x ≠ 2',
    check: (x) => x >= -1 && x !== 2,
    reason: (x) => (x < -1 ? `x + 1 = ${x + 1} < 0，根号内为负！` : x === 2 ? 'x = 2 使分母 x - 2 = 0，必须挖掉！' : `x + 1 = ${x + 1} ≥ 0 且分母 ${x - 2} ≠ 0，有意义 ✓`),
    bound: -1,
    solid: true,
  },
];

export default function RadicalConceptG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const [x, setX] = useState<number>(2);

  const c = CASES[idx];
  const ok = c.check(x);
  const mapX = (v: number) => 330 + (v / 5) * 230;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          二次根式 √a 双重非负性：被开方数 a ≥ 0 且 √a ≥ 0（在分母上则严禁为 0！）
        </text>

        <rect x={44} y={42} width={572} height={48} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={64} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e3a8a">式子：{c.expr}</text>
        <text x={330} y={83} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1d4ed8">条件：{c.cond}</text>

        {/* Number line showing valid domain */}
        <line x1={76} y1={148} x2={584} y2={148} stroke="#334155" strokeWidth={2.5} />
        <line x1={mapX(c.bound)} y1={148} x2={mapX(c.bound)} y2={122} stroke="#16a34a" strokeWidth={3} />
        <line x1={mapX(c.bound)} y1={122} x2={580} y2={122} stroke="#16a34a" strokeWidth={3.5} />

        {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((v) => (
          <g key={v}>
            <line x1={mapX(v)} y1={142} x2={mapX(v)} y2={154} stroke="#64748b" strokeWidth={1.5} />
            <text x={mapX(v)} y={170} textAnchor="middle" fontSize={11} fontWeight={700} fill="#475569">{v}</text>
          </g>
        ))}

        {/* Boundary dot */}
        <circle cx={mapX(c.bound)} cy={148} r={7} fill={c.solid ? '#16a34a' : '#ffffff'} stroke="#16a34a" strokeWidth={2.5} />
        {/* Hole at x=2 for d3 */}
        {c.id === 'd3' && <circle cx={mapX(2)} cy={122} r={6} fill="#ffffff" stroke="#e11d48" strokeWidth={2.5} />}

        {/* Probe dot */}
        <circle cx={mapX(x)} cy={148} r={8.5} fill={ok ? '#0284c7' : '#e11d48'} stroke="#ffffff" strokeWidth={2} />
        <text x={mapX(x)} y={112} textAnchor="middle" fontSize={12} fontWeight={900} fill={ok ? '#0369a1' : '#be123c'}>x={x}</text>

        {/* Live verdict */}
        <rect x={44} y={190} width={572} height={78} rx={10} fill={ok ? '#dcfce7' : '#fff1f2'} stroke={ok ? '#16a34a' : '#e11d48'} strokeWidth={1.8} />
        <text x={330} y={220} textAnchor="middle" fontSize={15} fontWeight={900} fill={ok ? '#15803d' : '#be123c'}>
          代入 x = {x}：{ok ? '✓ 有意义！' : '✗ 无意义！'}
        </text>
        <text x={330} y={248} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">{c.reason(x)}</text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {CASES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 11px',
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

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          试探 x = {x}
          <input type="range" min={-3} max={5} step={1} value={x} onChange={(e) => setX(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
