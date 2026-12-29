'use client';

import React, { useState } from 'react';

const SEED_DRAWS: number[][] = [
  [3, 11, 17, 24, 29],
  [2, 8, 14, 21, 27],
  [5, 9, 16, 22, 30],
  [1, 12, 18, 25, 28],
];

export default function SimpleRandomSamplingG7Lab() {
  const [drawIdx, setDrawIdx] = useState<number>(0);
  const [method, setMethod] = useState<'lot' | 'rng'>('lot');

  const picked = SEED_DRAWS[drawIdx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          简单随机抽样演示：30 名同学编号 01~30，不放回等可能抽取 5 人
        </text>

        {/* 30 numbered balls in 3 rows of 10 */}
        <rect x={36} y={42} width={588} height={144} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {Array.from({ length: 30 }, (_, i) => {
          const num = i + 1;
          const row = Math.floor(i / 10);
          const col = i % 10;
          const cx = 74 + col * 57;
          const cy = 72 + row * 42;
          const hit = picked.includes(num);
          return (
            <g key={num}>
              <circle
                cx={cx}
                cy={cy}
                r={15}
                fill={hit ? '#16a34a' : '#f1f5f9'}
                stroke={hit ? '#15803d' : '#94a3b8'}
                strokeWidth={hit ? 2.5 : 1.2}
              />
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={hit ? '#ffffff' : '#475569'}>
                {String(num).padStart(2, '0')}
              </text>
            </g>
          );
        })}

        {/* Explanation bar */}
        <rect x={36} y={200} width={588} height={70} rx={10} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={224} textAnchor="middle" fontSize={14} fontWeight={900} fill="#065f46">
          本次抽中样本编号：{picked.map((n) => String(n).padStart(2, '0')).join('、')}（每人中签机会均为 5/30 = 1/6）
        </text>
        <text x={330} y={248} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#047857">
          {method === 'lot'
            ? '抽签法步骤：编号 → 制签 → 充分搅匀 → 逐个不放回抽取（适合总体较小时）'
            : '随机数法步骤：统一编号 → 用随机数表/计算器读数 → 跳过超范围或重复号码（适合大总体）'}
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setMethod('lot')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: method === 'lot' ? '#0284c7' : '#cbd5e1',
            background: method === 'lot' ? '#0284c7' : '#ffffff',
            color: method === 'lot' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          抽签法
        </button>
        <button
          type="button"
          onClick={() => setMethod('rng')}
          style={{
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid',
            borderColor: method === 'rng' ? '#0284c7' : '#cbd5e1',
            background: method === 'rng' ? '#0284c7' : '#ffffff',
            color: method === 'rng' ? '#ffffff' : '#334155',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          随机数法
        </button>
        <button
          type="button"
          onClick={() => setDrawIdx((d) => (d + 1) % SEED_DRAWS.length)}
          style={{
            marginLeft: 'auto',
            padding: '6px 14px',
            borderRadius: 8,
            border: '1px solid #16a34a',
            background: '#16a34a',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          重新搅匀抽一次 🎲
        </button>
      </div>
    </div>
  );
}
