'use client';

import React, { useState } from 'react';

export default function RadicalPropsG8Lab() {
  const [a, setA] = useState<number>(-3);

  const isNeg = a < 0;
  const sq = a * a;
  const absA = Math.abs(a);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          二次根式两大黄金性质对比：(√a)² = a（a ≥ 0）  vs  √(a²) = |a|（全体实数）！
        </text>

        {/* Left: (√a)^2 */}
        <rect
          x={44}
          y={48}
          width={274}
          height={158}
          rx={12}
          fill={isNeg ? '#fff1f2' : '#eff6ff'}
          stroke={isNeg ? '#e11d48' : '#2563eb'}
          strokeWidth={2}
        />
        <text x={181} y={76} textAnchor="middle" fontSize={15} fontWeight={900} fill={isNeg ? '#be123c' : '#1d4ed8'}>
          性质①：(√a)²（先开方，再平方）
        </text>
        <text x={181} y={114} textAnchor="middle" fontSize={18} fontWeight={900} fill={isNeg ? '#e11d48' : '#1e3a8a'}>
          {isNeg ? `(√(${a}))² → 无意义！` : `(√${a})² = ${a}`}
        </text>
        <text x={181} y={148} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#475569">
          {isNeg ? 'a < 0 时第一步 √a 就不存在！' : `前提满足 a = ${a} ≥ 0，直接脱帽得 ${a}`}
        </text>
        <text x={181} y={182} textAnchor="middle" fontSize={12} fontWeight={800} fill={isNeg ? '#be123c' : '#047857'}>
          取值范围：仅限 a ≥ 0
        </text>

        {/* Right: √(a^2) */}
        <rect x={342} y={48} width={274} height={158} rx={12} fill="#ecfdf5" stroke="#16a34a" strokeWidth={2} />
        <text x={479} y={76} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065f46">
          性质②：√(a²)（先平方，再开方）
        </text>
        <text x={479} y={114} textAnchor="middle" fontSize={18} fontWeight={900} fill="#15803d">
          √(({a})²) = √{sq} = |{a}| = {absA}
        </text>
        <text x={479} y={148} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#334155">
          {isNeg ? `a = ${a} < 0 ⇒ 结果等于它的相反数 -a = ${absA}！` : `a = ${a} ≥ 0 ⇒ 结果等于它本身 ${absA}`}
        </text>
        <text x={479} y={182} textAnchor="middle" fontSize={12} fontWeight={800} fill="#047857">
          取值范围：a 为任意实数，结果恒 ≥ 0！
        </text>

        <rect x={44} y={220} width={572} height={50} rx={10} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={242} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#854d0e">
          防错铁律：化简 √(a²) 先套一层绝对值 |a|，再判正负去绝对值（绝不能直接脱帽写成 a）！
        </text>
        <text x={330} y={261} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#a16207">
          例如当 x &lt; 2 时：√((x - 2)²) = |x - 2| = 2 - x！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[-5, -3, -1, 0, 2, 4].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setA(v)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: a === v ? (v < 0 ? '#e11d48' : '#0284c7') : '#cbd5e1',
              background: a === v ? (v < 0 ? '#e11d48' : '#0284c7') : '#ffffff',
              color: a === v ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            a = {v}
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          拖动 a = {a}
          <input type="range" min={-5} max={5} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
