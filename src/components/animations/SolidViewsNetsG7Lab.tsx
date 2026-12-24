'use client';

import React, { useState } from 'react';

interface NetSpec {
  name: string;
  valid: boolean;
  cells: { r: number; c: number; label: string; pair?: number }[];
  tip: string;
}

const NETS: NetSpec[] = [
  {
    name: '1-4-1 型（标准）',
    valid: true,
    cells: [
      { r: 0, c: 1, label: '上', pair: 1 },
      { r: 1, c: 0, label: '左', pair: 2 },
      { r: 1, c: 1, label: '前', pair: 3 },
      { r: 1, c: 2, label: '右', pair: 2 },
      { r: 1, c: 3, label: '后', pair: 3 },
      { r: 2, c: 2, label: '下', pair: 1 },
    ],
    tip: '同色为相对面！“上-下”用 Z 字两端找，“左-右”“前-后”用“间一”找！',
  },
  {
    name: '2-3-1 型',
    valid: true,
    cells: [
      { r: 0, c: 0, label: 'A', pair: 1 },
      { r: 0, c: 1, label: 'B', pair: 2 },
      { r: 1, c: 1, label: 'C', pair: 3 },
      { r: 1, c: 2, label: 'D', pair: 1 },
      { r: 1, c: 3, label: 'E', pair: 3 },
      { r: 2, c: 2, label: 'F', pair: 2 },
    ],
    tip: '2-3-1 型共有 3 种合法展开图，同色面折叠后恰好相对！',
  },
  {
    name: '2-2-2 型（楼梯）',
    valid: true,
    cells: [
      { r: 0, c: 0, label: '1', pair: 1 },
      { r: 0, c: 1, label: '2', pair: 2 },
      { r: 1, c: 1, label: '3', pair: 3 },
      { r: 1, c: 2, label: '4', pair: 1 },
      { r: 2, c: 2, label: '5', pair: 2 },
      { r: 2, c: 3, label: '6', pair: 3 },
    ],
    tip: '楼梯状 2-2-2 型：每组对面全靠“Z 字两端”一键配对（1-4、2-5、3-6）！',
  },
  {
    name: '“田”字型（不能折！）',
    valid: false,
    cells: [
      { r: 0, c: 1, label: '✗' },
      { r: 0, c: 2, label: '✗' },
      { r: 1, c: 0, label: '✗' },
      { r: 1, c: 1, label: '✗' },
      { r: 1, c: 2, label: '✗' },
      { r: 2, c: 1, label: '✗' },
    ],
    tip: '口诀“一线不过四，田凹应弃之”：含“田”字 2×2 格子折叠时一定重叠，绝不能折成正方体！',
  },
];

const PAIR_BG: Record<number, string> = {
  1: '#93c5fd',
  2: '#6ee7b7',
  3: '#fde68a',
};

export default function SolidViewsNetsG7Lab() {
  const [idx, setIdx] = useState<number>(0);
  const net = NETS[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {NETS.map((n, i) => (
          <button
            key={n.name}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: idx === i ? `1.5px solid ${n.valid ? '#2563eb' : '#dc2626'}` : '1px solid #cbd5e1',
              background: idx === i ? (n.valid ? '#2563eb' : '#dc2626') : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {n.name}
          </button>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 14, border: '1px solid #e2e8f0', textAlign: 'center', marginBottom: 12 }}>
        <svg viewBox="0 0 260 170" style={{ width: '100%', maxWidth: 300, height: 'auto', display: 'block', margin: '0 auto' }}>
          {net.cells.map((cell, i) => {
            const x = 34 + cell.c * 48;
            const y = 14 + cell.r * 48;
            const fill = net.valid && cell.pair ? PAIR_BG[cell.pair] : '#fecaca';
            return (
              <g key={i}>
                <rect x={x} y={y} width={44} height={44} rx={6} fill={fill} stroke={net.valid ? '#1e293b' : '#dc2626'} strokeWidth={2} />
                <text x={x + 22} y={y + 27} textAnchor="middle" fontSize={15} fontWeight={800} fill="#0f172a">
                  {cell.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: net.valid ? '#eff6ff' : '#fef2f2', color: net.valid ? '#1e3a8a' : '#991b1b', fontSize: 13.5 }}>
        <strong>{net.valid ? '✓ 合法展开图（同色 = 相对面）：' : '✗ 非法展开图：'}</strong>{net.tip}
      </div>
    </div>
  );
}
