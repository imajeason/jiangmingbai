'use client';

import React, { useState } from 'react';

const ROTATIONS = [
  {
    name: '长方形绕一边转 → 圆柱',
    shape: 'rect' as const,
    desc: '面动成体：把长方形纸片绕它的一条边快速旋转一周，扫出的是圆柱！',
  },
  {
    name: '直角三角形绕直角边转 → 圆锥',
    shape: 'tri' as const,
    desc: '面动成体：把直角三角形绕一条直角边旋转一周，扫出的是圆锥！',
  },
  {
    name: '半圆绕直径转 → 球',
    shape: 'semi' as const,
    desc: '面动成体：把半圆绕它的直径旋转一周，扫出的是球体！',
  },
];

export default function PointLinePlaneSolidLab() {
  const [idx, setIdx] = useState<number>(0);
  const cur = ROTATIONS[idx];

  return (
    <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {ROTATIONS.map((r, i) => (
          <button
            key={r.name}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 12px',
              borderRadius: 999,
              border: idx === i ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: idx === i ? '#2563eb' : '#f8fafc',
              color: idx === i ? '#fff' : '#0f172a',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 12, padding: 12, border: '1px solid #e2e8f0', marginBottom: 12 }}>
        <svg viewBox="0 0 420 175" style={{ width: '100%', maxWidth: 460, height: 'auto', display: 'block', margin: '0 auto' }}>
          {/* Left: 2D plane + axis */}
          <line x1={96} y1={18} x2={96} y2={156} stroke="#ef4444" strokeWidth={2.5} strokeDasharray="5 3" />
          {cur.shape === 'rect' && <rect x={96} y={40} width={52} height={94} fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />}
          {cur.shape === 'tri' && <polygon points="96,36 96,136 154,136" fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />}
          {cur.shape === 'semi' && <path d="M 96 36 A 50 50 0 0 1 96 136 Z" fill="#fde68a" stroke="#b45309" strokeWidth={2.5} />}
          <text x={112} y={168} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#92400e">平面图形绕红轴旋转</text>

          {/* Arrow */}
          <text x={204} y={94} textAnchor="middle" fontSize={22} fontWeight={800} fill="#2563eb">⟹</text>

          {/* Right: 3D solid */}
          {cur.shape === 'rect' && (
            <g>
              <rect x={260} y={44} width={96} height={88} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={2} />
              <ellipse cx={308} cy={44} rx={48} ry={14} fill="#60a5fa" stroke="#1e3a8a" strokeWidth={2} />
              <ellipse cx={308} cy={132} rx={48} ry={14} fill="#3b82f6" stroke="#1e3a8a" strokeWidth={2} />
            </g>
          )}
          {cur.shape === 'tri' && (
            <g>
              <ellipse cx={308} cy={134} rx={52} ry={15} fill="#bfdbfe" stroke="#1e3a8a" strokeWidth={2} />
              <path d="M 256 134 L 308 36 L 360 134" fill="#93c5fd" fillOpacity={0.75} stroke="#1e3a8a" strokeWidth={2.2} />
            </g>
          )}
          {cur.shape === 'semi' && (
            <g>
              <circle cx={308} cy={88} r={50} fill="#93c5fd" stroke="#1e3a8a" strokeWidth={2.2} />
              <ellipse cx={308} cy={88} rx={50} ry={15} fill="none" stroke="#1e3a8a" strokeWidth={1.6} strokeDasharray="4 4" />
            </g>
          )}
          <text x={308} y={168} textAnchor="middle" fontSize={12} fontWeight={800} fill="#1e3a8a">
            {cur.shape === 'rect' ? '圆柱体' : cur.shape === 'tri' ? '圆锥体' : '球体'}
          </text>
        </svg>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: '#eff6ff', color: '#1e3a8a', fontSize: 13.5 }}>
        <strong>维度阶梯：</strong>0 维（点）→ 1 维（线）→ 2 维（面）→ 3 维（体）。{cur.desc}
      </div>
    </div>
  );
}
