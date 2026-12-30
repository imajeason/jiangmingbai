'use client';

import React, { useState } from 'react';

interface DivCase {
  id: string;
  label: string;
  expr: string;
  s1: string;
  s2: string;
  res: string;
}

const CASES: DivCase[] = [
  { id: 'd1', label: '√24 ÷ √3', expr: '√24 ÷ √3', s1: '合入同一根号：√(24 ÷ 3) = √8', s2: '再化最简：√(4 × 2) = 2√2', res: '2√2' },
  { id: 'd2', label: '√(2/3)', expr: '√(2 / 3)', s1: '根号内分子分母同乘 3 凑平方分母：√((2×3)/(3×3))', s2: '拆开商的根号：√6 / √9 = √6 / 3', res: '√6 / 3' },
  { id: 'd3', label: '√(5/8)', expr: '√(5 / 8)', s1: '8 只差乘 2 就变 16(4²)！同乘 2：√(10 / 16)', s2: '拆开商的根号：√10 / √16 = √10 / 4', res: '√10 / 4' },
  { id: 'd4', label: '6√18 ÷ (2√3)', expr: '6√18 ÷ (2√3)', s1: '系数除系数，根号除根号：(6 ÷ 2) · √(18 ÷ 3)', s2: '算出结果：3√6（已最简）', res: '3√6' },
];

export default function RadicalDivG8Lab() {
  const [idx, setIdx] = useState<number>(1);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          二次根式除法：√a ÷ √b = √(a/b)（严格要求 a ≥ 0 且 b &gt; 0！）
        </text>

        <rect x={44} y={46} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={76} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">化简 / 计算：{c.expr}</text>

        <rect x={44} y={106} width={572} height={40} rx={8} fill="#fef3c7" stroke="#f59e0b" />
        <text x={66} y={131} fontSize={13.5} fontWeight={800} fill="#92400e">① {c.s1}</text>

        <rect x={44} y={156} width={572} height={40} rx={8} fill="#e0f2fe" stroke="#0284c7" />
        <text x={66} y={181} fontSize={13.5} fontWeight={800} fill="#0369a1">② {c.s2}</text>

        <rect x={44} y={208} width={572} height={56} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={330} y={242} textAnchor="middle" fontSize={19} fontWeight={900} fill="#15803d">最简答案 = {c.res}</text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {CASES.map((item, i) => (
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
