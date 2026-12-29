'use client';

import React, { useState } from 'react';

interface ShapeInfo {
  id: string;
  label: string;
  axesCount: string;
  note: string;
}

const SHAPES: ShapeInfo[] = [
  { id: 'iso', label: '等腰三角形', axesCount: '1 条', note: '底边上的高（中线、顶角平分线）所在的【直线】' },
  { id: 'rect', label: '长方形', axesCount: '2 条', note: '两组对边中点连线所在的直线（注意：对角线不是！）' },
  { id: 'equi', label: '等边三角形', axesCount: '3 条', note: '三条高所在的直线都是它的对称轴' },
  { id: 'square', label: '正方形', axesCount: '4 条', note: '2 条对边中点连线 + 2 条对角线所在直线' },
  { id: 'para', label: '一般平行四边形', axesCount: '0 条！', note: '⚠️ 高频陷阱：一般平行四边形不是轴对称图形！' },
];

export default function AxialSymmetryIntroG8Lab() {
  const [idx, setIdx] = useState<number>(1);
  const s = SHAPES[idx];

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          轴对称图形与对称轴计数：对称轴必须是【直线】，沿它对折完全重合！
        </text>

        {/* Left shape canvas */}
        <rect x={36} y={44} width={276} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {s.id === 'iso' && (
          <g>
            <polygon points="174,68 106,196 242,196" fill="rgba(59,130,246,0.16)" stroke="#2563eb" strokeWidth={2.5} />
            <line x1={174} y1={52} x2={174} y2={212} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="6 4" />
          </g>
        )}
        {s.id === 'rect' && (
          <g>
            <rect x={94} y={88} width={160} height={92} fill="rgba(59,130,246,0.16)" stroke="#2563eb" strokeWidth={2.5} />
            <line x1={174} y1={62} x2={174} y2={206} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="6 4" />
            <line x1={68} y1={134} x2={280} y2={134} stroke="#e11d48" strokeWidth={2.5} strokeDasharray="6 4" />
          </g>
        )}
        {s.id === 'equi' && (
          <g>
            <polygon points="174,68 104,190 244,190" fill="rgba(16,185,129,0.16)" stroke="#059669" strokeWidth={2.5} />
            <line x1={174} y1={52} x2={174} y2={208} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 4" />
            <line x1={92} y1={196} x2={222} y2={122} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 4" />
            <line x1={256} y1={196} x2={126} y2={122} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 4" />
          </g>
        )}
        {s.id === 'square' && (
          <g>
            <rect x={114} y={74} width={120} height={120} fill="rgba(16,185,129,0.16)" stroke="#059669" strokeWidth={2.5} />
            <line x1={174} y1={56} x2={174} y2={212} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 4" />
            <line x1={94} y1={134} x2={254} y2={134} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 4" />
            <line x1={98} y1={58} x2={250} y2={210} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 4" />
            <line x1={250} y1={58} x2={98} y2={210} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 4" />
          </g>
        )}
        {s.id === 'para' && (
          <g>
            <polygon points="122,88 260,88 226,182 88,182" fill="rgba(225,29,72,0.12)" stroke="#e11d48" strokeWidth={2.5} />
            <text x={174} y={140} textAnchor="middle" fontSize={13} fontWeight={900} fill="#be123c">怎么折都不重合！</text>
          </g>
        )}

        {/* Right info card */}
        <rect x={330} y={44} width={294} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={477} y={76} textAnchor="middle" fontSize={16} fontWeight={900} fill="#1e293b">{s.label}</text>
        <text x={477} y={114} textAnchor="middle" fontSize={22} fontWeight={900} fill={s.id === 'para' ? '#e11d48' : '#0284c7'}>
          对称轴：{s.axesCount}
        </text>
        <rect x={348} y={136} width={258} height={70} rx={8} fill={s.id === 'para' ? '#fff1f2' : '#eff6ff'} stroke={s.id === 'para' ? '#fda4af' : '#93c5fd'} />
        <text x={477} y={166} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={s.id === 'para' ? '#be123c' : '#1e40af'}>
          {s.note}
        </text>
        <text x={477} y={192} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#475569">
          补充：圆有无数条对称轴（过圆心的任意直线）
        </text>

        <rect x={36} y={236} width={588} height={36} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={259} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
          核心区分：轴对称图形指“一个图形自己对折”，成轴对称指“两个图形关于某条直线对折重合”！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {SHAPES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: idx === i ? (item.id === 'para' ? '#e11d48' : '#0284c7') : '#cbd5e1',
              background: idx === i ? (item.id === 'para' ? '#e11d48' : '#0284c7') : '#ffffff',
              color: idx === i ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
