'use client';

import React, { useState } from 'react';

interface PropCase {
  label: string;
  a: string;
  b: string;
  c: string;
  d: string;
  step1: string;
  step2: string;
  ans: string;
  check: string;
}

const PROP_CASES: PropCase[] = [
  {
    label: '3 : 4 = 6 : x',
    a: '3',
    b: '4',
    c: '6',
    d: 'x',
    step1: '外项积 = 内项积 → 3 × x = 4 × 6',
    step2: '3x = 24 → x = 24 ÷ 3',
    ans: 'x = 8',
    check: '3 × 8 = 24，4 × 6 = 24 ✓',
  },
  {
    label: 'x : 15 = 2 : 5',
    a: 'x',
    b: '15',
    c: '2',
    d: '5',
    step1: '外项积 = 内项积 → 5 × x = 15 × 2',
    step2: '5x = 30 → x = 30 ÷ 5',
    ans: 'x = 6',
    check: '6 × 5 = 30，15 × 2 = 30 ✓',
  },
  {
    label: '0.8 / 4 = x / 10',
    a: '0.8',
    b: '4',
    c: 'x',
    d: '10',
    step1: '交叉相乘 → 4 × x = 0.8 × 10',
    step2: '4x = 8 → x = 8 ÷ 4',
    ans: 'x = 2',
    check: '0.8 × 10 = 8，4 × 2 = 8 ✓',
  },
];

export default function SolvingProportionsLab() {
  const [idx, setIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(0);
  const c = PROP_CASES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {PROP_CASES.map((item, i) => (
          <button
            key={item.label}
            onClick={() => {
              setIdx(i);
              setStep(0);
            }}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#2563eb' : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Visual bridge showing outer vs inner terms */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 110" style={{ width: '100%', maxWidth: 420, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Outer arch */}
          <path d="M 60 36 Q 190 -4 320 36" fill="none" stroke="#2563eb" strokeWidth={2.5} />
          <text x={190} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1d4ed8">两个外项相乘</text>
          {/* Inner arch */}
          <path d="M 135 66 Q 190 104 245 66" fill="none" stroke="#d97706" strokeWidth={2.5} />
          <text x={190} y={102} textAnchor="middle" fontSize={12} fontWeight={700} fill="#b45309">两个内项相乘</text>
          {/* Terms */}
          {[
            { txt: c.a, x: 60, color: '#1d4ed8' },
            { txt: ':', x: 98, color: '#64748b' },
            { txt: c.b, x: 135, color: '#b45309' },
            { txt: '=', x: 190, color: '#0f172a' },
            { txt: c.c, x: 245, color: '#b45309' },
            { txt: ':', x: 282, color: '#64748b' },
            { txt: c.d, x: 320, color: '#1d4ed8' },
          ].map((t, i) => (
            <text key={i} x={t.x} y={58} textAnchor="middle" fontSize={22} fontWeight={800} fill={t.color}>
              {t.txt}
            </text>
          ))}
        </svg>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button
          onClick={() => setStep((s) => (s < 1 ? 1 : s))}
          style={{ padding: '10px 14px', borderRadius: 10, border: step >= 1 ? '1.5px solid #2563eb' : '1.5px dashed #94a3b8', background: step >= 1 ? '#eff6ff' : '#f8fafc', color: step >= 1 ? '#1e3a8a' : '#64748b', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 1 ? `第 1 步：${c.step1}` : '点击展开第 1 步（变方程）'}
        </button>
        <button
          onClick={() => setStep(2)}
          style={{ padding: '10px 14px', borderRadius: 10, border: step >= 2 ? '1.5px solid #059669' : '1.5px dashed #94a3b8', background: step >= 2 ? '#ecfdf5' : '#f8fafc', color: step >= 2 ? '#065f46' : '#64748b', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 2 ? `第 2 步：${c.step2} → 答案：${c.ans}（验算：${c.check}）` : '点击展开第 2 步（求解并验算）'}
        </button>
      </div>
    </div>
  );
}
