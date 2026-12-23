'use client';

import React, { useState } from 'react';

type Heights = number[][]; // 3x3: heights[row][col], row 0 = back, row 2 = front

const PRESETS: { name: string; desc: string; grid: Heights }[] = [
  {
    name: '楼梯形组合',
    desc: '经典三视图：前高后低？试试看左面怎么变！',
    grid: [
      [0, 0, 2],
      [0, 1, 2],
      [1, 1, 1],
    ],
  },
  {
    name: '最少 vs 最多',
    desc: '同一组三视图，拿掉中间还能保持三视图不变吗？',
    grid: [
      [2, 1, 0],
      [1, 2, 1],
      [0, 1, 0],
    ],
  },
  {
    name: 'L 形塔楼',
    desc: '点击任意俯视格，增减这一格的小正方体层数（0~3）',
    grid: [
      [3, 0, 0],
      [2, 0, 0],
      [1, 1, 1],
    ],
  },
];

function getFrontView(grid: Heights): number[] {
  return [0, 1, 2].map((c) => Math.max(grid[0][c], grid[1][c], grid[2][c]));
}

function getLeftView(grid: Heights): number[] {
  // Looking from left (col 0 side): left-to-right corresponds to back(row 0) -> front(row 2)
  return [0, 1, 2].map((r) => Math.max(grid[r][0], grid[r][1], grid[r][2]));
}

function countCubes(grid: Heights): number {
  return grid.reduce((sum, row) => sum + row.reduce((s, v) => s + v, 0), 0);
}

function getMaxPossibleFromViews(front: number[], left: number[], topMask: boolean[][]): number {
  let total = 0;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (topMask[r][c]) {
        total += Math.min(front[c], left[r]);
      }
    }
  }
  return total;
}

