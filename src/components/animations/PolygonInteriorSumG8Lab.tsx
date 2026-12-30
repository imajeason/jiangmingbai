'use client';

import React, { useState } from 'react';

const TRI_COLORS = ['rgba(59,130,246,0.22)', 'rgba(16,185,129,0.22)', 'rgba(245,158,11,0.22)', 'rgba(236,72,153,0.22)', 'rgba(139,92,246,0.22)', 'rgba(14,165,233,0.22)', 'rgba(249,115,22,0.22)', 'rgba(34,197,94,0.22)'];

export default function PolygonInteriorSumG8Lab() {
  const [n, setN] = useState<number>(5);

  const cx = 178;
  const cy = 148;
  const r = 86;
  const verts = Array.from({ length: n }, (_, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
  });

  const triCount = n - 2;
  const totalDeg = triCount * 180;
  const eachDeg = (totalDeg / n).toFixed(1).replace(/\.0$/, '');

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          多边形内角和推导：切成 (n - 2) 个三角形 ⇒ 内角和 = (n - 2) × 180°！
        </text>

        {/* Colored triangle fan from vertex 0 */}
        {Array.from({ length: triCount }, (_, i) => {
          const p0 = verts[0];
          const p1 = verts[i + 1];
          const p2 = verts[i + 2];
          return (
            <polygon
              key={i}
              points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y}`}
              fill={TRI_COLORS[i % TRI_COLORS.length]}
              stroke="#1e293b"
              strokeWidth={1.8}
            />
          );
        })}

        {/* Right formula readout */}
        <rect x={312} y={48} width={314} height={184} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={469} y={76} textAnchor="middle" fontSize={15} fontWeight={900} fill="#1e293b">当前：{n} 边形</text>
        <text x={469} y={108} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1d4ed8">
          可分割成三角形个数：n - 2 = {triCount} 个
        </text>
        <rect x={328} y={122} width={282} height={46} rx={8} fill="#dcfce7" stroke="#16a34a" />
        <text x={469} y={150} textAnchor="middle" fontSize={16} fontWeight={900} fill="#15803d">
          内角和 = {triCount} × 180° = {totalDeg}°
        </text>
        <text x={469} y={194} textAnchor="middle" fontSize={13.5} fontWeight={800} fill="#be123c">
          若是正 {n} 边形：每个内角 = {totalDeg}° ÷ {n} = {eachDeg}°
        </text>
        <text x={469} y={218} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#64748b">
          规律：边数每增加 1，内角和就恰好增加 180°！
        </text>

        <rect x={36} y={244} width={588} height={30} rx={8} fill="#eff6ff" stroke="#93c5fd" />
        <text x={330} y={264} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#1e40af">
          反求边数口诀：已知内角和 S，先除以 180° 再加 2（如 1080° ÷ 180° + 2 = 8 边形）！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {[3, 4, 5, 6, 8, 10].map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setN(v)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: n === v ? '#0284c7' : '#cbd5e1',
              background: n === v ? '#0284c7' : '#ffffff',
              color: n === v ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {v} 边形
          </button>
        ))}
        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          n = {n}
          <input type="range" min={3} max={10} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
