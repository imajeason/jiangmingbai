'use client';

import React, { useState } from 'react';

interface Term {
  txt: string;
  deg: number;
  isConst?: boolean;
}

interface PolyCase {
  expr: string;
  name: string;
  terms: Term[];
  maxDeg: number;
  constTerm: string;
}

const POLYS: PolyCase[] = [
  {
    expr: '3x²y - 5x + 2',
    name: '三次三项式',
    terms: [
      { txt: '+3x²y', deg: 3 },
      { txt: '-5x', deg: 1 },
      { txt: '+2', deg: 0, isConst: true },
    ],
    maxDeg: 3,
    constTerm: '2',
  },
  {
    expr: '-a⁴ + 2a²b - 7b - 9',
    name: '四次四项式',
    terms: [
      { txt: '-a⁴', deg: 4 },
      { txt: '+2a²b', deg: 3 },
      { txt: '-7b', deg: 1 },
      { txt: '-9', deg: 0, isConst: true },
    ],
    maxDeg: 4,
    constTerm: '-9（注意带负号！）',
  },
  {
    expr: 'x² - 4xy + y²',
    name: '二次三项式',
    terms: [
      { txt: '+x²', deg: 2 },
      { txt: '-4xy', deg: 2 },
      { txt: '+y²', deg: 2 },
    ],
    maxDeg: 2,
    constTerm: '无常数项（0）',
  },
];

export default function PolynomialsG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const p = POLYS[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {POLYS.map((item, i) => (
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

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 14 }}>
        {p.terms.map((t, i) => {
          const isMax = t.deg === p.maxDeg;
          return (
            <div
              key={i}
              style={{
                minWidth: 100,
                padding: '12px 14px',
                borderRadius: 12,
                border: isMax ? '2px solid #dc2626' : '1px solid #cbd5e1',
                background: isMax ? '#fef2f2' : '#f8fafc',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 800, color: isMax ? '#991b1b' : '#0f172a' }}>{t.txt}</div>
              <div style={{ fontSize: 12, color: isMax ? '#b91c1c' : '#64748b', marginTop: 4, fontWeight: 700 }}>
                {t.isConst ? '常数项（0次）' : `${t.deg} 次项${isMax ? ' ★最高' : ''}`}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' }}>
        <span>名称：<strong>{p.name}</strong>（共 {p.terms.length} 项，最高 {p.maxDeg} 次）</span>
        <span>常数项：<strong>{p.constTerm}</strong></span>
      </div>
    </div>
  );
}