export default function IdentifyThreeViewsLab() {
  const [grid, setGrid] = useState<Heights>(PRESETS[0].grid.map((r) => [...r]));
  const [highlightView, setHighlightView] = useState<'all' | 'front' | 'left' | 'top'>('all');

  const front = getFrontView(grid);
  const left = getLeftView(grid);
  const topMask = grid.map((r) => r.map((v) => v > 0));
  const total = countCubes(grid);
  const maxCubes = getMaxPossibleFromViews(front, left, topMask);

  const cycleCell = (r: number, c: number) => {
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = (next[r][c] + 1) % 4;
      return next;
    });
  };

  const renderIsoCubes = () => {
    const tileW = 30;
    const tileH = 16;
    const cubeH = 22;
    const ox = 150;
    const oy = 115;

    const polys: React.ReactNode[] = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const h = grid[r][c];
        const baseX = ox + (c - r) * tileW;
        const baseY = oy + (c + r) * tileH;

        // Draw base grid diamond
        polys.push(
          <polygon
            key={`base-${r}-${c}`}
            points={`${baseX},${baseY - tileH} ${baseX + tileW},${baseY} ${baseX},${baseY + tileH} ${baseX - tileW},${baseY}`}
            fill={h > 0 ? '#dbeafe' : '#f1f5f9'}
            stroke="#94a3b8"
            strokeWidth={1}
          />
        );

        for (let z = 0; z < h; z++) {
          const topY = baseY - (z + 1) * cubeH;
          const isFrontMax = highlightView === 'front' && h === front[c];
          const isLeftMax = highlightView === 'left' && h === left[r];
          const isTop = highlightView === 'top' && z === h - 1;

          const topColor = isTop
            ? '#34d399'
            : isFrontMax
              ? '#60a5fa'
              : isLeftMax
                ? '#fbbf24'
                : '#93c5fd';
          const leftColor = isLeftMax ? '#f59e0b' : '#3b82f6';
          const rightColor = isFrontMax ? '#2563eb' : '#1d4ed8';

          polys.push(
            <g key={`c-${r}-${c}-${z}`}>
              {/* Top face */}
              <polygon
                points={`${baseX},${topY - tileH} ${baseX + tileW},${topY} ${baseX},${topY + tileH} ${baseX - tileW},${topY}`}
                fill={topColor}
                stroke="#1e3a8a"
                strokeWidth={1}
              />
              {/* Left face (facing front-left) */}
              <polygon
                points={`${baseX - tileW},${topY} ${baseX},${topY + tileH} ${baseX},${topY + tileH + cubeH} ${baseX - tileW},${topY + cubeH}`}
                fill={leftColor}
                stroke="#1e3a8a"
                strokeWidth={1}
              />
              {/* Right face (facing front-right) */}
              <polygon
                points={`${baseX},${topY + tileH} ${baseX + tileW},${topY} ${baseX + tileW},${topY + cubeH} ${baseX},${topY + tileH + cubeH}`}
                fill={rightColor}
                stroke="#1e3a8a"
                strokeWidth={1}
              />
            </g>
          );
        }
      }
    }
    return polys;
  };

  const renderBarView = (heights: number[], color: string, title: string, active: boolean, labels: string[]) => (
    <div
      style={{
        background: active ? '#eff6ff' : '#f8fafc',
        border: `1.5px solid ${active ? color : '#cbd5e1'}`,
        borderRadius: 12,
        padding: '10px 12px',
        flex: '1 1 130px',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>{title}</div>
      <svg viewBox="0 0 116 112" style={{ width: '100%', maxWidth: 116, height: 'auto' }}>
        {[0, 1, 2].map((col) =>
          [0, 1, 2].map((lvl) => {
            const filled = lvl < heights[col];
            const x = 14 + col * 30;
            const y = 66 - lvl * 28;
            return (
              <rect
                key={`${col}-${lvl}`}
                x={x}
                y={y}
                width={26}
                height={26}
                rx={4}
                fill={filled ? color : '#ffffff'}
                stroke={filled ? '#1e293b' : '#cbd5e1'}
                strokeWidth={1.2}
              />
            );
          })
        )}
        {labels.map((lb, i) => (
          <text key={lb} x={27 + i * 30} y={107} textAnchor="middle" fontSize={11} fill="#475569">
            {lb}
          </text>
        ))}
      </svg>
    </div>
  );

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => setGrid(p.grid.map((r) => [...r]))}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: '1px solid #cbd5e1',
                background: '#f8fafc',
                color: '#0f172a',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {([
            ['all', '全部视角'],
            ['front', '高亮前面'],
            ['left', '高亮左面'],
            ['top', '高亮上面'],
          ] as const).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setHighlightView(k)}
              style={{
                padding: '4px 10px',
                borderRadius: 8,
                border: '1px solid #93c5fd',
                background: highlightView === k ? '#2563eb' : '#eff6ff',
                color: highlightView === k ? '#ffffff' : '#1d4ed8',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, alignItems: 'center' }}>
        <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0' }}>
          <svg viewBox="0 0 300 225" style={{ width: '100%', height: 'auto', display: 'block' }}>
            <text x={150} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0f172a">
              立体模型（斜二测视图）
            </text>
            {renderIsoCubes()}
            <text x={218} y={210} fontSize={12} fill="#1d4ed8" fontWeight={700}>↖ 前面看</text>
            <text x={26} y={210} fontSize={12} fill="#b45309" fontWeight={700}>↗ 左面看</text>
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: 12, padding: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#166534', marginBottom: 8, textAlign: 'center' }}>
              俯视图（点击格子增减层数 0~3）
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 46px)', gap: 6, justifyContent: 'center' }}>
              {grid.map((row, r) =>
                row.map((h, c) => (
                  <button
                    key={`${r}-${c}`}
                    onClick={() => cycleCell(r, c)}
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 8,
                      border: h > 0 ? '2px solid #059669' : '1.5px dashed #94a3b8',
                      background: h > 0 ? '#10b981' : '#ffffff',
                      color: h > 0 ? '#ffffff' : '#64748b',
                      fontSize: 17,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {h}
                  </button>
                ))
              )}
            </div>
            <div style={{ fontSize: 12, color: '#166534', marginTop: 8, textAlign: 'center' }}>
              上方=后面，下方=前面（每格数字代表这一摞有几个方块）
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {renderBarView(front, '#3b82f6', '从前面看（定列高）', highlightView === 'front', ['左列', '中列', '右列'])}
            {renderBarView(left, '#f59e0b', '从左面看（定行高）', highlightView === 'left', ['后行', '中行', '前行'])}
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 14,
          background: '#eff6ff',
          borderRadius: 10,
          padding: '10px 14px',
          fontSize: 13.5,
          color: '#1e3a8a',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 14,
          justifyContent: 'space-between',
        }}
      >
        <span>当前小正方体总数：<strong>{total}</strong> 个</span>
        <span>保持三视图不变时，<strong>最多</strong>可摆：<strong>{maxCubes}</strong> 个（每格取 min(列高, 行高)）</span>
      </div>
    </div>
  );
}
