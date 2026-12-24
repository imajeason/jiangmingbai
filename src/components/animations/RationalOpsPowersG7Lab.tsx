'use client';

import React, { useState } from 'react';

const STEPS = [
  { title: '原式', expr: '-1⁴ - (1 - 0.5) × 1/3 × [2 - (-3)²]', note: '三级运算混在一起，先找准括号和乘方！' },
  { title: '① 先算乘方与小括号', expr: '-1 - 0.5 × 1/3 × [2 - 9]', note: '重点避坑：-1⁴ = -1（不是 +1！）；(-3)² = 9；1 - 0.5 = 0.5。' },
  { title: '② 算中括号内', expr: '-1 - 1/2 × 1/3 × (-7)', note: '把 0.5 化为 1/2，2 - 9 = -7。' },
  { title: '③ 算连乘（定号再约分）', expr: '-1 - (-7/6) = -1 + 7/6', note: '1/2 × 1/3 × (-7) = -7/6，减去负数等于加上正数！' },
  { title: '④ 最终加减', expr: '-6/6 + 7/6 = 1/6', note: '通分合并，得出最终答案 1/6 ✓' },
];

export default function RationalOpsPowersG7Lab() {
  const [idx, setIdx] = useState<number>(0);

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {STEPS.map((s, i) => (
            <button
              key={s.title}
              onClick={() => setIdx(i)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: idx === i ? '#2563eb' : i < idx ? '#dcfce7' : '#f8fafc',
                color: idx === i ? '#fff' : i < idx ? '#166534' : '#334155',
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {s.title}
            </button>
          ))}
        </div>
        <button
          onClick={() => setIdx((v) => (v + 1) % STEPS.length)}
          style={{ padding: '6px 14px', borderRadius: 999, border: 'none', background: '#059669', color: '#fff', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
        >
          {idx === STEPS.length - 1 ? '重新演示' : '下一步 →'}
        </button>
      </div>

      {/* Priority ladder */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 14 }}>
        {['1. 括号 () → []', '2. 乘方 aⁿ', '3. 乘除（左→右）', '4. 加减（左→右）'].map((lv, i) => (
          <span
            key={lv}
            style={{
              padding: '4px 10px',
              borderRadius: 8,
              background: idx === i + 1 ? '#fef3c7' : '#f1f5f9',
              border: idx === i + 1 ? '1.5px solid #d97706' : '1px solid #e2e8f0',
              color: idx === i + 1 ? '#92400e' : '#475569',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {lv}
          </span>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 18, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#0f172a' }}>{STEPS[idx].expr}</div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>本步要点：</strong>{STEPS[idx].note}
      </div>
    </div>
  );
}
