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

export default function PowerOfPowerG8Lab() {
  const [mode, setMode] = useState<'pow' | 'prod'>('pow');
  const [m, setM] = useState<number>(3);
  const [n, setN] = useState<number>(2);
  const [coeff, setCoeff] = useState<number>(-2);

  const coeffPow = Math.pow(coeff, n);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          {mode === 'pow'
            ? '幂的乘方：(aᵐ)ⁿ = aᵐⁿ —— n 组每组 m 个 a，总共 m×n 个 a 连乘！'
            : '积的乘方：(k·aᵐ)ⁿ = kⁿ · aᵐⁿ —— 系数、符号、字母一个都不能漏乘方！'}
        </text>

        {mode === 'pow' ? (
          <>
            <rect x={44} y={42} width={572} height={44} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={70} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1e3a8a">
              (a{sup(m)}){sup(n)} = a{sup(m)}ˣ{sup(n)} = a{sup(m * n)}    （注意：不是 a{sup(m + n)}！）
            </text>

            {/* n rows of m blocks */}
            <rect x={44} y={96} width={572} height={124} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            {Array.from({ length: n }, (_, r) => (
              <g key={`row-${r}`} transform={`translate(70, ${108 + r * 28})`}>
                <text x={0} y={17} fontSize={12} fontWeight={800} fill="#0284c7">第 {r + 1} 份 a{sup(m)}：</text>
                {Array.from({ length: m }, (_, c) => (
                  <g key={`c-${c}`} transform={`translate(${96 + c * 64}, 0)`}>
                    <rect width={46} height={22} rx={5} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.4} />
                    <text x={23} y={15} textAnchor="middle" fontSize={13} fontWeight={900} fill="#1e40af">a</text>
                    {c < m - 1 && <text x={55} y={15} textAnchor="middle" fontSize={13} fontWeight={900} fill="#64748b">·</text>}
                  </g>
                ))}
              </g>
            ))}

            <rect x={44} y={230} width={572} height={42} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={330} y={256} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#065f46">
              每份 {m} 个 a × {n} 份 = 共 {m * n} 个 a 连乘 ⇒ (a{sup(m)}){sup(n)} = a{sup(m * n)}！
            </text>
          </>
        ) : (
          <>
            <rect x={44} y={48} width={572} height={54} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={82} textAnchor="middle" fontSize={20} fontWeight={900} fill="#1e3a8a">
              ({coeff}x{sup(m)}){sup(n)} = ({coeff}){sup(n)} · (x{sup(m)}){sup(n)} = {coeffPow}x{sup(m * n)}
            </text>

            <rect x={44} y={116} width={274} height={96} rx={10} fill="#fff1f2" stroke="#fda4af" />
            <text x={181} y={142} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#be123c">① 系数（连同负号）乘方</text>
            <text x={181} y={176} textAnchor="middle" fontSize={18} fontWeight={900} fill="#e11d48">
              ({coeff}){sup(n)} = {coeffPow}
            </text>
            <text x={181} y={200} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#9f1239">
              {coeff < 0 ? (n % 2 === 0 ? '负数的偶次幂是正数！' : '负数的奇次幂是负数！') : '正数乘方保持正号'}
            </text>

            <rect x={342} y={116} width={274} height={96} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={479} y={142} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#065f46">② 字母幂乘方</text>
            <text x={479} y={176} textAnchor="middle" fontSize={18} fontWeight={900} fill="#059669">
              (x{sup(m)}){sup(n)} = x{sup(m * n)}
            </text>
            <text x={479} y={200} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#047857">
              底数 x 不变，指数 {m} × {n} = {m * n}
            </text>

            <rect x={44} y={226} width={572} height={44} rx={10} fill="#fefce8" stroke="#fde047" />
            <text x={330} y={253} textAnchor="middle" fontSize={13} fontWeight={800} fill="#854d0e">
              逆用巧算绝招：0.25¹⁰ × 4¹⁰ = (0.25 × 4)¹⁰ = 1¹⁰ = 1（指数相同先乘底数！）
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMode('pow')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'pow' ? '#0284c7' : '#cbd5e1',
            background: mode === 'pow' ? '#0284c7' : '#ffffff',
            color: mode === 'pow' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          幂的乘方 (aᵐ)ⁿ
        </button>
        <button
          type="button"
          onClick={() => setMode('prod')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'prod' ? '#0284c7' : '#cbd5e1',
            background: mode === 'prod' ? '#0284c7' : '#ffffff',
            color: mode === 'prod' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          积的乘方 (kxᵐ)ⁿ
        </button>

        {mode === 'prod' && (
          <button
            type="button"
            onClick={() => setCoeff((c) => (c === -2 ? 3 : -2))}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid #e11d48',
              background: '#fff1f2',
              color: '#be123c',
              fontWeight: 700,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            切系数 k={coeff}
          </button>
        )}

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          m={m}
          <input type="range" min={1} max={5} step={1} value={m} onChange={(e) => setM(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          n={n}
          <input type="range" min={2} max={4} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
