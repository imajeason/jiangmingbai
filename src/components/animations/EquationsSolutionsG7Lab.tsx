'use client';

import React, { useState } from 'react';

export default function EquationsSolutionsG7Lab() {
  const [xVal, setXVal] = useState<number>(3);

  // Equation: 2x + 3 = x + 7 (solution x = 4)
  const lhs = 2 * xVal + 3;
  const rhs = xVal + 7;
  const balanced = lhs === rhs;
  const tiltDeg = Math.max(-14, Math.min(14, (rhs - lhs) * 2.5));

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ textAlign: 'center', fontSize: 18, fontWeight: 800, color: '#0f172a', marginBottom: 10 }}>
        检验方程的解：2x + 3 = x + 7
      </div>

      <label style={{ display: 'block', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 10, fontSize: 13.5, marginBottom: 14 }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>试探代入 x = {xVal}（让天平刚好水平！）</div>
        <input type="range" min={-2} max={10} value={xVal} onChange={(e) => setXVal(Number(e.target.value))} style={{ width: '100%' }} />
      </label>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 420 155" style={{ width: '100%', maxWidth: 440, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Base pivot */}
          <polygon points="194,142 226,142 210,104" fill="#64748b" />
          {/* Tilting beam */}
          <g transform={`translate(210, 104) rotate(${tiltDeg})`}>
            <line x1={-135} y1={0} x2={135} y2={0} stroke={balanced ? '#059669' : '#dc2626'} strokeWidth={6} strokeLinecap="round" />
            {/* Left pan */}
            <rect x={-160} y={-44} width={96} height={38} rx={8} fill="#dbeafe" stroke="#1d4ed8" strokeWidth={2} />
            <text x={-112} y={-20} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1e3a8a">
              左 = {lhs}
            </text>
            {/* Right pan */}
            <rect x={64} y={-44} width={96} height={38} rx={8} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
            <text x={112} y={-20} textAnchor="middle" fontSize={13} fontWeight={800} fill="#92400e">
              右 = {rhs}
            </text>
          </g>
          <text x={210} y={22} textAnchor="middle" fontSize={13} fontWeight={800} fill={balanced ? '#047857' : '#b91c1c'}>
            {balanced ? '✓ 天平平衡！左边 = 右边，x = 4 是方程的解！' : `✗ 天平倾斜（左 ${lhs} ≠ 右 ${rhs}），x = ${xVal} 不是解`}
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: balanced ? '#dcfce7' : '#eff6ff', color: balanced ? '#166534' : '#1e3a8a', fontSize: 13.5 }}>
        <strong>标准检验格式：</strong>当 x = {xVal} 时，左边 = 2×({xVal}) + 3 = <strong>{lhs}</strong>，右边 = {xVal} + 7 = <strong>{rhs}</strong>；
        因为左边 {balanced ? '=' : '≠'} 右边，所以 x = {xVal} <strong>{balanced ? '是' : '不是'}</strong>原方程的解。
      </div>
    </div>
  );
}
