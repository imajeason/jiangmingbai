'use client';

import React, { useState } from 'react';

interface AddCase {
  id: string;
  label: string;
  expr: string;
  s1: string;
  s2: string;
  res: string;
  canMerge: boolean;
}

const CASES: AddCase[] = [
  {
    id: 'a1',
    label: '例1：√8 + √18（隐藏同类！）',
    expr: '√8 + √18',
    s1: '① 一化最简：√8 = 2√2，√18 = 3√2（原来都是 √2 家族！）',
    s2: '② 二合并系数：(2 + 3)√2',
    res: '= 5√2 ✓',
    canMerge: true,
  },
  {
    id: 'a2',
    label: '例2：√27 - √12 + √(1/3)',
    expr: '√27 - √12 + √(1/3)',
    s1: '① 一化最简：3√3 - 2√3 + (1/3)√3',
    s2: '② 二合并系数：(3 - 2 + 1/3)√3',
    res: '= (4/3)√3 ✓',
    canMerge: true,
  },
  {
    id: 'a3',
    label: '反例：√2 + √3 ≠ √5！',
    expr: '√2 + √3',
    s1: '① 均已是最简二次根式，但被开方数 2 ≠ 3，不是同类二次根式！',
    s2: '② 验算：√2 + √3 ≈ 1.414 + 1.732 = 3.146，而 √5 ≈ 2.236（差远了！）',
    res: '不能合并！直接保留 √2 + √3！',
    canMerge: false,
  },
];

export default function RadicalAddSubG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          二次根式加减两步铁律：“一化（全化最简），二合并（只合同类根号）”！
        </text>

        <rect x={44} y={46} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={76} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">计算：{c.expr}</text>

        <rect x={44} y={106} width={572} height={40} rx={8} fill="#fef3c7" stroke="#f59e0b" />
        <text x={66} y={131} fontSize={13} fontWeight={800} fill="#92400e">{c.s1}</text>

        <rect x={44} y={156} width={572} height={40} rx={8} fill="#e0f2fe" stroke="#0284c7" />
        <text x={66} y={181} fontSize={13} fontWeight={800} fill="#0369a1">{c.s2}</text>

        <rect
          x={44}
          y={208}
          width={572}
          height={56}
          rx={10}
          fill={c.canMerge ? '#dcfce7' : '#fff1f2'}
          stroke={c.canMerge ? '#16a34a' : '#e11d48'}
          strokeWidth={2}
        />
        <text x={330} y={242} textAnchor="middle" fontSize={19} fontWeight={900} fill={c.canMerge ? '#15803d' : '#be123c'}>
          {c.res}
        </text>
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
              borderColor: idx === i ? (item.canMerge ? '#0284c7' : '#e11d48') : '#cbd5e1',
              background: idx === i ? (item.canMerge ? '#0284c7' : '#e11d48') : '#ffffff',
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
