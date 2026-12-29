'use client';

import React, { useState } from 'react';

interface AddCase {
  id: string;
  label: string;
  expr: string;
  s1: string;
  s2: string;
  s3: string;
  trap: string;
}

const CASES: AddCase[] = [
  {
    id: 'a1',
    label: '例1：同分母相减（括号变号坑！）',
    expr: '(2x + 1)/(x - 1) - (x + 2)/(x - 1)',
    s1: '① 分母不变，分子整体相减：[(2x + 1) - (x + 2)] / (x - 1)',
    s2: '② 去括号全变号（+2 变 -2！）：(2x + 1 - x - 2) / (x - 1) = (x - 1)/(x - 1)',
    s3: '③ 约分到最简：= 1 ✓',
    trap: '⚠️ 减号后面的分子 (x+2) 必须先打括号！忘变号就会算成 (x+3)/(x-1)！',
  },
  {
    id: 'a2',
    label: '例2：相反分母（a-b 与 b-a）',
    expr: 'a/(a - b) + b/(b - a)',
    s1: '① 发现分母互为相反数：b - a = -(a - b)，把加号改减号化同分母！',
    s2: '② 改写为：a/(a - b) - b/(a - b) = (a - b)/(a - b)',
    s3: '③ 约分得最终结果：= 1 ✓',
    trap: '遇到互为相反的分母，先变号秒变同分母，比硬通分快 3 倍！',
  },
  {
    id: 'a3',
    label: '例3：异分母通分加减',
    expr: '2/(x² - 1) + 1/(x + 1)',
    s1: '① 分解求最简公分母：(x + 1)(x - 1)',
    s2: '② 通分相加：[2 + (x - 1)] / [(x+1)(x-1)] = (x + 1) / [(x+1)(x-1)]',
    s3: '③ 约去公因式 (x + 1) ⇒ 1 / (x - 1) ✓',
    trap: '切忌算完分子相加就交卷，最后一定要检查能否与分母约分！',
  },
];

export default function RationalAddSubG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          分式加减三步曲：同分母直接加减（减式加括号），异分母先通分，结果必约分！
        </text>

        <rect x={44} y={42} width={572} height={42} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={69} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">计算：{c.expr}</text>

        <rect x={44} y={96} width={572} height={38} rx={8} fill="#fef3c7" stroke="#f59e0b" />
        <text x={62} y={120} fontSize={13} fontWeight={800} fill="#92400e">{c.s1}</text>

        <rect x={44} y={144} width={572} height={38} rx={8} fill="#e0f2fe" stroke="#0284c7" />
        <text x={62} y={168} fontSize={13} fontWeight={800} fill="#0369a1">{c.s2}</text>

        <rect x={44} y={192} width={572} height={34} rx={8} fill="#dcfce7" stroke="#16a34a" />
        <text x={62} y={214} fontSize={14} fontWeight={900} fill="#15803d">{c.s3}</text>

        <rect x={44} y={234} width={572} height={38} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={330} y={258} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#be123c">{c.trap}</text>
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
