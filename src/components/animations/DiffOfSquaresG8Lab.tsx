'use client';

import React, { useState } from 'react';

export default function DiffOfSquaresG8Lab() {
  const [step, setStep] = useState<number>(2);
  const [a, setA] = useState<number>(10);
  const [b, setB] = useState<number>(3);

  const scale = 13;
  const sideA = a * scale;
  const sideB = b * scale;
  const rem = (a - b) * scale;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          平方差公式割补证明：(a + b)(a - b) = a² - b²（大正方形挖小正方形，拼成长方形！）
        </text>

        {step === 0 && (
          <g transform="translate(86, 56)">
            {/* Big square a x a minus top-right b x b */}
            <rect x={0} y={0} width={sideA} height={rem} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2} />
            <rect x={0} y={rem} width={rem} height={sideB} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2} />
            <rect x={rem} y={rem} width={sideB} height={sideB} fill="#ffe4e6" stroke="#e11d48" strokeWidth={2} strokeDasharray="4 3" />
            <text x={rem / 2} y={rem / 2 + 6} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">剩下面积</text>
            <text x={rem + sideB / 2} y={rem + sideB / 2 + 5} textAnchor="middle" fontSize={12} fontWeight={900} fill="#be123c">挖去 b²</text>
            <text x={sideA / 2} y={-8} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">边长 a = {a}</text>
          </g>
        )}

        {step === 1 && (
          <g transform="translate(86, 56)">
            <rect x={0} y={0} width={sideA} height={rem} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2} />
            <rect x={0} y={rem + 12} width={rem} height={sideB} fill="#6ee7b7" stroke="#059669" strokeWidth={2} />
            <text x={sideA / 2} y={rem / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">主块：a × (a - b)</text>
            <text x={rem / 2} y={rem + 12 + sideB / 2 + 5} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">剪下长条：b × (a - b)</text>
          </g>
        )}

        {step === 2 && (
          <g transform="translate(64, 72)">
            <rect x={0} y={0} width={sideA} height={rem} fill="#93c5fd" stroke="#1d4ed8" strokeWidth={2} />
            <rect x={sideA} y={0} width={sideB} height={rem} fill="#6ee7b7" stroke="#059669" strokeWidth={2} />
            <text x={sideA / 2} y={rem / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">长 a</text>
            <text x={sideA + sideB / 2} y={rem / 2 + 5} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">b</text>
            <text x={(sideA + sideB) / 2} y={-10} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1e293b">总长 = a + b = {a + b}</text>
            <text x={-10} y={rem / 2 + 4} textAnchor="end" fontSize={12} fontWeight={900} fill="#be123c">宽={a - b}</text>
          </g>
        )}

        {/* Right numerical & formula card */}
        <rect x={338} y={50} width={288} height={164} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={482} y={78} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">面积相等实时验证</text>
        <text x={482} y={110} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">
          挖去前剩：a² - b² = {a}² - {b}² = {a * a - b * b}
        </text>
        <text x={482} y={140} textAnchor="middle" fontSize={14} fontWeight={800} fill="#047857">
          拼成长方形：(a+b)(a-b) = {a + b} × {a - b} = {(a + b) * (a - b)}
        </text>
        <rect x={354} y={156} width={256} height={46} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={482} y={176} textAnchor="middle" fontSize={12} fontWeight={800} fill="#854d0e">实战辨识口诀：</text>
        <text x={482} y={194} textAnchor="middle" fontSize={12} fontWeight={900} fill="#b45309">(相同项)² - (相反项)²</text>

        <rect x={36} y={230} width={588} height={42} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={256} textAnchor="middle" fontSize={13} fontWeight={800} fill="#065f46">
          例：(-x + 2y)(-x - 2y) 中相同项是 -x、相反项是 ±2y ⇒ (-x)² - (2y)² = x² - 4y²！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {['1. 挖去小正方形 b²', '2. 剪下下方长条', '3. 拼成 (a+b)(a-b) ✓'].map((lbl, i) => (
          <button
            key={lbl}
            type="button"
            onClick={() => setStep(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: step === i ? '#0284c7' : '#cbd5e1',
              background: step === i ? '#0284c7' : '#ffffff',
              color: step === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {lbl}
          </button>
        ))}

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          a={a}
          <input type="range" min={6} max={12} step={1} value={a} onChange={(e) => { const v = Number(e.target.value); setA(v); if (b >= v - 1) setB(v - 2); }} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#be123c' }}>
          b={b}
          <input type="range" min={1} max={Math.max(1, a - 2)} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
