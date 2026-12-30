'use client';

import React, { useState } from 'react';

const sup = (n: number) =>
  String(n)
    .replace(/0/g, '⁰')
    .replace(/1/g, '¹')
    .replace(/2/g, '²')
    .replace(/3/g, '³')
    .replace(/4/g, '⁴')
    .replace(/5/g, '⁵')
    .replace(/6/g, '⁶')
    .replace(/7/g, '⁷')
    .replace(/8/g, '⁸')
    .replace(/9/g, '⁹');

export default function SameBasePowerDivG8Lab() {
  const [m, setM] = useState<number>(6);
  const [n, setN] = useState<number>(2);
  const rem = m - n;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          同底数幂的除法：aᵐ ÷ aⁿ = aᵐ⁻ⁿ（分子分母成对划掉 n 个 a，底数不变指数相减！）
        </text>

        <rect x={44} y={42} width={572} height={44} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={70} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e3a8a">
          a{sup(m)} ÷ a{sup(n)} = a{sup(m)}⁻{sup(n)} = {rem === 0 ? 'a⁰ = 1' : rem === 1 ? 'a' : `a${sup(rem)}`}   （要求 a ≠ 0）
        </text>

        {/* Visual fraction cancellation */}
        <rect x={44} y={96} width={572} height={116} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        {/* Numerator: m blocks */}
        <text x={62} y={130} fontSize={12.5} fontWeight={800} fill="#1d4ed8">分子 ({m}个a):</text>
        {Array.from({ length: m }, (_, i) => {
          const cancelled = i < n;
          const bx = 154 + i * 60;
          return (
            <g key={`num-${i}`}>
              <rect x={bx} y={110} width={42} height={26} rx={6} fill={cancelled ? '#f1f5f9' : '#dbeafe'} stroke={cancelled ? '#94a3b8' : '#2563eb'} strokeWidth={1.6} />
              <text x={bx + 21} y={128} textAnchor="middle" fontSize={14} fontWeight={900} fill={cancelled ? '#94a3b8' : '#1e40af'}>a</text>
              {cancelled && <line x1={bx + 4} y1={134} x2={bx + 38} y2={112} stroke="#e11d48" strokeWidth={2.5} />}
            </g>
          );
        })}

        <line x1={148} y1={150} x2={590} y2={150} stroke="#334155" strokeWidth={2.2} />

        {/* Denominator: n blocks */}
        <text x={62} y={182} fontSize={12.5} fontWeight={800} fill="#047857">分母 ({n}个a):</text>
        {Array.from({ length: n }, (_, i) => {
          const bx = 154 + i * 60;
          return (
            <g key={`den-${i}`}>
              <rect x={bx} y={162} width={42} height={26} rx={6} fill="#f1f5f9" stroke="#94a3b8" strokeWidth={1.6} />
              <text x={bx + 21} y={180} textAnchor="middle" fontSize={14} fontWeight={900} fill="#94a3b8">a</text>
              <line x1={bx + 4} y1={186} x2={bx + 38} y2={164} stroke="#e11d48" strokeWidth={2.5} />
            </g>
          );
        })}

        <rect x={44} y={224} width={572} height={46} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={246} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#065f46">
          约掉 {n} 对 a 后，分子还剩 {rem} 个 a 相乘 ⇒ {rem === 0 ? '全约光得 1（这正是 a⁰ = 1 的由来！）' : `a${sup(rem)}`}
        </text>
        <text x={330} y={264} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#be123c">
          避坑：a⁵ ÷ a = a⁵⁻¹ = a⁴，单独字母 a 的隐形指数 1 别忘了减！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          分子指数 m = {m}
          <input type="range" min={2} max={7} step={1} value={m} onChange={(e) => { const v = Number(e.target.value); setM(v); if (n > v) setN(v); }} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#047857' }}>
          分母指数 n = {n}
          <input type="range" min={1} max={m} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
