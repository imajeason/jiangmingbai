'use client';

import React, { useState } from 'react';

const MONOS = [
  { expr: '5x²y', coeff: '5', degree: '2 + 1 = 3（三次）', note: 'y 没写指数，指数是 1 不是 0！' },
  { expr: '-2πr²', coeff: '-2π', degree: '2（二次）', note: '超级大坑：π 是常数不是字母，要算进系数，不能算进次数！' },
  { expr: '-a³b', coeff: '-1', degree: '3 + 1 = 4（四次）', note: '负号后面省掉了 1，系数是 -1。' },
  { expr: '(3/4)x²y³z', coeff: '3/4', degree: '2 + 3 + 1 = 6（六次）', note: '所有字母指数相加：2 + 3 + 1 = 6。' },
  { expr: '7', coeff: '7', degree: '0（零次）', note: '单独一个非零常数也是单项式，不含字母，次数为 0！' },
  { expr: '3²ab²', coeff: '3² = 9', degree: '1 + 2 = 3（三次）', note: '注意：3² 是数字的指数，不算进单项式的次数！' },
];

export default function MonomialsG7Lab() {
  const [idx, setIdx] = useState<number>(1);
  const m = MONOS[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {MONOS.map((item, i) => (
          <button
            key={item.expr}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#2563eb' : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 13.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {item.expr}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={{ background: '#eff6ff', border: '1.5px solid #93c5fd', borderRadius: 12, padding: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 12.5, color: '#1e3a8a' }}>系数（数字因数，含符号与 π）</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#1d4ed8', marginTop: 4 }}>{m.coeff}</div>
        </div>
        <div style={{ background: '#ecfdf5', border: '1.5px solid #86efac', borderRadius: 12, padding: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 12.5, color: '#065f46' }}>次数（所有字母指数之和）</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#047857', marginTop: 4 }}>{m.degree}</div>
        </div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#fffbeb', color: '#92400e', fontSize: 13.5 }}>
        <strong>排雷提示：</strong>{m.note}
      </div>
    </div>
  );
}
