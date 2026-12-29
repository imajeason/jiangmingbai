'use client';

import React, { useState } from 'react';

export default function PerfectSquareG8Lab() {
  const [a, setA] = useState<number>(7);
  const [b, setB] = useState<number>(3);
  const [sign, setSign] = useState<'+' | '-'>('+');

  const scale = 14;
  const sA = a * scale;
  const sB = b * scale;
  const total = a + b;
  const resVal = sign === '+' ? total * total : (a - b) * (a - b);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          完全平方公式面积解密：(a {sign} b)² = a² {sign} 2ab + b²（千万别漏掉两块 ab！）
        </text>

        {/* Left square decomposition (for a+b) */}
        <g transform="translate(80, 56)">
          <rect x={0} y={0} width={sA} height={sA} fill="#dbeafe" stroke="#2563eb" strokeWidth={2} />
          <text x={sA / 2} y={sA / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e40af">a² = {a * a}</text>

          <rect x={sA} y={0} width={sB} height={sA} fill="#d1fae5" stroke="#059669" strokeWidth={2} />
          <text x={sA + sB / 2} y={sA / 2 + 5} textAnchor="middle" fontSize={12} fontWeight={900} fill="#065f46">ab={a * b}</text>

          <rect x={0} y={sA} width={sA} height={sB} fill="#d1fae5" stroke="#059669" strokeWidth={2} />
          <text x={sA / 2} y={sA + sB / 2 + 5} textAnchor="middle" fontSize={12} fontWeight={900} fill="#065f46">ab={a * b}</text>

          <rect x={sA} y={sA} width={sB} height={sB} fill="#ffe4e6" stroke="#e11d48" strokeWidth={2} />
          <text x={sA + sB / 2} y={sA + sB / 2 + 5} textAnchor="middle" fontSize={11.5} fontWeight={900} fill="#be123c">b²={b * b}</text>

          <text x={sA / 2} y={-8} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">a={a}</text>
          <text x={sA + sB / 2} y={-8} textAnchor="middle" fontSize={12} fontWeight={800} fill="#be123c">b={b}</text>
        </g>

        {/* Right formula breakdown */}
        <rect x={286} y={48} width={338} height={178} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={455} y={76} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e293b">
          ({a} {sign} {b})² 实时展开验算
        </text>
        <text x={455} y={108} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1d4ed8">
          = {a}² {sign} 2×{a}×{b} + {b}²
        </text>
        <text x={455} y={136} textAnchor="middle" fontSize={15} fontWeight={900} fill="#047857">
          = {a * a} {sign} {2 * a * b} + {b * b} = {resVal}
        </text>

        <rect x={304} y={154} width={302} height={58} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={455} y={176} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#be123c">
          ❌ 经典错解：({a}+{b})² = {a}²+{b}² = {a * a + b * b}（少了 2ab = {2 * a * b}！）
        </text>
        <text x={455} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">
          口诀：首平方，尾平方，积的 2 倍放中央，符号看前方！
        </text>

        <rect x={36} y={238} width={588} height={34} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={260} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          高频变式：a² + b² = (a + b)² - 2ab = (a - b)² + 2ab；(a + b)² - (a - b)² = 4ab！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setSign('+')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: sign === '+' ? '#0284c7' : '#cbd5e1',
            background: sign === '+' ? '#0284c7' : '#ffffff',
            color: sign === '+' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          两数和 (a + b)²
        </button>
        <button
          type="button"
          onClick={() => setSign('-')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: sign === '-' ? '#0284c7' : '#cbd5e1',
            background: sign === '-' ? '#0284c7' : '#ffffff',
            color: sign === '-' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          两数差 (a - b)²
        </button>
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          a={a}
          <input type="range" min={5} max={8} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#be123c' }}>
          b={b}
          <input type="range" min={2} max={4} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
