'use client';

import React, { useState } from 'react';

interface EqCase {
  id: string;
  label: string;
  eq: string;
  lcd: string;
  step1: string;
  step2: string;
  xVal: number;
  isExtraneous: boolean;
  verdict: string;
}

const CASES: EqCase[] = [
  {
    id: 'ok',
    label: '例1：正常有解分式方程',
    eq: '2 / (x - 3) = 3 / x',
    lcd: 'x(x - 3)',
    step1: '① 两边同乘 x(x - 3) 去分母：2x = 3(x - 3)',
    step2: '② 解整式方程：2x = 3x - 9 ⇒ x = 9',
    xVal: 9,
    isExtraneous: false,
    verdict: '✓ 检验：x(x-3) = 9×6 = 54 ≠ 0 ⇒ x = 9 是原方程的解！',
  },
  {
    id: 'ext',
    label: '例2：经典增根（无解！）',
    eq: '1 / (x - 2) + 3 = (1 - x) / (2 - x)',
    lcd: 'x - 2',
    step1: '① 先变号 2-x=-(x-2)，两边同乘 (x-2)（3别漏乘！）：1 + 3(x - 2) = x - 1',
    step2: '② 解整式方程：1 + 3x - 6 = x - 1 ⇒ 2x = 4 ⇒ x = 2',
    xVal: 2,
    isExtraneous: true,
    verdict: '❌ 增根警报！代入公分母 x - 2 = 2 - 2 = 0 ⇒ x = 2 是增根，原方程无解！',
  },
];

export default function FracEqExtraneousG8Lab() {
  const [idx, setIdx] = useState<number>(1);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          解分式方程铁律：“去分母 → 解整式方程 → 【必检验公分母 ≠ 0】”！
        </text>

        <rect x={44} y={42} width={572} height={42} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={69} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">解方程：{c.eq}</text>

        <rect x={44} y={96} width={572} height={38} rx={8} fill="#fef3c7" stroke="#f59e0b" />
        <text x={62} y={120} fontSize={12.5} fontWeight={800} fill="#92400e">{c.step1}</text>

        <rect x={44} y={144} width={572} height={38} rx={8} fill="#e0f2fe" stroke="#0284c7" />
        <text x={62} y={168} fontSize={13.5} fontWeight={800} fill="#0369a1">{c.step2}</text>

        <rect
          x={44}
          y={194}
          width={572}
          height={76}
          rx={10}
          fill={c.isExtraneous ? '#fff1f2' : '#dcfce7'}
          stroke={c.isExtraneous ? '#e11d48' : '#16a34a'}
          strokeWidth={2.2}
        />
        <text x={330} y={224} textAnchor="middle" fontSize={14.5} fontWeight={900} fill={c.isExtraneous ? '#be123c' : '#15803d'}>
          {c.verdict}
        </text>
        <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          为什么会产生增根？去分母时两边同乘了含未知数的公分母 ({c.lcd})，它可能等于 0！
        </text>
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
              borderColor: idx === i ? (item.isExtraneous ? '#e11d48' : '#16a34a') : '#cbd5e1',
              background: idx === i ? (item.isExtraneous ? '#e11d48' : '#16a34a') : '#ffffff',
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
