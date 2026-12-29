'use client';

import React, { useState } from 'react';

interface RedCase {
  id: string;
  label: string;
  rawNum: string;
  rawDen: string;
  facNum: string;
  facDen: string;
  cancel: string;
  finalRes: string;
  trap: string;
}

const CASES: RedCase[] = [
  {
    id: 'r1',
    label: '例1：单项式约分',
    rawNum: '-12x³y²',
    rawDen: '18x²y⁴',
    facNum: '6x²y² · (-2x)',
    facDen: '6x²y² · (3y²)',
    cancel: '公因式 = 6x²y²',
    finalRes: '-2x / (3y²)',
    trap: '系数约最大公约数 6，同底字母约最低次幂！',
  },
  {
    id: 'r2',
    label: '例2：多项式先因式分解再约',
    rawNum: 'x² - 4',
    rawDen: 'x² + 4x + 4',
    facNum: '(x + 2)(x - 2)',
    facDen: '(x + 2)²',
    cancel: '公因式 = (x + 2)',
    finalRes: '(x - 2) / (x + 2)',
    trap: '⚠️ 绝不能把 x² 和 4 拆开乱约！必须先因式分解变成乘积！',
  },
  {
    id: 'r3',
    label: '例3：相反括号先提负号',
    rawNum: 'a - b',
    rawDen: 'b² - a²',
    facNum: '-(b - a)',
    facDen: '(b + a)(b - a)',
    cancel: '公因式 = (b - a)',
    finalRes: '-1 / (a + b)',
    trap: '记住：(a - b) / (b - a) = -1，不是 +1！',
  },
];

export default function RationalReduceG8Lab() {
  const [idx, setIdx] = useState<number>(1);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          分式约分铁律：多项式先【因式分解】，只约公因式，绝不约加减项！
        </text>

        {/* Step 1: Original */}
        <rect x={36} y={48} width={170} height={126} rx={12} fill="#eff6ff" stroke="#93c5fd" />
        <text x={121} y={72} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">① 原分式</text>
        <text x={121} y={108} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e3a8a">{c.rawNum}</text>
        <line x1={62} y1={118} x2={180} y2={118} stroke="#1e293b" strokeWidth={2} />
        <text x={121} y={144} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e3a8a">{c.rawDen}</text>

        <text x={220} y={118} textAnchor="middle" fontSize={20} fontWeight={900} fill="#64748b">→</text>

        {/* Step 2: Factored */}
        <rect x={234} y={48} width={196} height={126} rx={12} fill="#fef3c7" stroke="#f59e0b" />
        <text x={332} y={72} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#b45309">② 先分解找公因式</text>
        <text x={332} y={106} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#92400e">{c.facNum}</text>
        <line x1={256} y1={116} x2={408} y2={116} stroke="#1e293b" strokeWidth={2} />
        <text x={332} y={140} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#92400e">{c.facDen}</text>
        <text x={332} y={164} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#be123c">约去：{c.cancel}</text>

        <text x={444} y={118} textAnchor="middle" fontSize={20} fontWeight={900} fill="#64748b">→</text>

        {/* Step 3: Reduced */}
        <rect x={458} y={48} width={166} height={126} rx={12} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
        <text x={541} y={72} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#15803d">③ 最简分式</text>
        <text x={541} y={124} textAnchor="middle" fontSize={16} fontWeight={900} fill="#065f46">{c.finalRes}</text>

        {/* Bottom trap warning */}
        <rect x={36} y={194} width={588} height={74} rx={10} fill="#fff1f2" stroke="#fda4af" />
        <text x={330} y={222} textAnchor="middle" fontSize={14} fontWeight={900} fill="#be123c">{c.trap}</text>
        <text x={330} y={250} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#9f1239">
          致命反例：(x + 2) / 2 已经是【最简分式】！绝对不能把 2 划掉写成 x + 1！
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
