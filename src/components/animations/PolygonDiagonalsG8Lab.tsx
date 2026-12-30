'use client';

import React, { useState } from 'react';

export default function PolygonDiagonalsG8Lab() {
  const [n, setN] = useState<number>(6);
  const [showAll, setShowAll] = useState<boolean>(false);

  const cx = 178;
  const cy = 148;
  const r = 88;
  const verts = Array.from({ length: n }, (_, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
  });

  const fromOne = n - 3;
  const totalDiag = (n * (n - 3)) / 2;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          多边形对角线规律：单顶点引 (n - 3) 条，总计 n(n - 3) ÷ 2 条！
        </text>

        {/* Left polygon */}
        <polygon
          points={verts.map((v) => `${v.x},${v.y}`).join(' ')}
          fill="rgba(59,130,246,0.1)"
          stroke="#1e293b"
          strokeWidth={2.5}
        />

        {/* Diagonals */}
        {showAll
          ? verts.map((v1, i) =>
              verts.map((v2, j) => {
                if (j <= i + 1 || (i === 0 && j === n - 1)) return null;
                return <line key={`${i}-${j}`} x1={v1.x} y1={v1.y} x2={v2.x} y2={v2.y} stroke="#0284c7" strokeWidth={1.6} opacity={0.75} />;
              })
            )
          : verts.map((v, i) => {
              if (i <= 1 || i === n - 1) return null;
              return <line key={i} x1={verts[0].x} y1={verts[0].y} x2={v.x} y2={v.y} stroke="#e11d48" strokeWidth={2.4} strokeDasharray="5 3" />;
            })}

        {/* Vertices */}
        {verts.map((v, i) => (
          <circle
            key={i}
            cx={v.x}
            cy={v.y}
            r={i === 0 ? 6.5 : 4.5}
            fill={i === 0 ? '#e11d48' : i === 1 || i === n - 1 ? '#94a3b8' : '#2563eb'}
          />
        ))}
        <text x={verts[0].x} y={verts[0].y - 11} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#be123c">顶点 A</text>

        {/* Right formula card */}
        <rect x={312} y={48} width={314} height={186} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={469} y={76} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e293b">当前：正 {n} 边形</text>

        <rect x={328} y={90} width={282} height={42} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={469} y={116} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#be123c">
          单顶点对角线：n - 3 = {n} - 3 = {fromOne} 条
        </text>

        <rect x={328} y={140} width={282} height={42} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={469} y={166} textAnchor="middle" fontSize={13.5} fontWeight={900} fill="#1d4ed8">
          总对角线条数：{n}×({n}-3)÷2 = {totalDiag} 条
        </text>

        <text x={469} y={206} textAnchor="middle" fontSize={12} fontWeight={700} fill="#047857">
          单顶点对角线把它分成 {n - 2} 个三角形！
        </text>
        <text x={469} y={224} textAnchor="middle" fontSize={11} fontWeight={600} fill="#64748b">
          为什么减 3？排除自己和左右两个相邻顶点！
        </text>

        <rect x={36} y={244} width={588} height={30} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={330} y={264} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">
          正多边形双条件：各边相等【且】各角相等（菱形与长方形都只满足一条，都不是正多边形！）
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1e293b' }}>
          边数 n = {n}
          <input type="range" min={4} max={9} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
        </label>
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          style={{
            marginLeft: 'auto',
            padding: '5px 12px',
            borderRadius: 8,
            border: '1px solid #0284c7',
            background: showAll ? '#0284c7' : '#ffffff',
            color: showAll ? '#ffffff' : '#0369a1',
            fontWeight: 700,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          {showAll ? '切换：仅看单顶点 (n-3) 条' : '显示全部 n(n-3)/2 条对角线网'}
        </button>
      </div>
    </div>
  );
}
