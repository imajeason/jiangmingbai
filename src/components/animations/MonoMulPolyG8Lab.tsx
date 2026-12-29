'use client';

import React, { useState } from 'react';

export default function MonoMulPolyG8Lab() {
  const [mode, setMode] = useState<'area' | 'sign'>('area');
  const [p, setP] = useState<number>(3);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          单项式乘多项式：p(a + b + c) = pa + pb + pc（分配律几何面积与符号铁律）
        </text>

        {mode === 'area' ? (
          <>
            {/* Three side-by-side rectangles of height p */}
            <g transform="translate(88, 66)">
              <rect x={0} y={0} width={170} height={110} fill="#dbeafe" stroke="#2563eb" strokeWidth={2.5} />
              <text x={85} y={62} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e40af">{p}a</text>
              <text x={85} y={-8} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1d4ed8">长 a</text>

              <rect x={170} y={0} width={150} height={110} fill="#d1fae5" stroke="#059669" strokeWidth={2.5} />
              <text x={245} y={62} textAnchor="middle" fontSize={16} fontWeight={900} fill="#065f46">{p}b</text>
              <text x={245} y={-8} textAnchor="middle" fontSize={13} fontWeight={800} fill="#047857">长 b</text>

              <rect x={320} y={0} width={160} height={110} fill="#fef3c7" stroke="#d97706" strokeWidth={2.5} />
              <text x={400} y={62} textAnchor="middle" fontSize={16} fontWeight={900} fill="#92400e">{p}c</text>
              <text x={400} y={-8} textAnchor="middle" fontSize={13} fontWeight={800} fill="#b45309">长 c</text>

              <text x={-18} y={60} textAnchor="end" fontSize={14} fontWeight={900} fill="#e11d48">宽 p={p}</text>
              <text x={240} y={134} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#334155">总长 = a + b + c</text>
            </g>

            <rect x={44} y={222} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
            <text x={330} y={250} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e3a8a">
              大长方形总面积：{p}(a + b + c) = {p}a + {p}b + {p}c
            </text>
          </>
        ) : (
          <>
            <rect x={44} y={48} width={572} height={48} rx={10} fill="#fff1f2" stroke="#fda4af" />
            <text x={330} y={78} textAnchor="middle" fontSize={19} fontWeight={900} fill="#be123c">
              高频易错题：(-2x) · (x - 3y + 1) = ？
            </text>

            <rect x={44} y={110} width={180} height={86} rx={10} fill="#ffffff" stroke="#cbd5e1" />
            <text x={134} y={136} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#475569">乘第 1 项 (+x)</text>
            <text x={134} y={168} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e3a8a">(-2x)·x = -2x²</text>

            <rect x={240} y={110} width={180} height={86} rx={10} fill="#dcfce7" stroke="#16a34a" strokeWidth={2} />
            <text x={330} y={136} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#15803d">乘第 2 项 (-3y) 负负得正！</text>
            <text x={330} y={168} textAnchor="middle" fontSize={15} fontWeight={900} fill="#047857">(-2x)·(-3y) = +6xy</text>

            <rect x={436} y={110} width={180} height={86} rx={10} fill="#fef3c7" stroke="#f59e0b" strokeWidth={2} />
            <text x={526} y={136} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#b45309">乘常数项 (+1) 别漏乘！</text>
            <text x={526} y={168} textAnchor="middle" fontSize={15} fontWeight={900} fill="#92400e">(-2x)·1 = -2x</text>

            <rect x={44} y={214} width={572} height={54} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
            <text x={330} y={246} textAnchor="middle" fontSize={17} fontWeight={900} fill="#065f46">
              最终答案：-2x² + 6xy - 2x（括号里有 3 项，展开后必有 3 项！）
            </text>
          </>
        )}
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMode('area')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'area' ? '#0284c7' : '#cbd5e1',
            background: mode === 'area' ? '#0284c7' : '#ffffff',
            color: mode === 'area' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          几何面积模型
        </button>
        <button
          type="button"
          onClick={() => setMode('sign')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: mode === 'sign' ? '#e11d48' : '#cbd5e1',
            background: mode === 'sign' ? '#e11d48' : '#ffffff',
            color: mode === 'sign' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          负号与常数 1 避坑演练
        </button>

        {mode === 'area' && (
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#be123c' }}>
            宽 p = {p}
            <input type="range" min={2} max={8} step={1} value={p} onChange={(e) => setP(Number(e.target.value))} />
          </label>
        )}
      </div>
    </div>
  );
}
