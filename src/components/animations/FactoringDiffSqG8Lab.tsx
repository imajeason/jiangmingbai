'use client';

import React, { useState } from 'react';

interface DiffCase {
  id: string;
  label: string;
  expr: string;
  step1: string;
  step2: string;
  step3: string;
}

const CASES: DiffCase[] = [
  {
    id: 'd1',
    label: '例1：直接套平方差',
    expr: '4x² - 9y²',
    step1: '① 先查公因式：4 与 9 无公因式，直接进第二步',
    step2: '② 写成平方差：(2x)² - (3y)² ⇒ (2x + 3y)(2x - 3y)',
    step3: '③ 查彻底：两括号均为一次式，分解彻底 ✓',
  },
  {
    id: 'd2',
    label: '例2：先提公因式再套公式',
    expr: '2x² - 8',
    step1: '① 一提公因式：先提出 2 ⇒ 2(x² - 4)',
    step2: '② 二套平方差：x² - 4 = (x + 2)(x - 2) ⇒ 2(x + 2)(x - 2)',
    step3: '③ 查彻底：各因式均不能再分，彻底完成 ✓',
  },
  {
    id: 'd3',
    label: '例3：连用两次平方差',
    expr: 'x⁴ - 1',
    step1: '① 第一次套平方差：(x²)² - 1² = (x² + 1)(x² - 1)',
    step2: '② 检查发现 (x² - 1) 还能再分！(x² + 1) 两正不能分',
    step3: '③ 彻底分解：(x² + 1)(x + 1)(x - 1) ✓',
  },
];

export default function FactoringDiffSqG8Lab() {
  const [idx, setIdx] = useState<number>(2);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          平方差因式分解铁律：“一提（公因式）、二套（a²-b²）、三查彻底”！
        </text>

        <rect x={44} y={42} width={572} height={44} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={70} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">分解因式：{c.expr}</text>

        <rect x={44} y={98} width={572} height={42} rx={10} fill="#fef3c7" stroke="#f59e0b" />
        <text x={66} y={124} fontSize={13.5} fontWeight={800} fill="#92400e">{c.step1}</text>

        <rect x={44} y={150} width={572} height={42} rx={10} fill="#fae8ff" stroke="#c026d3" />
        <text x={66} y={176} fontSize={13.5} fontWeight={800} fill="#86198f">{c.step2}</text>

        <rect x={44} y={202} width={572} height={64} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={66} y={228} fontSize={14} fontWeight={900} fill="#15803d">{c.step3}</text>
        <text x={66} y={252} fontSize={12} fontWeight={700} fill="#be123c">
          避坑：必须是“一正一负”两平方项才能用！像 x² + 1 或 -x² - y² 不能用平方差！
        </text>
      </svg>

      {/* Controls */}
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
