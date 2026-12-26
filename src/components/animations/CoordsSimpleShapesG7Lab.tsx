'use client';

import React, { useState } from 'react';

export default function CoordsSimpleShapesG7Lab() {
  const [originMode, setOriginMode] = useState<'corner' | 'center'>('corner');

  // 长 6、宽 4 的长方形 ABCD
  const step = 30;
  const cx = originMode === 'corner' ? 100 : 190;
  const cy = originMode === 'corner' ? 168 : 108;

  const verts =
    originMode === 'corner'
      ? [
          { n: 'A', x: 0, y: 0 },
          { n: 'B', x: 6, y: 0 },
          { n: 'C', x: 6, y: 4 },
          { n: 'D', x: 0, y: 4 },
        ]
      : [
          { n: 'A', x: -3, y: -2 },
          { n: 'B', x: 3, y: -2 },
          { n: 'C', x: 3, y: 2 },
          { n: 'D', x: -3, y: 2 },
        ];

  const toSvg = (x: number, y: number) => ({ sx: cx + x * step, sy: cy - y * step });

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => setOriginMode('corner')}
          style={{
            padding: '7px 14px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: originMode === 'corner' ? '#1d4ed8' : '#f8fafc', color: originMode === 'corner' ? '#ffffff' : '#334155',
          }}
        >
          建系方式 1：以左下顶点 A 为原点
        </button>
        <button
          type="button"
          onClick={() => setOriginMode('center')}
          style={{
            padding: '7px 14px', borderRadius: 999, border: '1px solid #cbd5e1', cursor: 'pointer', fontSize: 13, fontWeight: 700,
            background: originMode === 'center' ? '#1d4ed8' : '#f8fafc', color: originMode === 'center' ? '#ffffff' : '#334155',
          }}
        >
          建系方式 2：以长方形中心为原点
        </button>
      </div>

      {/* 图形与坐标系舞台 */}
      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 10, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 380 216" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* 坐标轴 */}
          <line x1={26} y1={cy} x2={356} y2={cy} stroke="#0f172a" strokeWidth={2.2} />
          <line x1={cx} y1={204} x2={cx} y2={14} stroke="#0f172a" strokeWidth={2.2} />
          <text x={362} y={cy + 4} fontSize={13} fontWeight={800} fill="#0f172a">x</text>
          <text x={cx + 8} y={22} fontSize={13} fontWeight={800} fill="#0f172a">y</text>

          {/* 长方形 ABCD */}
          <polygon
            points={verts.map((v) => { const p = toSvg(v.x, v.y); return `${p.sx},${p.sy}`; }).join(' ')}
            fill="rgba(59, 130, 246, 0.16)"
            stroke="#2563eb"
            strokeWidth={3}
          />
          {verts.map((v) => {
            const p = toSvg(v.x, v.y);
            const isTop = v.n === 'C' || v.n === 'D';
            const isLeft = v.n === 'A' || v.n === 'D';
            return (
              <g key={v.n}>
                <circle cx={p.sx} cy={p.sy} r={5.5} fill="#ef4444" stroke="#ffffff" strokeWidth={1.8} />
                <text
                  x={p.sx + (isLeft ? -8 : 8)}
                  y={p.sy + (isTop ? -10 : 18)}
                  textAnchor={isLeft ? 'end' : 'start'}
                  fontSize={12.5}
                  fontWeight={800}
                  fill="#1e3a8a"
                >
                  {v.n}({v.x}, {v.y})
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13.5, lineHeight: 1.6 }}>
        <strong>核心发现：</strong>无论把原点选在顶点 A 还是中心，四个顶点坐标虽变了，但长方形的长 <strong>AB = 6</strong>、宽 <strong>AD = 4</strong>、面积 <strong>6 × 4 = 24</strong> 永远不变！建系原则：让尽可能多的点落在坐标轴上或利用对称性。
      </div>
    </div>
  );
}
