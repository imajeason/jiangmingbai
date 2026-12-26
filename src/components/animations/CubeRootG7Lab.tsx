'use client';

import React, { useState } from 'react';

const CUBES = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

export default function CubeRootG7Lab() {
  const [x, setX] = useState<number>(3);
  const vol = x * x * x;
  const absX = Math.abs(x);

  // Isometric cube projection helper
  const s = Math.max(16, absX * 22);
  const cx = 145;
  const cy = 152;
  const dx = s * 0.86;
  const dy = s * 0.45;
  const topPts = `${cx},${cy - s} ${cx + dx},${cy - s + dy} ${cx},${cy - s + dy * 2} ${cx - dx},${cy - s + dy}`;
  const leftPts = `${cx - dx},${cy - s + dy} ${cx},${cy - s + dy * 2} ${cx},${cy + dy * 2} ${cx - dx},${cy + dy}`;
  const rightPts = `${cx},${cy - s + dy * 2} ${cx + dx},${cy - s + dy} ${cx + dx},${cy + dy} ${cx},${cy + dy * 2}`;

  const colorMain = x > 0 ? '#0284c7' : x < 0 ? '#e11d48' : '#64748b';
  const colorTop = x > 0 ? '#bae6fd' : x < 0 ? '#fecdd3' : '#e2e8f0';
  const colorLeft = x > 0 ? '#38bdf8' : x < 0 ? '#fb7185' : '#cbd5e1';
  const colorRight = x > 0 ? '#0284c7' : x < 0 ? '#e11d48' : '#94a3b8';

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 276" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        {/* Left: 3D Cube visualization */}
        <rect x={16} y={16} width={262} height={244} rx={12} fill="#ffffff" stroke="#e2e8f0" />
        <text x={147} y={40} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e293b">
          {x > 0 ? `正方体体积 V = ${vol}` : x === 0 ? '零立方体：0³ = 0' : `负数的立方：(${x})³ = ${vol}`}
        </text>

        {absX > 0 ? (
          <g>
            <polygon points={topPts} fill={colorTop} stroke={colorMain} strokeWidth={1.8} />
            <polygon points={leftPts} fill={colorLeft} stroke={colorMain} strokeWidth={1.8} />
            <polygon points={rightPts} fill={colorRight} stroke={colorMain} strokeWidth={1.8} />
            <text x={147} y={244} textAnchor="middle" fontSize={13} fontWeight={800} fill={colorMain}>
              ∛({vol}) = {x} {x < 0 ? '（负号可直接提出来）' : ''}
            </text>
          </g>
        ) : (
          <g>
            <circle cx={147} cy={145} r={7} fill="#64748b" />
            <text x={147} y={190} textAnchor="middle" fontSize={14} fontWeight={800} fill="#475569">
              ∛0 = 0
            </text>
          </g>
        )}

        {/* Right: Unique Cube Root Property & Sign Rule */}
        <rect x={294} y={16} width={350} height={244} rx={12} fill="#ffffff" stroke="#e2e8f0" />
        <text x={469} y={40} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e293b">
          立方根三大铁律（与平方根对照）
        </text>

        {/* Formula highlight */}
        <rect x={314} y={56} width={310} height={54} rx={10} fill={x < 0 ? '#fff1f2' : '#f0f9ff'} stroke={x < 0 ? '#fecdd3' : '#bae6fd'} />
        <text x={469} y={79} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
          因为 ({x})³ = {vol}，所以唯一立方根为：
        </text>
        <text x={469} y={101} textAnchor="middle" fontSize={18} fontWeight={800} fill={colorMain}>
          ∛({vol}) = {x}
        </text>

        {/* Sign symmetry bar */}
        <rect x={314} y={124} width={310} height={42} rx={8} fill="#f8fafc" stroke="#e2e8f0" />
        <text x={469} y={150} textAnchor="middle" fontSize={13} fontWeight={700} fill="#0f172a">
          符号提取：∛(-{Math.abs(vol)}) = -∛{Math.abs(vol)} = {-absX}
        </text>

        {/* Comparison bullets */}
        <text x={318} y={192} fontSize={12} fontWeight={700} fill="#0369a1">
          • 唯一性：正数、0、负数都【有且只有 1 个】立方根
        </text>
        <text x={318} y={216} fontSize={12} fontWeight={700} fill="#059669">
          • 同号性：正数的立方根为正，负数的立方根为负
        </text>
        <text x={318} y={240} fontSize={12} fontWeight={700} fill="#b45309">
          • 对比平方根：负数没有平方根，但负数【有】立方根！
        </text>
      </svg>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12, alignItems: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#475569', marginRight: 4 }}>选择立方根 x：</span>
        {CUBES.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setX(v)}
            style={{
              padding: '5px 11px',
              borderRadius: 8,
              border: '1px solid',
              borderColor: x === v ? (v < 0 ? '#e11d48' : '#0284c7') : '#cbd5e1',
              background: x === v ? (v < 0 ? '#e11d48' : '#0284c7') : '#ffffff',
              color: x === v ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {v} ({v * v * v})
          </button>
        ))}
      </div>
    </div>
  );
}
