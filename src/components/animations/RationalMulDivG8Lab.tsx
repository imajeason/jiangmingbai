'use client';

import React, { useState } from 'react';

const STEPS = [
  { title: '0. 原式（含除法）', expr: '(x² - 4) / (x + 1)  ÷  (x - 2) / (x² + 2x + 1)', note: '观察到除法运算，第一步先“除变乘（乘倒数）”！' },
  { title: '1. 除法变乘法', expr: '(x² - 4) / (x + 1)  ×  (x² + 2x + 1) / (x - 2)', note: '把除式的分子与分母颠倒位置，除法立刻变乘法！' },
  { title: '2. 分子分母全分解', expr: '[(x+2)(x-2)] / (x+1)  ×  (x+1)² / (x-2)', note: '平方差与完全平方齐上阵，多项式全部变成乘积形式！' },
  { title: '3. 交叉约分得最简', expr: '(x + 2)(x + 1) = x² + 3x + 2', note: '分子分母同时约去 (x - 2) 和 (x + 1)，一气呵成！' },
];

export default function RationalMulDivG8Lab() {
  const [step, setStep] = useState<number>(3);
  const cur = STEPS[step];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          分式乘除黄金四步：除变乘 → 因式分解 → 交叉约分 → 写最简！
        </text>

        {/* Step chain */}
        {STEPS.map((s, i) => (
          <g key={s.title}>
            <rect
              x={36 + i * 150}
              y={46}
              width={138}
              height={32}
              rx={8}
              fill={step === i ? '#0284c7' : i < step ? '#bae6fd' : '#e2e8f0'}
            />
            <text x={105 + i * 150} y={67} textAnchor="middle" fontSize={12} fontWeight={800} fill={step === i ? '#ffffff' : i < step ? '#0369a1' : '#64748b'}>
              {s.title}
            </text>
          </g>
        ))}

        {/* Big expression box */}
        <rect x={36} y={96} width={588} height={96} rx={12} fill="#ffffff" stroke="#0284c7" strokeWidth={2} />
        <text x={330} y={138} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">{cur.expr}</text>
        <text x={330} y={172} textAnchor="middle" fontSize={13} fontWeight={700} fill="#047857">{cur.note}</text>

        {/* Trap bar */}
        <rect x={36} y={208} width={588} height={56} rx={10} fill="#fff1f2" stroke="#fda4af" />
        <text x={330} y={232} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#be123c">
          ⚠️ 高频顺序陷阱：同级乘除必须从左到右！a ÷ b × (1/b) = a / b²，绝不是 a ÷ 1 = a！
        </text>
        <text x={330} y={254} textAnchor="middle" fontSize={12} fontWeight={700} fill="#9f1239">
          有乘方时先算分式乘方 (a/b)ⁿ = aⁿ/bⁿ，再把所有除法统统改成乘倒数！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setStep(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: step === i ? '#0284c7' : '#cbd5e1',
              background: step === i ? '#0284c7' : '#ffffff',
              color: step === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
