'use client';

import React, { useState } from 'react';

export default function CompareRationalsG7Lab() {
  const [a, setA] = useState<number>(-4.5);
  const [b, setB] = useState<number>(-2);

  const xOf = (v: number) => 230 + v * 32;
  const cmp = a > b ? '>' : a < b ? '<' : '=';
  const bothNeg = a < 0 && b < 0;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>数 A = {a}（|A| = {Math.abs(a)}）</div>
          <input type="range" min={-6} max={6} step={0.5} value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#92400e', marginBottom: 4 }}>数 B = {b}（|B| = {Math.abs(b)}）</div>
          <input type="range" min={-6} max={6} step={0.5} value={b} onChange={(e) => setB(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 460 116" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={20} y1={66} x2={440} y2={66} stroke="#0f172a" strokeWidth={2.2} />
          <polygon points="444,66 432,60 432,72" fill="#0f172a" />
          {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((t) => (
            <g key={t}>
              <line x1={xOf(t)} y1={60} x2={xOf(t)} y2={72} stroke={t === 0 ? '#dc2626' : '#64748b'} strokeWidth={t === 0 ? 2.5 : 1.3} />
              <text x={xOf(t)} y={90} textAnchor="middle" fontSize={11} fill={t === 0 ? '#dc2626' : '#475569'} fontWeight={t === 0 ? 800 : 500}>
                {t}
              </text>
            </g>
          ))}
          <circle cx={xOf(a)} cy={66} r={7.5} fill="#2563eb" stroke="#fff" strokeWidth={2} />
          <circle cx={xOf(b)} cy={66} r={7.5} fill="#f59e0b" stroke="#fff" strokeWidth={2} />
          <text x={xOf(a)} y={30} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">A({a})</text>
          <text x={xOf(b)} y={48} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#b45309">B({b})</text>
          <text x={230} y={108} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#475569">
            数轴上越靠右越大 → {a} {cmp} {b}
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: bothNeg ? '#fef2f2' : '#eff6ff', color: bothNeg ? '#991b1b' : '#1e3a8a', fontSize: 13.5 }}>
        <strong>结论：</strong><strong>{a} {cmp} {b}</strong>。
        {bothNeg && `（两负数比大小：|${a}|=${Math.abs(a)}，|${b}|=${Math.abs(b)}，绝对值大的反而小！）`}
      </div>
    </div>
  );
}
