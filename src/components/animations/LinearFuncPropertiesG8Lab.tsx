'use client';

import React, { useState } from 'react';

export default function LinearFuncPropertiesG8Lab() {
  const [k, setK] = useState<number>(1.5);
  const [b, setB] = useState<number>(1.5);
  const [px, setPx] = useState<number>(0.5);

  const py = +(k * px + b).toFixed(2);
  const isPosK = k > 0;

  // Determine passed quadrants and skipped quadrant
  let passed = '';
  let skipped = '';
  if (k > 0 && b > 0) {
    passed = '一、二、三';
    skipped = '第四象限';
  } else if (k > 0 && b < 0) {
    passed = '一、三、四';
    skipped = '第二象限';
  } else if (k < 0 && b > 0) {
    passed = '一、二、四';
    skipped = '第三象限';
  } else if (k < 0 && b < 0) {
    passed = '二、三、四';
    skipped = '第一象限';
  } else if (k > 0 && b === 0) {
    passed = '一、三（过原点）';
    skipped = '二、四象限';
  } else {
    passed = '二、四（过原点）';
    skipped = '一、三象限';
  }

  // Coord box [20..390, 58..270], center (205, 164), scale 26
  const ox = 205;
  const oy = 164;
  const sc = 26;
  const toX = (x: number) => ox + x * sc;
  const toY = (y: number) => oy - y * sc;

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
          <clipPath id="linear-props-clip">
            <rect x="24" y="62" width="362" height="204" rx="8" />
          </clipPath>
        </defs>

        {/* Header */}
        <rect x="16" y="12" width="628" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="30" y="35" fontSize="14" fontWeight="700" fill="#0f172a">
          一次函数性质：y = {k}x {b === 0 ? '' : b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`}
        </text>
        <text x="630" y="35" textAnchor="end" fontSize="13" fontWeight="700" fill={isPosK ? '#2563eb' : '#ea580c'}>
          {isPosK ? 'k > 0：y 随 x 增大而增大 ↑' : 'k < 0：y 随 x 增大而减小 ↓'}
        </text>

        {/* Left: Coordinate Plane */}
        <rect x="20" y="58" width="370" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />

        {/* Highlight skipped quadrant in soft red */}
        {k > 0 && b > 0 && <rect x={ox} y={oy} width="182" height={266 - oy} fill="#fef2f2" />}
        {k > 0 && b < 0 && <rect x="24" y="62" width={ox - 24} height={oy - 62} fill="#fef2f2" />}
        {k < 0 && b > 0 && <rect x="24" y={oy} width={ox - 24} height={266 - oy} fill="#fef2f2" />}
        {k < 0 && b < 0 && <rect x={ox} y="62" width="182" height={oy - 62} fill="#fef2f2" />}

        {/* Axes */}
        <line x1="28" y1={oy} x2="382" y2={oy} stroke="#475569" strokeWidth="1.5" />
        <line x1={ox} y1="64" x2={ox} y2="264" stroke="#475569" strokeWidth="1.5" />
        <text x="374" y={oy - 6} fontSize="11" fill="#475569">x</text>
        <text x={ox + 6} y="75" fontSize="11" fill="#475569">y</text>

        {/* Quadrant labels */}
        <text x="364" y="82" fontSize="11.5" fontWeight="700" fill={k < 0 && b < 0 ? '#dc2626' : '#94a3b8'}>一</text>
        <text x="36" y="82" fontSize="11.5" fontWeight="700" fill={k > 0 && b < 0 ? '#dc2626' : '#94a3b8'}>二</text>
        <text x="36" y="254" fontSize="11.5" fontWeight="700" fill={k < 0 && b > 0 ? '#dc2626' : '#94a3b8'}>三</text>
        <text x="364" y="254" fontSize="11.5" fontWeight="700" fill={k > 0 && b > 0 ? '#dc2626' : '#94a3b8'}>四</text>

        <g clipPath="url(#linear-props-clip)">
          {/* Line */}
          <line
            x1={toX(-6)}
            y1={toY(k * -6 + b)}
            x2={toX(6)}
            y2={toY(k * 6 + b)}
            stroke={isPosK ? '#2563eb' : '#ea580c'}
            strokeWidth="3"
          />

          {/* y-intercept b */}
          <circle cx={ox} cy={toY(b)} r="4.5" fill="#16a34a" stroke="#ffffff" strokeWidth="1.5" />

          {/* Moving point P(px, py) */}
          <line x1={toX(px)} y1={oy} x2={toX(px)} y2={toY(py)} stroke="#94a3b8" strokeDasharray="3 3" />
          <line x1={ox} y1={toY(py)} x2={toX(px)} y2={toY(py)} stroke="#94a3b8" strokeDasharray="3 3" />
          <circle cx={toX(px)} cy={toY(py)} r="6" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
          <text
            x={Math.min(Math.max(toX(px) + 8, 36), 315)}
            y={Math.min(Math.max(toY(py) - 8, 78), 252)}
            fontSize="11.5"
            fontWeight="800"
            fill="#dc2626"
          >
            P({px}, {py})
          </text>
        </g>

        {/* Right: k & b Dashboard */}
        <rect x="402" y="58" width="242" height="212" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="418" y="82" fontSize="13" fontWeight="800" fill="#0f172a">
          k、b 符号分工仪表盘
        </text>

        <rect x="416" y="94" width="214" height="48" rx="8" fill={isPosK ? '#eff6ff' : '#fff7ed'} stroke={isPosK ? '#bfdbfe' : '#fed7aa'} />
        <text x="428" y="114" fontSize="12" fontWeight="700" fill={isPosK ? '#1d4ed8' : '#c2410c'}>
          k = {k}（{isPosK ? 'k > 0 左低右高' : 'k < 0 左高右低'}）
        </text>
        <text x="428" y="133" fontSize="11.5" fill="#334155">
          {isPosK ? 'x 越大，y 越大（递增）' : 'x 越大，y 越小（递减）'}
        </text>

        <rect x="416" y="150" width="214" height="48" rx="8" fill="#f0fdf4" stroke="#bbf7d0" />
        <text x="428" y="170" fontSize="12" fontWeight="700" fill="#15803d">
          b = {b}（决定与 y 轴交点）
        </text>
        <text x="428" y="189" fontSize="11.5" fill="#334155">
          {b > 0 ? '交于 y 轴正半轴（上方）' : b < 0 ? '交于 y 轴负半轴（下方）' : '正好穿过原点 (0, 0)'}
        </text>

        <rect x="416" y="206" width="214" height="52" rx="8" fill="#fef2f2" stroke="#fecaca" />
        <text x="428" y="226" fontSize="12" fontWeight="700" fill="#0f172a">
          经过象限：{passed}
        </text>
        <text x="428" y="246" fontSize="12.5" fontWeight="800" fill="#dc2626">
          不经过：{skipped}（红区）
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
              ['k>0, b>0', 1.5, 1.5],
              ['k>0, b<0', 1.5, -1.5],
              ['k<0, b>0', -1.5, 1.5],
              ['k<0, b<0', -1.5, -1.5],
            ] as const
          ).map(([lbl, kv, bv]) => (
            <button
              key={lbl}
              onClick={() => {
                setK(kv);
                setB(bv);
              }}
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: k === kv && b === bv ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                background: k === kv && b === bv ? '#eff6ff' : '#ffffff',
                color: k === kv && b === bv ? '#1d4ed8' : '#334155',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#334155', fontWeight: 600 }}>
          <span>滑动点 P 的 x = {px}</span>
          <input
            type="range"
            min={-2.5}
            max={2.5}
            step={0.5}
            value={px}
            onChange={(e) => setPx(parseFloat(e.target.value))}
            style={{ width: 130 }}
          />
        </label>
      </div>
    </div>
  );
}
