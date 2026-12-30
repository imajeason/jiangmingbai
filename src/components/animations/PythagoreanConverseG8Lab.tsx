'use client';

import React, { useState } from 'react';

const PRESETS: Array<{ label: string; a: number; b: number; c: number }> = [
  { label: '3, 4, 5（勾股数）', a: 3, b: 4, c: 5 },
  { label: '5, 12, 13（勾股数）', a: 5, b: 12, c: 13 },
  { label: '8, 15, 17（勾股数）', a: 8, b: 15, c: 17 },
  { label: '4, 5, 6（锐角反例）', a: 4, b: 5, c: 6 },
  { label: '3, 4, 6（钝角反例）', a: 3, b: 4, c: 6 },
];

export default function PythagoreanConverseG8Lab() {
  const [idx, setIdx] = useState<number>(0);
  const { a, b, c } = PRESETS[idx];

  const sorted = [a, b, c].sort((x, y) => x - y);
  const sumSq = sorted[0] * sorted[0] + sorted[1] * sorted[1];
  const maxSq = sorted[2] * sorted[2];
  const isRight = sumSq === maxSq;
  const kind = isRight ? '直角三角形（最长边对 90°）' : sumSq > maxSq ? '锐角三角形（a²+b² > c²）' : '钝角三角形（a²+b² < c²）';

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          勾股定理的逆定理：先锁定【最长边 c】，再验 a² + b² 是否等于 c²！
        </text>

        <rect x={44} y={48} width={572} height={54} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={82} textAnchor="middle" fontSize={19} fontWeight={900} fill="#1e3a8a">
          三边长：{sorted[0]}、{sorted[1]}、{sorted[2]}（最长边 c = {sorted[2]}）
        </text>

        {/* Comparison cards */}
        <rect x={44} y={116} width={262} height={74} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={175} y={142} textAnchor="middle" fontSize={13} fontWeight={800} fill="#1d4ed8">两短边平方和 a² + b²</text>
        <text x={175} y={172} textAnchor="middle" fontSize={17} fontWeight={900} fill="#1e3a8a">
          {sorted[0]}² + {sorted[1]}² = {sumSq}
        </text>

        <text x={330} y={162} textAnchor="middle" fontSize={26} fontWeight={900} fill={isRight ? '#16a34a' : '#e11d48'}>
          {isRight ? '=' : sumSq > maxSq ? '>' : '<'}
        </text>

        <rect x={354} y={116} width={262} height={74} rx={10} fill="#ffffff" stroke="#cbd5e1" />
        <text x={485} y={142} textAnchor="middle" fontSize={13} fontWeight={800} fill="#be123c">最长边平方 c²</text>
        <text x={485} y={172} textAnchor="middle" fontSize={17} fontWeight={900} fill="#9f1239">
          {sorted[2]}² = {maxSq}
        </text>

        {/* Verdict */}
        <rect
          x={44}
          y={204}
          width={572}
          height={60}
          rx={10}
          fill={isRight ? '#dcfce7' : '#fff1f2'}
          stroke={isRight ? '#16a34a' : '#e11d48'}
          strokeWidth={2}
        />
        <text x={330} y={230} textAnchor="middle" fontSize={16} fontWeight={900} fill={isRight ? '#15803d' : '#be123c'}>
          判定结论：{isRight ? '✓ ' : '✗ '}{kind}
        </text>
        <text x={330} y={252} textAnchor="middle" fontSize={12} fontWeight={700} fill="#475569">
          注意：勾股数必须是三个【正整数】，0.3、0.4、0.5 能组成直角三角形但不是勾股数！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {PRESETS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 10px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? '#0284c7' : '#cbd5e1',
              background: idx === i ? '#0284c7' : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
