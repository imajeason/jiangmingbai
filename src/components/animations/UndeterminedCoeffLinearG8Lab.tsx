'use client';

import React, { useState } from 'react';

export default function UndeterminedCoeffLinearG8Lab() {
  const [yA, setYA] = useState<number>(1);
  const [yB, setYB] = useState<number>(5);

  // Two points: A(1, yA) and B(3, yB)
  const k = +((yB - yA) / 2).toFixed(2);
  const b = +(yA - k * 1).toFixed(2);

  const fmtTerm = (val: number) => (val === 0 ? '' : val > 0 ? ` + ${val}` : ` - ${Math.abs(val)}`);
  const eqText = k === 0 ? `y = ${b}（常数函数）` : `y = ${k === 1 ? '' : k === -1 ? '-' : k}x${fmtTerm(b)}`;

  // Coord box [20..366, 58..270], origin at (120, 196), scale x=42, y=22
  const ox = 120;
  const oy = 196;
  const sx = 44;
  const sy = 20;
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
          <clipPath id="undetermined-clip">
            <rect x="24" y="62" width="338" height="204" rx="8" />
          </clipPath>
        </defs>

        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          待定系数法四步曲：已知直线过 A(1, {yA}) 与 B(3, {yB})
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13.5" fontWeight="800" fill="#2563eb">
          解得：{eqText}
        </text>

        {/* Left: Coordinate Plane */}
        <rect x="20" y="58" width="346" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Grid */}
        {[-1, 1, 2, 3, 4].map((n) => (
          <line key={`gx${n}`} x1={toX(n)} y1="64" x2={toX(n)} y2="264" stroke="#f1f5f9" strokeWidth="1" />
        ))}
        {[-2, 2, 4, 6].map((n) => (
          <line key={`gy${n}`} x1="28" y1={toY(n)} x2="358" y2={toY(n)} stroke="#f1f5f9" strokeWidth="1" />
        ))}

        {/* Axes */}
        <line x1="28" y1={oy} x2="358" y2={oy} stroke="#475569" strokeWidth="1.5" />
        <line x1={ox} y1="64" x2={ox} y2="264" stroke="#475569" strokeWidth="1.5" />
        <text x="350" y={oy - 6} fontSize="11" fill="#475569">x</text>
        <text x={ox + 6} y="75" fontSize="11" fill="#475569">y</text>

        <g clipPath="url(#undetermined-clip)">
          {/* Line through A & B */}
          <line
            x1={toX(-2.5)}
            y1={toY(k * -2.5 + b)}
            x2={toX(5.5)}
            y2={toY(k * 5.5 + b)}
            stroke="#2563eb"
            strokeWidth="3"
          />

          {/* Slope step triangle A -> (3, yA) -> B */}
          <polyline
            points={`${toX(1)},${toY(yA)} ${toX(3)},${toY(yA)} ${toX(3)},${toY(yB)}`}
            fill="none"
            stroke="#16a34a"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <text x={toX(2)} y={toY(yA) + 14} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">
            Δx = 2
          </text>
          <text x={toX(3) + 8} y={(toY(yA) + toY(yB)) / 2 + 4} fontSize="10.5" fontWeight="700" fill="#15803d">
            Δy = {yB - yA}
          </text>

          {/* y-intercept */}
          <circle cx={ox} cy={toY(b)} r="4" fill="#9333ea" />
          <text x={ox - 46} y={toY(b) + 4} fontSize="10.5" fontWeight="700" fill="#7e22ce">
            (0,{b})
          </text>

          {/* Point A */}
          <circle cx={toX(1)} cy={toY(yA)} r="5.5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
          <text x={toX(1) - 10} y={toY(yA) - 10} textAnchor="end" fontSize="11.5" fontWeight="800" fill="#dc2626">
            A(1,{yA})
          </text>

          {/* Point B */}
          <circle cx={toX(3)} cy={toY(yB)} r="5.5" fill="#ea580c" stroke="#ffffff" strokeWidth="2" />
          <text x={toX(3) + 8} y={toY(yB) - 8} fontSize="11.5" fontWeight="800" fill="#c2410c">
            B(3,{yB})
          </text>
        </g>

        {/* Right: 4-Step Solver */}
        <rect x="378" y="58" width="266" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        <rect x="390" y="68" width="242" height="36" rx="7" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="402" y="90" fontSize="12" fontWeight="700" fill="#0f172a">
          ① 设：y = kx + b（k ≠ 0）
        </text>

        <rect x="390" y="110" width="242" height="52" rx="7" fill="#fff7ed" stroke="#fed7aa" />
        <text x="402" y="129" fontSize="11.5" fontWeight="700" fill="#c2410c">
          ② 代：把 A(1, {yA})、B(3, {yB}) 代入
        </text>
        <text x="402" y="150" fontSize="12" fontWeight="700" fill="#0f172a">
          k + b = {yA}  且  3k + b = {yB}
        </text>

        <rect x="390" y="168" width="242" height="48" rx="7" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="402" y="187" fontSize="11.5" fontWeight="700" fill="#15803d">
          ③ 解：两式相减 2k = {yB - yA}
        </text>
        <text x="402" y="206" fontSize="12.5" fontWeight="800" fill="#0f172a">
          解得 k = {k}，b = {yA} - ({k}) = {b}
        </text>

        <rect x="390" y="222" width="242" height="38" rx="7" fill="#eff6ff" stroke="#93c5fd" />
        <text x="402" y="245" fontSize="13" fontWeight="800" fill="#1d4ed8">
          ④ 写：{eqText}
        </text>
      </svg>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 12,
          padding: '10px 14px',
          background: '#f8fafc',
          borderRadius: 10,
          border: '1px solid #e2e8f0',
        }}
      >
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#dc2626', fontWeight: 700 }}>
          <span>点 A(1, {yA})</span>
          <input
            type="range"
            min={-2}
            max={5}
            step={1}
            value={yA}
            onChange={(e) => setYA(parseInt(e.target.value, 10))}
            style={{ width: 130 }}
          />
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#c2410c', fontWeight: 700 }}>
          <span>点 B(3, {yB})</span>
          <input
            type="range"
            min={-2}
            max={6}
            step={1}
            value={yB}
            onChange={(e) => setYB(parseInt(e.target.value, 10))}
            style={{ width: 130 }}
          />
        </label>
      </div>
    </div>
  );
}
