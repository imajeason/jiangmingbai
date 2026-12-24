'use client';

import React, { useState } from 'react';

export default function RationalMulG7Lab() {
  const [a, setA] = useState<number>(-3);
  const [b, setB] = useState<number>(-2);

  const prod = a * b;
  const isZero = a === 0 || b === 0;
  const sameSign = (a > 0 && b > 0) || (a < 0 && b < 0);

  const patternRows = [2, 1, 0, -1, -2].map((k) => ({ k, p: -3 * k }));

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>乘数 a = {a > 0 ? `+${a}` : a}</div>
          <input type="range" min={-6} max={6} value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 4 }}>乘数 b = {b > 0 ? `+${b}` : b}</div>
          <input type="range" min={-6} max={6} value={b} onChange={(e) => setB(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 14 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#0f172a' }}>
          ({a}) × ({b}) ={' '}
          <span style={{ color: isZero ? '#64748b' : prod > 0 ? '#059669' : '#dc2626' }}>
            {prod > 0 ? `+${prod}` : prod}
          </span>
        </div>
        <div style={{ marginTop: 8, fontSize: 13.5, color: '#334155' }}>
          {isZero
            ? '任何数与 0 相乘，积都为 0！'
            : sameSign
              ? `同号得正：符号为 +，绝对值相乘 ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(prod)}。`
              : `异号得负：符号为 -，绝对值相乘 ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(prod)}。`}
        </div>
      </div>

      <div style={{ background: '#eff6ff', borderRadius: 12, padding: 12, border: '1px solid #bfdbfe' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#1e3a8a', marginBottom: 8 }}>
          为什么“负负得正”？看乘数每次减 1，积每次增加 3 的规律：
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: 6 }}>
          {patternRows.map((r) => (
            <div
              key={r.k}
              style={{
                background: r.k < 0 ? '#dcfce7' : '#ffffff',
                border: r.k < 0 ? '1.5px solid #10b981' : '1px solid #cbd5e1',
                borderRadius: 8,
                padding: '6px 8px',
                textAlign: 'center',
                fontSize: 12.5,
                fontWeight: 700,
                color: r.k < 0 ? '#166534' : '#334155',
              }}
            >
              (-3)×({r.k}) = {r.p > 0 ? `+${r.p}` : r.p}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
