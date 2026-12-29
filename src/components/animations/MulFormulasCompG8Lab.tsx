'use client';

import React, { useState } from 'react';

export default function MulFormulasCompG8Lab() {
  const [mode, setMode] = useState<'know2' | 'group'>('know2');
  const [s, setS] = useState<number>(6); // a + b
  const [p, setP] = useState<number>(5); // a * b

  const sumSq = s * s - 2 * p;
  const diffSq = s * s - 4 * p;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          {mode === 'know2'
            ? '乘法公式“知二求二”魔法盒：不用求出 a、b，直接秒算 a²+b² 与 (a-b)²！'
            : '添括号分组巧算：把三项式变回熟悉的“两项平方差”！'}
        </text>

        {mode === 'know2' ? (
          <>
            <rect x={44} y={44} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={73} textAnchor="middle" fontSize={17} fontWeight={900} fill="#1e3a8a">
              已知：a + b = {s}，ab = {p}（无需解出 a、b 具体是多少！）
            </text>

            <rect x={44} y={104} width={274} height={110} rx={12} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={181} y={132} textAnchor="middle" fontSize={14} fontWeight={900} fill="#065f46">① 求 a² + b²</text>
            <text x={181} y={162} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#047857">
              = (a + b)² - 2ab
            </text>
            <text x={181} y={194} textAnchor="middle" fontSize={16} fontWeight={900} fill="#15803d">
              = {s}² - 2×{p} = {sumSq}
            </text>

            <rect x={342} y={104} width={274} height={110} rx={12} fill="#fef3c7" stroke="#f59e0b" />
            <text x={479} y={132} textAnchor="middle" fontSize={14} fontWeight={900} fill="#b45309">② 求 (a - b)²</text>
            <text x={479} y={162} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#92400e">
              = (a + b)² - 4ab
            </text>
            <text x={479} y={194} textAnchor="middle" fontSize={16} fontWeight={900} fill={diffSq >= 0 ? '#b45309' : '#be123c'}>
              = {s}² - 4×{p} = {diffSq} {diffSq < 0 ? '(实数无解)' : ''}
            </text>

            <rect x={44} y={228} width={572} height={42} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={330} y={254} textAnchor="middle" fontSize={13} fontWeight={800} fill="#334155">
              整体代换思维：a+b、a-b、ab、a²+b² 四个量只要知道任意两个，剩下两个全都能直接算出来！
            </text>
          </>
        ) : (
          <>
            <rect x={44} y={46} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={74} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">
              计算：(a + b - c)(a - b + c)
            </text>

            <rect x={44} y={104} width={572} height={46} rx={10} fill="#fef3c7" stroke="#f59e0b" />
            <text x={330} y={132} textAnchor="middle" fontSize={15} fontWeight={800} fill="#92400e">
              ① 找相同项 (a) 与相反项 (±(b-c))，添括号（括号前负号全变号！）：[a + (b - c)][a - (b - c)]
            </text>

            <rect x={44} y={162} width={572} height={46} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={330} y={190} textAnchor="middle" fontSize={16} fontWeight={900} fill="#065f46">
              ② 先用平方差：= a² - (b - c)²
            </text>

            <rect x={44} y={220} width={572} height={48} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
            <text x={330} y={249} textAnchor="middle" fontSize={16} fontWeight={900} fill="#15803d">
              ③ 再用完全平方去括号：= a² - (b² - 2bc + c²) = a² - b² + 2bc - c²
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMode('know2')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'know2' ? '#0284c7' : '#cbd5e1',
            background: mode === 'know2' ? '#0284c7' : '#ffffff',
            color: mode === 'know2' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          知二求二魔法盒
        </button>
        <button
          type="button"
          onClick={() => setMode('group')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'group' ? '#0284c7' : '#cbd5e1',
            background: mode === 'group' ? '#0284c7' : '#ffffff',
            color: mode === 'group' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          三项式添括号分组
        </button>

        {mode === 'know2' && (
          <>
            <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
              a+b={s}
              <input type="range" min={4} max={10} step={1} value={s} onChange={(e) => setS(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#047857' }}>
              ab={p}
              <input type="range" min={1} max={12} step={1} value={p} onChange={(e) => setP(Number(e.target.value))} />
            </label>
          </>
        )}
      </div>
    </div>
  );
}
