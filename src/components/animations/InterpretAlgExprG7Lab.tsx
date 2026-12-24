'use client';

import React, { useState } from 'react';

const EXPRS = [
  {
    expr: '0.8a',
    stories: [
      { tag: '购物打折', text: '原价 a 元的书包打八折后的现价（0.8a 元）。' },
      { tag: '行程问题', text: '速度为 a 千米/时，行驶 0.8 小时走过的路程。' },
      { tag: '几何面积', text: '长为 a 米、宽为 0.8 米的长方形花坛面积。' },
    ],
  },
  {
    expr: '3a + 2b',
    stories: [
      { tag: '买水果', text: '苹果每千克 a 元买 3 千克，香蕉每千克 b 元买 2 千克，总共花的钱。' },
      { tag: '两段行程', text: '先以速度 a 走 3 小时，再以速度 b 走 2 小时的总路程。' },
      { tag: '几何周长', text: '3 段长 a 的木条与 2 段长 b 的木条拼成的总长度。' },
    ],
  },
  {
    expr: 'a² - b²',
    stories: [
      { tag: '剪纸剩余', text: '边长为 a 的大正方形纸片，剪去边长为 b 的小正方形后剩下的面积。' },
      { tag: '广场绿化', text: '边长 a 米的正方形广场中间建一个边长 b 米的正方形水池，剩余地砖面积。' },
    ],
  },
];

export default function InterpretAlgExprG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const cur = EXPRS[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {EXPRS.map((e, i) => (
          <button
            key={e.expr}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#2563eb' : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 14,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {e.expr}
          </button>
        ))}
      </div>

      <div style={{ background: '#eff6ff', borderRadius: 12, padding: 14, border: '1px solid #bfdbfe', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 12.5, color: '#1e3a8a' }}>同一个代数式，可以翻译成多种不同的生活故事</div>
        <div style={{ fontSize: 26, fontWeight: 800, color: '#1d4ed8', marginTop: 4 }}>{cur.expr}</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
        {cur.stories.map((s) => (
          <div key={s.tag} style={{ background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0' }}>
            <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 999, background: '#dcfce7', color: '#166534', fontSize: 11.5, fontWeight: 700, marginBottom: 6 }}>
              {s.tag}
            </span>
            <div style={{ fontSize: 13.5, color: '#0f172a', lineHeight: 1.5 }}>{s.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
