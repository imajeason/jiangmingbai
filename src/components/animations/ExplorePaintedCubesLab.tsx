'use client';

import React, { useState } from 'react';

type FaceFilter = 'all' | '3' | '2' | '1' | '0';

export default function ExplorePaintedCubesLab() {
  const [n, setN] = useState<number>(3);
  const [filter, setFilter] = useState<FaceFilter>('all');

  const count3 = 8;
  const count2 = 12 * (n - 2);
  const count1 = 6 * (n - 2) * (n - 2);
  const count0 = (n - 2) * (n - 2) * (n - 2);
  const total = n * n * n;

  // Render front-right-top isometric outer shell showing painted counts on each visible cube
  const renderCube = () => {
    const tileW = Math.round(90 / n);
    const tileH = Math.round(tileW * 0.52);
    const cubeH = Math.round(tileW * 0.85);
    const ox = 155;
    const oy = 125;

    const nodes: React.ReactNode[] = [];
    for (let x = 0; x < n; x++) {
      for (let y = 0; y < n; y++) {
        for (let z = 0; z < n; z++) {
          const isOuter = x === n - 1 || y === n - 1 || z === n - 1;
          if (!isOuter && filter !== '0') continue;

          const faces =
            (x === 0 || x === n - 1 ? 1 : 0) +
            (y === 0 || y === n - 1 ? 1 : 0) +
            (z === 0 || z === n - 1 ? 1 : 0);

          const match = filter === 'all' || String(faces) === filter;
          const baseX = ox + (x - y) * tileW;
          const baseY = oy + (x + y) * tileH - z * cubeH;

          const palette: Record<number, [string, string, string]> = {
            3: ['#f87171', '#ef4444', '#dc2626'],
            2: ['#fbbf24', '#f59e0b', '#d97706'],
            1: ['#60a5fa', '#3b82f6', '#2563eb'],
            0: ['#e2e8f0', '#cbd5e1', '#94a3b8'],
          };
          const [topC, leftC, rightC] = match ? palette[faces] : ['#f1f5f9', '#e2e8f0', '#cbd5e1'];
          const opacity = match ? 1 : 0.25;

          nodes.push(
            <g key={`${x}-${y}-${z}`} opacity={opacity}>
              <polygon
                points={`${baseX},${baseY - tileH} ${baseX + tileW},${baseY} ${baseX},${baseY + tileH} ${baseX - tileW},${baseY}`}
                fill={topC}
                stroke="#1e293b"
                strokeWidth={0.8}
              />
              <polygon
                points={`${baseX - tileW},${baseY} ${baseX},${baseY + tileH} ${baseX},${baseY + tileH + cubeH} ${baseX - tileW},${baseY + cubeH}`}
                fill={leftC}
                stroke="#1e293b"
                strokeWidth={0.8}
              />
              <polygon
                points={`${baseX},${baseY + tileH} ${baseX + tileW},${baseY} ${baseX + tileW},${baseY + cubeH} ${baseX},${baseY + tileH + cubeH}`}
                fill={rightC}
                stroke="#1e293b"
                strokeWidth={0.8}
              />
            </g>
          );
        }
      }
    }
    return nodes;
  };

  const buttons: { key: FaceFilter; label: string; color: string; bg: string; count: number; formula: string }[] = [
    { key: '3', label: '三面涂色（顶点）', color: '#b91c1c', bg: '#fee2e2', count: count3, formula: '永远 8 个' },
    { key: '2', label: '两面涂色（棱中）', color: '#b45309', bg: '#fef3c7', count: count2, formula: `(${n}-2)×12` },
    { key: '1', label: '一面涂色（面中）', color: '#1d4ed8', bg: '#dbeafe', count: count1, formula: `(${n}-2)²×6` },
    { key: '0', label: '零面涂色（内部）', color: '#334155', bg: '#e2e8f0', count: count0, formula: `(${n}-2)³` },
  ];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: '#0f172a' }}>大正方体棱长 n =</span>
          {[2, 3, 4, 5].map((k) => (
            <button
              key={k}
              onClick={() => setN(k)}
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                border: n === k ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: n === k ? '#2563eb' : '#f8fafc',
                color: n === k ? '#fff' : '#0f172a',
                fontSize: 13.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {k}
            </button>
          ))}
        </div>
        <button
          onClick={() => setFilter('all')}
          style={{ padding: '5px 12px', borderRadius: 8, border: '1px solid #cbd5e1', background: filter === 'all' ? '#0f172a' : '#f8fafc', color: filter === 'all' ? '#fff' : '#334155', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
        >
          显示全部
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, alignItems: 'center' }}>
        <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0' }}>
          <svg viewBox="0 0 310 245" style={{ width: '100%', height: 'auto', display: 'block' }}>
            {renderCube()}
            <text x={155} y={232} textAnchor="middle" fontSize={12.5} fill="#334155" fontWeight={700}>
              {n}×{n}×{n} = {total} 个小正方体
            </text>
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {buttons.map((b) => {
            const active = filter === b.key;
            return (
              <button
                key={b.key}
                onClick={() => setFilter(active ? 'all' : b.key)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: active ? `2px solid ${b.color}` : '1px solid #cbd5e1',
                  background: active ? b.bg : '#f8fafc',
                  color: b.color,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>{b.label}</div>
                  <div style={{ fontSize: 12, opacity: 0.85 }}>公式：{b.formula}</div>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{b.count} 个</div>
              </button>
            );
          })}
          <div style={{ fontSize: 12.5, color: '#0f172a', background: '#eff6ff', borderRadius: 8, padding: '8px 12px' }}>
            验算：{count3} + {count2} + {count1} + {count0} = <strong>{total}</strong>（完全相等 ✓）
          </div>
        </div>
      </div>
    </div>
  );
}
