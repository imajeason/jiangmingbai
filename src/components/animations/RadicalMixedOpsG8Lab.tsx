'use client';

import React, { useState } from 'react';

interface MixCase {
  id: string;
  label: string;
  expr: string;
  formula: string;
  steps: string;
  result: string;
  tip: string;
}

const CASES: MixCase[] = [
  {
    id: 'm1',
    label: '平方差秒杀',
    expr: '(√5 + √3)(√5 - √3)',
    formula: '套用 (a + b)(a - b) = a² - b²',
    steps: '= (√5)² - (√3)² = 5 - 3',
    result: '= 2（根号全部消失！）',
    tip: '共轭二次根式相乘，瞬间化为有理数！',
  },
  {
    id: 'm2',
    label: '完全平方（防漏中间项！）',
    expr: '(√3 + √2)²',
    formula: '套用 (a + b)² = a² + 2ab + b²',
    steps: '= (√3)² + 2·√3·√2 + (√2)² = 3 + 2√6 + 2',
    result: '= 5 + 2√6',
    tip: '⚠️ 切忌漏写中间项 2√6！绝不能写成 3 + 2 = 5！',
  },
  {
    id: 'm3',
    label: '分配律除法',
    expr: '(√18 - √8) ÷ √2',
    formula: '除法分配律：分别除以 √2 再相减',
    steps: '= √(18÷2) - √(8÷2) = √9 - √4 = 3 - 2',
    result: '= 1',
    tip: '括号里先直接分别除 √2，比先化简 3√2 - 2√2 更省一步！',
  },
];

export default function RadicalMixedOpsG8Lab() {
  const [idx, setIdx] = useState<number>(1);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          二次根式混合运算：运算顺序与整式完全一致，乘法公式照样用！
        </text>

        <rect x={44} y={46} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={76} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">计算：{c.expr}</text>

        <rect x={44} y={104} width={572} height={38} rx={8} fill="#fef3c7" stroke="#f59e0b" />
        <text x={66} y={128} fontSize={13.5} fontWeight={800} fill="#92400e">① 选策略：{c.formula}</text>

        <rect x={44} y={152} width={572} height={38} rx={8} fill="#e0f2fe" stroke="#0284c7" />
        <text x={66} y={176} fontSize={13.5} fontWeight={800} fill="#0369a1">② 展开化简：{c.steps}</text>

        <rect x={44} y={200} width={572} height={66} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={330} y={228} textAnchor="middle" fontSize={19} fontWeight={900} fill="#15803d">{c.result}</text>
        <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#be123c">{c.tip}</text>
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
