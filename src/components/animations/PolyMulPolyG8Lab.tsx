'use client';

import React, { useState } from 'react';

export default function PolyMulPolyG8Lab() {
  // Interactive (x + p)(x + q) = x^2 + (p+q)x + pq
  const [p, setP] = useState<number>(3);
  const [q, setQ] = useState<number>(2);

  const sumPQ = p + q;
  const prodPQ = p * q;
  const fmtSigned = (n: number) => (n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          多项式乘多项式四宫格模型：(x {fmtSigned(p)})(x {fmtSigned(q)}) —— 2 项 × 2 项 = 先出 4 项！
        </text>

        {/* Left 2x2 area grid */}
        <g transform="translate(86, 62)">
          <text x={65} y={-8} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1d4ed8">x</text>
          <text x={180} y={-8} textAnchor="middle" fontSize={13} fontWeight={800} fill="#047857">{fmtSigned(q)}</text>
          <text x={-16} y={42} textAnchor="end" fontSize={13} fontWeight={800} fill="#1d4ed8">x</text>
          <text x={-16} y={114} textAnchor="end" fontSize={13} fontWeight={800} fill="#b45309">{fmtSigned(p)}</text>

          <rect x={0} y={0} width={130} height={74} fill="#dbeafe" stroke="#2563eb" strokeWidth={2} />
          <text x={65} y={42} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e40af">x²</text>

          <rect x={130} y={0} width={100} height={74} fill="#d1fae5" stroke="#059669" strokeWidth={2} />
          <text x={180} y={42} textAnchor="middle" fontSize={15} fontWeight={900} fill="#065f46">{q}x</text>

          <rect x={0} y={74} width={130} height={66} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
          <text x={65} y={112} textAnchor="middle" fontSize={15} fontWeight={900} fill="#92400e">{p}x</text>

          <rect x={130} y={74} width={100} height={66} fill="#fae8ff" stroke="#c026d3" strokeWidth={2} />
          <text x={180} y={112} textAnchor="middle" fontSize={15} fontWeight={900} fill="#86198f">{prodPQ}</text>
        </g>

        {/* Right expansion steps */}
        <rect x={346} y={54} width={280} height={154} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={486} y={80} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">展开与合并同类项</text>
        <text x={364} y={110} fontSize={13} fontWeight={700} fill="#475569">① 逐项相乘（必得 4 项）：</text>
        <text x={364} y={136} fontSize={13.5} fontWeight={800} fill="#1e3a8a">
          x² {fmtSigned(q)}x {fmtSigned(p)}x {fmtSigned(prodPQ)}
        </text>
        <text x={364} y={166} fontSize={13} fontWeight={700} fill="#047857">② 合并中间同类项：</text>
        <text x={364} y={194} fontSize={15} fontWeight={900} fill="#059669">
          x² {sumPQ === 0 ? '' : `${fmtSigned(sumPQ)}x `}{fmtSigned(prodPQ)}
        </text>

        <rect x={36} y={228} width={588} height={42} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={254} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e40af">
          高频拓展规律：(x + p)(x + q) = x² + (p + q)x + pq（一次项系数是和，常数项是积！）
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#b45309' }}>
          p = {p}
          <input type="range" min={-5} max={5} step={1} value={p} onChange={(e) => setP(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#047857' }}>
          q = {q}
          <input type="range" min={-5} max={5} step={1} value={q} onChange={(e) => setQ(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
