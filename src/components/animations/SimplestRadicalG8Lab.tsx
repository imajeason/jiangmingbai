'use client';

import React, { useState } from 'react';

interface RatCase {
  id: string;
  label: string;
  orig: string;
  mult: string;
  mid: string;
  finalRes: string;
  trick: string;
}

const CASES: RatCase[] = [
  {
    id: 'r1',
    label: '单项分母：2 / √3',
    orig: '2 / √3',
    mult: '分子分母同乘 √3',
    mid: '(2 · √3) / (√3 · √3)',
    finalRes: '(2√3) / 3',
    trick: '单项根号分母，缺谁就同乘谁（√a · √a = a）！',
  },
  {
    id: 'r2',
    label: '二项分母：1 / (√5 - √3)',
    orig: '1 / (√5 - √3)',
    mult: '分子分母同乘共轭因式 (√5 + √3)',
    mid: '(√5 + √3) / [(√5)² - (√3)²] = (√5 + √3) / (5 - 3)',
    finalRes: '(√5 + √3) / 2',
    trick: '二项根号分母，用【平方差公式】一击消灭所有分母根号！',
  },
  {
    id: 'r3',
    label: '裂项神器：1 / (√n+1 + √n)',
    orig: '1 / (√3 + √2)',
    mult: '分子分母同乘 (√3 - √2)',
    mid: '(√3 - √2) / (3 - 2)',
    finalRes: '√3 - √2',
    trick: '相邻整数根号和的倒数 = 它们的差（分母恰好 = 1），连加裂项秒杀压轴题！',
  },
];

export default function SimplestRadicalG8Lab() {
  const [idx, setIdx] = useState<number>(1);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          最简二次根式（根号内无分母、无平方因数）与分母有理化两招！
        </text>

        <rect x={44} y={42} width={572} height={44} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={70} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e3a8a">分母有理化：{c.orig}</text>

        <rect x={44} y={98} width={572} height={38} rx={8} fill="#fef3c7" stroke="#f59e0b" />
        <text x={66} y={122} fontSize={13.5} fontWeight={800} fill="#92400e">① 选有理化因式：{c.mult}</text>

        <rect x={44} y={146} width={572} height={38} rx={8} fill="#e0f2fe" stroke="#0284c7" />
        <text x={66} y={170} fontSize={13.5} fontWeight={800} fill="#0369a1">② 计算化简：{c.mid}</text>

        <rect x={44} y={196} width={572} height={74} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={330} y={226} textAnchor="middle" fontSize={19} fontWeight={900} fill="#15803d">结果 = {c.finalRes}</text>
        <text x={330} y={254} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#065f46">💡 {c.trick}</text>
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
