'use client';

import React, { useState } from 'react';

export default function RationalConceptG8Lab() {
  // Classic trap expression: (x^2 - 4) / (x - 2)
  // x = 2 -> numerator 0 AND denominator 0 -> UNDEFINED!
  // x = -2 -> numerator 0, denominator -4 != 0 -> VALUE IS 0!
  const [x, setX] = useState<number>(2);

  const num = x * x - 4;
  const den = x - 2;
  const isUndefined = den === 0;
  const isZero = !isUndefined && num === 0;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          分式生死线：分母 ≠ 0 才有意义；值为 0 必须同时满足【分子 = 0 且 分母 ≠ 0】！
        </text>

        {/* Big fraction display */}
        <rect x={44} y={46} width={250} height={152} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={169} y={76} textAnchor="middle" fontSize={13} fontWeight={800} fill="#475569">经典易错分式</text>
        <text x={169} y={114} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">x² - 4</text>
        <line x1={112} y1={126} x2={226} y2={126} stroke="#1e293b" strokeWidth={2.5} />
        <text x={169} y={154} textAnchor="middle" fontSize={20} fontWeight={900} fill={isUndefined ? '#e11d48' : '#047857'}>x - 2</text>
        <text x={169} y={184} textAnchor="middle" fontSize={13} fontWeight={800} fill="#2563eb">当前代入：x = {x}</text>

        {/* Right live evaluator */}
        <rect
          x={312}
          y={46}
          width={312}
          height={152}
          rx={12}
          fill={isUndefined ? '#fff1f2' : isZero ? '#dcfce7' : '#eff6ff'}
          stroke={isUndefined ? '#e11d48' : isZero ? '#16a34a' : '#93c5fd'}
          strokeWidth={2}
        />
        <text x={468} y={78} textAnchor="middle" fontSize={14} fontWeight={800} fill="#334155">
          分子 = ({x})² - 4 = {num}   |   分母 = {x} - 2 = {den}
        </text>
        <text x={468} y={120} textAnchor="middle" fontSize={18} fontWeight={900} fill={isUndefined ? '#be123c' : isZero ? '#15803d' : '#1d4ed8'}>
          {isUndefined
            ? '⚠️ 分母为 0！分式无意义！'
            : isZero
            ? '🎉 分子=0 且 分母≠0 ⇒ 分式值为 0！'
            : `有意义！分式值 = ${num}/${den} = ${(num / den).toFixed(1).replace(/\.0$/, '')}`}
        </text>
        <text x={468} y={162} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={isUndefined ? '#9f1239' : '#475569'}>
          {isUndefined
            ? '踩大坑了！x=2 虽然让分子为 0，但也让分母为 0，必须舍去！'
            : isZero
            ? '所以该分式值为 0 时，唯一答案是 x = -2！'
            : '试试把 x 分别调到 2 和 -2 看看区别！'}
        </text>

        <rect x={44} y={214} width={580} height={56} rx={10} fill="#fefce8" stroke="#fde047" />
        <text x={334} y={238} textAnchor="middle" fontSize={13} fontWeight={800} fill="#854d0e">
          概念高频坑：判断是不是分式只看【原式分母有没有字母】！π 是常数（3.14159…），
        </text>
        <text x={334} y={258} textAnchor="middle" fontSize={13} fontWeight={900} fill="#be123c">
          所以 x/π 是整式，不是分式！且判断分式绝不能先约分再判断！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[-3, -2, 0, 1, 2, 3, 4].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setX(v)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: x === v ? (v === 2 ? '#e11d48' : v === -2 ? '#16a34a' : '#0284c7') : '#cbd5e1',
              background: x === v ? (v === 2 ? '#e11d48' : v === -2 ? '#16a34a' : '#0284c7') : '#ffffff',
              color: x === v ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            x = {v}
          </button>
        ))}
      </div>
    </div>
  );
}
