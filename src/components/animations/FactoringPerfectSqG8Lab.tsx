'use client';

import React, { useState } from 'react';

interface CaseItem {
  id: string;
  expr: string;
  ok: boolean;
  check: string;
  result: string;
}

const CASES: CaseItem[] = [
  { id: 'c1', expr: 'x² + 6x + 9', ok: true, check: '首项 x²，尾项 3²，中间 +2·x·3 = +6x ✓', result: '= (x + 3)²' },
  { id: 'c2', expr: '4x² - 12xy + 9y²', ok: true, check: '首项 (2x)²，尾项 (3y)²，中间 -2·2x·3y = -12xy ✓', result: '= (2x - 3y)²' },
  { id: 'c3', expr: '-x² + 4x - 4', ok: true, check: '两平方项皆负 ⇒ 先提负号 -(x² - 4x + 4) ✓', result: '= -(x - 2)²' },
  { id: 'c4', expr: 'x² + 4x + 9', ok: false, check: '首项 x²，尾项 3²，中间应为 ±6x，但实际是 4x ✗', result: '不是完全平方式！' },
];

export default function FactoringPerfectSqG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          完全平方式识别器：三项、两同号平方、中间恰好 ±2ab！
        </text>

        <rect x={44} y={46} width={572} height={60} rx={12} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={84} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1e3a8a">{c.expr}</text>

        <rect x={44} y={120} width={572} height={58} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={330} y={154} textAnchor="middle" fontSize={14} fontWeight={800} fill="#334155">{c.check}</text>

        <rect x={44} y={192} width={572} height={72} rx={10} fill={c.ok ? '#dcfce7' : '#fff1f2'} stroke={c.ok ? '#16a34a' : '#e11d48'} strokeWidth={2} />
        <text x={330} y={224} textAnchor="middle" fontSize={19} fontWeight={900} fill={c.ok ? '#15803d' : '#be123c'}>{c.result}</text>
        <text x={330} y={250} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          易错提醒：若题目问“x² + kx + 9 是完全平方式，求 k”，答案一定是 k = ±6（别漏负号！）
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
              borderColor: idx === i ? (item.ok ? '#16a34a' : '#e11d48') : '#cbd5e1',
              background: idx === i ? (item.ok ? '#16a34a' : '#e11d48') : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.expr}
          </button>
        ))}
      </div>
    </div>
  );
}
