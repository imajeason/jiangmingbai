'use client';

import React, { useState } from 'react';

type OpKind = 'add' | 'mul';

export default function InequalityPropsG7Lab() {
  const [op, setOp] = useState<OpKind>('mul');
  const [c, setC] = useState<number>(-2);

  // Base inequality: a = 1 < b = 3
  const a = 1;
  const b = 3;

  const newA = op === 'add' ? a + c : a * c;
  const newB = op === 'add' ? b + c : b * c;
  const flipped = op === 'mul' && c < 0;
  const isZeroMul = op === 'mul' && c === 0;

  const mapX = (v: number) => 330 + (v / 10) * 260;

  const signStr = isZeroMul ? '=' : flipped ? '>' : '<';

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          不等式的性质：加减平移不翻向，乘除负数“镜像反转”必变号！
        </text>

        {/* Top base line */}
        <text x={44} y={58} fontSize={12.5} fontWeight={700} fill="#475569">原不等式：1 &lt; 3</text>
        <line x1={60} y1={82} x2={600} y2={82} stroke="#94a3b8" strokeWidth={2} />
        <line x1={330} y1={74} x2={330} y2={90} stroke="#334155" strokeWidth={2} />
        <text x={330} y={104} textAnchor="middle" fontSize={11} fontWeight={700} fill="#334155">0</text>

        <circle cx={mapX(a)} cy={82} r={7} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
        <text x={mapX(a)} y={68} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1d4ed8">a={a}</text>

        <circle cx={mapX(b)} cy={82} r={7} fill="#ea580c" stroke="#ffffff" strokeWidth={2} />
        <text x={mapX(b)} y={68} textAnchor="middle" fontSize={12} fontWeight={800} fill="#c2410c">b={b}</text>

        {/* Mapping arrows */}
        <line x1={mapX(a)} y1={92} x2={mapX(newA)} y2={156} stroke="#2563eb" strokeDasharray="4 3" strokeWidth={1.8} />
        <line x1={mapX(b)} y1={92} x2={mapX(newB)} y2={156} stroke="#ea580c" strokeDasharray="4 3" strokeWidth={1.8} />

        {/* Bottom transformed line */}
        <text x={44} y={142} fontSize={12.5} fontWeight={700} fill={flipped ? '#be123c' : '#047857'}>
          两边同时 {op === 'add' ? (c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`) : `× (${c})`} 后：
        </text>
        <line x1={60} y1={166} x2={600} y2={166} stroke="#334155" strokeWidth={2.5} />
        {[-9, -6, -3, 0, 3, 6, 9].map((t) => (
          <g key={t}>
            <line x1={mapX(t)} y1={159} x2={mapX(t)} y2={173} stroke="#64748b" strokeWidth={t === 0 ? 2.2 : 1.2} />
            <text x={mapX(t)} y={189} textAnchor="middle" fontSize={10.5} fill="#475569">{t}</text>
          </g>
        ))}

        <circle cx={mapX(newA)} cy={166} r={8} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
        <text x={mapX(newA)} y={150} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1d4ed8">
          {newA}
        </text>

        <circle cx={mapX(newB)} cy={166} r={8} fill="#ea580c" stroke="#ffffff" strokeWidth={2} />
        <text x={mapX(newB)} y={206} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#c2410c">
          {newB}
        </text>

        {/* Conclusion bar */}
        <rect
          x={44}
          y={218}
          width={572}
          height={52}
          rx={10}
          fill={isZeroMul ? '#fef3c7' : flipped ? '#fff1f2' : '#ecfdf5'}
          stroke={isZeroMul ? '#f59e0b' : flipped ? '#e11d48' : '#10b981'}
          strokeWidth={1.8}
        />
        <text
          x={330}
          y={241}
          textAnchor="middle"
          fontSize={16}
          fontWeight={900}
          fill={isZeroMul ? '#b45309' : flipped ? '#be123c' : '#047857'}
        >
          结果：{newA} {signStr} {newB}   （{isZeroMul ? '同乘 0 变成等式，性质2/3要求 c ≠ 0' : flipped ? '⚠️ 乘了负数！左右位置交叉互换，不等号方向反转！' : '✓ 相对左右顺序没变，不等号方向不变！'}）
        </text>
        <text x={330} y={261} textAnchor="middle" fontSize={12} fontWeight={600} fill="#475569">
          {op === 'add' ? '性质1：两边同加或同减同一个数，相当于整条数轴平移，顺序永远不变。' : c > 0 ? '性质2：两边同乘正数，相当于同向缩放，谁在右边谁还是大。' : c < 0 ? '性质3：两边同乘负数，相当于以 0 为中心镜像翻转，原本大的数翻到更左边！' : '注意：不等式性质 2 和 3 明确规定不能两边同乘或同除 0！'}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => {
            setOp('add');
            setC(2);
          }}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: op === 'add' ? '#0284c7' : '#cbd5e1',
            background: op === 'add' ? '#0284c7' : '#ffffff',
            color: op === 'add' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          性质1：两边同加减 (+c)
        </button>
        <button
          type="button"
          onClick={() => {
            setOp('mul');
            setC(-2);
          }}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: op === 'mul' ? '#0284c7' : '#cbd5e1',
            background: op === 'mul' ? '#0284c7' : '#ffffff',
            color: op === 'mul' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          性质2/3：两边同乘 (×c)
        </button>

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          调节 c = {c}
          <input
            type="range"
            min={op === 'add' ? -5 : -3}
            max={op === 'add' ? 5 : 3}
            step={1}
            value={c}
            onChange={(e) => setC(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
