'use client';

import React, { useState } from 'react';

const PRESETS = [
  { name: '光速（米/秒）', coeff: 3, exp: 8, full: '300,000,000' },
  { name: '地球赤道周长（米）', coeff: 4.0075, exp: 7, full: '40,075,000' },
  { name: '中国人口（约）', coeff: 1.41, exp: 9, full: '1,410,000,000' },
  { name: '地月平均距离（千米）', coeff: 3.84, exp: 5, full: '384,000' },
];

export default function ScientificNotationG7Lab() {
  const [coeff, setCoeff] = useState<number>(3.84);
  const [exp, setExp] = useState<number>(5);

  const expanded = Math.round(coeff * Math.pow(10, exp));
  const digits = String(expanded).length;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {PRESETS.map((p) => (
          <button
            key={p.name}
            onClick={() => { setCoeff(p.coeff); setExp(p.exp); }}
            style={{ padding: '5px 12px', borderRadius: 999, border: '1px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>系数 a = {coeff}（必须 1 ≤ a &lt; 10）</div>
          <input type="range" min={1} max={9.9} step={0.1} value={Math.min(9.9, coeff)} onChange={(e) => setCoeff(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>指数 n = {exp}（小数点右移 {exp} 位）</div>
          <input type="range" min={2} max={9} value={exp} onChange={(e) => setExp(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 13, color: '#64748b', marginBottom: 4 }}>原大数（整数部分共 {digits} 位）</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', letterSpacing: 1 }}>{expanded.toLocaleString()}</div>
        <div style={{ fontSize: 18, color: '#64748b', margin: '6px 0' }}>⇅</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#1d4ed8' }}>
          {coeff} × 10<sup>{exp}</sup>
        </div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>口诀验证：</strong>原数整数部分有 <strong>{digits}</strong> 位 → 指数 n = {digits} - 1 = <strong>{exp}</strong>；小数点永远点在第 1 位非零数字后面！
      </div>
    </div>
  );
}
