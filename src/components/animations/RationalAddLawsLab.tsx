'use client';

import React, { useState } from 'react';

const STRATEGIES = [
  {
    name: '相反数先抵消',
    expr: '(-17) + 25 + 17 + (-15)',
    grouped: '[(-17) + 17] + [25 + (-15)]',
    calc: '0 + 10 = 10',
    tip: '(-17) 和 +17 互为相反数，优先凑成 0 秒杀！',
  },
  {
    name: '凑整先结合',
    expr: '(-3.7) + 8.2 + (-6.3) + 1.8',
    grouped: '[(-3.7) + (-6.3)] + (8.2 + 1.8)',
    calc: '(-10) + 10 = 0',
    tip: '小数尾数能凑成整数的放一组，注意带着前面的符号一起搬家！',
  },
  {
    name: '同分母先牵手',
    expr: '(-1/3) + 3/4 + (-2/3) + 1/4',
    grouped: '[(-1/3) + (-2/3)] + (3/4 + 1/4)',
    calc: '(-1) + 1 = 0',
    tip: '同分母分数直接结合，避免麻烦的通分！',
  },
  {
    name: '同号先归队',
    expr: '16 + (-25) + 24 + (-35)',
    grouped: '(16 + 24) + [(-25) + (-35)]',
    calc: '40 + (-60) = -20',
    tip: '正数归正数、负数归负数，最后只做一次异号相减！',
  },
];

export default function RationalAddLawsLab() {
  const [idx, setIdx] = useState<number>(0);
  const [step, setStep] = useState<number>(0);
  const s = STRATEGIES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {STRATEGIES.map((item, i) => (
          <button
            key={item.name}
            onClick={() => {
              setIdx(i);
              setStep(0);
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
            {item.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ padding: '12px 16px', borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: 17, fontWeight: 800, color: '#0f172a', textAlign: 'center' }}>
          {s.expr}
        </div>
        <button
          onClick={() => setStep((v) => (v < 1 ? 1 : v))}
          style={{ padding: '10px 14px', borderRadius: 10, border: step >= 1 ? '1.5px solid #2563eb' : '1.5px dashed #94a3b8', background: step >= 1 ? '#eff6ff' : '#f8fafc', color: step >= 1 ? '#1e3a8a' : '#64748b', fontSize: 14, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 1 ? `第 1 步（带符号搬家 + 结合）：${s.grouped}` : '点击查看第 1 步：如何分组结合？'}
        </button>
        <button
          onClick={() => setStep(2)}
          style={{ padding: '10px 14px', borderRadius: 10, border: step >= 2 ? '1.5px solid #059669' : '1.5px dashed #94a3b8', background: step >= 2 ? '#ecfdf5' : '#f8fafc', color: step >= 2 ? '#065f46' : '#64748b', fontSize: 14, fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
        >
          {step >= 2 ? `第 2 步（秒出结果）：${s.calc}` : '点击查看第 2 步：最终结果'}
        </button>
      </div>

      <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: '#fffbeb', color: '#92400e', fontSize: 13 }}>
        <strong>技巧提示：</strong>{s.tip}
      </div>
    </div>
  );
}
