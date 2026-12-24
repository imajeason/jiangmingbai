'use client';

import React, { useState } from 'react';

const MIXED_CASES = [
  {
    raw: '(-20) + (+3) - (-5) - (+7)',
    step1: '(-20) + (+3) + (+5) + (-7)',
    step2: '-20 + 3 + 5 - 7',
    step3: '(-20 - 7) + (3 + 5) = -27 + 8 = -19',
  },
  {
    raw: '(-8) - (-12) + (-6) - (+4)',
    step1: '(-8) + (+12) + (-6) + (-4)',
    step2: '-8 + 12 - 6 - 4',
    step3: '12 + (-8 - 6 - 4) = 12 - 18 = -6',
  },
  {
    raw: '1.5 - (-2.5) - (+6) + (-1)',
    step1: '1.5 + (+2.5) + (-6) + (-1)',
    step2: '1.5 + 2.5 - 6 - 1',
    step3: '4 - 7 = -3',
  },
];

export default function RationalAddSubMixedLab() {
  const [idx, setIdx] = useState<number>(0);
  const [stage, setStage] = useState<number>(0);
  const c = MIXED_CASES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {MIXED_CASES.map((m, i) => (
          <button
            key={m.raw}
            onClick={() => {
              setIdx(i);
              setStage(0);
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#2563eb' : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            例题 {i + 1}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ padding: '12px 16px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 17, fontWeight: 800, color: '#0f172a', textAlign: 'center' }}>
          原式：{c.raw}
        </div>
        <button
          onClick={() => setStage((s) => Math.max(s, 1))}
          style={{ padding: '10px 14px', borderRadius: 10, border: stage >= 1 ? '1.5px solid #2563eb' : '1.5px dashed #94a3b8', background: stage >= 1 ? '#eff6ff' : '#f8fafc', color: stage >= 1 ? '#1e3a8a' : '#64748b', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {stage >= 1 ? `① 减法统一变加法：${c.step1}` : '点击展开 ①：统一转化为加法'}
        </button>
        <button
          onClick={() => setStage((s) => Math.max(s, 2))}
          style={{ padding: '10px 14px', borderRadius: 10, border: stage >= 2 ? '1.5px solid #d97706' : '1.5px dashed #94a3b8', background: stage >= 2 ? '#fffbeb' : '#f8fafc', color: stage >= 2 ? '#92400e' : '#64748b', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {stage >= 2 ? `② 省略加号与括号（代数和）：${c.step2}` : '点击展开 ②：省略括号和加号'}
        </button>
        <button
          onClick={() => setStage(3)}
          style={{ padding: '10px 14px', borderRadius: 10, border: stage >= 3 ? '1.5px solid #059669' : '1.5px dashed #94a3b8', background: stage >= 3 ? '#ecfdf5' : '#f8fafc', color: stage >= 3 ? '#065f46' : '#64748b', fontSize: 13.5, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {stage >= 3 ? `③ 同号结合求解：${c.step3}` : '点击展开 ③：带符号搬家算结果'}
        </button>
      </div>
    </div>
  );
}
