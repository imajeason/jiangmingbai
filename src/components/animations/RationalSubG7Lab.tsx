'use client';

import React, { useState } from 'react';

export default function RationalSubG7Lab() {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(-4);
  const [converted, setConverted] = useState<boolean>(true);

  const oppB = -b;
  const result = a - b;
  const dist = Math.abs(a - b);
  const xOf = (v: number) => 230 + v * 17;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>被减数 a = {a}</div>
          <input type="range" min={-6} max={6} value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#991b1b', marginBottom: 4 }}>减数 b = {b}</div>
          <input type="range" min={-6} max={6} value={b} onChange={(e) => setB(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', alignItems: 'center', fontSize: 22, fontWeight: 800 }}>
          <span style={{ color: '#1d4ed8' }}>{a}</span>
          <span style={{ padding: '2px 10px', borderRadius: 8, background: converted ? '#dcfce7' : '#fee2e2', color: converted ? '#166534' : '#991b1b' }}>
            {converted ? '+' : '-'}
          </span>
          <span style={{ padding: '2px 10px', borderRadius: 8, background: converted ? '#fef3c7' : '#f1f5f9', color: converted ? '#92400e' : '#334155' }}>
            {converted ? `(${oppB})` : `(${b})`}
          </span>
          <span>=</span>
          <span style={{ color: '#059669' }}>{result}</span>
        </div>

        <button
          onClick={() => setConverted((c) => !c)}
          style={{ marginTop: 12, padding: '6px 14px', borderRadius: 999, border: 'none', background: '#0f172a', color: '#fff', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
        >
          {converted ? '还原为原减法式' : '施展“两变一不变”魔法 → 变加法'}
        </button>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 10 }}>
        <svg viewBox="0 0 460 88" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={18} y1={48} x2={442} y2={48} stroke="#0f172a" strokeWidth={2} />
          {[-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10].map((t) => (
            <g key={t}>
              <line x1={xOf(t)} y1={42} x2={xOf(t)} y2={54} stroke={t === 0 ? '#dc2626' : '#64748b'} strokeWidth={t === 0 ? 2.5 : 1.2} />
              <text x={xOf(t)} y={72} textAnchor="middle" fontSize={10.5} fill="#475569">{t}</text>
            </g>
          ))}
          <line x1={xOf(a)} y1={28} x2={xOf(b)} y2={28} stroke="#8b5cf6" strokeWidth={4} strokeLinecap="round" />
          <circle cx={xOf(a)} cy={48} r={6} fill="#2563eb" />
          <circle cx={xOf(b)} cy={48} r={6} fill="#dc2626" />
          <text x={(xOf(a) + xOf(b)) / 2} y={18} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#6d28d9">
            两点距离 |{a} - ({b})| = {dist}
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>口诀（两变一不变）：</strong>被减数 {a} 不变；减号变加号；减数 {b} 变成相反数 {oppB} → {a} + ({oppB}) = <strong>{result}</strong>。
      </div>
    </div>
  );
}
