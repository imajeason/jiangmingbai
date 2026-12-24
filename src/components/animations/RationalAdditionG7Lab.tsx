'use client';

import React, { useState } from 'react';

export default function RationalAdditionG7Lab() {
  const [a, setA] = useState<number>(-5);
  const [b, setB] = useState<number>(3);

  const sum = a + b;
  const xOf = (v: number) => 230 + v * 17; // -12..12 fits 26..434
  const sameSign = (a > 0 && b > 0) || (a < 0 && b < 0);
  const ruleText =
    a === 0 || b === 0
      ? '一个数同 0 相加，仍得这个数。'
      : sum === 0
        ? '互为相反数的两数相加得 0！'
        : sameSign
          ? `同号相加：取共同符号（${a > 0 ? '+' : '-'}），绝对值相加 |${a}| + |${b}| = ${Math.abs(sum)}。`
          : `异号相加：取绝对值较大者（${Math.abs(a) > Math.abs(b) ? a : b}）的符号，用大减小 |${Math.max(Math.abs(a), Math.abs(b))}| - |${Math.min(Math.abs(a), Math.abs(b))}| = ${Math.abs(sum)}。`;

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginBottom: 14 }}>
        <label style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#1e3a8a', marginBottom: 4 }}>第 1 步（加数 a）：{a > 0 ? `+${a}` : a}</div>
          <input type="range" min={-6} max={6} value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <label style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 10, padding: 10, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: '#065f46', marginBottom: 4 }}>第 2 步（加数 b）：{b > 0 ? `+${b}` : b}</div>
          <input type="range" min={-6} max={6} value={b} onChange={(e) => setB(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 460 130" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={18} y1={84} x2={442} y2={84} stroke="#0f172a" strokeWidth={2} />
          <polygon points="446,84 435,78 435,90" fill="#0f172a" />
          {[-12, -10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10, 12].map((t) => (
            <g key={t}>
              <line x1={xOf(t)} y1={78} x2={xOf(t)} y2={90} stroke={t === 0 ? '#dc2626' : '#64748b'} strokeWidth={t === 0 ? 2.5 : 1.2} />
              <text x={xOf(t)} y={108} textAnchor="middle" fontSize={10.5} fill={t === 0 ? '#dc2626' : '#475569'} fontWeight={t === 0 ? 800 : 500}>
                {t}
              </text>
            </g>
          ))}
          {/* Step 1 arrow: 0 -> a */}
          <line x1={xOf(0)} y1={56} x2={xOf(a)} y2={56} stroke="#2563eb" strokeWidth={4} strokeLinecap="round" />
          <text x={(xOf(0) + xOf(a)) / 2} y={48} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#1d4ed8">
            a={a > 0 ? `+${a}` : a}
          </text>
          {/* Step 2 arrow: a -> a + b */}
          <line x1={xOf(a)} y1={32} x2={xOf(sum)} y2={32} stroke="#059669" strokeWidth={4} strokeLinecap="round" />
          <text x={(xOf(a) + xOf(sum)) / 2} y={22} textAnchor="middle" fontSize={11.5} fontWeight={800} fill="#047857">
            b={b > 0 ? `+${b}` : b}
          </text>
          {/* Final point */}
          <circle cx={xOf(sum)} cy={84} r={7.5} fill="#dc2626" stroke="#fff" strokeWidth={2} />
          <text x={xOf(sum)} y={124} textAnchor="middle" fontSize={12} fontWeight={800} fill="#b91c1c">
            终点 = {sum}
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5, lineHeight: 1.6 }}>
        <div><strong>算式：</strong>({a}) + ({b}) = <strong>{sum}</strong></div>
        <div style={{ fontSize: 12.5, color: '#0369a1' }}><strong>法则：</strong>{ruleText}</div>
      </div>
    </div>
  );
}
