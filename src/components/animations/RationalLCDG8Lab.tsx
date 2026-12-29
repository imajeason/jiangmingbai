'use client';

import React, { useState } from 'react';

interface LcdCase {
  id: string;
  label: string;
  f1: string;
  f2: string;
  d1Fac: string;
  d2Fac: string;
  lcd: string;
  res1: string;
  res2: string;
}

const CASES: LcdCase[] = [
  {
    id: 'l1',
    label: '例1：单项式分母通分',
    f1: '1 / (2a²b)',
    f2: '3 / (3ab³)',
    d1Fac: '2 · a² · b',
    d2Fac: '3 · a · b³',
    lcd: '6a²b³（最小公倍数 6，取最高次幂 a²、b³）',
    res1: '3b² / (6a²b³)',
    res2: '6a / (6a²b³)',
  },
  {
    id: 'l2',
    label: '例2：多项式分母先分解再通分',
    f1: '2x / (x² - 9)',
    f2: '1 / (x + 3)',
    d1Fac: '(x + 3)(x - 3)',
    d2Fac: '(x + 3)',
    lcd: '(x + 3)(x - 3)',
    res1: '2x / [(x+3)(x-3)]',
    res2: '(x - 3) / [(x+3)(x-3)]',
  },
];

export default function RationalLCDG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          找最简公分母三步法：系数取【最小公倍数】、因式【全收】、指数取【最高次幂】！
        </text>

        <rect x={44} y={44} width={274} height={82} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={181} y={70} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e3a8a">分式①：{c.f1}</text>
        <text x={181} y={102} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1d4ed8">分母分解：{c.d1Fac}</text>

        <rect x={342} y={44} width={274} height={82} rx={10} fill="#fef3c7" stroke="#f59e0b" />
        <text x={479} y={70} textAnchor="middle" fontSize={15} fontWeight={900} fill="#92400e">分式②：{c.f2}</text>
        <text x={479} y={102} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b45309">分母分解：{c.d2Fac}</text>

        <rect x={44} y={138} width={572} height={46} rx={10} fill="#fae8ff" stroke="#c026d3" strokeWidth={1.8} />
        <text x={330} y={166} textAnchor="middle" fontSize={14.5} fontWeight={900} fill="#86198f">
          最简公分母 = {c.lcd}
        </text>

        <rect x={44} y={196} width={572} height={74} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={330} y={224} textAnchor="middle" fontSize={15} fontWeight={900} fill="#15803d">
          通分结果：① {c.res1}     与     ② {c.res2}
        </text>
        <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#065f46">
          对比记忆：约分找“公因式”（取最小、共有）；通分找“最简公分母”（取最大、全都要）！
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
