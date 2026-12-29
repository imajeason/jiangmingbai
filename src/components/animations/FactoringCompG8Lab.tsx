'use client';

import React, { useState } from 'react';

interface FlowCase {
  id: string;
  label: string;
  expr: string;
  s1: string;
  s2: string;
  s3: string;
  finalRes: string;
}

const CASES: FlowCase[] = [
  {
    id: 'f1',
    label: '例1：先提再完全平方',
    expr: '3ax² + 6axy + 3ay²',
    s1: '① 一提公因式 3a ⇒ 3a(x² + 2xy + y²)',
    s2: '② 括号内三项套完全平方 ⇒ 3a(x + y)²',
    s3: '③ 复查：3a 与 (x+y) 均已最简，分解彻底 ✓',
    finalRes: '3a(x + y)²',
  },
  {
    id: 'f2',
    label: '例2：二二分组分解',
    expr: 'ax + ay + bx + by',
    s1: '① 无公共公因式，四项采用二二分组：(ax + ay) + (bx + by)',
    s2: '② 各组分别提公因式：a(x + y) + b(x + y)',
    s3: '③ 再提整体公因式 (x + y) ⇒ (x + y)(a + b) ✓',
    finalRes: '(x + y)(a + b)',
  },
  {
    id: 'f3',
    label: '例3：三一分组（完全平方+平方差）',
    expr: 'x² - 2xy + y² - 9',
    s1: '① 前三项恰好是完全平方，采用三一分组：(x² - 2xy + y²) - 9',
    s2: '② 化为平方差：(x - y)² - 3²',
    s3: '③ 套平方差公式 ⇒ (x - y + 3)(x - y - 3) ✓',
    finalRes: '(x - y + 3)(x - y - 3)',
  },
];

export default function FactoringCompG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          因式分解总路线图：“一提（公因式）→ 二套（两项/三项）→ 三分组 → 四查彻底”！
        </text>

        <rect x={44} y={42} width={572} height={42} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={69} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e3a8a">分解因式：{c.expr}</text>

        <rect x={44} y={96} width={572} height={38} rx={8} fill="#fef3c7" stroke="#f59e0b" />
        <text x={64} y={120} fontSize={13} fontWeight={800} fill="#92400e">{c.s1}</text>

        <rect x={44} y={144} width={572} height={38} rx={8} fill="#fae8ff" stroke="#c026d3" />
        <text x={64} y={168} fontSize={13} fontWeight={800} fill="#86198f">{c.s2}</text>

        <rect x={44} y={192} width={572} height={38} rx={8} fill="#e0f2fe" stroke="#0284c7" />
        <text x={64} y={216} fontSize={13} fontWeight={800} fill="#0369a1">{c.s3}</text>

        <rect x={44} y={238} width={572} height={34} rx={8} fill="#dcfce7" stroke="#16a34a" />
        <text x={330} y={260} textAnchor="middle" fontSize={15} fontWeight={900} fill="#15803d">最终答案 = {c.finalRes}</text>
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
