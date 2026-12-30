'use client';

import React, { useState } from 'react';

export default function LinearFuncAndEquationG8Lab() {
  const [cVal, setCVal] = useState<number>(0);

  // Function y = 2x - 2 -> solve 2x - 2 = c => x = (c + 2) / 2
  const xSol = +((cVal + 2) / 2).toFixed(2);

  // Coord box [20..386, 58..270], center (180, 174), scale x=36, y=22
  const ox = 180;
  const oy = 174;
  const sx = 36;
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
          <clipPath id="lin-eq-clip">
            <rect x="24" y="62" width="358" height="204" rx="8" />
          </clipPath>
        </defs>

        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          数形结合：用直线 y = 2x - 2 解方程 2x - 2 = {cVal}
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13.5" fontWeight="800" fill="#dc2626">
          交点横坐标 ⇒ 方程的解 x = {xSol}
        </text>

        {/* Left: Coordinate Plane */}
        <rect x="20" y="58" width="366" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Grid */}
        {[-3, -2, -1, 1, 2, 3, 4].map((n) => (
          <line key={`gx${n}`} x1={toX(n)} y1="64" x2={toX(n)} y2="264" stroke="#f1f5f9" strokeWidth="1" />
        ))}
        {[-4, -2, 2, 4].map((n) => (
          <line key={`gy${n}`} x1="28" y1={toY(n)} x2="378" y2={toY(n)} stroke="#f1f5f9" strokeWidth="1" />
        ))}

        {/* Axes */}
        <line x1="28" y1={oy} x2="378" y2={oy} stroke="#475569" strokeWidth="1.6" />
        <line x1={ox} y1="64" x2={ox} y2="264" stroke="#475569" strokeWidth="1.6" />
        <text x="370" y={oy - 6} fontSize="11" fill="#475569">x</text>
        <text x={ox + 6} y="75" fontSize="11" fill="#475569">y</text>

        <g clipPath="url(#lin-eq-clip)">
          {/* Horizontal target line y = c */}
          <line
            x1="28"
            y1={toY(cVal)}
            x2="378"
            y2={toY(cVal)}
            stroke="#ea580c"
            strokeWidth="2.2"
            strokeDasharray="6 4"
          />
          <text x="36" y={toY(cVal) - 6} fontSize="11.5" fontWeight="700" fill="#c2410c">
            目标高度 y = {cVal}
          </text>

          {/* Main function line y = 2x - 2 */}
          <line
            x1={toX(-2)}
            y1={toY(-6)}
            x2={toX(4.5)}
            y2={toY(7)}
            stroke="#2563eb"
            strokeWidth="3"
          />

          {/* Vertical drop from intersection to x-axis */}
          <line
            x1={toX(xSol)}
            y1={toY(cVal)}
            x2={toX(xSol)}
            y2={oy}
            stroke="#dc2626"
            strokeWidth="2"
            strokeDasharray="3 3"
          />

          {/* Intersection point */}
          <circle cx={toX(xSol)} cy={toY(cVal)} r="6" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
          <text
            x={toX(xSol) + 8}
            y={toY(cVal) - 8}
            fontSize="11.5"
            fontWeight="800"
            fill="#dc2626"
          >
            ({xSol}, {cVal})
          </text>

          {/* x-axis highlight */}
          <circle cx={toX(xSol)} cy={oy} r="4" fill="#16a34a" />
          <text x={toX(xSol)} y={oy + 16} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#15803d">
            x = {xSol}
          </text>
        </g>

        {/* Right: Algebra <-> Geometry Bridge */}
        <rect x="398" y="58" width="246" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="414" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          方程与图象的“翻译桥”
        </text>

        <rect x="412" y="94" width="218" height="48" rx="8" fill="#eff6ff" stroke="#bfdbfe" />
        <text x="424" y="113" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
          代数视角（解一元一次方程）
        </text>
        <text x="424" y="133" fontSize="13" fontWeight="800" fill="#0f172a">
          2x - 2 = {cVal}  ⇒  x = {xSol}
        </text>

        <rect x="412" y="150" width="218" height="52" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="424" y="169" fontSize="11.5" fontWeight="700" fill="#c2410c">
          几何视角（看直线交点）
        </text>
        <text x="424" y="189" fontSize="12" fontWeight="700" fill="#0f172a">
          {cVal === 0
            ? '直线与 x 轴交点 (1, 0) 的横坐标'
            : `直线与 y = ${cVal} 交点 (${xSol}, ${cVal})`}
        </text>

        <rect x="412" y="210" width="218" height="48" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="424" y="230" fontSize="12" fontWeight="700" fill="#15803d">
          ★ 考场秒杀口诀
        </text>
        <text x="424" y="248" fontSize="11.5" fill="#334155">
          方程 = 0 看 x 轴交点，只读横坐标 x！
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
          {[-2, 0, 2, 4].map((v) => (
            <button
              key={v}
              onClick={() => setCVal(v)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: cVal === v ? '1.5px solid #ea580c' : '1px solid #cbd5e1',
                background: cVal === v ? '#fff7ed' : '#ffffff',
                color: cVal === v ? '#c2410c' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {v === 0 ? '2x-2 = 0 (x轴)' : `2x-2 = ${v}`}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>滑动 y = {cVal}</span>
          <input
            type="range"
            min={-4}
            max={4}
            step={1}
            value={cVal}
            onChange={(e) => setCVal(parseInt(e.target.value, 10))}
            style={{ width: 140 }}
          />
        </label>
      </div>
    </div>
  );
}
