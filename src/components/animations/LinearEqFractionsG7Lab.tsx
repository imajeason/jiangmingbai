'use client';

import React, { useState } from 'react';

const STEPS = [
  { label: '原方程', expr: '(x + 1) / 2 - 1 = (2x - 1) / 3', tip: '分母是 2 和 3，最小公倍数是 6！' },
  { label: '① 去分母（同乘 6）', expr: '3(x + 1) - 6 = 2(2x - 1)', tip: '★两大易错点：-1 也要乘 6 变成 -6！分子 (x+1) 和 (2x-1) 必须加括号！' },
  { label: '② 去括号', expr: '3x + 3 - 6 = 4x - 2', tip: '展开每一项：3x + 3 - 6 = 4x - 2。' },
  { label: '③ 移项', expr: '3x - 4x = -2 - 3 + 6', tip: '4x 移左变 -4x，+3 和 -6 移右变 -3 和 +6。' },
  { label: '④ 合并同类项', expr: '-x = 1', tip: '左边 -x，右边 -2 - 3 + 6 = 1。' },
  { label: '⑤ 系数化为 1', expr: 'x = -1', tip: '两边同除以 -1，得 x = -1（代入验算：左 = 0 - 1 = -1，右 = -3/3 = -1 ✓）' },
];

export default function LinearEqFractionsG7Lab() {
  const [step, setStep] = useState<number>(1);
  const [showMistake, setShowMistake] = useState<boolean>(false);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {STEPS.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setStep(i)}
              style={{
                padding: '5px 10px',
                borderRadius: 999,
                border: step === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: step === i ? '#2563eb' : i < step ? '#dcfce7' : '#f8fafc',
                color: step === i ? '#fff' : i < step ? '#166534' : '#334155',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowMistake((m) => !m)}
          style={{ padding: '5px 12px', borderRadius: 999, border: '1px solid #fca5a5', background: showMistake ? '#dc2626' : '#fef2f2', color: showMistake ? '#fff' : '#991b1b', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
        >
          {showMistake ? '隐藏经典错解' : '看一眼最常见错解'}
        </button>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 18, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 21, fontWeight: 800, color: '#0f172a' }}>{STEPS[step].expr}</div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, marginBottom: showMistake ? 10 : 0 }}>
        <strong>{STEPS[step].label}要点：</strong>{STEPS[step].tip}
      </div>

      {showMistake && (
        <div style={{ padding: '10px 14px', borderRadius: 10, background: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b', fontSize: 13 }}>
          <strong>✗ 错误示范：</strong>写成 <code>3(x+1) - 1 = 2(2x-1)</code>（漏乘整数项 -1！正确应为 <strong>-6</strong>！）
        </div>
      )}
    </div>
  );
}
