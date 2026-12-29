'use client';

import React, { useState } from 'react';

type OpType = '>' | '<' | '>=' | '<=';

const OPS: Array<{ key: OpType; symbol: string; pointDesc: string; dirDesc: string; words: string }> = [
  { key: '>', symbol: '>', pointDesc: '空心圆圈（不含界点）', dirDesc: '向右画（大于向右）', words: '大于、超过' },
  { key: '>=', symbol: '≥', pointDesc: '实心圆点（包含界点）', dirDesc: '向右画（大于向右）', words: '不小于、至少' },
  { key: '<', symbol: '<', pointDesc: '空心圆圈（不含界点）', dirDesc: '向左画（小于向左）', words: '小于、不足' },
  { key: '<=', symbol: '≤', pointDesc: '实心圆点（包含界点）', dirDesc: '向左画（小于向左）', words: '不大于、至多' },
];

export default function InequalityNumberLineG7Lab() {
  const [op, setOp] = useState<OpType>('>=');
  const [bound, setBound] = useState<number>(2);

  const info = OPS.find((o) => o.key === op) || OPS[0];
  const isRight = op === '>' || op === '>=';
  const isSolid = op === '>=' || op === '<=';

  const mapX = (v: number) => 70 + ((v + 5) / 10) * 520;
  const bx = mapX(bound);

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 280" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={28} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          数轴画不等式解集两步口诀：“定界点（空/实），定方向（左/右）”
        </text>

        {/* Big expression banner */}
        <rect x={44} y={44} width={572} height={46} rx={10} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={73} textAnchor="middle" fontSize={18} fontWeight={900} fill="#1d4ed8">
          x {info.symbol} {bound}    （关键词：{info.words} {bound}）
        </text>

        {/* Highlight shaded region */}
        <rect
          x={isRight ? bx : 52}
          y={128}
          width={isRight ? 608 - bx : bx - 52}
          height={40}
          fill="rgba(16, 185, 129, 0.16)"
        />
        {/* Ray bar on top */}
        <line x1={bx} y1={168} x2={bx} y2={128} stroke="#059669" strokeWidth={3} />
        <line
          x1={bx}
          y1={128}
          x2={isRight ? 606 : 54}
          y2={128}
          stroke="#059669"
          strokeWidth={3.5}
        />
        {isRight ? (
          <polygon points="604,122 616,128 604,134" fill="#059669" />
        ) : (
          <polygon points="56,122 44,128 56,134" fill="#059669" />
        )}

        {/* Main number line */}
        <line x1={48} y1={168} x2={612} y2={168} stroke="#334155" strokeWidth={2.5} />
        <polygon points="610,163 620,168 610,173" fill="#334155" />

        {Array.from({ length: 11 }, (_, idx) => {
          const v = idx - 5;
          const x = mapX(v);
          return (
            <g key={v}>
              <line x1={x} y1={161} x2={x} y2={175} stroke="#475569" strokeWidth={v === 0 ? 2.5 : 1.5} />
              <text x={x} y={194} textAnchor="middle" fontSize={12} fontWeight={v === bound ? 900 : 600} fill={v === bound ? '#059669' : '#475569'}>
                {v}
              </text>
            </g>
          );
        })}

        {/* Boundary point (solid or hollow) */}
        <circle
          cx={bx}
          cy={168}
          r={8}
          fill={isSolid ? '#059669' : '#ffffff'}
          stroke="#059669"
          strokeWidth={3}
        />
        <text x={bx} y={118} textAnchor="middle" fontSize={12} fontWeight={800} fill="#047857">
          界点 {bound}（{isSolid ? '实心●' : '空心○'}）
        </text>

        {/* Bottom 2-step summary */}
        <rect x={44} y={210} width={278} height={54} rx={10} fill="#fef3c7" stroke="#f59e0b" />
        <text x={183} y={232} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#92400e">第一步：定界点</text>
        <text x={183} y={252} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b45309">{info.pointDesc}</text>

        <rect x={338} y={210} width={278} height={54} rx={10} fill="#ecfdf5" stroke="#10b981" />
        <text x={477} y={232} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">第二步：定方向</text>
        <text x={477} y={252} textAnchor="middle" fontSize={13} fontWeight={700} fill="#047857">{info.dirDesc}</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {OPS.map((o) => (
          <button
            key={o.key}
            type="button"
            onClick={() => setOp(o.key)}
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: op === o.key ? '#0284c7' : '#cbd5e1',
              background: op === o.key ? '#0284c7' : '#ffffff',
              color: op === o.key ? '#ffffff' : '#334155',
              fontWeight: 800,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            x {o.symbol} a
          </button>
        ))}

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          界点 a = {bound}
          <input type="range" min={-4} max={4} step={1} value={bound} onChange={(e) => setBound(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
