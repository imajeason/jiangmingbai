'use client';

import React, { useState } from 'react';

export default function CoordsAxialSymG8Lab() {
  const [px, setPx] = useState<number>(3);
  const [py, setPy] = useState<number>(2);
  const [axis, setAxis] = useState<'x' | 'y' | 'both'>('both');

  // Coordinate plane centered at (210, 148), scale 26px/unit, range [-5, 5]
  const ox = 210;
  const oy = 148;
  const scale = 24;
  const mapX = (x: number) => ox + x * scale;
  const mapY = (y: number) => oy - y * scale;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          坐标系轴对称黄金口诀：“关于谁对称，谁不变，另一个变相反数！”
        </text>

        {/* Coordinate plane */}
        <rect x={44} y={40} width={332} height={216} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        {/* Axes */}
        <line x1={66} y1={oy} x2={358} y2={oy} stroke={axis === 'x' || axis === 'both' ? '#e11d48' : '#334155'} strokeWidth={axis === 'x' || axis === 'both' ? 2.8 : 1.8} />
        <line x1={ox} y1={52} x2={ox} y2={244} stroke={axis === 'y' || axis === 'both' ? '#16a34a' : '#334155'} strokeWidth={axis === 'y' || axis === 'both' ? 2.8 : 1.8} />
        <text x={364} y={oy + 4} fontSize={12} fontWeight={800} fill="#be123c">x</text>
        <text x={ox + 6} y={54} fontSize={12} fontWeight={800} fill="#15803d">y</text>

        {/* Original point P(px, py) */}
        <circle cx={mapX(px)} cy={mapY(py)} r={7} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
        <text x={mapX(px) + 10} y={mapY(py) - 6} fontSize={12} fontWeight={900} fill="#1d4ed8">P({px},{py})</text>

        {/* Mirror across x-axis: P1(px, -py) */}
        {(axis === 'x' || axis === 'both') && (
          <g>
            <line x1={mapX(px)} y1={mapY(py)} x2={mapX(px)} y2={mapY(-py)} stroke="#e11d48" strokeDasharray="4 3" strokeWidth={1.8} />
            <circle cx={mapX(px)} cy={mapY(-py)} r={7} fill="#e11d48" stroke="#ffffff" strokeWidth={2} />
            <text x={mapX(px) + 10} y={mapY(-py) + 14} fontSize={12} fontWeight={900} fill="#be123c">P₁({px},{-py})</text>
          </g>
        )}

        {/* Mirror across y-axis: P2(-px, py) */}
        {(axis === 'y' || axis === 'both') && (
          <g>
            <line x1={mapX(px)} y1={mapY(py)} x2={mapX(-px)} y2={mapY(py)} stroke="#16a34a" strokeDasharray="4 3" strokeWidth={1.8} />
            <circle cx={mapX(-px)} cy={mapY(py)} r={7} fill="#16a34a" stroke="#ffffff" strokeWidth={2} />
            <text x={mapX(-px) - 10} y={mapY(py) - 8} textAnchor="end" fontSize={12} fontWeight={900} fill="#15803d">P₂({-px},{py})</text>
          </g>
        )}

        {/* Right formula cards */}
        <rect x={392} y={40} width={232} height={216} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={508} y={68} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">坐标变化实时对照</text>
        <text x={508} y={96} textAnchor="middle" fontSize={14} fontWeight={900} fill="#2563eb">原坐标：P({px}, {py})</text>

        <rect x={406} y={110} width={204} height={60} rx={8} fill="#fff1f2" stroke="#fda4af" />
        <text x={508} y={132} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#be123c">关于 x 轴对称（x 不变）</text>
        <text x={508} y={156} textAnchor="middle" fontSize={15} fontWeight={900} fill="#e11d48">P₁({px}, {-py})</text>

        <rect x={406} y={180} width={204} height={60} rx={8} fill="#ecfdf5" stroke="#6ee7b7" />
        <text x={508} y={202} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#065f46">关于 y 轴对称（y 不变）</text>
        <text x={508} y={226} textAnchor="middle" fontSize={15} fontWeight={900} fill="#16a34a">P₂({-px}, {py})</text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
        {([
          { k: 'x' as const, l: '关于 x 轴' },
          { k: 'y' as const, l: '关于 y 轴' },
          { k: 'both' as const, l: '同时对比' },
        ]).map((it) => (
          <button
            key={it.k}
            type="button"
            onClick={() => setAxis(it.k)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: axis === it.k ? '#0284c7' : '#cbd5e1',
              background: axis === it.k ? '#0284c7' : '#ffffff',
              color: axis === it.k ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {it.l}
          </button>
        ))}

        <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          x={px}
          <input type="range" min={-4} max={4} step={1} value={px} onChange={(e) => setPx(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#334155' }}>
          y={py}
          <input type="range" min={-3} max={3} step={1} value={py} onChange={(e) => setPy(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
