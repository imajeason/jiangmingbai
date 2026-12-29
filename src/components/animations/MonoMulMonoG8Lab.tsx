'use client';

import React, { useState } from 'react';

interface MonoCase {
  id: string;
  label: string;
  expr: string;
  coeffStep: string;
  sameBaseStep: string;
  soloStep: string;
  result: string;
}

const CASES: MonoCase[] = [
  {
    id: 'c1',
    label: '例1：含负号与独有字母',
    expr: '(-3x²y) · (2xy³z)',
    coeffStep: '(-3) × 2 = -6',
    sameBaseStep: 'x²·x = x³，y·y³ = y⁴',
    soloStep: '独有字母 z 原样照抄！',
    result: '-6x³y⁴z',
  },
  {
    id: 'c2',
    label: '例2：负负得正',
    expr: '(-4a³b) · (-½ab²)',
    coeffStep: '(-4) × (-½) = +2',
    sameBaseStep: 'a³·a = a⁴，b·b² = b³',
    soloStep: '无独有字母',
    result: '2a⁴b³',
  },
  {
    id: 'c3',
    label: '例3：先乘方再相乘',
    expr: '(-2x²)³ · (3xy²)',
    coeffStep: '先算 (-2)³ = -8，再 (-8)×3 = -24',
    sameBaseStep: '(x²)³·x = x⁶·x = x⁷',
    soloStep: '独有因式 y² 原样照抄！',
    result: '-24x⁷y²',
  },
];

export default function MonoMulMonoG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          单项式乘单项式“三轨分拣法”：系数乘系数，同底指数加，独有字母照抄！
        </text>

        {/* Input expression */}
        <rect x={44} y={42} width={572} height={44} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={70} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e3a8a">{c.expr}</text>

        {/* Three tracks */}
        <rect x={44} y={102} width={180} height={96} rx={10} fill="#fff1f2" stroke="#fda4af" />
        <text x={134} y={126} textAnchor="middle" fontSize={13} fontWeight={900} fill="#be123c">① 系数相乘（定符号）</text>
        <text x={134} y={162} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#9f1239">{c.coeffStep}</text>

        <rect x={240} y={102} width={180} height={96} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={126} textAnchor="middle" fontSize={13} fontWeight={900} fill="#065f46">② 同底数幂相乘</text>
        <text x={330} y={162} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#047857">{c.sameBaseStep}</text>

        <rect x={436} y={102} width={180} height={96} rx={10} fill="#fef3c7" stroke="#f59e0b" />
        <text x={526} y={126} textAnchor="middle" fontSize={13} fontWeight={900} fill="#b45309">③ 独有字母照抄</text>
        <text x={526} y={162} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#92400e">{c.soloStep}</text>

        {/* Final combined product */}
        <rect x={44} y={214} width={572} height={56} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={330} y={248} textAnchor="middle" fontSize={20} fontWeight={900} fill="#15803d">
          三轨汇总最终积 = {c.result}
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
