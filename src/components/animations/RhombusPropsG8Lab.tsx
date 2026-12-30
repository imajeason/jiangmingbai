'use client';

import React, { useState } from 'react';

export default function RhombusPropsG8Lab() {
  const [d1, setD1] = useState<number>(8);
  const [d2, setD2] = useState<number>(6);

  const half1 = d1 / 2;
  const half2 = d2 / 2;
  const side = Math.hypot(half1, half2);
  const area = (d1 * d2) / 2;

  const cx = 180;
  const cy = 136;
  const rx = half1 * 18;
  const ry = half2 * 18;

  return (
    <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 16 }}>
      <svg viewBox="0 0 660 285" style={{ width: '100%', height: 'auto', display: 'block', background: '#f8fafc', borderRadius: 12 }}>
        <text x={330} y={26} textAnchor="middle" fontSize={15} fontWeight={800} fill="#1e293b">
          菱形三大特权：四边相等、对角线互相【垂直】平分且平分对角、面积 = ½ d₁·d₂！
        </text>

        {/* Rhombus */}
        <polygon
          points={`${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`}
          fill="rgba(16,185,129,0.16)"
          stroke="#059669"
          strokeWidth={2.8}
        />
        {/* Perpendicular diagonals */}
        <line x1={cx - rx} y1={cy} x2={cx + rx} y2={cy} stroke="#2563eb" strokeWidth={2.2} strokeDasharray="5 3" />
        <line x1={cx} y1={cy - ry} x2={cx} y2={cy + ry} stroke="#e11d48" strokeWidth={2.2} strokeDasharray="5 3" />
        <rect x={cx} y={cy - 10} width={10} height={10} fill="none" stroke="#1e293b" strokeWidth={1.6} />

        <text x={cx} y={cy - ry - 8} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#047857">A</text>
        <text x={cx - rx - 12} y={cy + 4} fontSize={12.5} fontWeight={900} fill="#047857">B</text>
        <text x={cx} y={cy + ry + 15} textAnchor="middle" fontSize={12.5} fontWeight={900} fill="#047857">C</text>
        <text x={cx + rx + 8} y={cy + 4} fontSize={12.5} fontWeight={900} fill="#047857">D</text>

        {/* Right metrics */}
        <rect x={346} y={48} width={280} height={180} rx={12} fill="#ffffff" stroke="#cbd5e1" />
        <text x={486} y={76} textAnchor="middle" fontSize={14} fontWeight={900} fill="#1e293b">菱形实时勾股与面积</text>
        <text x={364} y={104} fontSize={13} fontWeight={800} fill="#1d4ed8">水平对角线 d₁ = {d1}（半长 = {half1}）</text>
        <text x={364} y={130} fontSize={13} fontWeight={800} fill="#be123c">竖直对角线 d₂ = {d2}（半长 = {half2}）</text>
        <text x={364} y={158} fontSize={13.5} fontWeight={900} fill="#047857">
          边长 a = √({half1}² + {half2}²) = {side.toFixed(2).replace(/\.00$/, '')}
        </text>
        <rect x={362} y={174} width={248} height={42} rx={8} fill="#dcfce7" stroke="#16a34a" />
        <text x={486} y={200} textAnchor="middle" fontSize={15} fontWeight={900} fill="#15803d">
          面积 S = ½ × {d1} × {d2} = {area}
        </text>

        <rect x={36} y={240} width={588} height={34} rx={8} fill="#fefce8" stroke="#fde047" />
        <text x={330} y={262} textAnchor="middle" fontSize={12.5} fontWeight={800} fill="#854d0e">
          万能推论：只要任意四边形的对角线互相垂直，它的面积就一定等于两条对角线乘积的一半！
        </text>
      </svg>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>
          对角线 d₁ = {d1}
          <input type="range" min={4} max={12} step={2} value={d1} onChange={(e) => setD1(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: '#be123c' }}>
          对角线 d₂ = {d2}
          <input type="range" min={4} max={8} step={2} value={d2} onChange={(e) => setD2(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}
