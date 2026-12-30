'use client';

import React, { useState } from 'react';

type Relation = 'intersect' | 'parallel' | 'coincide';

export default function LinearFuncAndSystemG8Lab() {
  const [rel, setRel] = useState<Relation>('intersect');
  const [k2, setK2] = useState<number>(-1);

  // Line 1 fixed: y = x + 1 (k1 = 1, b1 = 1)
  // Line 2 depends on mode:
  // intersect: y = k2 * x + (3 - 2*k2) -> wait, simpler: y = k2*x + 5 when k2=-1 gives (2,3).
  // Actually let's use b2 = rel === 'coincide' ? 1 : rel === 'parallel' ? -2 : 5, and effectiveK2 = rel === 'intersect' ? k2 : 1
  const effK2 = rel === 'intersect' ? k2 : 1;
  const effB2 = rel === 'coincide' ? 1 : rel === 'parallel' ? -2 : 5;

  const isParallel = Math.abs(effK2 - 1) < 0.01 && Math.abs(effB2 - 1) > 0.01;
  const isCoincide = Math.abs(effK2 - 1) < 0.01 && Math.abs(effB2 - 1) < 0.01;
  const hasUnique = !isParallel && !isCoincide;

  const ix = hasUnique ? +((effB2 - 1) / (1 - effK2)).toFixed(2) : 0;
  const iy = hasUnique ? +(ix + 1).toFixed(2) : 0;

  // Coord box [20..386, 58..270], origin (168, 188), sx=32, sy=22
  const ox = 168;
  const oy = 188;
  const sx = 32;
  const sy = 22;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox="0 0 660 285"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
          borderRadius: 12,
          border: '1px solid #e2e8f0',
        }}
      >
        <defs>
          <clipPath id="lin-sys-clip">
            <rect x="24" y="62" width="358" height="204" rx="8" />
          </clipPath>
        </defs>

        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          方程组与两直线位置：l₁: y = x + 1  与  l₂: y = {effK2 === 1 ? '' : effK2 === -1 ? '-' : effK2}x {effB2 >= 0 ? `+ ${effB2}` : `- ${Math.abs(effB2)}`}
        </text>
        <text
          x="630"
          y="35"
          textAnchor="end"
          fontSize="13"
          fontWeight="800"
          fill={hasUnique ? '#15803d' : isParallel ? '#dc2626' : '#7e22ce'}
        >
          {hasUnique ? `相交 ⇒ 唯一解 (${ix}, ${iy})` : isParallel ? '平行 ⇒ 无解！' : '重合 ⇒ 无穷多解！'}
        </text>

        {/* Left: Coordinate Plane */}
        <rect x="20" y="58" width="366" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <line x1="28" y1={oy} x2="378" y2={oy} stroke="#475569" strokeWidth="1.5" />
        <line x1={ox} y1="64" x2={ox} y2="264" stroke="#475569" strokeWidth="1.5" />
        <text x="370" y={oy - 6} fontSize="11" fill="#475569">x</text>
        <text x={ox + 6} y="76" fontSize="11" fill="#475569">y</text>

        <g clipPath="url(#lin-sys-clip)">
          {/* Line 1: y = x + 1 */}
          <line x1={toX(-5)} y1={toY(-4)} x2={toX(7)} y2={toY(8)} stroke="#2563eb" strokeWidth="3.5" />

          {/* Line 2 */}
          <line
            x1={toX(-5)}
            y1={toY(effK2 * -5 + effB2)}
            x2={toX(7)}
            y2={toY(effK2 * 7 + effB2)}
            stroke="#ea580c"
            strokeWidth={isCoincide ? 2.5 : 3}
            strokeDasharray={isCoincide ? '7 5' : ''}
          />

          {/* Unique intersection */}
          {hasUnique && ix >= -4.5 && ix <= 6.5 && iy >= -3.5 && iy <= 6 && (
            <g>
              <line x1={toX(ix)} y1={oy} x2={toX(ix)} y2={toY(iy)} stroke="#94a3b8" strokeDasharray="3 3" />
              <line x1={ox} y1={toY(iy)} x2={toX(ix)} y2={toY(iy)} stroke="#94a3b8" strokeDasharray="3 3" />
              <circle cx={toX(ix)} cy={toY(iy)} r="6" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
              <text x={toX(ix) + 8} y={toY(iy) - 8} fontSize="12" fontWeight="800" fill="#15803d">
                ({ix}, {iy})
              </text>
            </g>
          )}
        </g>

        {/* Right: 3-Case Correspondence */}
        <rect x="398" y="58" width="246" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="414" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          两直线位置 ⇔ 方程组解的个数
        </text>

        <rect
          x="412"
          y="94"
          width="218"
          height="48"
          rx="8"
          fill={hasUnique ? '#f0fdf4' : '#f8fafc'}
          stroke={hasUnique ? '#16a34a' : '#e2e8f0'}
          strokeWidth={hasUnique ? 2 : 1}
        />
        <text x="424" y="114" fontSize="12" fontWeight="700" fill="#15803d">
          ① 相交（k₁ ≠ k₂）⇒ 唯一解
        </text>
        <text x="424" y="133" fontSize="11.5" fill="#334155">
          {hasUnique ? `交点 (${ix}, ${iy}) 即方程组的解` : '当前斜率相同，未相交'}
        </text>

        <rect
          x="412"
          y="150"
          width="218"
          height="48"
          rx="8"
          fill={isParallel ? '#fef2f2' : '#f8fafc'}
          stroke={isParallel ? '#dc2626' : '#e2e8f0'}
          strokeWidth={isParallel ? 2 : 1}
        />
        <text x="424" y="170" fontSize="12" fontWeight="700" fill="#dc2626">
          ② 平行（k₁ = k₂, b₁ ≠ b₂）⇒ 无解
        </text>
        <text x="424" y="189" fontSize="11.5" fill="#334155">
          像铁轨永不相交，方程组无解
        </text>

        <rect
          x="412"
          y="206"
          width="218"
          height="52"
          rx="8"
          fill={isCoincide ? '#faf5ff' : '#f8fafc'}
          stroke={isCoincide ? '#9333ea' : '#e2e8f0'}
          strokeWidth={isCoincide ? 2 : 1}
        />
        <text x="424" y="226" fontSize="12" fontWeight="700" fill="#7e22ce">
          ③ 重合（k₁ = k₂, b₁ = b₂）⇒ 无数解
        </text>
        <text x="424" y="246" fontSize="11.5" fill="#334155">
          其实是同一条直线，每个点都是解
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(
            [
              ['intersect', '相交（唯一解）'],
              ['parallel', '平行（无解）'],
              ['coincide', '重合（无数解）'],
            ] as const
          ).map(([id, lbl]) => (
            <button
              key={id}
              onClick={() => {
                setRel(id);
                if (id === 'intersect') setK2(-1);
              }}
              style={{
                padding: '6px 11px',
                borderRadius: 8,
                border: rel === id ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: rel === id ? '#eff6ff' : '#ffffff',
                color: rel === id ? '#1d4ed8' : '#334155',
                fontWeight: rel === id ? 700 : 500,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>

        {rel === 'intersect' && (
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
            <span>调 l₂ 斜率 k₂ = {k2}</span>
            <input
              type="range"
              min={-2}
              max={1}
              step={0.5}
              value={k2}
              onChange={(e) => setK2(parseFloat(e.target.value))}
              style={{ width: 120 }}
            />
          </label>
        )}
      </div>
    </div>
  );
}
