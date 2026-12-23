'use client';

import React, { useState } from 'react';

const LAWS = [
  {
    name: '小数×分数先约分',
    expr: '2.4 × 3/4',
    clever: '2.4 和分母 4 直接约分：0.6 × 3 = 1.8',
    slow: '先把 2.4 化分数 12/5，再算 12/5 × 3/4 = 36/20 = 1.8',
    result: '1.8',
  },
  {
    name: '乘法分配律（正用）',
    expr: '(1/4 + 1/6) × 12',
    clever: '1/4 × 12 + 1/6 × 12 = 3 + 2 = 5',
    slow: '先通分：3/12 + 2/12 = 5/12，再 × 12 = 5',
    result: '5',
  },
  {
    name: '乘法分配律（逆用提取）',
    expr: '0.75 × 6 + 3/4 × 4',
    clever: '认出 0.75 = 3/4，提取公因数：0.75 × (6 + 4) = 0.75 × 10 = 7.5',
    slow: '分别计算：4.5 + 3 = 7.5',
    result: '7.5',
  },
  {
    name: '乘法结合律凑整',
    expr: '0.25 × 5/7 × 4',
    clever: '0.25 × 4 先凑成 1：1 × 5/7 = 5/7',
    slow: '从左到右算：1/4 × 5/7 = 5/28，再 × 4 = 20/28 = 5/7',
    result: '5/7',
  },
];

export default function FractionDecimalLawsLab() {
  const [idx, setIdx] = useState<number>(1);
  const [useClever, setUseClever] = useState<boolean>(true);
  const item = LAWS[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {LAWS.map((l, i) => (
          <button
            key={l.name}
            onClick={() => setIdx(i)}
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
            {l.name}
          </button>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 12.5, color: '#64748b', marginBottom: 4 }}>原算式</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>{item.expr}</div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button
          onClick={() => setUseClever(true)}
          style={{ flex: 1, padding: '8px 12px', borderRadius: 10, border: useClever ? '2px solid #059669' : '1px solid #cbd5e1', background: useClever ? '#ecfdf5' : '#f8fafc', color: useClever ? '#065f46' : '#475569', fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}
        >
          巧算（用运算律）
        </button>
        <button
          onClick={() => setUseClever(false)}
          style={{ flex: 1, padding: '8px 12px', borderRadius: 10, border: !useClever ? '2px solid #64748b' : '1px solid #cbd5e1', background: !useClever ? '#f1f5f9' : '#f8fafc', color: !useClever ? '#0f172a' : '#475569', fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}
        >
          硬算（按常规顺序）
        </button>
      </div>

      <div style={{ padding: '12px 14px', borderRadius: 10, background: useClever ? '#dcfce7' : '#f1f5f9', color: useClever ? '#166534' : '#334155', fontSize: 14, lineHeight: 1.6 }}>
        <div><strong>{useClever ? '巧算过程：' : '常规过程：'}</strong>{useClever ? item.clever : item.slow}</div>
        <div style={{ marginTop: 4 }}><strong>最终结果：</strong>{item.result}（两种算法结果完全一致！）</div>
      </div>
    </div>
  );
}
