'use client';

import React, { useState } from 'react';

const LADDER = [
  { exp: 3, label: '2³', val: '8', dec: '8' },
  { exp: 2, label: '2²', val: '4', dec: '4' },
  { exp: 1, label: '2¹', val: '2', dec: '2' },
  { exp: 0, label: '2⁰', val: '1', dec: '1（零指数幂！）' },
  { exp: -1, label: '2⁻¹', val: '1/2', dec: '0.5（倒数！）' },
  { exp: -2, label: '2⁻²', val: '1/4', dec: '0.25' },
  { exp: -3, label: '2⁻³', val: '1/8', dec: '0.125' },
];

export default function ZeroNegExpG8Lab() {
  const [idx, setIdx] = useState<number>(4);
  const cur = LADDER[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          指数每减 1，结果除以 2：一眼看懂为什么 a⁰ = 1 且 a⁻ᵖ = 1/aᵖ！
        </text>

        {/* 7-step ladder */}
        {LADDER.map((item, i) => {
          const x = 44 + i * 84;
          const active = i === idx;
          const isSpecial = item.exp <= 0;
          return (
            <g key={item.label} style={{ cursor: 'pointer' }} onClick={() => setIdx(i)}>
              <rect
                x={x}
                y={52}
                width={74}
                height={88}
                rx={10}
                fill={active ? (isSpecial ? '#e11d48' : '#0284c7') : isSpecial ? '#fff1f2' : '#eff6ff'}
                stroke={active ? '#1e293b' : isSpecial ? '#fda4af' : '#93c5fd'}
                strokeWidth={active ? 2.5 : 1.3}
              />
              <text x={x + 37} y={84} textAnchor="middle" fontSize={16} fontWeight={900} fill={active ? '#ffffff' : isSpecial ? '#be123c' : '#1d4ed8'}>
                {item.label}
              </text>
              <text x={x + 37} y={118} textAnchor="middle" fontSize={15} fontWeight={900} fill={active ? '#ffffff' : '#1e293b'}>
                {item.val}
              </text>
              {i < LADDER.length - 1 && (
                <text x={x + 79} y={96} textAnchor="middle" fontSize={11} fontWeight={900} fill="#64748b">÷2</text>
              )}
            </g>
          );
        })}

        {/* Active detail */}
        <rect x={44} y={156} width={572} height={54} rx={10} fill="#ffffff" stroke="#0284c7" strokeWidth={1.8} />
        <text x={330} y={180} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e3a8a">
          当前阶梯：{cur.label} = {cur.val} = {cur.dec}
        </text>
        <text x={330} y={200} textAnchor="middle" fontSize={12} fontWeight={700} fill="#be123c">
          ⚠️ 负指数不是负数！2⁻² = 1/4 &gt; 0，绝不是 -4！分数负指数口诀：“底数倒一倒，指数负变正”！
        </text>

        {/* Scientific notation for small numbers */}
        <rect x={44} y={222} width={572} height={50} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={244} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#065f46">
          小数科学记数法：0.00035 = 3.5 × 10⁻⁴（数第一个非零数字“3”前面共有 4 个 0！）
        </text>
        <text x={330} y={264} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">
          零指数禁区：a⁰ = 1 必须满足 a ≠ 0，0⁰ 没有意义！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {LADDER.map((item, i) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? (item.exp <= 0 ? '#e11d48' : '#0284c7') : '#cbd5e1',
              background: idx === i ? (item.exp <= 0 ? '#e11d48' : '#0284c7') : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 800,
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
