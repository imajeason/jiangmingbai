'use client';

import React, { useState } from 'react';

const CANDIDATES = [
  { expr: '3x - 5 = 7', ok: true, tags: ['等式 ✓', '整式 ✓', '一元 ✓', '一次 ✓'], why: '四关全过，标准的一元一次方程！' },
  { expr: '1/x + 2 = 5', ok: false, tags: ['等式 ✓', '整式 ✗', '一元 ✓', '—'], why: '未知数在分母上，是分式方程，不是整式方程！' },
  { expr: 'x² - 4 = 0', ok: false, tags: ['等式 ✓', '整式 ✓', '一元 ✓', '一次 ✗'], why: '最高次数是 2，是一元二次方程！' },
  { expr: 'x + y = 10', ok: false, tags: ['等式 ✓', '整式 ✓', '一元 ✗', '一次 ✓'], why: '含有 x、y 两个未知数，是二元一次方程！' },
  { expr: '2x + 3 > 5', ok: false, tags: ['等式 ✗', '—', '—', '—'], why: '这是不等式，根本不是方程！' },
  { expr: '(m-2)x^|m-1| + 5 = 0', ok: true, tags: ['含参压轴题'], why: '要使它是一元一次方程：|m-1|=1 ⇒ m=2或0；且系数 m-2≠0 ⇒ 排除 2，故 m = 0！' },
];

export default function LinearEqConceptG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const c = CANDIDATES[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {CANDIDATES.map((item, i) => (
          <button
            key={item.expr}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: idx === i ? `1.5px solid ${item.ok ? '#059669' : '#dc2626'}` : '1px solid #cbd5e1',
              background: idx === i ? (item.ok ? '#059669' : '#dc2626') : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {item.expr}
          </button>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 10 }}>{c.expr}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {c.tags.map((t, i) => (
            <span
              key={i}
              style={{
                padding: '4px 10px',
                borderRadius: 8,
                background: t.includes('✗') ? '#fee2e2' : t.includes('✓') ? '#dcfce7' : '#fef3c7',
                color: t.includes('✗') ? '#991b1b' : t.includes('✓') ? '#166534' : '#92400e',
                fontSize: 12.5,
                fontWeight: 700,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: c.ok ? '#ecfdf5' : '#fef2f2', color: c.ok ? '#065f46' : '#991b1b', fontSize: 13.5 }}>
        <strong>判定结果：</strong>{c.why}
      </div>
    </div>
  );
}
