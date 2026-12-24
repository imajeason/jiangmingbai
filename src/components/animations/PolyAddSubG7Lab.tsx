'use client';

import React, { useState } from 'react';

export default function PolyAddSubG7Lab() {
  const [op, setOp] = useState<'add' | 'sub'>('sub');
  const [step, setStep] = useState<number>(0);

  // A = 2x^2 - 3x + 1, B = x^2 - 5x + 4
  const step1 = op === 'add' ? '(2x² - 3x + 1) + (x² - 5x + 4)' : '(2x² - 3x + 1) - (x² - 5x + 4)';
  const step2 = op === 'add' ? '2x² - 3x + 1 + x² - 5x + 4' : '2x² - 3x + 1 - x² + 5x - 4';
  const step3 = op === 'add' ? '(2+1)x² + (-3-5)x + (1+4) = 3x² - 8x + 5' : '(2-1)x² + (-3+5)x + (1-4) = x² + 2x - 3';

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>
          已知 A = 2x² - 3x + 1，B = x² - 5x + 4
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => { setOp('add'); setStep(0); }}
            style={{ padding: '6px 14px', borderRadius: 999, border: op === 'add' ? '1.5px solid #059669' : '1px solid #cbd5e1', background: op === 'add' ? '#059669' : '#f8fafc', color: op === 'add' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
          >
            求 A + B
          </button>
          <button
            onClick={() => { setOp('sub'); setStep(0); }}
            style={{ padding: '6px 14px', borderRadius: 999, border: op === 'sub' ? '1.5px solid #dc2626' : '1px solid #cbd5e1', background: op === 'sub' ? '#dc2626' : '#f8fafc', color: op === 'sub' ? '#fff' : '#0f172a', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
          >
            求 A - B（易错！）
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ padding: '12px 14px', borderRadius: 10, background: '#eff6ff', border: '1.5px solid #93c5fd', fontSize: 15, fontWeight: 800, color: '#1e3a8a' }}>
          ① 列式必加括号：{step1}
        </div>
        <button
          onClick={() => setStep((s) => Math.max(s, 1))}
          style={{ padding: '11px 14px', borderRadius: 10, border: step >= 1 ? '1.5px solid #f59e0b' : '1.5px dashed #94a3b8', background: step >= 1 ? '#fffbeb' : '#f8fafc', color: step >= 1 ? '#92400e' : '#64748b', fontSize: 14.5, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 1 ? `② 去括号：${step2}` : '点击展开 ②：去括号'}
        </button>
        <button
          onClick={() => setStep(2)}
          style={{ padding: '11px 14px', borderRadius: 10, border: step >= 2 ? '1.5px solid #059669' : '1.5px dashed #94a3b8', background: step >= 2 ? '#ecfdf5' : '#f8fafc', color: step >= 2 ? '#065f46' : '#64748b', fontSize: 14.5, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 2 ? `③ 合并同类项：${step3}` : '点击展开 ③：合并同类项'}
        </button>
      </div>
    </div>
  );
}
