'use client';

import React, { useState } from 'react';

const CASES = [
  {
    raw: '(-12) ÷ (-3) × 2',
    right: ['同级运算从左到右：(-12) ÷ (-3) = 4', '4 × 2 = 8'],
    wrong: '误先算 (-3) × 2 = -6，再算 (-12) ÷ (-6) = 2（错！）',
    ans: '8',
  },
  {
    raw: '-8 + 4 ÷ (-2) × 3',
    right: ['先算乘除（从左到右）：4 ÷ (-2) = -2', '(-2) × 3 = -6', '再算加减：-8 + (-6) = -14'],
    wrong: '误先算 -8 + 4 = -4（违反先乘除后加减！）',
    ans: '-14',
  },
  {
    raw: '(-24) × (1/3 - 1/4 - 1/6)',
    right: ['用乘法分配律：(-24)×1/3 - (-24)×1/4 - (-24)×1/6', '= -8 + 6 + 4', '= 2'],
    wrong: '乘负数时括号内漏变号写成 -8 - 6 - 4 = -18（错！）',
    ans: '2',
  },
];

export default function RationalFourOpsG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(0);
  const c = CASES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {CASES.map((item, i) => (
          <button
            key={item.raw}
            onClick={() => { setIdx(i); setStep(0); }}
            style={{ padding: '6px 12px', borderRadius: 999, border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: idx === i ? '#2563eb' : '#f8fafc', color: idx === i ? '#fff' : '#0f172a', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
          >
            易错题 {i + 1}
          </button>
        ))}
      </div>

      <div style={{ padding: '12px 16px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 18, fontWeight: 800, color: '#0f172a', textAlign: 'center', marginBottom: 12 }}>
        {c.raw}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
        {c.right.map((line, i) => (
          <button
            key={i}
            onClick={() => setStep((s) => Math.max(s, i + 1))}
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              border: step >= i + 1 ? '1.5px solid #059669' : '1.5px dashed #94a3b8',
              background: step >= i + 1 ? '#ecfdf5' : '#f8fafc',
              color: step >= i + 1 ? '#065f46' : '#64748b',
              fontSize: 13.5,
              fontWeight: 700,
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            {step >= i + 1 ? `第 ${i + 1} 步：${line}` : `点击展开第 ${i + 1} 步`}
          </button>
        ))}
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#fef2f2', color: '#991b1b', fontSize: 13 }}>
        <strong>高频错解警示：</strong>{c.wrong}
      </div>
    </div>
  );
}
