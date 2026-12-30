'use client';

import React, { useState } from 'react';

type Mode = 'single' | 'compare';

export default function LinearFuncAndInequalityG8Lab() {
  const [mode, setMode] = useState<Mode>('compare');
  const [scanX, setScanX] = useState<number>(3);

  // Mode 1 (single): y = 1.5x - 3, x-intercept = 2
  const ySingle = +(1.5 * scanX - 3).toFixed(2);

  // Mode 2 (compare): y1 = x + 1, y2 = -0.5x + 4, intersection at (2, 3)
  const y1 = +(scanX + 1).toFixed(2);
  const y2 = +(-0.5 * scanX + 4).toFixed(2);

  // Coord box [20..388, 58..270], origin (132, 188), sx=42, sy=22
  const ox = 132;
  const oy = 188;
  const sx = 42;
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
          <clipPath id="lin-ineq-clip">
            <rect x="24" y="62" width="360" height="204" rx="8" />
          </clipPath>
        </defs>

        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          {mode === 'single'
            ? '单直线不等式：看 y = 1.5x - 3 在 x 轴上方还是下方'
            : '双直线比高低：y₁ = x + 1 与 y₂ = -0.5x + 4（交点 x = 2）'}
        </text>
        <text
          x="630"
          y="35"
          textAnchor="end"
          fontSize="13"
          fontWeight="800"
          fill={
            mode === 'single'
              ? ySingle > 0
                ? '#15803d'
                : ySingle < 0
                  ? '#dc2626'
                  : '#2563eb'
              : y1 > y2
                ? '#2563eb'
                : y1 < y2
                  ? '#ea580c'
                  : '#15803d'
          }
        >
          {mode === 'single'
            ? ySingle > 0
              ? `x=${scanX} 时 y > 0（上方）`
              : ySingle < 0
                ? `x=${scanX} 时 y < 0（下方）`
                : '分界点 x = 2（y = 0）'
            : y1 > y2
              ? `x=${scanX} 时 y₁ > y₂（蓝在上）`
              : y1 < y2
                ? `x=${scanX} 时 y₁ < y₂（橙在上）`
                : '交点 x = 2（y₁ = y₂ = 3）'}
        </text>

        {/* Left: Coordinate Plane */}
        <rect x="20" y="58" width="368" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        <g clipPath="url(#lin-ineq-clip)">
          {/* Shaded regions split by x = 2 */}
          <rect x="24" y="62" width={toX(2) - 24} height="204" fill={mode === 'single' ? '#fef2f2' : '#fff7ed'} opacity="0.65" />
          <rect x={toX(2)} y="62" width={384 - toX(2)} height="204" fill={mode === 'single' ? '#f0fdf4' : '#eff6ff'} opacity="0.65" />

          {/* Dividing line x = 2 */}
          <line x1={toX(2)} y1="62" x2={toX(2)} y2="266" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Axes */}
          <line x1="28" y1={oy} x2="380" y2={oy} stroke="#475569" strokeWidth="1.5" />
          <line x1={ox} y1="64" x2={ox} y2="264" stroke="#475569" strokeWidth="1.5" />
          <text x="372" y={oy - 6} fontSize="11" fill="#475569">x</text>
          <text x={ox + 6} y="76" fontSize="11" fill="#475569">y</text>

          {mode === 'single' ? (
            <>
              {/* Negative part (red) */}
              <line x1={toX(-1.5)} y1={toY(-5.25)} x2={toX(2)} y2={toY(0)} stroke="#dc2626" strokeWidth="3" />
              {/* Positive part (green) */}
              <line x1={toX(2)} y1={toY(0)} x2={toX(5.5)} y2={toY(5.25)} stroke="#16a34a" strokeWidth="3" />
              <circle cx={toX(2)} cy={oy} r="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
              <text x={toX(2) + 6} y={oy + 15} fontSize="11" fontWeight="700" fill="#0f172a">分界(2,0)</text>

              {/* Scanline */}
              <line x1={toX(scanX)} y1="66" x2={toX(scanX)} y2="262" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx={toX(scanX)} cy={toY(ySingle)} r="5.5" fill={ySingle >= 0 ? '#16a34a' : '#dc2626'} stroke="#ffffff" strokeWidth="2" />
            </>
          ) : (
            <>
              {/* y1 = x + 1 (blue) */}
              <line x1={toX(-2)} y1={toY(-1)} x2={toX(5.5)} y2={toY(6.5)} stroke="#2563eb" strokeWidth="3" />
              {/* y2 = -0.5x + 4 (orange) */}
              <line x1={toX(-2)} y1={toY(5)} x2={toX(5.5)} y2={toY(1.25)} stroke="#ea580c" strokeWidth="3" />

              {/* Intersection (2, 3) */}
              <circle cx={toX(2)} cy={toY(3)} r="5" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
              <text x={toX(2) + 8} y={toY(3) - 8} fontSize="11" fontWeight="800" fill="#0f172a">交点(2,3)</text>

              {/* Scanline comparing height */}
              <line x1={toX(scanX)} y1="66" x2={toX(scanX)} y2="262" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx={toX(scanX)} cy={toY(y1)} r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.8" />
              <circle cx={toX(scanX)} cy={toY(y2)} r="5" fill="#ea580c" stroke="#ffffff" strokeWidth="1.8" />
            </>
          )}
        </g>

        {/* Right: Reading Guide */}
        <rect x="400" y="58" width="244" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="416" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          看图解不等式（以 x = 2 为界）
        </text>

        <rect x="414" y="94" width="216" height="48" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="426" y="114" fontSize="12" fontWeight="700" fill="#475569">
          当前扫描竖线：x = {scanX}
        </text>
        <text x="426" y="133" fontSize="12.5" fontWeight="800" fill="#0f172a">
          {mode === 'single' ? `y = ${ySingle}` : `蓝 y₁ = ${y1}  vs  橙 y₂ = ${y2}`}
        </text>

        <rect x="414" y="150" width="216" height="48" rx="8" fill={mode === 'single' ? '#f0fdf4' : '#eff6ff'} stroke={mode === 'single' ? '#86efac' : '#bfdbfe'} />
        <text x="426" y="170" fontSize="12" fontWeight="700" fill={mode === 'single' ? '#15803d' : '#1d4ed8'}>
          {mode === 'single' ? '1.5x - 3 > 0 的解集：' : 'y₁ > y₂（蓝在橙上方）：'}
        </text>
        <text x="426" y="189" fontSize="13.5" fontWeight="800" fill="#0f172a">
          x &gt; 2（右侧区域）
        </text>

        <rect x="414" y="206" width="216" height="52" rx="8" fill={mode === 'single' ? '#fef2f2' : '#fff7ed'} stroke={mode === 'single' ? '#fca5a5' : '#fed7aa'} />
        <text x="426" y="226" fontSize="12" fontWeight="700" fill={mode === 'single' ? '#dc2626' : '#c2410c'}>
          {mode === 'single' ? '1.5x - 3 < 0 的解集：' : 'y₁ < y₂（橙在蓝上方）：'}
        </text>
        <text x="426" y="246" fontSize="13.5" fontWeight="800" fill="#0f172a">
          x &lt; 2（左侧区域）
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
          <button
            onClick={() => setMode('compare')}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: mode === 'compare' ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
              background: mode === 'compare' ? '#eff6ff' : '#ffffff',
              color: mode === 'compare' ? '#1d4ed8' : '#334155',
              fontWeight: mode === 'compare' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            双直线比高低 y₁ vs y₂
          </button>
          <button
            onClick={() => setMode('single')}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: mode === 'single' ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
              background: mode === 'single' ? '#f0fdf4' : '#ffffff',
              color: mode === 'single' ? '#15803d' : '#334155',
              fontWeight: mode === 'single' ? 700 : 500,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            单直线 kx+b &gt; 0
          </button>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>移动竖线 x = {scanX}</span>
          <input
            type="range"
            min={-1}
            max={4.5}
            step={0.5}
            value={scanX}
            onChange={(e) => setScanX(parseFloat(e.target.value))}
            style={{ width: 140 }}
          />
        </label>
      </div>
    </div>
  );
}
