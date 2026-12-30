'use client';

import React, { useState } from 'react';

export default function DirectProportionFuncG8Lab() {
  const [k, setK] = useState<number>(1.5);

  // Coordinate box on left: [26..376, 58..270], center O = (201, 164), scale = 28px/unit
  const ox = 201;
  const oy = 164;
  const sc = 28;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

  const isZero = Math.abs(k) < 0.01;
  const isPos = k > 0;
  const lineColor = isZero ? '#dc2626' : isPos ? '#2563eb' : '#ea580c';

  // Clip line y = kx to box x in [-5.5, 5.5], y in [-3.4, 3.4]
  const pts: Array<[number, number]> = [];
  if (!isZero) {
    const xBound = Math.min(5.5, 3.4 / Math.abs(k));
    pts.push([-xBound, -xBound * k], [xBound, xBound * k]);
  } else {
    pts.push([-5.5, 0], [5.5, 0]);
  }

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
        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          正比例函数：y = {isZero ? '0（k = 0 不是正比例函数！）' : `${k}x`}
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="700" fill={lineColor}>
          {isZero ? '✗ 违反 k ≠ 0' : isPos ? '过一、三象限（递增）' : '过二、四象限（递减）'}
        </text>

        {/* Left: Coordinate Plane */}
        <rect x="20" y="58" width="362" height="214" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Quadrant tint */}
        {!isZero && isPos && (
          <>
            <rect x={ox} y="62" width="178" height={oy - 62} fill="#eff6ff" opacity="0.65" />
            <rect x="24" y={oy} width={ox - 24} height={268 - oy} fill="#eff6ff" opacity="0.65" />
          </>
        )}
        {!isZero && !isPos && (
          <>
            <rect x="24" y="62" width={ox - 24} height={oy - 62} fill="#fff7ed" opacity="0.7" />
            <rect x={ox} y={oy} width="178" height={268 - oy} fill="#fff7ed" opacity="0.7" />
          </>
        )}

        {/* Grid lines */}
        {[-4, -2, 2, 4].map((n) => (
          <line key={`gx${n}`} x1={toX(n)} y1="64" x2={toX(n)} y2="266" stroke="#e2e8f0" strokeWidth="1" />
        ))}
        {[-2, 2].map((n) => (
          <line key={`gy${n}`} x1="28" y1={toY(n)} x2="374" y2={toY(n)} stroke="#e2e8f0" strokeWidth="1" />
        ))}

        {/* Axes */}
        <line x1="28" y1={oy} x2="374" y2={oy} stroke="#475569" strokeWidth="1.6" />
        <line x1={ox} y1="64" x2={ox} y2="266" stroke="#475569" strokeWidth="1.6" />
        <text x="366" y={oy - 6} fontSize="11" fill="#475569">x</text>
        <text x={ox + 6} y="75" fontSize="11" fill="#475569">y</text>

        {/* Quadrant Roman labels */}
        <text x="356" y="82" fontSize="11" fontWeight="700" fill={isPos ? '#2563eb' : '#cbd5e1'}>一</text>
        <text x="38" y="82" fontSize="11" fontWeight="700" fill={!isZero && !isPos ? '#ea580c' : '#cbd5e1'}>二</text>
        <text x="38" y="256" fontSize="11" fontWeight="700" fill={isPos ? '#2563eb' : '#cbd5e1'}>三</text>
        <text x="356" y="256" fontSize="11" fontWeight="700" fill={!isZero && !isPos ? '#ea580c' : '#cbd5e1'}>四</text>

        {/* Line y = kx */}
        <line
          x1={toX(pts[0][0])}
          y1={toY(pts[0][1])}
          x2={toX(pts[1][0])}
          y2={toY(pts[1][1])}
          stroke={lineColor}
          strokeWidth="3"
          strokeDasharray={isZero ? '6 4' : ''}
        />

        {/* Slope unit triangle (0,0) -> (1,0) -> (1,k) */}
        {!isZero && Math.abs(k) <= 3.2 && (
          <g>
            <polygon
              points={`${toX(0)},${toY(0)} ${toX(1)},${toY(0)} ${toX(1)},${toY(k)}`}
              fill={lineColor}
              opacity="0.16"
            />
            <line x1={toX(1)} y1={toY(0)} x2={toX(1)} y2={toY(k)} stroke={lineColor} strokeWidth="1.8" strokeDasharray="3 3" />
            <circle cx={toX(1)} cy={toY(k)} r="4.5" fill={lineColor} stroke="#ffffff" strokeWidth="1.8" />
            <text
              x={toX(1) + 8}
              y={toY(k) + (k > 0 ? -4 : 12)}
              fontSize="11.5"
              fontWeight="700"
              fill={lineColor}
            >
              (1, {k})
            </text>
          </g>
        )}

        {/* Origin dot */}
        <circle cx={ox} cy={oy} r="4.5" fill="#0f172a" stroke="#ffffff" strokeWidth="1.8" />
        <text x={ox - 24} y={oy + 15} fontSize="11" fontWeight="700" fill="#0f172a">O(0,0)</text>

        {/* Right: Property Analysis Panel */}
        <rect x="394" y="58" width="250" height="214" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="410" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          比例系数 k 的三大控制权
        </text>

        <rect x="408" y="94" width="222" height="48" rx="8" fill={isZero ? '#fef2f2' : '#f8fafc'} stroke={isZero ? '#fca5a5' : '#e2e8f0'} />
        <text x="420" y="114" fontSize="12" fontWeight="700" fill="#475569">
          ① 必过两点（两点法画图）
        </text>
        <text x="420" y="134" fontSize="12.5" fontWeight="800" fill={lineColor}>
          {isZero ? 'k = 0 退化成 x 轴，不是正比例' : `原点 (0, 0) 与 基准点 (1, ${k})`}
        </text>

        <rect x="408" y="150" width="222" height="52" rx="8" fill={isZero ? '#f8fafc' : isPos ? '#eff6ff' : '#fff7ed'} stroke={isZero ? '#e2e8f0' : isPos ? '#bfdbfe' : '#fed7aa'} />
        <text x="420" y="170" fontSize="12" fontWeight="700" fill="#475569">
          ② 符号定象限与增减性
        </text>
        <text x="420" y="191" fontSize="12.5" fontWeight="800" fill={lineColor}>
          {isZero ? '无增减性（恒为 0）' : isPos ? 'k > 0：x 增大 ⇒ y 增大 ↑' : 'k < 0：x 增大 ⇒ y 减小 ↓'}
        </text>

        <rect x="408" y="210" width="222" height="50" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="420" y="230" fontSize="12" fontWeight="700" fill="#15803d">
          ③ 绝对值 |k| = {Math.abs(k).toFixed(1)} 定陡缓
        </text>
        <text x="420" y="249" fontSize="11.5" fill="#334155">
          {Math.abs(k) >= 2 ? '较陡：紧贴 y 轴上升/下降' : Math.abs(k) >= 0.8 ? '适中：斜率中等' : '较平缓：更靠近 x 轴'}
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
          {[-2, -0.5, 0, 0.5, 1, 2.5].map((v) => (
            <button
              key={v}
              onClick={() => setK(v)}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: Math.abs(k - v) < 0.01 ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: Math.abs(k - v) < 0.01 ? '#eff6ff' : '#ffffff',
                color: v === 0 ? '#dc2626' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              k={v}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>拖动斜率 k = {k.toFixed(1)}</span>
          <input
            type="range"
            min={-3}
            max={3}
            step={0.5}
            value={k}
            onChange={(e) => setK(parseFloat(e.target.value))}
            style={{ width: 150 }}
          />
        </label>
      </div>
    </div>
  );
}
