'use client';

import React, { useState } from 'react';

const EQ_CASES = [
  {
    raw: '2x - (x + 10) = 5x + 2(x - 1)',
    steps: [
      { label: '① 去括号', expr: '2x - x - 10 = 5x + 2x - 2', tip: '左边 -(x + 10) 两项都变号；右边 2(x - 1) 别漏乘 -1！' },
      { label: '② 移项', expr: '2x - x - 5x - 2x = -2 + 10', tip: '5x、2x 跨到左边变负，-10 跨到右边变 +10！' },
      { label: '③ 合并同类项', expr: '-6x = 8', tip: '系数相加：2 - 1 - 5 - 2 = -6；右边 -2 + 10 = 8。' },
      { label: '④ 系数化为 1', expr: 'x = -4/3', tip: '两边同除以 -6，约分得 x = -4/3 ✓' },
    ],
  },
  {
    raw: '3x - 7(x - 1) = 3 - 2(x + 3)',
    steps: [
      { label: '① 去括号', expr: '3x - 7x + 7 = 3 - 2x - 6', tip: '-7×(-1) = +7；-2×(+3) = -6，符号一定要盯紧！' },
      { label: '② 移项', expr: '3x - 7x + 2x = 3 - 6 - 7', tip: '-2x 移左变 +2x，+7 移右变 -7。' },
      { label: '③ 合并同类项', expr: '-2x = -10', tip: '左边 -2x，右边 -10。' },
      { label: '④ 系数化为 1', expr: 'x = 5', tip: '两边同除以 -2，负负得正 → x = 5 ✓' },
    ],
  },
];

export default function LinearEqParensG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(0);
  const c = EQ_CASES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {EQ_CASES.map((_, i) => (
            <button
              key={i}
              onClick={() => { setIdx(i); setStep(0); }}
              style={{ padding: '6px 14px', borderRadius: 999, border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1', background: idx === i ? '#2563eb' : '#f8fafc', color: idx === i ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
            >
              例题 {i + 1}
            </button>
          ))}
        </div>
        <button
          onClick={() => setStep((s) => (s >= c.steps.length ? 0 : s + 1))}
          style={{ padding: '6px 14px', borderRadius: 999, border: 'none', background: '#059669', color: '#fff', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
        >
          {step >= c.steps.length ? '重头演示' : '下一步 →'}
        </button>
      </div>

      <div style={{ padding: '12px 16px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 18, fontWeight: 800, color: '#0f172a', textAlign: 'center', marginBottom: 12 }}>
        原方程：{c.raw}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {c.steps.map((s, i) => (
          <div
            key={s.label}
            onClick={() => setStep(i + 1)}
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              border: step >= i + 1 ? '1.5px solid #2563eb' : '1.5px dashed #cbd5e1',
              background: step >= i + 1 ? '#eff6ff' : '#f8fafc',
              cursor: 'pointer',
            }}
          >
            <div style={{ fontSize: 14.5, fontWeight: 800, color: step >= i + 1 ? '#1e3a8a' : '#94a3b8' }}>
              {step >= i + 1 ? `${s.label}：${s.expr}` : `${s.label}（点击展开）`}
            </div>
            {step >= i + 1 && <div style={{ fontSize: 12.5, color: '#0369a1', marginTop: 3 }}>{s.tip}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
