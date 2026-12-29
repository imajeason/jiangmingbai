'use client';

import React, { useState } from 'react';

interface CommonCase {
  id: string;
  label: string;
  expr: string;
  step1: string;
  step2: string;
  step3: string;
  result: string;
  tip: string;
}

const CASES: CommonCase[] = [
  {
    id: 'c1',
    label: '例1：常规提公因式',
    expr: '6x³y² + 9x²y³',
    step1: '定系数：gcd(6, 9) = 3',
    step2: '定字母：各项都含 x、y',
    step3: '定最低次幂：x²、y² ⇒ 公因式 3x²y²',
    result: '3x²y²(2x + 3y)',
    tip: '展开验算：3x²y²·2x + 3x²y²·3y = 6x³y² + 9x²y³ ✓',
  },
  {
    id: 'c2',
    label: '例2：提光留“1”与提负号',
    expr: '-4a²b + 2ab² - 2ab',
    step1: '首项为负，系数提 -2',
    step2: '公共字母最低次幂：ab ⇒ 公因式 -2ab',
    step3: '注意第三项 -2ab 被提光，括号里必须留 +1 占位！',
    result: '-2ab(2a - b + 1)',
    tip: '⚠️ 高频扣分点：原式有 3 项，提完公因式括号里必有 3 项，绝不能漏掉 +1！',
  },
  {
    id: 'c3',
    label: '例3：整体公因式 (a-b)',
    expr: '2x(a - b) + 3y(b - a)',
    step1: '发现 (b - a) = -(a - b)，先统一成同括号！',
    step2: '改写原式：2x(a - b) - 3y(a - b)',
    step3: '把整个 (a - b) 当作公因式一次性提取！',
    result: '(a - b)(2x - 3y)',
    tip: '口诀：相反括号提负号，偶次方 (b-a)² = (a-b)² 直接等！',
  },
];

export default function FactoringCommonG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          提公因式法三步锁定：定系数（最大公约数）→ 定字母（共有）→ 定指数（最低次）！
        </text>

        <rect x={44} y={42} width={572} height={44} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={70} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e3a8a">原式：{c.expr}</text>

        <rect x={44} y={98} width={572} height={92} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={66} y={122} fontSize={13} fontWeight={800} fill="#1d4ed8">① {c.step1}</text>
        <text x={66} y={148} fontSize={13} fontWeight={800} fill="#047857">② {c.step2}</text>
        <text x={66} y={174} fontSize={13} fontWeight={800} fill="#be123c">③ {c.step3}</text>

        <rect x={44} y={202} width={572} height={68} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={330} y={230} textAnchor="middle" fontSize={19} fontWeight={900} fill="#15803d">
          分解结果 = {c.result}
        </text>
        <text x={330} y={256} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">{c.tip}</text>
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
