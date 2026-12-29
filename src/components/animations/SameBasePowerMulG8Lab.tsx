'use client';

import React, { useState } from 'react';

export default function SameBasePowerMulG8Lab() {
  const [m, setM] = useState<number>(3);
  const [n, setN] = useState<number>(2);
  const [showCompare, setShowCompare] = useState<boolean>(false);

  const total = m + n;
  const sup = (num: number) => String(num).replace(/0/g, '⁰').replace(/1/g, '¹').replace(/2/g, '²').replace(/3/g, '³').replace(/4/g, '⁴').replace(/5/g, '⁵').replace(/6/g, '⁶').replace(/7/g, '⁷').replace(/8/g, '⁸').replace(/9/g, '⁹');

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          同底数幂的乘法：aᵐ · aⁿ = aᵐ⁺ⁿ（底数不变，指数相加！）
        </text>

        {!showCompare ? (
          <>
            {/* Formula highlight */}
            <rect x={44} y={44} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={73} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">
              a{sup(m)} · a{sup(n)} = a{sup(m)}⁺{sup(n)} = a{sup(total)}    （如 2{sup(m)} × 2{sup(n)} = 2{sup(total)} = {Math.pow(2, total)}）
            </text>

            {/* Expanded blocks */}
            <text x={54} y={118} fontSize={13} fontWeight={800} fill="#2563eb">a{sup(m)} 拆开是 {m} 个 a 相乘：</text>
            {Array.from({ length: m }, (_, i) => (
              <g key={`m-${i}`} transform={`translate(${242 + i * 58}, 100)`}>
                <rect width={44} height={26} rx={6} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.6} />
                <text x={22} y={18} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e40af">a</text>
                {i < m - 1 && <text x={51} y={18} textAnchor="middle" fontSize={14} fontWeight={900} fill="#64748b">·</text>}
              </g>
            ))}

            <text x={54} y={164} fontSize={13} fontWeight={800} fill="#059669">a{sup(n)} 拆开是 {n} 个 a 相乘：</text>
            {Array.from({ length: n }, (_, i) => (
              <g key={`n-${i}`} transform={`translate(${242 + i * 58}, 146)`}>
                <rect width={44} height={26} rx={6} fill="#d1fae5" stroke="#059669" strokeWidth={1.6} />
                <text x={22} y={18} textAnchor="middle" fontSize={14} fontWeight={900} fill="#065f46">a</text>
                {i < n - 1 && <text x={51} y={18} textAnchor="middle" fontSize={14} fontWeight={900} fill="#64748b">·</text>}
              </g>
            ))}

            {/* Combined summary */}
            <rect x={44} y={196} width={572} height={72} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={330} y={224} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065f46">
              合在一起连乘：共有 {m} + {n} = {total} 个 a 相乘 ⇒ a{sup(total)}！
            </text>
            <text x={330} y={252} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#be123c">
              ⚠️ 隐形 1 陷阱：a · a³ = a¹ · a³ = a⁴，千万别忘了单独字母 a 的指数是 1！
            </text>
          </>
        ) : (
          <>
            <rect x={44} y={54} width={274} height={144} rx={12} fill="#eff6ff" stroke="#2563eb" strokeWidth={2} />
            <text x={181} y={84} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1d4ed8">同底数幂乘法（乘号）</text>
            <text x={181} y={122} textAnchor="middle" fontSize={22} fontWeight={900} fill="#1e3a8a">a³ · a³ = a⁶</text>
            <text x={181} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">底数不变，指数【相加】</text>
            <text x={181} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">3+3 = 6 个 a 连乘</text>

            <rect x={342} y={54} width={274} height={144} rx={12} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
            <text x={479} y={84} textAnchor="middle" fontSize={15} fontWeight={900} fill="#b45309">合并同类项（加号）</text>
            <text x={479} y={122} textAnchor="middle" fontSize={22} fontWeight={900} fill="#92400e">a³ + a³ = 2a³</text>
            <text x={479} y={156} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">系数相加，字母与指数【不变】</text>
            <text x={479} y={182} textAnchor="middle" fontSize={12} fontWeight={700} fill="#be123c">1 个 a³ 加 1 个 a³ = 2 个 a³</text>

            <rect x={44} y={214} width={572} height={54} rx={10} fill="#fff1f2" stroke="#fda4af" />
            <text x={330} y={246} textAnchor="middle" fontSize={14} fontWeight={900} fill="#be123c">
              最高频错题对照：a³ · a³ = a⁶（不是 2a³，也不是 a⁹！）；a³ + a³ = 2a³（不是 a⁶！）
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        {!showCompare && (
          <>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#2563eb' }}>
              指数 m = {m}
              <input type="range" min={1} max={5} step={1} value={m} onChange={(e) => setM(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#059669' }}>
              指数 n = {n}
              <input type="range" min={1} max={5} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
            </label>
          </>
        )}
        <button
          type="button"
          onClick={() => setShowCompare((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #e11d48',
            background: showCompare ? '#e11d48' : '#ffffff',
            color: showCompare ? '#ffffff' : '#be123c',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showCompare ? '返回幂的拆解演示' : '对比易错坑：a³·a³ vs a³+a³'}
        </button>
      </div>
    </div>
  );
}
